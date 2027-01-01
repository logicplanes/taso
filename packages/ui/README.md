# Taso

React components for tools people work in all day: white or black, calm, the same everywhere. React 19 on Base UI, styled with Tailwind CSS v4 and tokens of its own. [taso-ui.com](https://taso-ui.com) shows every component live, with its props.

## Install

```bash
pnpm add @logicplanes/taso react react-dom
```

With Tailwind CSS v4:

```css
@import "tailwindcss";
@import "@logicplanes/taso/tailwind.css";
```

Without Tailwind, import the prebuilt stylesheet once: `import "@logicplanes/taso/styles.css";` It holds the classes the library itself uses; layout classes of your own need Tailwind or your own styles.

```tsx
import { ThemeProvider, TooltipProvider, Toaster, Button } from "@logicplanes/taso";

export function App() {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <Button variant="primary">Create key</Button>
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  );
}
```

On a phone (narrower than 640px) menus, selects and popovers come from the foot of the screen. To keep them beside their button, pass `sheetsOnPhone={false}` to `ThemeProvider`.

Every component is also its own import, such as `@logicplanes/taso/button`; the charts are under `@logicplanes/taso/charts/*`, and the helpers under `/format`, `/theme`, `/i18n` and `/utils`.

Installation, theming and every component: [taso-ui.com](https://taso-ui.com).

## What is in it

Single parts every app needs, and nothing else: no page layouts, no finished screens, nothing that knows a product. What only one app needs is built in that app, out of these parts.

## For agents

The package ships its rules in `AGENTS.md`. Load them in your project: add `@node_modules/@logicplanes/taso/AGENTS.md` to your `CLAUDE.md`, or tell agents in your `AGENTS.md` to read `node_modules/@logicplanes/taso/AGENTS.md`. The registry of every component and prop is in `@logicplanes/taso/ai/component-registry.md` (and `.json`); online as [taso-ui.com/components.json](https://taso-ui.com/components.json), and with the rules as plain text at [taso-ui.com/llms.txt](https://taso-ui.com/llms.txt).

## License

MIT. The license covers neither the Taso and Logicplanes names and wordmarks nor GitHub's mark. The bundled fonts are under the SIL Open Font License 1.1; see `NOTICE.md`.
