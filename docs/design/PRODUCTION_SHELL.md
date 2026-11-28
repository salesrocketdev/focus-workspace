# Production shell — issue #7

The V5 baseline is the approved prototype, not production code. This issue establishes its semantic light/dark surfaces, 16/14px widget gaps, warm orange actions, desktop collapsible rail, mobile bottom navigation and shared page header. Locale and theme preferences are local to the production client and independent from the prototype. Features not yet built are visibly marked as in development; no example metrics or fake provider connections.

Shared primitives: Button, Card, Field, SelectField, Notice, native Dialog. Native select is the initial accessible implementation; the custom combobox, Inter and Lucide dependency adoption and full widget geometry require subsequent validation. Initial icons are small inline stroke SVGs, not provider logos. Full timer/editor/agenda flows belong to their own issues. No backend or required authentication.

Acceptance: responsive route shell, keyboard focus, locale/theme and preference recovery, screenshot/contrast checks. Physical-device testing remains a release gate.
