import { StateSection } from "~/lib/states";
import { useState } from "react";
import { Skeleton, Text, Avatar, Button } from "@logicplanes/taso";

export const meta = {
  title: "Skeleton",
  description: "Holds the place of what is still loading, in its shape, so nothing moves when it comes.",
  group: "Messages",
  entry: "skeleton",
  import: "Skeleton",
  a11y: [
    "Screen readers never meet the shapes; the region around them says that it is busy.",
    "One that stands alone, such as a sheet's, says by itself that it is loading.",
    "With reduced motion it holds still.",
  ],
  instead: [
    { when: "Something somebody pressed is at work", use: "button" },
    { when: "Nobody can tell yet what will be there", use: "loader" },
    { when: "There is nothing to show, or it couldn't load", use: "empty" },
  ],
};
export const examples = [{ id: "profile", title: "A person who loads", fn: "Profile" }];
export const kinds = [
  { name: "A line", says: "of a text nobody knows yet", fn: "Line" },
  { name: "A known text", says: "as long as it will be, on as many lines", fn: "Known" },
  { name: "A word", says: "inside a sentence or a heading", fn: "Word" },
  { name: "Labels and values", says: "of a sheet or a panel", fn: "Fields" },
  { name: "A control", says: "for a field, a button or a switch", fn: "Control" },
  { name: "A picture", says: "of a person", fn: "Picture" },
  { name: "A plate", says: "for a chart or any other area", fn: "Plate", wide: true },
];
export const conditions = [{ name: "Several lines", fn: "Lines" }];
export function Line() {
  return <Skeleton shape="line" className="w-160" />;
}
export function Known() {
  return (
    <Text className="w-240">
      <Skeleton text="Your order leaves the warehouse tomorrow morning." />
    </Text>
  );
}
export function Word() {
  return (
    <Text>
      Spent <Skeleton shape="word" className="mx-4 w-64" /> this month
    </Text>
  );
}
export function Fields() {
  return <Skeleton shape="fields" lines={3} className="w-280 max-w-full" />;
}
export function Control() {
  return <Skeleton shape="control" className="w-160" />;
}
export function Picture() {
  return <Skeleton shape="circle" className="size-32" />;
}
export function Plate() {
  return <Skeleton className="h-120 w-full" />;
}
export function Lines() {
  return <Skeleton lines={3} className="w-280 max-w-full" />;
}
export function Profile() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="flex w-280 max-w-full flex-col items-start gap-24">
      <div className="flex w-full items-center gap-12" aria-busy={loading}>
        {loading ? <Skeleton shape="circle" className="size-40" /> : <Avatar name="Ada Okafor" size={40} decorative />}
        <div className="min-w-0 flex-1">
          <Text weight="medium">{loading ? <Skeleton text="Ada Okafor" /> : "Ada Okafor"}</Text>
          <Text tone="secondary">{loading ? <Skeleton text="ada.okafor@example.com" /> : "ada.okafor@example.com"}</Text>
        </div>
      </div>
      <Button size="sm" onClick={() => setLoading(!loading)}>
        {loading ? "Show the person" : "Load again"}
      </Button>
    </div>
  );
}
export function States() {
  return (
    <>
      <StateSection title="Every shape">
        <div className="flex w-280 flex-col gap-24">
          <Line />
          <Lines />
          <Known />
          <Word />
          <Control />
          <Picture />
          <Fields />
          <Plate />
        </div>
      </StateSection>
    </>
  );
}
