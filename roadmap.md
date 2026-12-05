# Chart theme update

- [x] Apply palette-derived series, axes, grids, labels, tooltips, heatmaps, and progress colors.
- [x] Verify representative chart rendering in both themes and measure label/axis contrast.

# Site-wide color token audit

- [x] Replace fixed component colors with semantic light/dark tokens, including icons, badges, gradients, overlays, and reports.
- [x] Validate remaining color sources and browser-check public and signed-in role views in both themes.

# Light-mode text readability

- [x] Measure every text node across public, faculty and course views in both themes.
- [x] Drop opacity-washed grey/blue label styles so labels, links and icons clear AA on pale surfaces.
- [x] Darken the light-mode status red so badge text clears AA on its tint.

# Code quality brief

- [x] Phase B: lesson XP integrity, secure enrollment, role/auth race fixes, tests.
- [ ] Phases C–E: dashboard N+1 queries, form a11y, chart text alternatives, SEO/robots for private routes.

# Cross-role regression audit

- [ ] Verify signup, login, logout, role loading, and protected-route states.
- [ ] Exercise Faculty, HOD, and Admin learning, document, assessment, and dashboard journeys.
- [ ] Fix only reproduced defects; run relevant tests and record role/test limitations.
- [ ] HOD/Admin signed-in browser coverage is blocked: no test role accounts were made available.
