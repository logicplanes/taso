import { Sankey } from "@logicplanes/taso";
import { StateSection } from "~/lib/states";
import { AsTable, Labelled } from "~/lib/chart-states";

const nodes = [
  { id: "checkout-web", label: "checkout-web" },
  { id: "checkout-worker", label: "checkout-worker" },
  { id: "ci-runner", label: "ci-runner" },
  { id: "storefront", label: "Storefront" },
  { id: "payments", label: "Payments" },
  { id: "search", label: "Search" },
  { id: "eu", label: "Europe" },
  { id: "us", label: "North America" },
];
const links = [
  { source: "checkout-web", target: "storefront", value: 4200 },
  { source: "checkout-web", target: "payments", value: 2100 },
  { source: "checkout-worker", target: "search", value: 3600 },
  { source: "checkout-worker", target: "payments", value: 900 },
  { source: "ci-runner", target: "search", value: 700 },
  { source: "storefront", target: "eu", value: 4200 },
  { source: "search", target: "eu", value: 4300 },
  { source: "payments", target: "us", value: 3000 },
];

export const meta = {
  title: "Sankey",
  description: "Shows what goes where: which key's requests reach which service, and which region answers them.",
  group: "Charts and numbers",
  entry: "charts",
  import: "Sankey",
  keyboard: [
    ["Tab", "Moves to the diagram and brings out the first name's paths"],
    ["← →", "Moves from name to name and brings out its paths"],
    ["Home End", "Jumps to the first or last name"],
    ["Escape", "Shows all paths again"],
  ],
  a11y: [
    "A hidden data table carries every flow with its value; “View as table” shows it.",
    "The diagram is one tab stop, and the name the arrow keys reach is announced politely with its value.",
  ],
  instead: [
    { when: "How the amounts change from day to day", use: "bar-chart" },
    { when: "Only how the requests divide among regions", use: "share-bar" },
  ],
};
export const examples = [{ id: "routes", title: "Routes", fn: "Routes", minHeight: 380 }];
export function Routes() {
  return (
    <div className="w-full">
      <Sankey aria-label="Requests from keys to services to regions" nodes={nodes} links={links} />
    </div>
  );
}

export const kinds = [
  { name: "Two sides", says: "for what uses what", fn: "TwoSides", wide: true },
  { name: "In several steps", says: "for a way with something in between", fn: "Steps", wide: true },
];
export const conditions = [
  { name: "Loading", fn: "Loading" },
  { name: "Nothing in the period", fn: "Nothing" },
  { name: "Couldn't load", fn: "Failed" },
  { name: "Little room", fn: "LittleRoom", wide: true },
];
export function TwoSides() {
  return (
    <div className="w-full">
      <Sankey aria-label="Requests from keys to services" nodes={nodes} links={links.slice(0, 5)} height={220} />
    </div>
  );
}
export function Steps() {
  return (
    <div className="w-full">
      <Sankey aria-label="Requests from keys to services to regions" nodes={nodes} links={links} height={260} />
    </div>
  );
}
export function Loading() {
  return <Sankey aria-label="Requests from keys to services" nodes={[]} links={[]} height={200} loading />;
}
export function Nothing() {
  return <Sankey aria-label="Requests from keys to services" nodes={nodes} links={[]} height={200} emptyText="No requests in this period" />;
}
export function Failed() {
  return <Sankey aria-label="Requests from keys to services" nodes={nodes} links={links} height={200} error onRetry={() => undefined} />;
}
export function LittleRoom() {
  return (
    <div className="w-280">
      <Sankey aria-label="Requests from keys to services to regions" nodes={nodes} links={links} height={280} />
    </div>
  );
}
export function States() {
  return (
    <>
      <StateSection title="Routes">
        <div className="w-640">
          <Routes />
        </div>
      </StateSection>
      <StateSection title="Narrow: values drop, then names shorten with the full name on hover">
        <div className="flex flex-col gap-40">
          <div className="w-400">
            <Sankey aria-label="Requests from keys to services to regions, 400px" nodes={nodes} links={links} height={280} />
          </div>
          <div className="w-280">
            <Sankey aria-label="Requests from keys to services to regions, 280px" nodes={nodes} links={links} height={280} />
          </div>
        </div>
      </StateSection>
      <StateSection title="Empty, loading, error">
        <div className="grid w-640 grid-cols-2 gap-x-24 gap-y-40">
          <Labelled title="No requests">
            <Sankey aria-label="Requests, none" nodes={nodes} links={[]} height={200} />
          </Labelled>
          <Labelled title="Loading">
            <Sankey aria-label="Requests, loading" nodes={[]} links={[]} height={200} loading />
          </Labelled>
          <Labelled title="Error">
            <Sankey aria-label="Requests, failed" nodes={nodes} links={links} height={200} error onRetry={() => undefined} />
          </Labelled>
          <Labelled title="As a table">
            <AsTable>
              <Sankey aria-label="Requests, as a table" nodes={nodes} links={links} height={200} />
            </AsTable>
          </Labelled>
        </div>
      </StateSection>
    </>
  );
}
