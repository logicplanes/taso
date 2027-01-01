import { Link, Table } from "@logicplanes/taso";
import { StateSection } from "~/lib/states";

export const meta = {
  title: "Table",
  description: "A few things side by side that are only read: what a plan costs, what a setting does, which files are kept.",
  group: "Rows and tables",
  entry: "table",
  import: "Table",
  keyboard: [
    ["Tab", "Reaches a table wider than its place, and only such a table"],
    ["Left Right", "Scrolls it sideways"],
  ],
  a11y: [
    "It is a plain HTML table, so a screen reader says each cell with its column's heading.",
    "Give it an aria-label or stand it under a heading, so people know which table they are in.",
  ],
  instead: [
    { when: "The facts about one thing, each with its name", use: "key-value" },
    { when: "The facts about one thing", use: "key-value" },
    { when: "Who or what used the most", use: "bar-chart" },
  ],
};
export const examples = [{ id: "prices", title: "Prices", fn: "Prices" }];
export const kinds = [
  { name: "Sentences", says: "that wrap beside a short name", fn: "Notes", wide: true },
  { name: "Five columns or more", says: "stand closer together by themselves", fn: "Reference", wide: true },
  { name: "A state", says: "as a word in its color", fn: "Tones", wide: true },
];
export const conditions = [{ name: "Wider than its place: it scrolls sideways", fn: "Narrow" }];
const plans = [
  { name: "Starter", projects: "3", storage: "10 GB", price: "$0" },
  { name: "Team", projects: "20", storage: "200 GB", price: "$24" },
  { name: "Business", projects: "Any number", storage: "2 TB", price: "$96" },
];
export function Prices() {
  return (
    <div className="w-640 max-w-full">
      <Table aria-label="Plans">
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Plan</Table.HeaderCell>
            <Table.HeaderCell>Projects</Table.HeaderCell>
            <Table.HeaderCell align="end">Storage</Table.HeaderCell>
            <Table.HeaderCell align="end">A month</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {plans.map((plan) => (
            <Table.Row key={plan.name}>
              <Table.Cell>{plan.name}</Table.Cell>
              <Table.Cell>{plan.projects}</Table.Cell>
              <Table.Cell align="end">{plan.storage}</Table.Cell>
              <Table.Cell align="end">{plan.price}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </div>
  );
}
const limits = [
  {
    key: "checkout-web",
    limit: "600 requests a minute",
    note: "Requests over the limit get a 429 with the seconds to wait.",
    href: "https://docs.northwind.example/limits-and-budgets",
    link: "How limits and budgets work",
  },
  {
    key: "ci-runner",
    limit: "$50.00 a month",
    note: "The key stops at its budget until the month resets or an owner raises it.",
    href: "https://docs.northwind.example/api-keys",
    link: "Raise a key's budget",
  },
  {
    key: "checkout-worker",
    limit: "None",
    note: "Uses the project's limits.",
    href: "https://docs.northwind.example/limits-and-budgets",
    link: "Project limits",
  },
] as const;
export function Notes() {
  return (
    <Table aria-label="Limits of the keys">
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Key</Table.HeaderCell>
          <Table.HeaderCell>Limit</Table.HeaderCell>
          <Table.HeaderCell>Note</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {limits.map((l) => (
          <Table.Row key={l.key}>
            <Table.Cell className="whitespace-nowrap">{l.key}</Table.Cell>
            <Table.Cell className="min-w-120">{l.limit}</Table.Cell>
            <Table.Cell className="min-w-200">
              {l.note} <Link href={l.href}>{l.link}</Link>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
const settings = [
  {
    variable: "NORTHWIND_LISTEN",
    key: "listen",
    type: "text",
    default: "0.0.0.0:8080",
    does: "The address of the app and its health checks.",
  },
  {
    variable: "NORTHWIND_METRICS_LISTEN",
    key: "metrics_listen",
    type: "text",
    default: "127.0.0.1:9100",
    does: "The address of the Prometheus metrics. Never forward it publicly.",
  },
  { variable: "NORTHWIND_TRUSTED_PROXIES", key: "trusted_proxies", type: "list", default: "none", does: "Networks whose X-Forwarded-For the server believes." },
] as const;
export function Reference() {
  return (
    <Table aria-label="Settings of the server">
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Variable</Table.HeaderCell>
          <Table.HeaderCell>TOML key</Table.HeaderCell>
          <Table.HeaderCell>Type</Table.HeaderCell>
          <Table.HeaderCell>Default</Table.HeaderCell>
          <Table.HeaderCell>What it does</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {settings.map((s) => (
          <Table.Row key={s.variable}>
            <Table.Cell className="mono text-small">{s.variable}</Table.Cell>
            <Table.Cell className="mono text-small">{s.key}</Table.Cell>
            <Table.Cell>{s.type}</Table.Cell>
            <Table.Cell className="mono text-small whitespace-nowrap">{s.default}</Table.Cell>
            <Table.Cell className="min-w-140">{s.does}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
const regions = [
  { name: "Europe", state: "Reachable", tone: undefined, latency: "412 ms" },
  { name: "North America", state: "Slower than usual", tone: "warning", latency: "2.1 s" },
  { name: "Asia Pacific", state: "Unreachable", tone: "danger", latency: "–" },
] as const;
export function Tones() {
  return (
    <Table aria-label="Regions">
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>Region</Table.HeaderCell>
          <Table.HeaderCell>State</Table.HeaderCell>
          <Table.HeaderCell align="end">Median latency</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {regions.map((p) => (
          <Table.Row key={p.name}>
            <Table.Cell>{p.name}</Table.Cell>
            <Table.Cell tone={p.tone}>{p.state}</Table.Cell>
            <Table.Cell align="end">{p.latency}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
export function Narrow() {
  return (
    <div className="w-280">
      <Prices />
    </div>
  );
}
export function States() {
  return (
    <>
      <StateSection title="Table">
        <Prices />
      </StateSection>
      <StateSection title="Tones">
        <Tones />
      </StateSection>
      <StateSection title="Wrapping">
        <div className="w-560">
          <Notes />
        </div>
      </StateSection>
      <StateSection title="Five columns">
        <div className="w-640">
          <Reference />
        </div>
      </StateSection>
      <StateSection title="At 280px: it scrolls sideways in its own box, under a fade">
        <Narrow />
      </StateSection>
    </>
  );
}
