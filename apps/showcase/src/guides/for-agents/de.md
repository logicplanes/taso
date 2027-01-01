---
title: Für Agents
description: Wie ein Agent mit dieser Bibliothek Oberflächen baut. Vor dem Schreiben von Oberflächencode lesen.
---

# Taso für Agents

Wie ein Agent Oberflächen mit `@logicplanes/taso` baut. Vor dem Schreiben von Oberflächencode lesen. Die Datei liegt im Paket (`node_modules/@logicplanes/taso/AGENTS.md`) und ist die Seite [taso-ui.com/for-agents](https://taso-ui.com/for-agents).

## Im eigenen Projekt laden

Damit der Agent diese Regeln bei jeder Arbeit an der Oberfläche liest, eine Zeile in die Datei aufnehmen, die er liest:

- **`CLAUDE.md`:**

  ```
  @node_modules/@logicplanes/taso/AGENTS.md
  ```

- **`AGENTS.md`:**

  ```
  Before writing interface code, read node_modules/@logicplanes/taso/AGENTS.md and follow it.
  ```

## Was Taso ist und was nicht

Taso enthält die einzelnen Teile, die jede App braucht: einen Button, ein Feld, ein Menü, einen Dialog, eine Tabelle, ein Diagramm. Es enthält keine Seitenlayouts, keine fertigen Ansichten und nichts, das ein Produkt kennt. Was nur die eigene App braucht, etwa ihr Rahmen, ihre Einstellungsseite oder die Namen ihrer Dinge, entsteht in der App aus diesen Teilen.

## Grundlagen

Das Designsystem hinter den Komponenten, in `node_modules/@logicplanes/taso/foundations/`. Die Datei lesen, die zur Aufgabe passt:

| Datei                          | Lesen, wenn                                                                 |
| ------------------------------ | --------------------------------------------------------------------------- |
| `foundations/tokens.md`        | eine Klasse geschrieben wird: Es gibt nur Token-Werte                       |
| `foundations/color.md`         | eine Fläche, eine Textrolle oder eine Statusfarbe gewählt wird              |
| `foundations/typography.md`    | Text, Zahlen, IDs oder Code gesetzt werden                                  |
| `foundations/shape.md`         | ein Radius gewählt oder Flächen verschachtelt werden                        |
| `foundations/elevation.md`     | eine Linie, ein Ring oder eine erhabene Fläche gezeichnet wird              |
| `foundations/layout.md`        | etwas auf einer Seite platziert wird: ein Seitenrand, eine Kante            |
| `foundations/motion.md`        | etwas animiert oder ein Ladezustand gezeigt wird                            |
| `foundations/icons.md`         | ein Symbol platziert wird                                                   |
| `foundations/writing.md`       | eine Beschriftung, Meldung, ein leerer Zustand oder Fehler geschrieben wird |
| `foundations/accessibility.md` | etwas Interaktives gebaut wird                                              |
| `foundations/psychology.md`    | eine Ansicht geprüft wird: die 27 Wahrnehmungsregeln                        |

## Maschinenlesbar

- `node_modules/@logicplanes/taso/ai/component-registry.md`: jede Komponente mit Import, Props, Typen, Standardwerten und Varianten, aus den Typen erzeugt. Dasselbe als JSON in `ai/component-registry.json`.
- `node_modules/@logicplanes/taso/ai/component-guides.md`: für jede Komponente, wofür sie da ist, Tastatur, Barrierefreiheit, Do und Don't und der Code jedes Beispiels. Den Abschnitt einer Komponente vor ihrer ersten Verwendung lesen.
- `node_modules/@logicplanes/taso/ai/tokens.md`: jeder Token-Wert, hell und dunkel. `ai/icons.md`: das Symbolvokabular.
- [taso-ui.com/llms.txt](https://taso-ui.com/llms.txt): diese Regeln und jede Komponente als reiner Text.
- [taso-ui.com/components.json](https://taso-ui.com/components.json): die Registry online.
- Jede Komponentenseite auf taso-ui.com hat **Seite kopieren**, das sie als Markdown kopiert.

## Einrichtung

Mit Tailwind CSS v4 im Stylesheet der App:

```css
@import "tailwindcss";
@import "@logicplanes/taso/tailwind.css";
```

Ohne Tailwind `@logicplanes/taso/styles.css` einmal importieren. Dann die App einmal umschließen:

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

Auf einem Telefon (ein Finger und ein Bildschirm schmaler als 640px oder, quer gehalten, niedriger als 480px) kommen Menüs, Auswahllisten und Popover vom unteren Bildschirmrand; mit `<ThemeProvider sheetsOnPhone={false}>` bleiben sie neben ihrem Button. Was ein Telefon braucht, richtet sich nach der Variante `phone`, nie nach `max-sm:`, denn das ist auch ein kleines Fenster am Computer.

## Die Regeln

1. **Zusammensetzen, nie nachzeichnen.** Gibt es ein Teil in der Bibliothek, dieses verwenden. Was nur die eigene App braucht, in der App aus diesen Teilen und den Tokens bauen.
2. **`className` ist nur für das Layout**: Außenabstand, Breite, Rasterplatzierung, Flex. Nie Farbe, Radius, Schatten, Schrift oder Innenabstand an einer Komponente; dafür ihre Props und Varianten verwenden.
3. **Es gibt nur Token-Werte.** `bg-panel`, `text-fg-secondary`, `h-36`, `rounded-pill`. Es gibt kein `bg-blue-500`, kein `p-7`, keine beliebigen Werte, kein `dark:`.
4. **Eingabefelder in `Field` einschließen** (oder ihnen `label` geben) für Beschriftung, Hinweis und Fehler. Ein Eingabefeld ohne Beschriftung oder `aria-label` ist ein Fehler.
5. **Ein primärer Button pro Ansicht.** Alles andere ist secondary oder ghost.
6. **Keine dekorativen Karten und keine dekorativen Symbole.** Inhalt sitzt auf dem Panel; leere Zustände und Dialoge tragen Worte. Eine leere Seite oder ein leeres Sheet darf darüber klein das Symbol des Ortes zeigen (`Empty icon`), nie ein anderes; ein Abschnitt oder eine Karte sagt es in einer ruhigen Zeile (`Empty size="compact"`).
7. **Farbe nur für Daten und Status**, und ein Status hat immer ein Wort.
8. **Die Formatierer verwenden** für Geld, große Zahlen, Dauern und Daten: `useFormatters()` in Komponenten, damit sie auch auf dem Server dem nächsten `LocaleProvider` folgen; `@logicplanes/taso/format` außerhalb von React. Geld bleibt eine exakte Dezimalzeichenkette.
9. **Das Symbolvokabular verwenden**: `icons.key`, `icons.project`, nie ein Symbol, das nach Aussehen gewählt wurde.
10. **Texte folgen der Stimme**: Satzanfang groß, auf Buttons zuerst das Verb, keine Ausrufezeichen oder Emoji, Fehler, die sagen, was als Nächstes zu tun ist.
11. **Raum lassen.** Die Seite atmen lassen: Die Komponenten bringen ihre eigenen Abstände mit, also Ansichten nicht mit zusätzlichen Hüllen, Rahmen oder Überschriften füllen. Weniger Elemente, jedes klar.
12. **Eine Kante pro Seite.** Jede Fläche, vom Button bis zur Füllung eines Tabs, beginnt am 24px-Seitenrand (16px auf Telefonen), der Text in einer Fläche 12px weiter innen (`foundations/layout.md`). Nie eine Komponente mit negativem Außenabstand in den Seitenrand ziehen.

## Welche Komponente für welche Aufgabe

| Aufgabe                                        | Verwenden                                                                                                                                                                                 |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Die Navigation einer Website oder App          | `Sidebar` in einem `Sidebar.Provider`; `Sidebar.Trigger` im Kopf der Seite öffnet sie in einem kleinen Fenster                                                                            |
| Zeilen und Spalten zum Lesen und Vergleichen   | `Table` mit einem `aria-label`, Zahlen mit `align="end"`; Sortieren, Auswählen und sehr lange Listen sind Sache der App                                                                   |
| Filter über einer Tabelle oder einem Diagramm  | `Toolbar` mit `Toolbar.Search` und `Select`s; gesetzte Filter sind `Tag`s mit `onRemove` in `filters`; die Sortierung als `end`, was eine Zeile hinzufügt als `action`                    |
| Eine Wahl zwischen 2–4 Ansichten               | `Segmented`; Ansichten einer Seite und Teile einer Sache: `Tabs variant="pill"`                                                                                                           |
| Eine von vielen Optionen                       | `Select`; durchsuchbar: `Combobox`                                                                                                                                                        |
| Was man mit einer Sache tun kann               | `Menu` hinter drei Punkten, Endgültiges zuletzt mit `variant="danger"`                                                                                                                    |
| Einige Einstellungen oder ein kleines Formular | `Popover` neben seinem Button, mit `title`; die Buttons kommen in `footer`, ein Formular setzt `trapFocus`                                                                                |
| Die Bestätigung von etwas Endgültigem          | `AlertDialog`; Löschen: `tone="danger"` und `confirmText` bei etwas, das viel enthält; Verlassen ohne Speichern: `tone="leave"`                                                           |
| Ein kurzes Formular über der Seite             | `Dialog` mit `submitLabel`, `onSubmit` und `blockedReason`: Er zeichnet „Abbrechen“ und den Button und sagt, was fehlt. Einer, den man nur liest, hat keine Buttons                       |
| Mehr über eine Sache, neben der Seite          | `Sheet`                                                                                                                                                                                   |
| Ein Dialog, der jedes Mal frisch öffnet        | `DialogScope` um die Komponente, die seinen Zustand hält                                                                                                                                  |
| Mit der Tastatur überallhin                    | `CommandPalette`                                                                                                                                                                          |
| Rückmeldung nach einer Aktion                  | `toast()`, mit „Rückgängig“ bei umkehrbaren Aktionen; was gilt, solange die Seite offen ist: `Banner`                                                                                     |
| Ein Wort, ein Satz, eine Zahl                  | `Text`: `body` für Namen und Werte, `small` mit `tone="secondary"` für die Zeile darunter, `truncate` für eine Zeile; eine Überschrift ist `as="h2"` mit einer Titelgröße                 |
| Ein Wort, das eine Sache abhebt                | `Badge`, mit `hint` für den Grund; der Status, den jede Zeile hat: `Status`, `neutral`, wenn alles ist, wie es soll; eine Anzahl oder Version: `Text variant="small"`, nie ein Badge      |
| Wem etwas gehört oder wer es war               | `Avatar`: Menschen rund, alles andere eckig; `decorative` neben dem Namen                                                                                                                 |
| Etwas zum Drücken, Umschalten oder Entfernen   | `Tag`: ein Ring, wo es auf Druck antwortet (`onClick`, `pressed`, `onRemove`), eine Füllung, wo es nur dasteht; `hint` für den Grund                                                      |
| Die Angaben zu einer Sache                     | `KeyValue`                                                                                                                                                                                |
| Ein Name oder Befehl in einem Satz             | `Code`; eine Meldung mit `Backticks`: `CodeText`. Ein Wert allein, in einer Liste oder Tabelle: `Text mono`; zum Kopieren: `CopyButton`, `CodeBlock`                                      |
| Worte, die irgendwohin führen                  | `Link`: im Satz, wie er ist, auf einer eigenen Zeile `action`, ein Name in einer Liste oder Tabelle `standalone`, in einer Fußzeile `quiet`; eine Aktion im Satz: `Button variant="link"` |
| Eine Taste zum Drücken                         | `shortcut` des Buttons, Menüeintrags oder Tooltips, zu dem sie gehört; sonst `Kbd` mit `keys`                                                                                             |
| Inhalt, der noch lädt                          | `Skeleton` in der Form dessen, was kommt, mit `text`, wo die Worte bekannt sind; Diagramme zeichnen ihr eigenes mit `loading`                                                             |
| Etwas läuft, das Ergebnis ist offen            | `Loader` mit einem `label`; allein auf einer Seite oder Fläche `size="lg"` mit `hideLabel`. Button, Feld und Banner zeigen es selbst mit `loading`                                        |
| Wie viel von einem Limit verbraucht ist        | `Meter`                                                                                                                                                                                   |
| Noch nichts zu zeigen                          | `Empty` mit einer Aktion; in einem Abschnitt oder einer Karte eine Zeile, `size="compact"`, die Aktion auf der Zeile der Überschrift                                                      |

## Eine Ansicht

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
