# Typography

Inter for the interface, Geist Mono for ids, keys and code. Fourteen pixels is the base; nothing readable is smaller than twelve. Sizes, line heights and tracking: `../ai/tokens.md`.

## Scale

Ten steps, each with its own line height and tracking. Larger sizes tighten, as Inter's display cut does: a page title tracks at -0.032em, the display size at -0.042em, and their line height falls with them. Small sizes open up slightly.

| Utility         | Use                                                          |
| --------------- | ------------------------------------------------------------ |
| `text-micro`    | Chart ticks, how many more in a group of avatars             |
| `text-caption`  | Labels over a column or a chart, badges, key caps            |
| `text-small`    | Descriptions, secondary cells, metadata                      |
| `text-body`     | The base: labels, rows, controls; popover titles in semibold |
| `text-body-lg`  | Lead sentences, section headings on a page and in a sheet    |
| `text-title-sm` | Dialog and sheet titles, a document's sections               |
| `text-title`    | Empty states, compact page titles                            |
| `text-title-lg` | Page titles                                                  |
| `text-display`  | The home page only                                           |
| `text-metric`   | Big numbers, tabular                                         |

A screen needs three or four of them: 14 for nearly everything, medium for what leads, 13 for the line under it, 12 only for a label over a column or a chart, never for a sentence. A heading is never smaller or paler than what stands under it.

Text one reads by the paragraph, such as a guide or release notes, has longer lines and more room between them: `leading-read`, 8 px more than its size. A row, a field and a sentence under them keep their style's own.

## One grey

What one reads is `text` or `text-secondary`, never lighter: two greys on one line look like a mistake, not like an order. `text-tertiary` is for what says nothing by itself: a placeholder, a dash, never, none, the number of a line.

## Families

Inter for everything people read: "Orders, customers and payments in one place." Geist Mono (`mono`) for what people copy or compare character by character: `req_01JAR2N7`, `nw_live_AbC123…wxyz`. Alone in a row or a cell it is `Text mono`, without a plate; `Code` puts one under it only in the middle of a sentence, to part the name from the words.

## Numbers

Numbers that align in columns use tabular figures (`tabular`). Names and versions don't: Inter's tabular figures give a hyphen a figure's width, so `checkout-web-2` and `1.4.0-rc.2` would read spaced out. Components that take any text (`Badge`, chart labels) decide by themselves. Money keeps its exact decimal string from the API and is formatted only for display; counts use thin grouping; durations pick their unit (`840 ms`, `2.4 s`). Use the formatters: `useFormatters()` in components, `@logicplanes/taso/format` outside React.

## Rules

- Three weights: 400, 500 and 600. No faux bold, no light weights.
- Dark mode renders 500 and 600 twenty units lighter, so both themes look equally heavy.
- Text that is cut off shows all of itself on hover and by keyboard: `Text truncate`. A tooltip built by hand around it is only for what the line itself leaves out.
- Sentence case everywhere, including buttons and titles.
- No eyebrows: a title stands alone, never under a small label that repeats its section.
- Never a serif. Every control and portal inherits the interface family.
