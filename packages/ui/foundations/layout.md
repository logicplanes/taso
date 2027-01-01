# Layout

One edge per page. The components bring their own insets, so a page composed of them lines up without a margin of its own. Taso places single parts; the frame around them, with its columns and bars, is the app's own. These rules keep it calm. Values: `../ai/tokens.md`.

## Where the edge is

| Page                               | Its edge                                                                                     |
| ---------------------------------- | -------------------------------------------------------------------------------------------- |
| Tables, charts, anything to scan   | The page's gutter. It fills the room beside the sidebar at every width.                      |
| Settings, forms, anything to write | The gutter of a column no wider than 760px, centred beside the sidebar, with its title on it |
| Text to read, such as a guide      | A column of about 68 characters, its title in the text                                       |

A page never has two edges: a title on the page's gutter over a form in a centred column reads as a mistake.

## The gutter

| Where                                  | Gutter                                                                                                       |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| The page                               | 24px, and 16px below 640px (`px-gutter`)                                                                     |
| The sidebar                            | 8px; its rows and headings pad their content 8px, so icons, headings and the wordmark share one line 16px in |
| Dialogs, sheets and popovers           | 20px at every width                                                                                          |
| Menus, selects and the command palette | Their own inset (6px), with rows padded 10px; a popup is a surface, not part of the page                     |

## Boxes sit on the gutter

Every box starts and ends on the gutter. A box is anything whose edge you can see, at rest or under the pointer: a button, an input, a tag, a segmented track, a pill tab (the selected one is filled), the head of a disclosure. Nothing bleeds into the gutter: it stays empty at every width, no fill touches the page's edge, and no focus ring is cut off by a scroller.

Text inside a box is padded by the box: 12px in pill tabs, tags and disclosures. A page so has two vertical lines and no others:

- **The gutter**, where every box and every piece of plain text starts: the page title, headings, labels, descriptions, a table's columns, chart axes.
- **The gutter plus 12px**, where the text inside boxes starts, such as a tab's label.

A collapsible that is part of a form (`flush`) stands on the form's edges with its arrow, its hint and its fields. Text in a collapsible stands under its title, past the arrow. A collapsible within an open one draws no surface of its own.

A surface that already pads its content, such as a dialog, a sheet or a card, is the gutter: what stands in it adds none of its own.

A quiet button at the end of a line shows no box, so its word or its icon ends on the edge, not the room around it. A line of your own says so with `data-line-end=""` on the element whose last child the button is, never with a negative margin.

## Where a layer stands

| Layer                                               | On a computer and a tablet                                                                                                                  |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| A dialog, a question, the command palette           | The middle of the window, in both directions, to the pixel. In a window too low for it, 24px stay free above and below and its body scrolls |
| A side sheet                                        | The edge of the page; beside a table it takes half of the window at most, so the next row stays in reach                                    |
| A menu, a select, a picker, a date field, a tooltip | Beside its control, on the other side where there is no room                                                                                |
| A toast                                             | The foot of the window                                                                                                                      |

The component sees to it; a page never places a layer. Browser zoom only makes the window smaller, so the same holds there. On a phone a side sheet fills the screen, and all others but tooltips and toasts come from its foot, as below.

A sheet's head holds what it shows: the name, under it the id, and at the end what can be done with it, one or two buttons and the rest in a menu. What ends a change, Cancel and Save, stands at its foot. Content that loads by itself puts both there with `Sheet.Actions` and `Sheet.Footer`.

A dialog's foot holds its two answers, Cancel and the button that names what it does, and at its start what else can be done. While something is missing the button is off; Enter then says what, beside the two. A dialog that only shows something has no foot: the close circle closes it.

## On a phone

A phone is a finger, and a screen narrower than 640px or, held sideways, lower than 480px (the variant `phone`; `foot` is one held upright). A small window of a desktop is none, and neither is a tablet. What only needs room goes by the page's own width instead.

On a phone held upright a page has one vertical line, the 16px gutter, and everything starts on it.

- **The sidebar opens over the page** as a sheet, its pages named in words and a cross at its end; `Sidebar.Trigger` in the page's bar opens it.
- **No box in a box.** A section gives up its frame and its padding; room parts it from the next one.
- **A row has two lines on both sides:** a name over what tells it apart, a figure over its date. A table keeps its columns only where comparing them is the point.
- **No line starts with a separator.** Where facts joined by " · " may wrap, a no-break space ties the dot to the word before it.
- **One bar for filters.** The search and one button that brings the rest up as a sheet.
- **A chart takes the whole width,** its values on their lines inside the plot.
- **Everything that opens comes from the foot of the screen:** a menu, a select, a picker, a popover, a dialog. Its head says what it is and drags it away; Escape, a press outside and, with `closeTopLayer`, the back gesture close it too, and it stands on the keyboard, never under it.

The components do this by themselves; a page chooses what goes into a row and which action stays. An app that wants its menus, selects and popovers beside their button on a phone too says so once: `<ThemeProvider sheetsOnPhone={false}>`.

## Exceptions

- **Text in running text.** A link or an inline copyable value inside a sentence keeps its 2 to 4px of hit padding around the text. It is part of the line, not a box.
- **Controls inside a box on the gutter.** Inside a box that already sits on the gutter, such as a table's header cell or a banner, a control may use that box's own padding and keep its label on the box's text line.
- **Pane dividers.** Hairlines that split a page into panes run from edge to edge; each pane keeps the gutter inside it.

## Vertical rhythm

- A page's header is 52px and a bar of filters under it 48px. Neither draws a line until content scrolls under them; then a hairline at the foot of the band shows where the page goes on.
- The sidebar's list does the same at both ends: its line sits at the foot of everything fixed above the list, and at the top of the foot. It never touches a control.
- Table rows are 40px. A row's height never depends on its content: badges, pills and avatars fit inside it.
- 32px part the sections of a sheet, 40px and more those of a page, and a heading stands 12px above its content.
- Facts about one thing (`KeyValue`) stand in rows of 32px without lines, and all their values start on one edge. A value shows whole; nothing is cut to keep a row low.
- An action on a section stands on its heading's line at the right, as a quiet icon or a word; one that belongs to a single row stands in that row.

## Numbers and truncation

- Numeric columns are right-aligned and use tabular figures, so digits line up from row to row.
- A column is wide enough for its header in every language, and for the values people compare: a name, a status, a cost. Truncate only what is long by nature (ids, messages, user agents), and show the whole value on hover.
- On a phone, drop columns before truncating the ones that stay, or fold them into rows of two lines.
