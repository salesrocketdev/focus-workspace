import type { Route } from '../messages';

type Name = Route | 'focus' | 'goal' | 'more' | 'menu';
const paths: Record<Name, string> = {
  today: 'M3 10 12 3l9 7v10H3z M9 20v-7h6v7',
  calendar: 'M4 5h16v15H4z M8 3v4 M16 3v4 M4 10h16',
  tasks: 'M4 5h16v15H4z M7 10l2 2 4-4 M7 16h10',
  library: 'M3 4h7v16H3z M14 4h7v16h-7z M5 8h3 M16 8h3',
  history: 'M3 3v18h18 M7 16v-4 M12 16V7 M17 16v-7',
  settings: 'M4 6h16 M4 12h16 M4 18h16 M8 4v4 M16 10v4 M10 16v4',
  focus: 'M10 2h4 M12 6a8 8 0 1 0 0 16 8 8 0 0 0 0-16 M12 10v4l3 2',
  goal: 'M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9 M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5 M12 11v2',
  more: 'M5 12h.01 M12 12h.01 M19 12h.01',
  menu: 'M5 5h14v14H5z M10 5v14',
};

export function Icon({ name }: { name: Name }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
