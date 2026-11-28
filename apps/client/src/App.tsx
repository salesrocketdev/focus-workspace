import { useState } from 'react';
import { messages } from './messages';
import type { Locale, Route, Theme } from './messages';
import { usePreferences } from './preferences';
import { AppShell, PageHeader } from './layout/AppShell';
import { Card, Notice, SelectField } from './ui/primitives';
import { Icon } from './ui/Icon';

export function App() {
  const [route, setRoute] = useState<Route>('today');
  const { preferences, update, storageError } = usePreferences();
  const copy = messages[preferences.locale];
  const date = new Intl.DateTimeFormat(preferences.locale, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());

  return <AppShell copy={copy} route={route} onNavigate={setRoute} collapsed={preferences.collapsed} onCollapse={() => update({ collapsed: !preferences.collapsed })}>
    <PageHeader title={copy.routes[route]} subtitle={route === 'today' ? date : undefined}/>
    {route === 'today' ? <div className="dashboard">
      <Card title={copy.focus} icon={<Icon name="focus"/>} className="focus-card">
        <div className="empty-state"><strong>{copy.availableSoon}</strong><p>{copy.nextFocus}</p></div>
      </Card>
      <Card title={copy.goal} icon={<Icon name="goal"/>}><div className="goal-placeholder"><strong>{copy.minutes}</strong><p>{copy.goalHint}</p></div></Card>
      {(['tasks', 'calendar', 'library'] as const).map(item => <Card key={item} title={copy.routes[item]} icon={<Icon name={item}/>}><div className="empty-state"><p>{copy.emptyHint}</p></div></Card>)}
    </div> : route === 'settings' ? <div className="settings">
      <Card title={copy.appearance}>
        <SelectField label={copy.theme} value={preferences.theme} onChange={event => update({ theme: event.target.value as Theme })}>
          <option value="light">{copy.light}</option><option value="dark">{copy.dark}</option><option value="system">{copy.system}</option>
        </SelectField>
      </Card>
      <Card title={copy.preferences}>
        <SelectField label={copy.language} value={preferences.locale} onChange={event => update({ locale: event.target.value as Locale })}>
          <option value="pt-BR">Português (Brasil)</option><option value="en-US">English (US)</option>
        </SelectField>
        {storageError && <Notice error>{copy.storageError}</Notice>}
      </Card>
    </div> : <Card title={copy.availableSoon} icon={<Icon name={route}/>}><div className="empty-state"><strong>{copy.empty}</strong><p>{copy.pending}</p></div></Card>}
  </AppShell>;
}
