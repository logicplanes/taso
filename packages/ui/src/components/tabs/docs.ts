import type { ComponentDocs } from "../../component-docs.js";

export const docs = {
  Tabs: {
    description:
      "Leads between the views of a page or the parts of one thing, filled (`pill`) in an app. A `Tabs.Tab` takes an `icon`, a `count` where it opens a list of its own, and `disabled` with a `disabledReason`; one somebody may never open is better left out, and one tab alone needs no row. A row without room scrolls, and the chosen tab stays in view.",
    props: {
      children: "The tab list and the panels.",
      defaultValue: "The selected tab on first render.",
      onValueChange: "Called with the selected tab.",
      value: "The selected tab, when you control it.",
      variant: "`pill`, filled, is for every choice between views or parts in an app; `underline` stands on a rule over its content.",
    },
  },
} satisfies ComponentDocs;
