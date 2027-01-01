import { StateSection } from "~/lib/states";
import { Banner, Button, Text } from "@logicplanes/taso";

export const meta = {
  title: "Banner",
  description: "Says what holds for a page right now, and stays until that changes.",
  group: "Messages",
  entry: "banner",
  import: "Banner",
  a11y: ["Danger banners are alerts; others are status regions.", "Only informational banners can be dismissed."],
  instead: [
    { when: "The answer to what somebody just did", use: "toast" },
    { when: "One field is wrong", use: "field" },
    { when: "There is nothing to show", use: "empty" },
    { when: "Somebody has to decide before going on", use: "alert-dialog" },
  ],
};
export const examples = [{ id: "project", title: "Over a page", fn: "OverAPage" }];
export const kinds = [
  { name: "A fact", says: "with nothing to do about it", fn: "Fact" },
  { name: "News", says: "that can be put away once read", fn: "News" },
  { name: "A warning", says: "to look at soon, with the way to do it", fn: "Warning" },
  { name: "A danger", says: "when something has stopped or will be lost", fn: "Danger" },
  { name: "A success", says: "that is worth keeping in view", fn: "Success" },
];
export const conditions = [
  { name: "Waiting", fn: "Waiting" },
  { name: "Action at work", fn: "Restoring" },
  { name: "Little room", fn: "Narrow" },
];
export function Fact() {
  return <Banner>This project is archived; you can read it, not change it.</Banner>;
}
export function News() {
  return (
    <Banner tone="info" title="Version 4.2 is available" actions={<Button size="sm">Review</Button>} onDismiss={() => undefined}>
      It brings a new search and fixes two problems with exports.
    </Banner>
  );
}
export function Warning() {
  return (
    <Banner tone="warning" actions={<Button size="sm">Extend</Button>}>
      This key expires in 5 days.
    </Banner>
  );
}
export function Danger() {
  return (
    <Banner tone="danger" title="The payment failed">
      The bank refused the card. Orders wait until someone updates it.
    </Banner>
  );
}
export function Success() {
  return <Banner tone="success">Single sign-on is on for northwind.example.</Banner>;
}
export function Waiting() {
  return <Banner loading>Waiting for the first event; use the client once.</Banner>;
}
export function Restoring() {
  return (
    <Banner
      tone="danger"
      title="Scheduled for deletion"
      actions={
        <Button size="sm" loading>
          Restore
        </Button>
      }
    >
      Its keys stopped working.
    </Banner>
  );
}
export function Narrow() {
  return (
    <div className="w-320 max-w-full">
      <Deletion layout="inline" />
    </div>
  );
}
export function Tones() {
  return (
    <div className="flex w-560 max-w-full flex-col gap-12">
      <News />
      <Warning />
      <Danger />
      <Success />
      <Fact />
    </div>
  );
}

function Deletion({ loading = false, layout = "full" }: { loading?: boolean; layout?: "full" | "inline" }) {
  return (
    <Banner
      layout={layout}
      tone="danger"
      title="This organization is scheduled for deletion"
      actions={
        <Button size="sm" loading={loading}>
          Restore organization
        </Button>
      }
    >
      Its keys stopped working; on 20 Oct 2026 it is deleted for good.
    </Banner>
  );
}
export function OverAPage() {
  return (
    <div className="flex w-full flex-col gap-24">
      <Banner tone="warning" title="The card on file expires this month" actions={<Button size="sm">Update card</Button>}>
        Payments fail from 1 Nov 2026.
      </Banner>
      <Text as="h2" variant="title-sm">
        Billing
      </Text>
    </div>
  );
}
export function States() {
  return (
    <>
      <StateSection title="Every tone">
        <Tones />
      </StateSection>
      <StateSection title="Its action at work, and in a narrow place">
        <div className="flex flex-col gap-24">
          <Restoring />
          <Narrow />
        </div>
      </StateSection>
    </>
  );
}
