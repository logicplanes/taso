import { ShareBar, SWATCHES } from "@logicplanes/taso";
import { useFormatters } from "@logicplanes/taso/i18n";
import { StateSection } from "~/lib/states";

export const meta = {
  title: "ShareBar",
  description: "Shows how a whole divides: which project costs which part of the month, where the requests come from.",
  group: "Charts and numbers",
  entry: "charts",
  import: "ShareBar",
  keyboard: [["Left Right", "Moves from part to part"]],
  a11y: [
    "One picture for screen readers, whose name says every part with its value and its share.",
    "The color never stands alone: the legend names each part, and pointing at one brings it out in both.",
  ],
  instead: [
    { when: "More than about six parts", use: "table" },
    { when: "How much of a budget or limit is used", use: "meter" },
    { when: "How the parts change from day to day", use: "bar-chart" },
  ],
};
export const examples = [{ id: "bare", title: "Without a legend, where the words beside it name the parts", fn: "Bare" }];

function useMoney() {
  const { formatUSD } = useFormatters();
  return (v: number) => formatUSD(v.toFixed(2));
}
const PROJECTS = [
  { id: "tools", label: "Internal tools", value: 109.45, color: SWATCHES[3] },
  { id: "checkout", label: "Checkout assistant", value: 54.85, color: SWATCHES[0] },
  { id: "others", label: "Others", value: 5.16, color: "var(--k-text-tertiary)" },
];
export function Bare() {
  return (
    <div className="flex w-400 max-w-full flex-col gap-8">
      <p className="text-small text-fg-secondary">3 of 4 deliveries arrived, 1 failed</p>
      <ShareBar
        aria-label="Deliveries"
        legend={false}
        slices={[
          { id: "arrived", label: "Arrived", value: 3, color: "var(--k-success)" },
          { id: "failed", label: "Failed", value: 1, color: "var(--k-danger)" },
        ]}
      />
    </div>
  );
}

export const kinds = [
  { name: "Rows", says: "where there is little room, or names are long", fn: "Rows" },
  { name: "Columns", says: "where all parts fit on one line; it chooses by itself", fn: "Columns", wide: true },
];
export const conditions = [
  { name: "Loading", fn: "Loading" },
  { name: "Nothing yet", fn: "Nothing" },
  { name: "One part", fn: "One" },
  { name: "A very small part", fn: "Small" },
  { name: "Too long", fn: "TooLong" },
];
const REGIONS = [
  { id: "eu", label: "Europe", value: 7420 },
  { id: "us", label: "North America", value: 5060 },
  { id: "ap", label: "Asia Pacific", value: 1310 },
];
export function Rows() {
  return (
    <div className="w-full max-w-320">
      <ShareBar aria-label="Requests by region" slices={REGIONS} />
    </div>
  );
}
export function Columns() {
  return (
    <div className="w-full max-w-560">
      <ShareBar aria-label="Requests by region" slices={REGIONS} />
    </div>
  );
}
export function Loading() {
  return (
    <div className="w-full max-w-320">
      <ShareBar aria-label="Cost by project" slices={[]} loading entries={3} />
    </div>
  );
}
export function Nothing() {
  return (
    <div className="w-full max-w-320">
      <ShareBar aria-label="Cost by project" slices={[]} />
    </div>
  );
}
export function One() {
  const money = useMoney();
  return (
    <div className="w-full max-w-320">
      <ShareBar aria-label="Cost by project" slices={PROJECTS.slice(1, 2)} formatValue={money} />
    </div>
  );
}
export function Small() {
  const money = useMoney();
  return (
    <div className="w-full max-w-320">
      <ShareBar aria-label="Cost by project" slices={[PROJECTS[0]!, { ...PROJECTS[1]!, value: 0.12 }]} formatValue={money} />
    </div>
  );
}
export function TooLong() {
  const money = useMoney();
  return (
    <div className="w-full max-w-320">
      <ShareBar
        aria-label="Cost by project"
        slices={[{ ...PROJECTS[0]!, label: "A project whose name is much longer than any column has room for", value: 1_284_503.5 }, PROJECTS[1]!]}
        formatValue={money}
      />
    </div>
  );
}

export function States() {
  return (
    <>
      <StateSection title="Three equal parts, and many parts">
        <div className="flex w-400 flex-col gap-24">
          <ShareBar
            aria-label="Requests by region"
            slices={[
              { id: "eu", label: "EU", value: 1200 },
              { id: "us", label: "US", value: 1200 },
              { id: "ap", label: "Asia Pacific", value: 1200 },
            ]}
          />
          <ShareBar
            aria-label="Requests by service"
            slices={Array.from({ length: 8 }, (_, i) => ({ id: `m${i}`, label: `Service ${i + 1}`, value: 900 >> i }))}
          />
        </div>
      </StateSection>
      <StateSection title="Billions, nothing at all, loading">
        <div className="flex w-560 flex-col gap-32">
          <ShareBar aria-label="Visits by region" slices={REGIONS.map((region) => ({ ...region, value: region.value * 10_000_000 }))} />
          <ShareBar aria-label="No visits" slices={[]} />
          <ShareBar aria-label="Visits, loading" slices={[]} loading />
          <ShareBar
            aria-label="Visits, their numbers loading"
            slices={[
              { id: "new", label: "New", value: 0 },
              { id: "returning", label: "Returning", value: 0 },
            ]}
            loading="values"
          />
        </div>
      </StateSection>
    </>
  );
}
