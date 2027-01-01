import { StateSection } from "~/lib/states";
import { Empty, Button, icons } from "@logicplanes/taso";

export const meta = {
  title: "Empty",
  description: "What a page, a list or a card says while it has nothing to show.",
  group: "Messages",
  entry: "empty",
  import: "Empty",
  a11y: [
    "A page's message is a heading, so it is found by jumping from heading to heading; a line in a section is plain text.",
    "What couldn't load is announced at once.",
  ],
  instead: [
    { when: "The rows are still on their way", use: "skeleton" },
    { when: "The page has something to show, and something to say about it", use: "banner" },
    { when: "The answer to what somebody just did", use: "toast" },
  ],
};
export const examples = [{ id: "keys", title: "A page without keys", fn: "NoKeys" }];
export const kinds = [
  { name: "A page", says: "without a list, under its own icon", fn: "Page" },
  { name: "A chart", says: "small, in the middle of its room", fn: "InChart" },
];
export const conditions = [
  { name: "Couldn't load", fn: "LoadError" },
  { name: "Couldn't load, in a section", fn: "LineError" },
  { name: "Not allowed", fn: "NotAllowed" },
];
export function Page() {
  return (
    <Empty
      icon={icons.project}
      title="No projects yet"
      description="Projects you create or join appear here."
      actions={
        <Button size="sm" variant="primary" leadingIcon={icons.add}>
          Create project
        </Button>
      }
    />
  );
}
export function InChart() {
  return <Empty size="sm" title="No requests yet" description="They show here as apps send them." />;
}
export function LoadError() {
  return (
    <Empty
      size="md"
      tone="error"
      icon={icons.warning}
      title="Couldn't load the keys"
      description="The server didn't answer in time."
      actions={
        <Button leadingIcon={icons.retry} size="sm">
          Try again
        </Button>
      }
    />
  );
}
export function LineError() {
  return (
    <div className="w-400 max-w-full">
      <Empty
        size="compact"
        tone="error"
        title="Couldn't load the versions"
        description="The server didn't answer in time."
        actions={
          <Button leadingIcon={icons.retry} size="sm">
            Try again
          </Button>
        }
      />
    </div>
  );
}
export function NotAllowed() {
  return <Empty size="md" icon={icons.security} title="You can't see the members here" description="Only admins see them; ask Ada Okafor." />;
}
export function NoKeys() {
  return (
    <Empty
      icon={icons.key}
      title="No API keys yet"
      description="Apps use a key to sign in. Create one for each app, so you can revoke it alone."
      actions={
        <Button size="sm" variant="primary" leadingIcon={icons.add}>
          Create key
        </Button>
      }
    />
  );
}
export function States() {
  return (
    <>
      <StateSection title="Every size">
        <div className="flex w-560 flex-col gap-32">
          <Page />
          <LoadError />
          <InChart />
          <LineError />
        </div>
      </StateSection>
      <StateSection title="Long words">
        <div className="w-320">
          <Empty
            size="md"
            title={`No keys match “${"checkout-production-europe-west-".repeat(3)}”`}
            description="Search by another name or the start of a key."
            actions={<Button size="sm">Clear search</Button>}
          />
        </div>
      </StateSection>
    </>
  );
}
