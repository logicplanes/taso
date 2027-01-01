import { useRef, useState } from "react";
import { Select, Text, icons, type SelectOption } from "@logicplanes/taso";
import { Matrix, StateSection } from "~/lib/states";
import { FIELD_STATES, StateGrid } from "~/lib/state-grid";

const retention: SelectOption[] = [
  { value: "7", label: "7 days" },
  { value: "30", label: "30 days" },
  { value: "90", label: "90 days" },
  { value: "365", label: "1 year" },
];
const roles: SelectOption[] = [
  { value: "owner", label: "Owner", description: "Everything, including billing and deleting the organization.", group: "Organization" },
  { value: "admin", label: "Admin", description: "Members, projects and security.", group: "Organization" },
  { value: "developer", label: "Developer", description: "Keys and logs in their projects.", group: "Project" },
  { value: "viewer", label: "Viewer", description: "Read usage and logs without content.", group: "Project" },
];

export const meta = {
  title: "Select",
  description: "One of several known answers: a role, a period, a region.",
  group: "Fields",
  entry: "select",
  import: "Select",
  keyboard: [
    ["Enter Space", "Opens"],
    ["Up Down", "Moves"],
    ["Type", "Jumps to an option"],
    ["Escape", "Closes and returns focus"],
  ],
  a11y: [
    "Takes label, description and error like Input; in a settings row or a toolbar pass aria-label.",
    "While a choice is saved, pass loading instead of disabled: the focus stays where it is.",
    "disabledReason keeps a disabled select in the tab order, so the reason can be read.",
    "A value that is cut off, and all that “+2” stands for, are its tooltip and its description.",
  ],
  instead: [
    { when: "Up to five choices that are worth seeing", use: "segmented" },
    { when: "A list one has to search", use: "combobox" },
    { when: "Something that is on or off", use: "switch" },
    { when: "A button that does something", use: "menu" },
  ],
};
export const examples = [
  { id: "retention", title: "Log retention", fn: "Retention" },
  { id: "row", title: "At the end of a row, saved at once", fn: "InARow" },
  { id: "form", title: "In a form", fn: "InAForm" },
];
export function Retention() {
  return (
    <div className="w-280">
      <Select label="Log retention" options={retention} defaultValue="30" fullWidth />
    </div>
  );
}
const delivery: SelectOption[] = [
  { value: "now", label: "Now" },
  { value: "daily", label: "Daily" },
  { value: "off", label: "Off" },
];
export function InARow() {
  const [value, setValue] = useState("now");
  const [saving, setSaving] = useState(false);
  const answer = useRef(0);
  const save = (next: string) => {
    setValue(next);
    setSaving(true);
    window.clearTimeout(answer.current);
    answer.current = window.setTimeout(() => setSaving(false), 1200);
  };
  return (
    <div className="flex w-full items-center justify-between gap-16">
      <div className="flex min-w-0 flex-col gap-2">
        <Text variant="body">Budget alerts</Text>
        <Text variant="small" tone="secondary">
          When a budget you look after crosses a threshold.
        </Text>
      </div>
      <div data-line-end="" className="flex shrink-0">
        <Select size="sm" aria-label="Budget alerts" options={delivery} value={value} loading={saving} onValueChange={(next) => save(String(next))} />
      </div>
    </div>
  );
}
export function InAForm() {
  return (
    <div className="flex w-360 flex-col gap-16">
      <Select label="Role" options={roles} defaultValue="developer" fullWidth />
      <Select label="Region" options={regions} placeholder="Choose a region" error="Choose where the logs are kept." fullWidth />
      <Select label="Expires" optional options={retention} fullWidth />
    </div>
  );
}
const regions: SelectOption[] = [
  { value: "eu", label: "Europe" },
  { value: "us", label: "North America" },
  { value: "sa", label: "South America and the Caribbean" },
];
export const kinds = [
  { name: "With a sentence", says: "where a name alone doesn't say enough", fn: "Sentences" },
  { name: "Several", says: "where more than one may be chosen", fn: "Several" },
  { name: "Quiet", says: "for words inside a row, darker as the head of a column", fn: "Quiet" },
];
export const conditions = [
  { name: "Nothing chosen", fn: "Unset" },
  { name: "Wrong", fn: "Wrong" },
  { name: "Off, with the reason", fn: "Off" },
  { name: "Read only", fn: "ReadOnly" },
  { name: "Saving", fn: "Saving" },
];
export function Sentences() {
  return <Select aria-label="Role" options={roles} defaultValue="developer" icon={icons.members} />;
}
export function Several() {
  return (
    <div className="w-240">
      <Select multiple aria-label="Regions" placeholder="All regions" options={regions} defaultValue={["eu", "us"]} fullWidth />
    </div>
  );
}
export function Quiet() {
  return (
    <div className="flex items-center gap-8">
      <Select
        appearance="ghost"
        size="sm"
        aria-label="First day of the week"
        options={[
          { value: "mon", label: "Monday" },
          { value: "sun", label: "Sunday" },
        ]}
        defaultValue="mon"
      />
      <Select appearance="header" size="sm" aria-label="Service" options={longList.slice(0, 5)} defaultValue="storefront" />
    </div>
  );
}
export function Unset() {
  return (
    <div className="w-240">
      <Select label="Log retention" options={retention} fullWidth />
    </div>
  );
}
export function Wrong() {
  return (
    <div className="w-240">
      <Select label="Region" options={regions} placeholder="Choose a region" error="Choose where the logs are kept." fullWidth />
    </div>
  );
}
export function Off() {
  return (
    <div className="w-240">
      <Select label="Log retention" options={retention} defaultValue="30" disabled disabledReason="Set for the whole organization." fullWidth />
    </div>
  );
}
export function ReadOnly() {
  return (
    <div className="w-240">
      <Select label="Log retention" options={retention} defaultValue="30" readOnly fullWidth />
    </div>
  );
}
export function Saving() {
  return (
    <div className="w-240">
      <Select label="Log retention" options={retention} defaultValue="30" loading fullWidth />
    </div>
  );
}
const longList: SelectOption[] = [
  { value: "storefront", label: "Storefront", group: "Europe" },
  { value: "search", label: "Search", group: "Europe" },
  { value: "reports", label: "Reports", group: "Europe" },
  { value: "catalogue", label: "Catalogue", group: "Europe" },
  { value: "invoices", label: "Invoices", group: "Europe" },
  { value: "returns", label: "Returns", group: "Europe" },
  { value: "accounts", label: "Accounts", group: "North America" },
  { value: "payments", label: "Payments", group: "North America" },
  { value: "email", label: "Email", group: "North America" },
  { value: "newsletter", label: "Newsletter (retired on 19 February 2026)", group: "North America", disabled: true },
  { value: "reviews", label: "Reviews", group: "Asia Pacific" },
  { value: "translations", label: "Translations of every product page, in all languages of the shop", group: "Asia Pacific" },
];

export function States() {
  return (
    <>
      <StateSection title="Open list">
        <div className="h-560">
          <Select aria-label="Service" options={longList} defaultValue="translations" open />
        </div>
      </StateSection>
      <StateGrid
        title="States"
        kinds={[
          { label: "default", id: "default" },
          { label: "ghost", id: "ghost" },
          { label: "header", id: "header" },
        ]}
        states={[
          ...FIELD_STATES,
          { label: "Pressed", id: "pressed", props: { "data-force": "pressed" } },
          { label: "Open", id: "open", props: { "data-force": "open" } },
          { label: "Saving", id: "saving", props: { loading: true } },
          { label: "Placeholder", id: "placeholder", props: { defaultValue: null } },
        ]}
        render={(k, p) => <Select aria-label="Retention" appearance={k.id as "default"} size="sm" options={retention} defaultValue="7" {...p} />}
      />
      <Matrix
        title="Sizes"
        rows={(["sm", "md", "lg", "xl"] as const).map((s) => ({ label: s }))}
        columns={[{ label: "Value", props: {} }]}
        render={(r) => <Select aria-label="Retention" size={r.label as "sm"} options={retention} defaultValue="90" />}
      />
      <StateSection title="Errors, placeholders and long values">
        <div className="flex w-280 flex-col gap-16">
          <Select label="Log retention" options={retention} error="Choose how long request logs are kept." fullWidth />
          <Select label="Log retention" options={retention} disabled fullWidth />
          <div className="w-120">
            <Select multiple aria-label="Regions" placeholder="All regions" options={regions} defaultValue={["sa", "eu", "us"]} fullWidth />
          </div>
          <Select aria-label="Service" options={longList} defaultValue="translations" fullWidth />
          <Select aria-label="Service" options={longList} defaultValue="translations" fullWidth readOnly />
        </div>
      </StateSection>
    </>
  );
}
