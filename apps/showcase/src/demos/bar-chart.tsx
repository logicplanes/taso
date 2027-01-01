import { BarChart } from "@logicplanes/taso";
import { useLocale, useFormatters } from "@logicplanes/taso/i18n";
import { AsTable, Labelled } from "~/lib/chart-states";
import { StateSection } from "~/lib/states";

const iso = (d: Date) => d.toISOString().slice(0, 10);
const dayIso = Array.from({ length: 7 }, (_, i) => iso(new Date(Date.UTC(2026, 11, 6 + i))));

export const meta = {
  title: "BarChart",
  description: "Holds separate amounts against each other: the requests of every hour, the orders of every day, the spend of every key.",
  group: "Charts and numbers",
  entry: "charts",
  import: "BarChart",
  keyboard: [
    ["Tab", "Moves to the plot and highlights the newest day (a ranking's first row)"],
    ["← →", "Moves the highlight and tooltip a category at a time (↑ ↓ in a ranking)"],
    ["Home End", "Jumps to the first or last category"],
    ["Escape", "Hides the highlight"],
  ],
  a11y: [
    "A hidden data table carries every value; “View as table” shows it.",
    "The category under the pointer or the arrow keys stands on a quiet fill with its tooltip, also where there is nothing to show; its values are announced politely.",
    "Legend pills toggle series and are buttons with aria-pressed.",
  ],
  instead: [
    { when: "The course of something, where one point leads to the next", use: "timeseries-chart" },
    { when: "Exact figures to look up, each with its name", use: "table" },
    { when: "How one total divides", use: "share-bar" },
    { when: "Only the course, beside a figure or in a row", use: "sparkline" },
  ],
};
const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthDays = Array.from({ length: 15 }, (_, i) => iso(new Date(Date.UTC(2025, 7 + i, 1))));
const weekDays = Array.from({ length: 53 }, (_, i) => iso(new Date(Date.UTC(2025, 9, 13 + i * 7))));
function useAxes() {
  const locale = useLocale();
  const write = (options: Intl.DateTimeFormatOptions) => {
    const f = new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
    return (day: string) => f.format(new Date(`${day}T00:00:00Z`));
  };
  const en = locale === "en";
  const parts = (day: string) => ({ year: day.slice(0, 4), month: Number(day.slice(5, 7)) - 1, day: Number(day.slice(8)) });
  const monthYear = write({ month: "short", year: "numeric" });
  const month = write({ month: "short" });
  const year = write({ year: "numeric" });
  const dayMonth = write({ day: "numeric", month: "short" });
  return {
    days: dayIso.map((d) => dayMonth(d)),
    months: monthDays.map((d) => (en ? `${MONTH[parts(d).month]} ${parts(d).year}` : monthYear(d))),
    monthAxis: monthDays.map((d) => (parts(d).month === 0 ? (en ? parts(d).year : year(d)) : en ? MONTH[parts(d).month]! : month(d))),
    weeks: weekDays.map((d) => (en ? `Week of ${parts(d).day} ${MONTH[parts(d).month]}` : dayMonth(d))),
    weekAxis: weekDays.map((d) => (en ? `${parts(d).day} ${MONTH[parts(d).month]}` : dayMonth(d))),
  };
}

export const examples = [{ id: "requests", title: "Requests by the hour", fn: "Requests", minHeight: 300 }];
const hour = (i: number) => `${String((i + 11) % 24).padStart(2, "0")}:00`;
const hours = Array.from({ length: 24 }, (_, i) => `${hour(i)} – ${hour(i + 1)}`);
const hourLabels = hours.map((_, i) => hour(i));
const passed = [84, 118, 126, 102, 131, 143, 121, 96, 74, 52, 31, 18, 9, 6, 4, 0, 3, 11, 38, 67, 92, 108, 127, 46];
const broken = [0, 0, 3, 0, 0, 14, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1];
export function Requests() {
  return (
    <div className="w-full">
      <BarChart
        aria-label="Requests by the hour"
        layout="stacked"
        height={200}
        categories={hours}
        axisLabels={hourLabels}
        series={[
          { id: "ok", label: "Succeeded", color: "var(--k-viz-1)", values: passed },
          { id: "failed", label: "Failed", color: "var(--k-danger)", values: broken },
        ]}
        partial={{ ongoing: true }}
      />
    </div>
  );
}

export const kinds = [
  { name: "Across", says: "for names too long to stand under a bar", fn: "Across", wide: true },
  { name: "Values inside", says: "where there is little width, as on a phone", fn: "Inside" },
];
export const conditions = [
  { name: "Every value zero", fn: "Zero" },
  { name: "Below zero", fn: "Below" },
  { name: "A single bar", fn: "One" },
  { name: "Nothing in the period", fn: "Nothing" },
  { name: "Loading", fn: "Loading" },
  { name: "Failed", fn: "Failed" },
];
const spendByKey = [{ id: "spend", label: "Spend", color: "var(--k-viz-1)", values: [84.2, 51.9, 12.4, 3.1] }];
const keys = ["checkout-web", "checkout-worker", "ci-runner", "staging"];
export function Across() {
  const spend = useSpend();
  return (
    <div className="w-full">
      <BarChart aria-label="Spend by key" layout="horizontal" height={160} categories={keys} series={spendByKey} formatValue={spend} />
    </div>
  );
}
const small = { height: 140 } as const;
const REQUESTS = { id: "requests", label: "Requests", color: "var(--k-viz-1)" };
const requests = [{ ...REQUESTS, values: [3302, 3118, 3307, 3266, 3140, 2921, 1204] }];
export function Inside() {
  const { days } = useAxes();
  return (
    <div className="w-320 max-w-full">
      <BarChart aria-label="Requests per day, values inside" axis="inside" categories={days} series={requests} {...small} />
    </div>
  );
}
export function Zero() {
  const { days } = useAxes();
  return (
    <div className="w-320 max-w-full">
      <BarChart aria-label="Failed requests per day, none" categories={days} series={zeros} {...small} />
    </div>
  );
}
export function Below() {
  const spend = useSpend();
  const { days } = useAxes();
  return (
    <div className="w-320 max-w-full">
      <BarChart aria-label="Change of the credit per day" categories={days} series={net} formatValue={spend} {...small} />
    </div>
  );
}
export function One() {
  const { days } = useAxes();
  return (
    <div className="w-320 max-w-full">
      <BarChart aria-label="Requests on one day" categories={days.slice(-1)} series={[{ ...REQUESTS, values: [4812] }]} {...small} />
    </div>
  );
}
export function Nothing() {
  const { days } = useAxes();
  return (
    <div className="w-320 max-w-full">
      <BarChart aria-label="Requests per day, none" categories={days} series={[{ ...REQUESTS, values: days.map(() => NaN) }]} {...small} />
    </div>
  );
}
export function Loading() {
  return (
    <div className="w-320 max-w-full">
      <BarChart aria-label="Requests per day, loading" categories={[]} series={[]} loading {...small} />
    </div>
  );
}
export function Failed() {
  const { days } = useAxes();
  return (
    <div className="w-320 max-w-full">
      <BarChart aria-label="Requests per day, failed" categories={days} series={requests} error onRetry={() => undefined} {...small} />
    </div>
  );
}
const net = [{ id: "credits", label: "Credit balance change", color: "var(--k-viz-1)", values: [12.4, 8.1, -3, -6.5, 4.2, 9.8, 2.1] }];
const zeros = [{ id: "requests", label: "Requests", values: dayIso.map(() => 0) }];
function useSpend() {
  const { formatUSD } = useFormatters();
  return (v: number) => formatUSD(v.toFixed(2));
}
const long = (i: number) => Math.round(42_000 + i * 2_900 + 9_000 * Math.sin(i * 1.7));
const monthly = [{ ...REQUESTS, values: monthDays.map((_, i) => long(i)) }];
const weekly = [{ ...REQUESTS, values: weekDays.map((_, i) => Math.round(long(i / 3.5) / 4)) }];
const byRegion = [
  { id: "eu", label: "Europe", color: "var(--k-viz-1)", values: [1820, 1744, 1901, 1868, 1790, 1655, 702] },
  { id: "us", label: "North America", color: "var(--k-viz-2)", values: [1034, 968, 987, 1002, 951, 894, 361] },
  { id: "ap", label: "Asia Pacific", color: "var(--k-viz-3)", values: [448, 406, 419, 396, 399, 372, 141] },
];
export function States() {
  const spend = useSpend();
  const { days, months, monthAxis, weeks, weekAxis } = useAxes();
  return (
    <>
      <StateSection title="Highlighted: a quiet fill and the tooltip, as on hover or with the arrow keys">
        <div className="flex w-640 flex-col gap-40">
          <BarChart aria-label="Requests by region per day, a day highlighted" categories={days} series={byRegion} layout="stacked" highlight={4} />
          <BarChart aria-label="Requests in two regions per day, a day highlighted" categories={days} series={byRegion.slice(0, 2)} highlight={2} />
          <BarChart
            aria-label="Spend by key, a key highlighted"
            layout="horizontal"
            height={200}
            categories={keys}
            series={spendByKey}
            formatValue={spend}
            highlight={1}
          />
        </div>
      </StateSection>
      <StateSection title="Edge cases: negative, zero, one category, empty, loading and error">
        <div className="grid w-640 grid-cols-2 gap-x-24 gap-y-40">
          <Labelled title="Negative values">
            <BarChart aria-label="Credit balance change per day" categories={days} series={net} formatValue={spend} height={200} />
          </Labelled>
          <Labelled title="Every value zero">
            <BarChart aria-label="Requests per day, all zero" categories={days} series={zeros} height={200} />
          </Labelled>
          <Labelled title="One category">
            <BarChart aria-label="Requests today" categories={days.slice(-1)} series={[{ ...REQUESTS, values: [4812] }]} height={200} />
          </Labelled>
          <Labelled title="No data">
            <BarChart aria-label="Requests per day, no data" categories={[]} series={[]} height={200} />
          </Labelled>
          <Labelled title="Loading, data on screen">
            <BarChart aria-label="Requests per day, refreshing" categories={days} series={requests} height={200} loading />
          </Labelled>
          <Labelled title="Loading, nothing yet">
            <BarChart aria-label="Requests per day, first load" categories={[]} series={[]} height={200} loading />
          </Labelled>
          <Labelled title="Error with Try again">
            <BarChart aria-label="Requests per day, failed with a retry" categories={days} series={requests} height={200} error onRetry={() => undefined} />
          </Labelled>
          <Labelled title="Error without a retry">
            <BarChart aria-label="Requests per day, failed, no retry" categories={days} series={requests} height={200} error />
          </Labelled>
        </div>
      </StateSection>
      <StateSection title="Partial periods: today still counting, the first week cut short">
        <div className="flex w-640 flex-col gap-40">
          <BarChart aria-label="Requests by region per day, today so far" categories={days} series={byRegion} layout="stacked" partial={{ ongoing: true }} />
          <BarChart
            aria-label="Requests in two regions per day, first and last partial"
            categories={days}
            series={byRegion.slice(0, 2)}
            partial={{ first: true, last: true }}
          />
        </div>
      </StateSection>
      <StateSection title="Long names, two series across, huge values, and 320px">
        <div className="grid w-640 grid-cols-2 gap-x-24 gap-y-40">
          <Labelled title="Long names, 320px">
            <div className="w-320">
              <BarChart
                aria-label="Spend by key, long names"
                layout="horizontal"
                height={200}
                categories={["checkout-web-production-europe-west", "ci-runner", "Datenschutzbeauftragte", "staging"]}
                series={spendByKey}
                formatValue={spend}
              />
            </div>
          </Labelled>
          <Labelled title="Two series across">
            <BarChart
              aria-label="Requests in two regions by key"
              layout="horizontal"
              height={240}
              categories={keys.slice(0, 3)}
              series={byRegion.slice(0, 2).map((s) => ({ ...s, values: s.values.slice(0, 3) }))}
            />
          </Labelled>
          <Labelled title="Huge values, default format">
            <BarChart
              aria-label="Requests per day, lifetime totals"
              categories={days}
              series={[{ ...REQUESTS, values: days.map((_, i) => (i + 1) * 410_000_000_000) }]}
              height={200}
            />
          </Labelled>
          <Labelled title="320px, stacked with a legend">
            <div className="w-320">
              <BarChart aria-label="Requests by region per day, 320px" categories={days} series={byRegion} layout="stacked" height={200} />
            </div>
          </Labelled>
        </div>
      </StateSection>
      <StateSection title="As a table: the same height as the chart, scrolling inside">
        <div className="w-640">
          <AsTable>
            <BarChart aria-label="Requests per month, as a table" categories={months} axisLabels={monthAxis} dates={monthDays} series={monthly} />
          </AsTable>
        </div>
      </StateSection>
      <StateSection title="Axis labels thinned evenly, keeping where a year begins and the newest bar">
        <div className="flex flex-col gap-40">
          <div className="w-640">
            <BarChart aria-label="Requests per month, 640px" categories={months} axisLabels={monthAxis} dates={monthDays} series={monthly} />
          </div>
          <div className="w-360">
            <BarChart aria-label="Requests per month, 360px" categories={months} axisLabels={monthAxis} dates={monthDays} series={monthly} />
          </div>
          <div className="w-640">
            <BarChart aria-label="Requests per week, 640px" categories={weeks} axisLabels={weekAxis} dates={weekDays} series={weekly} />
          </div>
          <div className="w-360">
            <BarChart aria-label="Requests per week, 360px" categories={weeks} axisLabels={weekAxis} dates={weekDays} series={weekly} />
          </div>
        </div>
      </StateSection>
    </>
  );
}
