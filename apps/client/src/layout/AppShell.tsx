import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { Copy, Route } from '../messages';
import { Button, Dialog } from '../ui/primitives';
import { Icon } from '../ui/Icon';

const routes: Route[] = ['today', 'calendar', 'tasks', 'library', 'history', 'settings'];
const mobileRoutes: Route[] = ['today', 'calendar', 'tasks'];
export function Brand() {
  return <span className="brand"><span className="brand-mark" aria-hidden="true"><i/><i/></span><strong>Focora</strong></span>;
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return <header className="page-header"><h1 tabIndex={-1}>{title}</h1>{subtitle && <p>{subtitle}</p>}</header>;
}

export function AppShell({ copy, route, onNavigate, collapsed, onCollapse, children }: {
  copy: Copy; route: Route; onNavigate: (route: Route) => void; collapsed: boolean; onCollapse: () => void; children: ReactNode;
}) {
  const [more, setMore] = useState(false);
  const main = useRef<HTMLElement>(null);
  const previousRoute = useRef(route);
  useEffect(() => {
    if (previousRoute.current !== route) {
      previousRoute.current = route;
      window.scrollTo(0, 0);
      main.current?.querySelector('h1')?.focus({ preventScroll: true });
    }
  }, [route]);

  function link(item: Route, close = false) {
    return <button key={item} type="button" className="nav-item" aria-label={copy.routes[item]} aria-current={item === route ? 'page' : undefined} title={copy.routes[item]} onClick={() => { if (close) setMore(false); onNavigate(item); }}>
      <Icon name={item}/><span>{copy.routes[item]}</span>
    </button>;
  }
  return <div className={`app-shell ${collapsed ? 'is-collapsed' : ''}`}>
    <a className="skip-link" href="#main-content">{copy.skip}</a>
    <aside className="sidebar">
      <div className="sidebar-brand"><Brand/><Button variant="quiet" aria-label={collapsed ? copy.expand : copy.collapse} onClick={onCollapse}><Icon name="menu"/></Button></div>
      <nav aria-label={copy.navigation}>{routes.map(item => link(item))}</nav>
      <footer><span className="local-dot" aria-hidden="true"/><span>{copy.local}</span></footer>
    </aside>
    <main id="main-content" ref={main} tabIndex={-1} className="main-content"><div className="mobile-brand"><Brand/></div>{children}</main>
    <nav className="bottom-nav" aria-label={copy.navigation}>
      {mobileRoutes.map(item => link(item))}
      <button type="button" className="nav-item" aria-haspopup="dialog" aria-expanded={more} aria-current={mobileRoutes.includes(route) ? undefined : 'page'} onClick={() => setMore(true)}><Icon name="more"/><span>{copy.more}</span></button>
    </nav>
    {more && <Dialog title={copy.more} closeLabel={copy.close} onClose={() => setMore(false)}><nav className="more-nav" aria-label={copy.navigation}>{routes.filter(item => !mobileRoutes.includes(item)).map(item => link(item, true))}</nav></Dialog>}
  </div>;
}
