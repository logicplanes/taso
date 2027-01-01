import { Input, Textarea } from "@logicplanes/taso";
import { StateSection } from "~/lib/states";
import { FIELD_STATES, StateGrid } from "~/lib/state-grid";

export const meta = {
  title: "Textarea",
  description: "Room for several lines, such as a message or a list of addresses. It grows with what is written, then scrolls.",
  group: "Fields",
  entry: "input",
  import: "Textarea",
  keyboard: [
    ["Enter", "Starts a new line"],
    ["Cmd Enter", "Sends the dialog it stands in"],
  ],
  a11y: [
    "Takes label, description and error like Input.",
    "With a limit, the count shows once little room is left, and it is read out when nothing more fits.",
    "An error that comes or goes leaves the focus, the cursor and what can be undone as they are.",
  ],
  instead: [
    { when: "One line: a name, an address, a key", use: "input" },
    { when: "Several names or addresses in one field", use: "tag-input" },
    { when: "JSON one only reads", use: "code-block" },
  ],
};
export const examples = [
  { id: "message", title: "A message", fn: "Message" },
  { id: "form", title: "In a form", fn: "InAForm" },
];
export function Message() {
  return (
    <div className="w-400">
      <Textarea
        label="Answer to customers"
        description="Sent when somebody writes in after closing time."
        defaultValue={"Thank you for your message.\nWe answer tomorrow from 9 am.\nPlease have your order number ready."}
      />
    </div>
  );
}
export function InAForm() {
  return (
    <div className="flex w-400 flex-col gap-16">
      <Input label="Name" defaultValue="refund-too-late" />
      <Textarea label="Message" defaultValue="My parcel came 40 days ago. Can I still send it back?" rows={2} />
      <Textarea label="Expected reply" optional rows={2} placeholder="What a good reply holds" />
    </div>
  );
}
export const kinds = [
  { name: "Text", says: "for instructions, notes and messages", fn: "Words" },
  { name: "Code", says: "for JSON, ids and addresses, one below the other", fn: "Code" },
  { name: "Small", says: "in a panel whose other fields are small too", fn: "Small" },
];
export const conditions = [
  { name: "More than fits", fn: "Long" },
  { name: "Nearly full", fn: "NearlyFull" },
  { name: "Wrong", fn: "Wrong" },
  { name: "Off", fn: "Off" },
  { name: "Read only", fn: "ReadOnly" },
];
export function Words() {
  return (
    <div className="w-240">
      <Textarea label="Comment" rows={2} defaultValue="Friendly, but it left out the order number." />
    </div>
  );
}
export function Code() {
  return (
    <div className="w-240">
      <Textarea label="Variables" mono rows={2} defaultValue={'{\n  "shop": "Northwind",\n  "city": "Bern"\n}'} />
    </div>
  );
}
export function Small() {
  return (
    <div className="flex w-240 flex-col gap-16">
      <Textarea label="Instructions" size="sm" rows={2} defaultValue="Answer in one friendly sentence." />
      <Input label="Stop at" size="sm" defaultValue="END" />
    </div>
  );
}
export function Long() {
  return (
    <div className="w-240">
      <Textarea
        label="Networks"
        mono
        rows={2}
        maxRows={4}
        defaultValue={"192.0.2.0/24\n198.51.100.0/24\n203.0.113.0/24\n2001:db8:1::/48\n2001:db8:2::/48\n2001:db8:3::/48"}
      />
    </div>
  );
}
export function NearlyFull() {
  return (
    <div className="w-240">
      <Textarea label="Description" rows={2} maxLength={64} defaultValue="Reads usage and costs to check invoices, and nothing else." />
    </div>
  );
}
export function Wrong() {
  return (
    <div className="w-240">
      <Textarea label="Networks" mono rows={2} defaultValue={"192.0.2.0/24\n198.51.100"} error="198.51.100 isn't a network." />
    </div>
  );
}
export function Off() {
  return (
    <div className="w-240">
      <Textarea label="Comment" rows={2} disabled defaultValue="Friendly, but it left out the order number." />
    </div>
  );
}
export function ReadOnly() {
  return (
    <div className="w-240">
      <Textarea label="Expected reply" rows={2} readOnly defaultValue="Returns are free within 30 days." />
    </div>
  );
}
export function States() {
  return (
    <>
      <StateGrid
        title="States"
        kinds={[
          { label: "Text", id: "text" },
          { label: "Placeholder", id: "empty" },
        ]}
        states={FIELD_STATES}
        render={(k, p) => (
          <div className="w-240">
            {k.id === "text" ? (
              <Textarea aria-label="Notes" rows={2} defaultValue="Rotate this key every 90 days." {...p} />
            ) : (
              <Textarea aria-label="Notes" rows={2} placeholder="You help customers finish checkout." {...p} />
            )}
          </div>
        )}
      />
      <StateSection title="Beside one-line fields">
        <div className="flex w-560 flex-col gap-12">
          {(["sm", "md"] as const).map((s) => (
            <div key={s} className="flex items-start gap-8">
              <Input size={s} aria-label={`Name, ${s}`} defaultValue="checkout-web" />
              <Textarea size={s} rows={1} aria-label={`One line, ${s}`} defaultValue="Rotate this key." />
              <Textarea size={s} rows={2} aria-label={`Two lines, ${s}`} defaultValue="Rotate this key every 90 days, and tell the team." />
            </div>
          ))}
        </div>
      </StateSection>
      <StateSection title="Sized by hand, and with a limit">
        <div className="flex w-560 items-start gap-16">
          <Textarea aria-label="Comment" resize="vertical" defaultValue="Friendly, but it left out the order number." />
          <Textarea aria-label="Description" maxLength={64} defaultValue="Reads usage and costs to check invoices, and nothing else." />
        </div>
      </StateSection>
      <StateSection title="Mono, growing to eight lines then scrolling">
        <div className="flex w-640 flex-col gap-16">
          <Textarea
            label="Request body"
            mono
            defaultValue={
              '{\n  "service": "storefront",\n  "note": "Leave it with the neighbours.",\n  "metadata": {\n    "team": "checkout",\n    "env": "production",\n    "region": "eu-west-1",\n    "owner": "lin@northwind.example",\n    "ticket": "OPS-2214"\n  }\n}'
            }
          />
          <Textarea label="Greeting" layout="horizontal" description="Above every email." defaultValue="Thank you for your order." />
        </div>
      </StateSection>
    </>
  );
}
