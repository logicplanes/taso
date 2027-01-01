import { TableOfContents, Text } from "@logicplanes/taso";
import { StateSection, forceIn } from "~/lib/states";

export const meta = {
  title: "TableOfContents",
  description: "The headings of a long page beside its text: they show what is on it, lead there with one press and mark the part one is reading.",
  group: "Frame",
  entry: "toc",
  import: "TableOfContents",
  a11y: [
    "A navigation landmark named by its title; the heading being read has aria-current=location.",
    "Every heading is a link, 44px high with a coarse pointer.",
    "Folded, its title is a button that says whether the list is open.",
  ],
  instead: [
    { when: "The pages of a site or an app", use: "sidebar" },
    { when: "Parts of a page of which one shows at a time", use: "tabs" },
    { when: "Details that most readers can skip", use: "collapsible" },
  ],
};
export const examples = [{ id: "page", title: "Beside a page", fn: "BesideAPage" }];
export const kinds = [
  { name: "Beside the text", says: "where the page has room for it", fn: "Beside" },
  { name: "Folded under its title", says: "at the top of the page on a phone or a tablet", fn: "Folded" },
];
export const conditions = [
  { name: "Taller than the window", fn: "Tall" },
  { name: "Long headings", fn: "LongHeadings" },
];
const items = [
  { id: "add-a-limit", label: "Add a limit" },
  { id: "budgets", label: "Budgets" },
  { id: "spend", label: "Spend", depth: 1 as const },
  { id: "alerts", label: "Alerts", depth: 1 as const },
  { id: "rates", label: "Rates" },
  { id: "refused-requests", label: "Refused requests" },
];
export function BesideAPage() {
  return (
    <div className="flex w-full max-w-640 items-start gap-32">
      <div className="flex min-w-0 flex-1 flex-col gap-12">
        <Text as="h2" variant="title-sm">
          Limits
        </Text>
        <Text as="p" tone="secondary">
          A limit says how much a project may use in a day or a month. Once it is reached, requests wait or are refused, as you choose.
        </Text>
        <Text as="p" tone="secondary">
          Budgets count what is spent, rates count how often something is asked for. A project can have both.
        </Text>
      </div>
      <TableOfContents items={items} active="budgets" className="w-160 shrink-0" />
    </div>
  );
}
export function Beside() {
  return <TableOfContents items={items} active="spend" className="w-200" />;
}
export function Folded() {
  return <TableOfContents items={items} collapsible className="w-320 max-w-full" />;
}
const settings = ["Listening", "Browser apps", "Databases", "Signing keys", "Email", "Sign-in", "Legal pages", "Search engines", "Updates", "Webhooks"];
export function Tall() {
  return (
    <div className="flex h-240">
      <TableOfContents items={settings.map((label) => ({ id: label.toLowerCase().replace(" ", "-"), label }))} active="email" className="w-200" />
    </div>
  );
}
export function LongHeadings() {
  return (
    <TableOfContents
      items={[
        { id: "reads", label: "How the server reads its settings" },
        { id: "keys", label: "What happens to stored secrets when the key that protects them changes" },
        { id: "next", label: "Next steps" },
      ]}
      active="keys"
      className="w-200"
    />
  );
}
export function States() {
  return (
    <>
      <StateSection title="Hover, pressed and focus">
        <div className="flex gap-32">
          <div ref={forceIn('a[href="#budgets"]', "hover")}>
            <Beside />
          </div>
          <div ref={forceIn('a[href="#budgets"]', "pressed")}>
            <Beside />
          </div>
          <div ref={forceIn('a[href="#rates"]', "focus")}>
            <Beside />
          </div>
        </div>
      </StateSection>
      <StateSection title="The heading being read, under the pointer and with focus">
        <div className="flex gap-32">
          <div ref={forceIn('a[href="#spend"]', "hover")}>
            <Beside />
          </div>
          <div ref={forceIn('a[href="#spend"]', "focus")}>
            <Beside />
          </div>
        </div>
      </StateSection>
      <StateSection title="Long headings, and right to left">
        <div className="flex gap-32">
          <LongHeadings />
          <div dir="rtl">
            <Beside />
          </div>
        </div>
      </StateSection>
      <StateSection title="Taller than its room, and folded">
        <div className="flex gap-32">
          <Tall />
          <Folded />
        </div>
      </StateSection>
    </>
  );
}
