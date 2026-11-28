export type Locale = 'pt-BR' | 'en-US';
export type Theme = 'light' | 'dark' | 'system';
export type Route = 'today' | 'calendar' | 'tasks' | 'library' | 'history' | 'settings';

export const messages = {
  'pt-BR': {
    title: 'Focora', skip: 'Ir para o conteúdo', navigation: 'Navegação principal',
    collapse: 'Recolher menu', expand: 'Expandir menu', more: 'Mais', close: 'Fechar',
    local: 'Modo local', preferences: 'Preferências', appearance: 'Aparência',
    language: 'Idioma', theme: 'Tema', light: 'Claro', dark: 'Escuro', system: 'Sistema',
    saved: 'Preferências salvas neste navegador.', storageError: 'Não foi possível salvar as preferências neste navegador.',
    availableSoon: 'Em desenvolvimento', pending: 'Esta área será integrada na próxima etapa correspondente.',
    focus: 'Foco', goal: 'Meta diária', nextFocus: 'O temporizador será integrado na etapa de foco.',
    goalHint: 'Suas sessões registradas aparecerão aqui.', minutes: '0 min',
    empty: 'Nenhum dado registrado', emptyHint: 'Os recursos desta área ainda não foram implementados.',
    routes: { today: 'Hoje', calendar: 'Agenda', tasks: 'Tarefas', library: 'Biblioteca', history: 'Histórico', settings: 'Configurações' },
  },
  'en-US': {
    title: 'Focora', skip: 'Skip to content', navigation: 'Main navigation',
    collapse: 'Collapse menu', expand: 'Expand menu', more: 'More', close: 'Close',
    local: 'Local mode', preferences: 'Preferences', appearance: 'Appearance',
    language: 'Language', theme: 'Theme', light: 'Light', dark: 'Dark', system: 'System',
    saved: 'Preferences saved in this browser.', storageError: 'Could not save preferences in this browser.',
    availableSoon: 'In development', pending: 'This area will be integrated in its corresponding milestone.',
    focus: 'Focus', goal: 'Daily goal', nextFocus: 'The timer will be integrated in the focus milestone.',
    goalHint: 'Your recorded sessions will appear here.', minutes: '0 min',
    empty: 'No recorded data', emptyHint: 'The features in this area have not been implemented yet.',
    routes: { today: 'Today', calendar: 'Calendar', tasks: 'Tasks', library: 'Library', history: 'History', settings: 'Settings' },
  },
} as const;

export type Copy = (typeof messages)[Locale];
