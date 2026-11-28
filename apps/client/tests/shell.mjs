import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

// CI installs a pinned Playwright toolchain outside the production workspace.
const toolRoot = process.env.FOCORA_BROWSER_TOOL_ROOT;
if (!toolRoot) throw new Error('Set FOCORA_BROWSER_TOOL_ROOT to the pinned browser test installation.');
const require = createRequire(resolve(toolRoot, 'package.json'));
const { chromium, webkit } = require('@playwright/test');
const evidence = new URL('../test-results/', import.meta.url);
await mkdir(evidence, { recursive: true });

const cases = [
  { name: 'desktop', engine: chromium, viewport: { width: 1366, height: 768 } },
  { name: 'tablet', engine: chromium, viewport: { width: 768, height: 1024 } },
  { name: 'mobile-narrow', engine: chromium, viewport: { width: 320, height: 740 }, hasTouch: true },
  { name: 'iphone-webkit', engine: webkit, viewport: { width: 390, height: 844 }, hasTouch: true },
];

function luminance(color) {
  const rgb = color.match(/[\d.]+/g)?.slice(0, 3).map(Number);
  assert.equal(rgb?.length, 3);
  return rgb.map(value => {
    const channel = value / 255;
    return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
  }).reduce((total, channel, i) => total + channel * [.2126, .7152, .0722][i], 0);
}

function contrast(a, b) {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
}

for (const { name, engine, viewport, hasTouch = false } of cases) {
  const browser = await engine.launch();
  try {
    const context = await browser.newContext({ viewport, hasTouch, colorScheme: 'light', reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://127.0.0.1:4173/');
    await page.getByRole('heading', { name: 'Hoje', exact: true }).waitFor();
    const mobile = viewport.width < 760;
    const nav = page.locator(mobile ? '.bottom-nav' : '.sidebar nav');
    const go = async (label) => {
      let button = nav.getByRole('button', { name: label, exact: true });
      if (mobile && await button.count() === 0) {
        await nav.getByRole('button', { name: /^(Mais|More)$/ }).click();
        button = page.getByRole('dialog').getByRole('button', { name: label, exact: true });
      }
      await button.click();
      await page.getByRole('heading', { name: label, exact: true, level: 1 }).waitFor();
    };
    const origin = await page.locator('h1').boundingBox();
    const fit = async () => {
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), name + ' horizontal overflow');
      const bounds = await page.locator('h1').boundingBox();
      assert.ok(Math.abs(bounds.x - origin.x) <= 1 && Math.abs(bounds.y - origin.y) <= 1, name + ' inconsistent page heading');
    };
    await fit();
    if (mobile) {
      const sizes = await nav.getByRole('button').evaluateAll(nodes => nodes.map(node => { const b = node.getBoundingClientRect(); return [b.width, b.height]; }));
      assert.ok(sizes.every(([w,h]) => w >= 44 && h >= 44));
      await nav.getByRole('button', { name: 'Mais' }).click();
      await page.getByRole('dialog').waitFor();
      await page.keyboard.press('Escape');
      await page.getByRole('dialog').waitFor({ state: 'hidden' });
      assert.equal(await nav.getByRole('button', { name: 'Mais' }).evaluate(node => node === document.activeElement), true);
    } else {
      await page.getByRole('button', { name: 'Recolher menu' }).click();
      assert.ok(await page.locator('.app-shell').evaluate(node => node.classList.contains('is-collapsed')));
      await page.getByRole('button', { name: 'Expandir menu' }).click();
    }
    for (const label of ['Agenda','Tarefas','Biblioteca','Histórico','Configurações']) {
      await go(label); await fit();
    }
    await page.getByLabel('Tema').selectOption('dark');
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await go('Hoje');
    for (const theme of ['dark','light']) {
      if (theme === 'light') {
        await go('Configurações');
        await page.getByLabel('Tema').selectOption('light');
        await page.waitForFunction(() => document.documentElement.dataset.theme === 'light');
        await go('Hoje');
      }
      const colors = await page.locator('.dashboard .card').evaluateAll(nodes => nodes.map(node => {
        const card = getComputedStyle(node), root = getComputedStyle(document.documentElement);
        return { bg: card.backgroundColor, fg: card.color, canvas: root.backgroundColor, edge: card.borderTopColor };
      }));
      assert.equal(colors.length, 5);
      for (const c of colors) {
        assert.ok(contrast(c.bg, c.fg) >= 4.5);
        assert.ok(contrast(c.bg, c.canvas) >= 1.12);
        assert.ok(contrast(c.bg, c.edge) >= 1.18);
      }
      await fit();
      await page.screenshot({ path: new URL(name+'-'+theme+'.png', evidence).pathname, fullPage: true });
    }
    await go('Configurações');
    await page.getByLabel('Idioma').selectOption('en-US');
    await page.getByRole('heading', { name: 'Settings', exact: true, level: 1 }).waitFor();
    await page.getByLabel('Theme').selectOption('system');
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await page.reload();
    await page.getByRole('heading', { name: 'Today', exact: true }).waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'), 'en-US');
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    await go('Settings');
    assert.equal(await page.getByLabel('Theme').inputValue(), 'system');
    assert.equal(await page.getByLabel('Language').inputValue(), 'en-US');
    await page.evaluate(() => {
      Storage.prototype.setItem = function () { throw new Error('storage unavailable'); };
    });
    await page.getByLabel('Theme').selectOption('light');
    await page.getByRole('alert').filter({ hasText: 'Could not save preferences' }).waitFor();
    assert.deepEqual(errors, []);
    console.log('SHELL PASS', name);
    await context.close();
  } finally { await browser.close(); }
}
