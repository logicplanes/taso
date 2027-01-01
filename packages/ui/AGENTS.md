# Taso for agents

How an agent builds screens with `@logicplanes/taso`. Read this before writing interface code. It ships in the package (`node_modules/@logicplanes/taso/AGENTS.md`) and is the page [taso-ui.com/for-agents](https://taso-ui.com/for-agents).

## Load it in your project

So your agent reads these rules every time it works on the interface, add one line to the file it reads:

- **`CLAUDE.md`:**

  ```
  @node_modules/@logicplanes/taso/AGENTS.md
  ```

- **`AGENTS.md`:**

  ```
  Before writing interface code, read node_modules/@logicplanes/taso/AGENTS.md and follow it.
  ```

## What Taso is, and what it isn't

Taso holds the single parts every app needs: a button, a field, a menu, a dialog, a table, a chart. It holds no page layouts, no finished screens and nothing that knows a product. What only your app needs, such as its frame, its settings page or the way it names its things, is built in your app out of these parts.

## Foundations

The design system behind the components, in `node_modules/@logicplanes/taso/foundations/`. Read the one that matches what you are doing:

| File                           | Read it when                                      |
| ------------------------------ | ------------------------------------------------- |
| `foundations/tokens.md`        | Writing any class: only token values exist        |
| `foundations/color.md`         | Choosing a surface, a text role or a status color |
| `foundations/typography.md`    | Setting text, numbers, ids or code                |
| `foundations/shape.md`         | Choosing a radius, nesting surfaces               |
| `foundations/elevation.md`     | Drawing a line, a ring or a raised surface        |
| `foundations/layout.md`        | Placing anything on a page: one gutter, one edge  |
| `foundations/motion.md`        | Animating anything, showing loading               |
| `foundations/icons.md`         | Placing an icon                                   |
| `foundations/writing.md`       | Writing any label, message, empty state or error  |
| `foundations/accessibility.md` | Building anything interactive                     |
| `foundations/psychology.md`    | Reviewing a screen: the 27 perception rules       |

## Machine-readable

- `node_modules/@logicplanes/taso/ai/component-registry.md`: every component, its import, props, types, defaults and variants, generated from the types. The same as JSON in `ai/component-registry.json`.
- `node_modules/@logicplanes/taso/ai/component-guides.md`: for every component, what it is for, keyboard, accessibility, do and don't, and every example's code. Read a component's section before using it for the first time.
- `node_modules/@logicplanes/taso/ai/tokens.md`: every token value, light and dark. `ai/icons.md`: the icon vocabulary.
- [taso-ui.com/llms.txt](https://taso-ui.com/llms.txt): these rules and every component, in plain text.
- [taso-ui.com/components.json](https://taso-ui.com/components.json): the registry, online.
- Every component page on taso-ui.com has **Copy page**, which copies it as Markdown.

## Setup

With Tailwind CSS v4, in the app's stylesheet:

```css
@import "tailwindcss";
@import "@logicplanes/taso/tailwind.css";
```

Without Tailwind, import `@logicplanes/taso/styles.css` once. Then wrap the app once:

```tsx
import { ThemeProvider, TooltipProvider, Toaster } from "@logicplanes/taso";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TooltipProvider>
        {children}
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  );
}
```

On a phone (a finger, and a screen narrower than 640px or, held sideways, lower than 480px) menus, selects and popovers come from the foot of the screen; `<ThemeProvider sheetsOnPhone={false}>` keeps them beside their button. What needs a phone goes by the variant `phone`, never by `max-sm:`, which a small desktop window is too.

## The rules

1. **Compose, never redraw.** Use the library's part where there is one. Build what only your app needs in your app, out of these parts and the tokens.
2. **`className` is for layout only**: margin, width, grid placement, flex. Never color, radius, shadow, font or padding on a component; use its props and variants.
3. **Only token values exist.** `bg-panel`, `text-fg-secondary`, `h-36`, `rounded-pill`. There is no `bg-blue-500`, no `p-7`, no arbitrary values, no `dark:`.
4. **Wrap inputs in `Field`** (or give them `label`) for the label, hint and error. A bare input without a label or an `aria-label` is a bug.
5. **One primary button per view.** Everything else is secondary or ghost.
6. **No decorative cards and no decorative icons.** Content sits on the panel; empty states and dialogs carry words. An empty page or sheet may show its place's own icon above them, small (`Empty icon`), never another; a section or a card says it in one quiet line (`Empty size="compact"`).
7. **Color only for data and status**, and a status always has a word.
8. **Use the formatters** for money, large numbers, durations and dates: `useFormatters()` in components, so they follow the nearest `LocaleProvider` on the server too; `@logicplanes/taso/format` outside React. Money stays an exact decimal string.
9. **Use the icon vocabulary**: `icons.key`, `icons.project`, never an icon picked by look.
10. **Copy follows the voice**: sentence case, a verb first on buttons, no exclamation points or emoji, errors that say what to do next.
11. **Leave room.** Let the page breathe: the components bring their own spacing, so don't pack screens with extra wrappers, borders or headings. Fewer elements, each one clear.
12. **One edge per page.** Every box, from a button to a tab's fill, starts on the gutter (24px, 16px on phones), and the text inside a box 12px further in (`foundations/layout.md`). Never pull a component into the gutter with a negative margin.

## Which component for which job

| Job                                      | Use                                                                                                                                                                          |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The navigation of a site or an app       | `Sidebar` in a `Sidebar.Provider`; `Sidebar.Trigger` in the page's header opens it in a small window                                                                         |
| Rows and columns to read and compare     | `Table` with an `aria-label`, its figures at `align="end"`; sorting, choosing and very long lists are the app's own                                                          |
| Filters above a table or a chart         | `Toolbar` with `Toolbar.Search` and `Select`s; filters people set are `Tag`s with `onRemove` in its `filters`; the sort as `end`, what adds a row as `action`                |
| A choice among 2–4 views                 | `Segmented`; page views and the parts of one thing: `Tabs variant="pill"`                                                                                                    |
| One of many options                      | `Select`; searchable: `Combobox`                                                                                                                                             |
| What can be done with one thing          | `Menu` behind three dots, what can't be undone last with `variant="danger"`                                                                                                  |
| A few settings, or a small form          | `Popover` beside its button, with a `title`; its buttons go into `footer`, and a form sets `trapFocus`                                                                       |
| A confirmation of an irreversible action | `AlertDialog`; deletion: `tone="danger"`, and `confirmText` for a thing that holds a lot; leaving without saving: `tone="leave"`                                             |
| A short form over the page               | `Dialog` with `submitLabel`, `onSubmit` and `blockedReason`: it draws Cancel and the button and says what is missing. One that is only read has no buttons                   |
| More about one thing, beside the page    | `Sheet`                                                                                                                                                                      |
| A dialog that opens fresh every time     | `DialogScope` around the component that keeps its state                                                                                                                      |
| Going anywhere from the keyboard         | `CommandPalette`                                                                                                                                                             |
| Feedback after an action                 | `toast()`, with Undo for reversible actions; what stays true while the page is open: `Banner`                                                                                |
| A word, a sentence, a figure             | `Text`: `body` for names and values, `small` with `tone="secondary"` for the line under them, `truncate` for one line; a heading is `as="h2"` with a title size              |
| A word that sets one thing apart         | `Badge`, with `hint` for the reason; the state every row has: `Status`, `neutral` when it is as it should be; a count or a version: `Text variant="small"`, never a badge    |
| Whose something is, or who did it        | `Avatar`: people round, the rest square; `decorative` beside the name                                                                                                        |
| A thing to press, switch or take away    | `Tag`: a ring where it answers a press (`onClick`, `pressed`, `onRemove`), a fill where it only stands there; `hint` for the reason                                          |
| The facts about one thing                | `KeyValue`                                                                                                                                                                   |
| A name or a command in a sentence        | `Code`; a message with `backticks`: `CodeText`. A value alone, in a list or a table: `Text mono`; to copy: `CopyButton`, `CodeBlock`                                         |
| Words that lead somewhere                | `Link`: in a sentence as it is, on a line of its own `action`, a name in a list or a table `standalone`, in a foot `quiet`; an action in a sentence: `Button variant="link"` |
| A key to press                           | `shortcut` of the button, menu item or tooltip it belongs to; elsewhere `Kbd` with `keys`                                                                                    |
| Content still loading                    | `Skeleton` in the shape of what comes, its `text` where the words are known; the charts draw their own with `loading`                                                        |
| Something under way, its result unknown  | `Loader` with a `label`; alone in a page or an area `size="lg"` with `hideLabel`. A button, a field and a banner show it by themselves with `loading`                        |
| How much of a limit is used              | `Meter`                                                                                                                                                                      |
| Nothing to show yet                      | `Empty` with one action; in a section or a card one line, `size="compact"`, the action on the heading's line                                                                 |

## A view

```tsx
import { Badge, Button, Table, Text, Toolbar, icons } from "@logicplanes/taso";

export function Keys({ keys }: { keys: { id: string; name: string; owner: string; expiring: boolean }[] }) {
  return (
    <section aria-labelledby="keys" className="flex flex-col gap-16 px-gutter py-24">
      <Text as="h1" id="keys" variant="title-lg">
        Keys
      </Text>
      <Toolbar
        aria-label="Filter keys"
        action={
          <Button variant="primary" size="sm" leadingIcon={icons.add}>
            Create key
          </Button>
        }
      >
        <Toolbar.Search aria-label="Search keys" placeholder="Search keys" />
      </Toolbar>
      <Table aria-label="Keys">
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Name</Table.HeaderCell>
            <Table.HeaderCell>Owner</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {keys.map((key) => (
            <Table.Row key={key.id}>
              <Table.Cell>
                {key.name} {key.expiring && <Badge tone="warning">Expiring</Badge>}
              </Table.Cell>
              <Table.Cell>{key.owner}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </section>
  );
}
```
