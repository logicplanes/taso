import { Badge, Meter, Progress } from "@logicplanes/taso";
import { StateSection } from "~/lib/states";

export const meta = {
  title: "Meter",
  description: "Shows how much of a budget or limit is used, and warns by its color before it runs out.",
  group: "Charts and numbers",
  entry: "meter",
  import: "Meter, Progress",
  a11y: [
    "role=meter with the value as text (“$32.10 of $50.00”), then “near the limit” or “limit reached”.",
    "The color never stands alone: the figure is always beside the bar, and a limit that is reached says so.",
    "Where the alerts are is a description for screen readers and a tooltip for a pointer.",
  ],
  instead: [
    { when: "The parts of a whole, such as the services of a month", use: "share-bar" },
    { when: "Who or what used the most", use: "bar-chart" },
    { when: "How the use went, day by day", use: "timeseries-chart" },
    { when: "A short wait for something small", use: "loader" },
  ],
};
export const examples = [{ id: "limits", title: "A project's limits", fn: "Limits" }];
export function Limits() {
  return (
    <div className="flex w-480 max-w-full flex-col gap-24">
      <Meter label="Spend budget" value={54.85 / 90} valueLabel="$54.85 of $90.00" thresholds={[0.5, 0.8]} caption="Per month · Resets in 5 days" />
      <Meter label="Storage" value={17.2 / 20} valueLabel="17.2 GB of 20 GB" thresholds={[0.5, 0.8]} caption="Old files are removed after 90 days" />
      <Meter label="Request rate" value={12 / 60} valueLabel="12 of 60" caption="Per minute · Over the last minute" />
    </div>
  );
}

export const kinds = [
  { name: "A label and its value", says: "for any quota", fn: "Budget" },
  { name: "A limit", says: "with its window, what happens at its end and when it starts anew", fn: "Limit" },
  { name: "A plain share", says: "for what can't run out", fn: "Share" },
  { name: "Progress", says: "for work that is under way", fn: "Work" },
];
export const conditions = [
  { name: "Nothing used", fn: "Nothing" },
  { name: "From 80%", fn: "Near" },
  { name: "Reached", fn: "Refused" },
  { name: "Progress of unknown length", fn: "Unknown" },
  { name: "Too long", fn: "TooLong" },
];
export function Budget() {
  return (
    <Meter className="w-full max-w-320" label="Monthly budget" value={0.642} valueLabel="$32.10 of $50.00" thresholds={[0.8]} caption="Resets in 12 days" />
  );
}
export function Limit() {
  return (
    <Meter
      className="w-full max-w-320"
      label="Spend budget"
      value={12.4 / 90}
      valueLabel="$12.40 of $90.00"
      thresholds={[0.5, 0.8]}
      caption="Per month · Resets in 5 days"
    />
  );
}
export function Share() {
  return <Meter className="w-full max-w-320" tone="neutral" label="Tools turned on" value={0.75} valueLabel="9 of 12" />;
}
export function Work() {
  return <Progress className="max-w-320" label="Calls" value={0.75} valueLabel="3 of 4" />;
}
export function Nothing() {
  return <Meter className="w-full max-w-320" label="Monthly budget" value={0} valueLabel="$0.00 of $50.00" thresholds={[0.5, 0.8]} />;
}
export function Near() {
  return <Meter className="w-full max-w-320" label="Monthly budget" value={0.86} valueLabel="$43.00 of $50.00" thresholds={[0.5, 0.8]} />;
}
export function Refused() {
  return <Meter className="w-full max-w-320" label="Spend budget" value={6.42 / 5} valueLabel="$6.42 of $5.00" caption="Old files are removed after 90 days" />;
}
export function Unknown() {
  return <Progress className="max-w-320" label="Exporting the request log" />;
}
export function TooLong() {
  return (
    <Meter
      className="w-full max-w-320"
      label="Checkout assistant production worker in eu-west"
      value={1200 / 5000}
      valueLabel="$1,200.00 of $5,000.00"
      caption="Per month · Resets in 19 days"
    />
  );
}
export function States() {
  return (
    <>
      <StateSection title="Levels: empty, a trace, under, at 80%, over, over with alerts only, not known, neutral">
        <div className="flex w-400 flex-col gap-24">
          <Meter label="Requests per minute" value={0} valueLabel="0 of 600" thresholds={[0.8]} />
          <Meter label="Monthly budget" value={0.003} valueLabel="$0.12 of $40.00" thresholds={[0.5, 0.8]} />
          <Meter label="Requests per minute" value={0.31} valueLabel="186 of 600" thresholds={[0.8]} />
          <Meter label="Requests per minute" value={0.8} valueLabel="480 of 600" thresholds={[0.8]} caption="Alert sent at 80%" />
          <Meter label="Emails per day" value={1.04} valueLabel="10,400 of 10,000" thresholds={[0.8]} caption="The rest waits until midnight" />
          <Meter label="Emails per day" value={1.04} valueLabel="10,400 of 10,000" thresholds={[0.8]} hard={false} caption="Only alerts" />
          <Meter label="Emails per day" value={Number.NaN} valueLabel="–" />
          <Meter label="Storage" tone="neutral" value={0.42} valueLabel="4.2 GB of 10 GB" />
        </div>
      </StateSection>
      <StateSection title="In a card, with leading content and a long label">
        <div className="flex w-400 flex-col gap-24 rounded-group bg-raised p-20 shadow-xs">
          <Meter
            label="Emails per day for the storefront and the checkout, in production"
            leading={<Badge>Key</Badge>}
            value={0.64}
            valueLabel="6,400 of 10,000"
            thresholds={[0.5, 0.8]}
          />
          <Limits />
        </div>
      </StateSection>
      <StateSection title="Progress">
        <div className="flex w-400 flex-col gap-24">
          <Progress label="Calls" value={0.75} valueLabel="3 of 4" />
          <Progress aria-label="Export" value={0.38} />
          <Progress aria-label="Loading logs" />
        </div>
      </StateSection>
    </>
  );
}
