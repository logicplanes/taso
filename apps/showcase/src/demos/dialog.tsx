import { useEffect, useRef, useState } from "react";
import {
  Button,
  Checkbox,
  CheckboxGroup,
  Code,
  CopyButton,
  Dialog,
  Input,
  NumberInput,
  Radio,
  RadioGroup,
  Select,
  Text,
  Textarea,
  toast,
} from "@logicplanes/taso";
import { projects, regions, services } from "~/fixtures/northwind";
import { StateSection } from "~/lib/states";

export const meta = {
  title: "Dialog",
  description: "A window over the page that asks for one thing and waits for the answer: a name for a project, an amount for a limit, whom to add.",
  group: "Layers",
  entry: "dialog",
  import: "Dialog",
  keyboard: [
    ["Escape", "Closes and returns focus to the trigger"],
    ["Tab", "Moves within the dialog"],
    ["Enter", "Submits from a single-line field"],
    ["mod Enter", "Submits from anywhere in the dialog"],
  ],
  a11y: [
    "The focus goes to the first field, also to one that loads after the dialog has opened, and back to the trigger when it closes. Without a field it goes to the main button, or to the safe one, such as Cancel, when the main one destroys or is off. On a touch screen a field to type in never takes it by itself, since that would bring the keyboard up; the dialog has it then.",
    "The title names the dialog; the description is its accessible description.",
    "When Enter can't send it yet, the reason stands beside the buttons and is announced, and the focus stays in the field.",
    "It is in the middle of the window, also while its content changes; the body scrolls between head and foot when the content is taller than the screen. With reduced motion the size changes at once.",
  ],
  instead: [
    { when: "A question before something is lost for good", use: "alert-dialog" },
    { when: "All about one row, while the list stays in sight", use: "sheet" },
    { when: "A few settings that belong to one button", use: "popover" },
  ],
};
export const examples = [
  { id: "webhook", title: "Add a webhook", fn: "Webhook" },
  { id: "form", title: "Opened by its button", fn: "Form" },
  { id: "changing", title: "Content that grows and shrinks", fn: "Changing" },
  {
    id: "steps",
    title: "A task in steps",
    fn: "Steps",
    description: "One dialog stays open through the whole task and changes what it holds. Back is the third button, at the start of the foot.",
  },
  { id: "wide", title: "A long form in a wide one", fn: "Wide" },
];
export const kinds = [
  { name: "With something else to do", says: "which stands apart from the two answers", fn: "EditLimit" },
  { name: "To stop something", says: "with a red button that names what it does", fn: "StopSession" },
  { name: "To read", says: "without buttons, since the cross closes it", fn: "ToRead", wide: true },
  { name: "With a picture", says: "for news, whose foot holds the way out", fn: "WithAPicture", wide: true },
];
export const conditions = [
  { name: "Sent too early", fn: "TooEarly", wide: true },
  { name: "Saving", fn: "Saving" },
  { name: "Refused", fn: "Refused" },
  { name: "More below", fn: "MoreBelow" },
];

export function Webhook() {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const missing = !name.trim() ? "Give the webhook a name" : url.startsWith("https://") ? null : "Enter an address that begins with https://";
  return (
    <Dialog
      inline
      title="Add webhook"
      description="Northwind sends the organization's events there as they happen."
      submitLabel="Add webhook"
      blockedReason={missing}
      onSubmit={() => toast.success("Webhook added")}
    >
      <div className="flex flex-col gap-16">
        <Input label="Name" placeholder="On-call" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="URL" placeholder="https://hooks.example.com/northwind" value={url} onChange={(e) => setUrl(e.target.value)} />
        <Select label="Events of" options={eventsOf} defaultValue="all" fullWidth />
      </div>
    </Dialog>
  );
}
const eventsOf = [
  { value: "all", label: "The whole organization" },
  { value: "one", label: "Checkout assistant" },
];

export function Form() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setName("");
        setOpen(o);
      }}
      trigger={<Button variant="primary">Create project</Button>}
      size="sm"
      title="Create project"
      description="You become its admin."
      submitLabel="Create project"
      blockedReason={name.trim() ? null : "Give the project a name"}
      onSubmit={() => {
        setOpen(false);
        toast.success(`${name.trim()} created`);
      }}
    >
      <Input label="Name" placeholder="Checkout assistant" value={name} onChange={(e) => setName(e.target.value)} />
    </Dialog>
  );
}

export function Changing() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [tried, setTried] = useState(false);
  const [toProjects, setToProjects] = useState(false);
  const invalid = tried && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const send = () => {
    setTried(true);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return;
    setOpen(false);
    toast.success(`Invitation sent to ${email}`);
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (o) {
          setEmail("");
          setTried(false);
          setToProjects(false);
        }
        setOpen(o);
      }}
      trigger={<Button variant="primary">Invite member</Button>}
      title="Invite member"
      description="The link works for 21 days."
      submitLabel="Send invitation"
      onSubmit={send}
    >
      <div className="flex flex-col gap-20">
        <Input
          label="Email address"
          placeholder="ana@northwind.example"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={invalid ? "Enter a full address, like ana@northwind.example" : undefined}
          autoFocus
        />
        <Select label="Role" options={roles} defaultValue="viewer" fullWidth />
        <Checkbox label="Add them to projects now" checked={toProjects} onCheckedChange={setToProjects} />
        {toProjects && (
          <CheckboxGroup aria-label="Projects" defaultValue={projects.slice(0, 1).map((p) => p.id)} className="flex flex-col">
            {projects.map((p) => (
              <Checkbox key={p.id} value={p.id} label={p.name} />
            ))}
          </CheckboxGroup>
        )}
      </div>
    </Dialog>
  );
}
const roles = [
  { value: "admin", label: "Admin" },
  { value: "viewer", label: "Viewer" },
];

export function Wide() {
  return (
    <Dialog
      trigger={<Button>Create template</Button>}
      size="lg"
      title="Create template"
      description="Everyone in the project can use it; its first version starts here."
      submitLabel="Create template"
      blockedReason="Give it a name"
    >
      <div className="flex flex-col gap-16">
        <Input label="Name" placeholder="Order confirmation" />
        <Input label="Description" optional />
        <Textarea label="Text" rows={6} />
        <Textarea label="Text for phones" rows={6} />
        <Input label="What changed" optional />
      </div>
    </Dialog>
  );
}

export function EditLimit() {
  return (
    <Dialog
      inline
      size="sm"
      title="Edit limit"
      description="The spend budget of Checkout assistant, each month."
      submitLabel="Save limit"
      footerStart={<Button variant="danger-secondary">Remove limit</Button>}
    >
      <NumberInput label="Amount" unit="USD" defaultValue="500" />
    </Dialog>
  );
}
export function StopSession() {
  return (
    <Dialog
      inline
      size="sm"
      title="Stop this session?"
      description="Its running requests end now, and later ones are refused with your name."
      tone="danger"
      submitLabel="Stop session"
    >
      <Select label="How long" options={[{ value: "60", label: "For 1 hour" }]} defaultValue="60" fullWidth />
    </Dialog>
  );
}
export function ToRead() {
  return (
    <Dialog inline title="Connect a coding tool" description="Run this in a terminal on your computer. It signs you in and gives each tool a key of its own.">
      <span className="flex items-start gap-8">
        <Code flow="text" className="min-w-0">
          northwind setup --instance https://api.northwind.example
        </Code>
        <CopyButton value="northwind setup --instance https://api.northwind.example" label="Copy the command" size="xs" />
      </span>
    </Dialog>
  );
}
export function WithAPicture() {
  return (
    <Dialog
      inline
      title="Settings have a page of their own"
      picture={{ src: "/demos/screenshot.svg", alt: "A white settings screen" }}
      footer={<Button variant="primary">Close</Button>}
    >
      <Text tone="secondary">What belongs to a project stands together, and a search finds each setting by its name.</Text>
    </Dialog>
  );
}

export function TooEarly() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.querySelector("input")?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  }, []);
  return (
    <Dialog
      ref={box}
      inline
      size="sm"
      title="Create project"
      description="You become its admin."
      submitLabel="Create project"
      blockedReason="Give the project a name"
      onSubmit={() => undefined}
    >
      <Input label="Name" placeholder="Checkout assistant" />
    </Dialog>
  );
}
const rename = { inline: true, size: "sm", title: "Rename key", description: "The secret stays the same.", submitLabel: "Rename" } as const;
export function Saving() {
  return (
    <Dialog {...rename} busy>
      <Input label="Name" defaultValue="checkout-web" />
    </Dialog>
  );
}
export function Refused() {
  return (
    <Dialog {...rename}>
      <Input label="Name" defaultValue="checkout-worker" error="Another key has this name" />
    </Dialog>
  );
}
export function MoreBelow() {
  return (
    <Dialog {...rename} title="Create key" description="Apps call Northwind with it." submitLabel="Create" className="h-280">
      <div className="flex flex-col gap-16">
        <Input label="Name" defaultValue="checkout-web" />
        <Select label="Expires" options={[{ value: "90", label: "In 90 days" }]} defaultValue="90" fullWidth />
        <Select label="Owner" options={[{ value: "me", label: "You" }]} defaultValue="me" fullWidth />
      </div>
    </Dialog>
  );
}
const periods = [
  { value: "day", label: "Each day" },
  { value: "month", label: "Each month" },
];
const createKeyFooter = (
  <>
    <Button>Cancel</Button>
    <Button variant="primary">Create key</Button>
  </>
);
export function States() {
  return (
    <>
      <StateSection title="Inline frames">
        <div className="flex flex-col gap-24">
          <Dialog
            inline
            size="md"
            title="Create key"
            description="Applications use this key to call the API."
            footer={
              <>
                <Button>Cancel</Button>
                <Button variant="primary">Create key</Button>
              </>
            }
          >
            <div className="flex flex-col gap-20">
              <Input label="Name" defaultValue="checkout-web" />
              <Select label="Expires" options={[{ value: "90", label: "In 90 days" }]} defaultValue="90" fullWidth />
            </div>
          </Dialog>
          <Dialog
            inline
            size="sm"
            title="Leave Support triage?"
            description="You lose access to its keys and logs until an owner invites you again."
            footer={
              <>
                <Button>Cancel</Button>
                <Button variant="primary">Leave project</Button>
              </>
            }
          />
        </div>
      </StateSection>
      <StateSection title="Busy, toolbar, footer start, without the close circle">
        <div className="flex flex-col gap-24">
          <Dialog
            inline
            busy
            title="Create key"
            description="Applications use this key to call the API."
            footer={
              <>
                <Button disabled>Cancel</Button>
                <Button variant="primary" loading>
                  Create key
                </Button>
              </>
            }
          >
            <Input label="Name" defaultValue="checkout-web" readOnly />
          </Dialog>
          <Dialog
            inline
            title="Add service"
            description="Pick one from the catalogue."
            toolbar={<Input aria-label="Search services" placeholder="Search" />}
            footerStart={<Button variant="ghost">Add your own</Button>}
            footer={<Button variant="primary">Add service</Button>}
          >
            <p className="text-body text-fg-secondary">Payments, Search and 412 more.</p>
          </Dialog>
          <Dialog
            inline
            size="sm"
            hideClose
            title="Session expired"
            description="Sign in again to keep working."
            footer={<Button variant="primary">Sign in</Button>}
          />
        </div>
      </StateSection>
      <StateSection title="Body under the footer, an error">
        <div className="flex flex-col gap-24">
          <Dialog inline title="Add limit" description="Budgets refuse requests once used up." className="h-360" footer={createKeyFooter}>
            <div className="flex flex-col gap-20">
              <Input label="Amount" prefix="$" defaultValue="500" />
              <Input label="Alert at" suffix="%" defaultValue="180" error="Enter a percentage up to 100" />
              <Select label="Resets" options={periods} defaultValue="month" fullWidth />
            </div>
          </Dialog>
        </div>
      </StateSection>
      <StateSection title="Long words and narrow frames">
        <div className="flex flex-col gap-24">
          <Dialog
            inline
            size="sm"
            title="Retry req_01JAR4X2KQZ8M3N7P5V6W9Y2T4?"
            description="The request goes to payments-worker-production-20261221 again with the same body."
            footer={
              <>
                <Button>Cancel</Button>
                <Button variant="primary">Retry request</Button>
              </>
            }
          />
          <Dialog inline title="Create key" description="Applications use this key to call the API." className="w-320" footer={createKeyFooter}>
            <Input label="Name" defaultValue="checkout-web" />
          </Dialog>
        </div>
      </StateSection>
    </>
  );
}

export function Steps() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const last = step === 2;
  const add = () => {
    setOpen(false);
    toast.success("Limit added");
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (o) setStep(0);
        setOpen(o);
      }}
      trigger={<Button variant="primary">Add limit</Button>}
      title="Add limit"
      onSubmit={() => (last ? add() : setStep(step + 1))}
      footer={
        <>
          {step > 0 && (
            <Button variant="ghost" className="me-auto" onClick={() => setStep(step - 1)}>
              Back
            </Button>
          )}
          <Dialog.Close>
            <Button>Cancel</Button>
          </Dialog.Close>
          <Button variant="primary" onClick={() => (last ? add() : setStep(step + 1))}>
            {last ? "Add limit" : "Continue"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-16">
        <Text as="h3" weight="medium">
          {["What does it limit?", "How much, and how often?", "Which services does it cover?"][step]}
        </Text>
        {step === 0 && (
          <RadioGroup aria-label="What it limits" defaultValue="spend">
            <Radio value="spend" label="Spend" />
            <Radio value="requests" label="Requests" />
          </RadioGroup>
        )}
        {step === 1 && (
          <>
            <NumberInput label="Amount" unit="USD" defaultValue="500" min="0" step="50" />
            <RadioGroup aria-label="How often it starts again" defaultValue="month" variant="cards">
              <Radio value="day" label="Every day" description="For what may run at any time but never run away." />
              <Radio value="month" label="Every month" description="Goes with the invoice." />
              <Radio value="never" label="Never" description="Once it is spent, somebody has to raise it." />
            </RadioGroup>
          </>
        )}
        {last && (
          <CheckboxGroup aria-label="Services" variant="cards" defaultValue={["eu-storefront"]}>
            {regions.flatMap((region) =>
              services.map((service) => (
                <Checkbox key={region.id + service.id} value={`${region.id}-${service.id}`} label={service.name} description={region.name} />
              )),
            )}
          </CheckboxGroup>
        )}
      </div>
    </Dialog>
  );
}
