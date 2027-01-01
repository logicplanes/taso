import { StateSection } from "~/lib/states";
import { Sparkline, Text, Table } from "@logicplanes/taso";
import { useFormatters } from "@logicplanes/taso/i18n";

export const meta = {
  title: "Sparkline",
  description: "Shows how a figure came about, small enough to stand beside it: the last two weeks of a key, the month's spend so far.",
  group: "Charts and numbers",
  entry: "charts",
  import: "Sparkline",
  keyboard: [
    ["Tab", "Moves to a line that can be read day by day, and shows its newest day"],
    ["← →", "Moves a day at a time"],
    ["Home End", "Jumps to the first or the newest day"],
    ["Escape", "Hides the day"],
  ],
  a11y: [
    "The line is one image with a name, so say in it what it shows and over which time.",
    "With `labels` the day under the pointer, the finger or the arrow keys is announced with its value.",
    "It has no scale: the figure it belongs to always stands beside it.",
  ],
  instead: [
    { when: "Something to read values and dates from", use: "timeseries-chart" },
    { when: "Separate amounts, held against each other", use: "bar-chart" },
    { when: "How much of a budget or limit is used", use: "meter" },
  ],
};

const SO_FAR = { ongoing: true } as const;
const WEB = [1480, 1450, 2960, 1490, 1510, 1620, 1530, 1500, 1470, 1490, 1520, 1560, 1640, 610];
const WORKER = [690, 650, 640, 610, 660, 700, 590, 600, 640, 690, 660, 620, 710, 240];
const CI = [38, 46, 31, 30, 0, 0, 44, 41, 29, 52, 61, 0, 0, 22];
const total = (values: number[]) => values.reduce((sum, v) => sum + v, 0);

export const examples = [{ id: "keys", title: "Beside names and figures", fn: "Keys" }];
export const kinds = [{ name: "In a row", says: "beside a name and its figure", fn: "InARow" }];
export const conditions = [
  { name: "Today still counting", fn: "StillCounting" },
  { name: "Never used", fn: "NeverUsed" },
  { name: "The first day", fn: "FirstDay" },
  { name: "Days without a value", fn: "Gaps" },
  { name: "Always the same", fn: "Same" },
  { name: "Below zero", fn: "BelowZero" },
];
export function InARow() {
  const { formatNumber } = useFormatters();
  return (
    <div className="flex items-center gap-12">
      <Text mono variant="small">
        checkout-worker
      </Text>
      <Sparkline aria-label="Requests per day, the last 14 days" fromZero partial={SO_FAR} values={WORKER} />
      <Text tabular>{formatNumber(total(WORKER))}</Text>
    </div>
  );
}
export function StillCounting() {
  return <Sparkline aria-label="Requests per day, today still counting" fromZero partial={SO_FAR} values={WEB} />;
}
export function NeverUsed() {
  return <Sparkline aria-label="No requests in 14 days" values={CI.map(() => 0)} />;
}
export function FirstDay() {
  return <Sparkline aria-label="Requests on the first day" values={[12]} />;
}
export function Gaps() {
  return <Sparkline aria-label="Error rate per day" fromZero values={[0.02, 0.03, 0.02, NaN, NaN, 0.01, 0.02, 0.05, 0.03, NaN, 0.02, 0.01]} />;
}
export function Same() {
  return <Sparkline aria-label="The same every day" values={[5, 5, 5, 5, 5]} />;
}
export function BelowZero() {
  return <Sparkline aria-label="Change against the day before" values={[-2, 1, -1, 3, 2, -3, 4]} />;
}
const rows = [
  { name: "storefront", values: WEB },
  { name: "checkout-worker", values: WORKER },
  { name: "nightly-report", values: CI },
];
export function Keys() {
  const { formatNumber } = useFormatters();
  return (
    <div className="w-480 max-w-full">
      <Table aria-label="Keys">
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Key</Table.HeaderCell>
            <Table.HeaderCell>Last 14 days</Table.HeaderCell>
            <Table.HeaderCell align="end">Requests</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {rows.map(({ name, values }) => (
            <Table.Row key={name}>
              <Table.Cell>{name}</Table.Cell>
              <Table.Cell>
                <Sparkline aria-label={`Requests with ${name} per day, the last 14 days`} fromZero partial={SO_FAR} values={values} />
              </Table.Cell>
              <Table.Cell align="end">{formatNumber(total(values))}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </div>
  );
}
export function States() {
  return (
    <>
      <StateSection title="Counting, never used, the first day, gaps, always the same, below zero">
        <div className="flex flex-wrap items-center gap-24">
          <StillCounting />
          <NeverUsed />
          <FirstDay />
          <Gaps />
          <Same />
          <BelowZero />
        </div>
      </StateSection>
    </>
  );
}
