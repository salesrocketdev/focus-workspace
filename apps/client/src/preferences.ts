import { useEffect, useState } from 'react';
import type { Locale, Theme } from './messages';

export interface Preferences { locale: Locale; theme: Theme; collapsed: boolean }
const key = 'focora:client:preferences:v1';
const defaults: Preferences = { locale: 'pt-BR', theme: 'system', collapsed: false };

export function loadPreferences(): Preferences {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null') as Partial<Preferences> | null;
    return {
      locale: value?.locale === 'en-US' ? 'en-US' : defaults.locale,
      theme: value?.theme === 'light' || value?.theme === 'dark' ? value.theme : defaults.theme,
      collapsed: value?.collapsed === true,
    };
  } catch { return defaults; }
}

export function usePreferences() {
  const [preferences, setPreferences] = useState(loadPreferences);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      document.documentElement.dataset.theme = preferences.theme === 'system' ? (media.matches ? 'dark' : 'light') : preferences.theme;
      document.documentElement.lang = preferences.locale;
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [preferences.locale, preferences.theme]);
  function update(change: Partial<Preferences>) {
    const next = { ...preferences, ...change };
    setPreferences(next);
    try { localStorage.setItem(key, JSON.stringify(next)); setStorageError(false); }
    catch { setStorageError(true); }
  }
  return { preferences, update, storageError };
}
