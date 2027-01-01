import { Button, KeyValue, Skeleton, Status } from "@logicplanes/taso";
import { StateSection } from "~/lib/states";
const userAgent = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36";
const sender = [
  { label: "Service account", value: "ci-runner" },
  { label: "Key", value: "ci-runner-prod" },
  { label: "Client IP", value: "198.51.100.17", mono: true },
  { label: "User agent", value: userAgent, copy: userAgent },
];
const stream = [
  { label: "Events", value: "134" },
  { label: "Bytes sent", value: "55.6 KB" },
  { label: "First byte sent", value: "1.1 s" },
  { label: "Keepalives", value: "0" },
];

export const meta = {
  title: "KeyValue",
  description: "The facts about one thing, each with its name: what a request was, who made a key, what a tool may do.",
  group: "Rows and tables",
  entry: "key-value",
  import: "KeyValue",
  a11y: ["It is a description list, so a screen reader says each value with its label."],
  instead: [
    { when: "Something people change here", use: "field" },
    { when: "The same facts about many things", use: "table" },
    { when: "Data as an app sent it, with its own names", use: "code-block" },
  ],
};
export const examples = [{ id: "order", title: "The facts about one key", fn: "Facts" }];
export const kinds = [
  { name: "Beside each other", says: "in a sheet, a dialog or on a page; every list there has the same edge", fn: "Beside", wide: true },
  { name: "In columns", says: "for many short facts where there is width", fn: "Columns", wide: true },
  { name: "Above each other", says: "in a column too narrow for two", fn: "Above" },
  { name: "With a button", says: "at the end of the pair it belongs to", fn: "WithAction" },
];
export const conditions = [
  { name: "Much to read", fn: "Much", wide: true },
  { name: "No value", fn: "Missing" },
  { name: "Cut to one line", fn: "Cut" },
  { name: "Loading", fn: "Loading" },
  { name: "Long labels", fn: "LongLabels" },
];
export function Beside() {
  return (
    <div className="w-full max-w-560">
      <KeyValue
        items={[
          { label: "For", value: "Ada Okafor" },
          { label: "Created", value: "30 Jul 2026 by Ada Okafor" },
          { label: "Last used", value: "4 h ago" },
        ]}
      />
    </div>
  );
}
export function Columns() {
  return (
    <div className="w-full max-w-640">
      <KeyValue layout="grid" columns={4} items={stream} />
    </div>
  );
}
export function Above() {
  return (
    <div className="w-200">
      <KeyValue layout="stacked" items={sender.slice(0, 3)} />
    </div>
  );
}
export function WithAction() {
  return (
    <div className="w-320 max-w-full">
      <KeyValue
        items={[
          {
            label: "Name",
            value: "ci-runner",
            action: (
              <Button size="xs" variant="ghost">
                Rename
              </Button>
            ),
          },
          { label: "Created", value: "31 Jul 2026" },
        ]}
      />
    </div>
  );
}
export function Much() {
  return (
    <div className="w-400 max-w-full">
      <KeyValue
        items={[
          { label: "At once", value: "Every API key of the organization stops working." },
          { label: "For 7 days", value: "Members still see everything, read-only; an owner can restore it." },
          { label: "Then", value: "Projects, keys, settings and logs are removed." },
        ]}
      />
    </div>
  );
}
export function Missing() {
  return (
    <div className="w-320 max-w-full">
      <KeyValue
        items={[
          { label: "Client", value: "Northwind" },
          { label: "Client IP", value: null },
        ]}
      />
    </div>
  );
}
export function Cut() {
  return (
    <div className="w-320 max-w-full">
      <KeyValue items={[{ label: "User agent", value: userAgent, wrap: false }]} />
    </div>
  );
}
export function Loading() {
  return (
    <div className="w-320 max-w-full">
      <Skeleton shape="fields" lines={3} announce />
    </div>
  );
}
export function LongLabels() {
  return (
    <div className="w-320 max-w-full">
      <KeyValue
        items={[
          { label: "Voraussichtliches Lieferdatum", value: "14. Oktober 2026" },
          { label: "Rechnungs- und Lieferanschrift", value: "Hafenstraße 12, Bremen" },
        ]}
      />
    </div>
  );
}
export function Facts() {
  return (
    <div className="w-full max-w-560">
      <KeyValue
        items={[
          { label: "Key", value: "nw_live_AbC1…oQiw", mono: true, copy: "nw_live_AbC1" },
          { label: "Status", value: <Status tone="success">Active</Status> },
          { label: "Owner", value: "Ada Okafor" },
          { label: "Created", value: "31 Jul 2026" },
          { label: "Last used", value: "4 min ago" },
        ]}
      />
    </div>
  );
}
export function States() {
  return (
    <>
      <StateSection title="Layouts, side by side: rows keep their height beside a taller list">
        <div className="flex gap-32">
          <div className="w-400">
            <KeyValue items={sender} />
          </div>
          <Above />
          <WithAction />
        </div>
      </StateSection>
      <StateSection title="Long and German labels, a long message, no value, a value cut to one line">
        <div className="w-560">
          <KeyValue
            items={[
              { label: "Kennung der ursprünglichen Bestellung", value: "ord_5fKq2mXw8", mono: true, copy: "ord_5fKq2mXw8" },
              { label: "Höchstbetrag pro Bestellung im Projekt", value: "64.000 €" },
              { label: "Nachricht", value: "Das Limit des Projekts ist erreicht: 600 Anfragen pro Minute. In 50 Sekunden erneut versuchen." },
              { label: "Client-IP", value: "" },
              { label: "User-Agent", value: userAgent, wrap: false },
            ]}
          />
        </div>
      </StateSection>
      <StateSection title="Columns at 560px and 320px">
        <div className="flex flex-col gap-32">
          <div className="w-560">
            <KeyValue
              layout="grid"
              items={[...stream, { label: "Message", value: "The connection to the server failed before the response was complete.", span: "row" }]}
            />
          </div>
          <div className="w-320">
            <KeyValue layout="grid" items={sender} />
          </div>
        </div>
      </StateSection>
    </>
  );
}
