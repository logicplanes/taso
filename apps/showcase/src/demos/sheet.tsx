import { useState } from "react";
import { Button, Empty, Input, KeyValue, Sheet, Skeleton, Textarea, icons, Status } from "@logicplanes/taso";
import { StateSection } from "~/lib/states";

export const meta = {
  title: "Sheet",
  description: "Everything about one row, from the edge of the window, while the list it came from stays in sight: a key, a member, a request.",
  group: "Layers",
  entry: "sheet",
  import: "Sheet",
  keyboard: [
    ["Escape", "Closes"],
    ["Tab", "Moves within a sheet that waits; one beside a list comes after the page's own controls"],
  ],
  a11y: [
    "A dialog; its title names it. The line under the title, such as an id, is read with its content.",
    "Apps make it URL-addressable so links can open it.",
    "A sheet that isn't modal leaves the focus on the row that opened it and stays open when the page behind it is pressed, so the next row can fill it.",
    "Closing it brings the focus back to what opened it.",
  ],
  instead: [
    { when: "A question, or a form that was asked for by a button", use: "dialog" },
    { when: "A few choices that belong to one button", use: "popover" },
    { when: "A little more about a row, in its place", use: "collapsible" },
  ],
};

export const examples = [{ id: "inspector", title: "At the edge of the window", fn: "Inspector" }];

const request = (
  <div className="flex flex-col gap-24">
    <KeyValue
      items={[
        { label: "Status", value: <Status tone="success">200 OK</Status> },
        { label: "Service", value: "Payments" },
        { label: "Key", value: "checkout-web" },
        { label: "Duration", value: "1.84 s" },
        { label: "Size", value: "4.8 KB" },
        { label: "Region", value: "Europe" },
      ]}
    />
  </div>
);
export function Inspector() {
  return (
    <Sheet
      trigger={<Button>Open request</Button>}
      title="POST /v1/orders"
      subtitle="req_01JAR4X2KQ"
      size="md"
      modal={false}
      actions={<Button variant="ghost" size="sm" icon={icons.copy} aria-label="Copy request id" />}
    >
      {request}
    </Sheet>
  );
}

export const kinds = [
  { name: "To look at", says: "one row after another, while the page beside it stays in use", fn: "ToLookAt" },
  { name: "To change", says: "something longer, with the way to save it always in reach", fn: "ToChange" },
];
export const conditions = [
  { name: "Loading", fn: "Loading" },
  { name: "Gone", fn: "Gone" },
];
export function ToLookAt() {
  return (
    <Sheet
      inline
      modal={false}
      title="POST /v1/orders"
      subtitle="req_01JAR4X2KQ"
      actions={<Button variant="ghost" size="sm" icon={icons.copy} aria-label="Copy request id" />}
    >
      {request}
    </Sheet>
  );
}
export function ToChange() {
  return (
    <Sheet inline title="Support lead">
      <RoleForm />
    </Sheet>
  );
}
function RoleForm() {
  const [name, setName] = useState("Support lead");
  return (
    <div className="flex flex-col gap-16">
      <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <Textarea label="Description" defaultValue="Reads orders and answers customers who ask where theirs is" />
      <KeyValue
        layout="stacked"
        items={[
          { label: "Applies to", value: "A project" },
          { label: "Size", value: "8 rights" },
          { label: "Held by", value: "3 members" },
        ]}
      />
      <Sheet.Footer>
        <Button onClick={() => setName("Support lead")}>Cancel</Button>
        <Button variant="primary">Save role</Button>
      </Sheet.Footer>
    </div>
  );
}
export function Loading() {
  return (
    <Sheet inline title="checkout-web">
      <Skeleton announce shape="fields" />
    </Sheet>
  );
}
export function Gone() {
  return (
    <Sheet inline title="Key">
      <Empty size="md" icon={icons.key} title="This key doesn't exist or was removed." actions={<Button>Back to keys</Button>} />
    </Sheet>
  );
}

export function States() {
  return (
    <>
      <StateSection title="A request">
        <ToLookAt />
      </StateSection>
      <StateSection title="Long title and id, with a footer">
        <Sheet
          inline
          title="POST /v1/organizations/org_01J9Z5A/projects/proj_01J9Z5A/keys"
          subtitle="req_01JAR4X2KQZ8M3N7P5V6W9Y2T4"
          actions={<Button variant="ghost" size="sm" icon={icons.copy} aria-label="Copy request id" />}
          footer={
            <>
              <Button>Copy as curl</Button>
              <Button variant="primary">Replay request</Button>
            </>
          }
        >
          {request}
        </Sheet>
      </StateSection>
      <StateSection title="More below the footer's line">
        <ToChange />
      </StateSection>
      <StateSection title="Loading">
        <Loading />
      </StateSection>
      <StateSection title="Gone">
        <Gone />
      </StateSection>
    </>
  );
}
