# Changelog

What changed for somebody who uses `@logicplanes/taso` and `@logicplanes/taso-tokens`. Both packages always have the same version. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), the versions [Semantic Versioning](https://semver.org/).

## Unreleased

### Changed

- Base UI 1.10.0 and Shiki 4.8.2. `CodeBlock` colours the directives of a Vue template, and the code in them, as what they are.

## 0.1.0 (2027-01-01)

The first release of Taso, the UI library of Logicplanes. It grew up inside Kaeso, as `@logicplanes/kaeso-ui`.

### Added

- Single parts for tools people work in all day: buttons, fields, choices, dialogs, sheets, menus, tables, charts, messages, a sidebar and the small marks between them.
- `Sidebar.Trigger` opens the sidebar on a phone from wherever the app puts it, and `Sidebar.Brand` takes the app's own `wordmark`.
- `ThemeProvider` takes a `storagePrefix`, and `createThemeScript` the same one, for an app that already keeps the choice of theme under another name.

### Coming from `@logicplanes/kaeso-ui`

- Page layouts, settings groups, lists, dashboards, provider marks and everything else that belongs to Kaeso stayed in Kaeso.
- The constants that list a component's variants begin with `TASO_`. The CSS variables keep their prefix, `--k-`.
- The choice of theme is stored as `taso:theme`.
