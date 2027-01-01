<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/taso-dark.svg">
    <img src=".github/assets/taso-light.svg" width="150" alt="Taso">
  </picture>
</p>

React components for tools people work in all day: white or black, calm, the same everywhere. Taso is the UI library of [Logicplanes](https://logicplanes.com).

**[taso-ui.com](https://taso-ui.com)** shows every component live, with its code and its props, in English, German and Simplified Chinese.

[![npm](https://img.shields.io/npm/v/@logicplanes/taso?label=npm&color=000)](https://www.npmjs.com/package/@logicplanes/taso) [![CI](https://github.com/logicplanes/taso/actions/workflows/ci.yml/badge.svg)](https://github.com/logicplanes/taso/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-000)](LICENSE)

## Install

```bash
pnpm add @logicplanes/taso react react-dom
```

```css
@import "tailwindcss";
@import "@logicplanes/taso/tailwind.css";
```

```tsx
import { Button, ThemeProvider } from "@logicplanes/taso";

export function App() {
  return (
    <ThemeProvider>
      <Button variant="primary">Create project</Button>
    </ThemeProvider>
  );
}
```

React 19 and Tailwind CSS v4. Without Tailwind there is a finished stylesheet. [Installation](https://taso-ui.com/installation) has the rest: the theme script, the providers, languages and router links.

## What it is

- **Single parts.** Buttons, fields, dialogs, menus, tables, charts. No page layouts, no finished screens, nothing that knows a product: what only one app needs is built in that app, out of these parts.
- **One look.** Pure white, pure black, and color only for data and status. Everything comes from [tokens](packages/tokens), so there is nothing to tune and nothing that drifts.
- **Accessible.** Built on [Base UI](https://base-ui.com), with keyboard paths, focus and screen readers tested in Chromium and WebKit.
- **Three languages.** Every word the components bring is in English, German and Simplified Chinese.
- **Made to be read by agents.** The package ships its own rules and a registry of every component and prop. [For agents](https://taso-ui.com/for-agents) says how to load them.

## Packages

| Package                                       | What it is                                                                |
| --------------------------------------------- | ------------------------------------------------------------------------- |
| [`@logicplanes/taso`](packages/ui)            | The components, icons, formatters and translations                        |
| [`@logicplanes/taso-tokens`](packages/tokens) | The design tokens: CSS variables, the Tailwind theme, TypeScript and JSON |
| [`apps/showcase`](apps/showcase)              | The site at taso-ui.com                                                   |

Both packages are released together, always with the same version. [CHANGELOG.md](CHANGELOG.md) says what changed.

## Work on it

```bash
pnpm install
pnpm dev
```

The site then runs at http://localhost:4321. [AGENTS.md](AGENTS.md) holds the commands, the checks and the rules, for people and agents alike; [CONTRIBUTING.md](CONTRIBUTING.md) says how to send a change.

## License

[MIT](LICENSE). It covers neither the Taso and Logicplanes names and wordmarks nor GitHub's mark; the bundled fonts are under the SIL Open Font License 1.1. See [NOTICE.md](packages/ui/NOTICE.md).
