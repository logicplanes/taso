# @logicplanes/taso-tokens

Taso's design tokens: CSS variables, the Tailwind CSS v4 theme, TypeScript constants and JSON. Pure white and pure black canvases, a tint-free grey ramp, and color only for data and status. `@logicplanes/taso` is built on them; use them directly where the components cannot go, such as emails or native code.

## Install

```bash
pnpm add @logicplanes/taso-tokens
```

| Import                                 | What it is                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------------- |
| `@logicplanes/taso-tokens/tokens.css`  | `--k-*` CSS variables, light on `:root`, dark by system preference or `[data-theme="dark"]` |
| `@logicplanes/taso-tokens/theme.css`   | The Tailwind v4 theme: only token values exist as utilities                                 |
| `@logicplanes/taso-tokens/tokens.json` | Every token, resolved per mode, for build tools                                             |
| `@logicplanes/taso-tokens`             | The same values as TypeScript constants                                                     |

How light and dark work: [taso-ui.com/theming](https://taso-ui.com/theming). `@logicplanes/taso` ships every value as `ai/tokens.md` and the rules for using them in `foundations/tokens.md`.

## License

MIT. The Taso and Logicplanes names and wordmarks are not covered by the license.
