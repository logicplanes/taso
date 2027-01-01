import { StateSection } from "~/lib/states";
import { useState } from "react";
import { Button, Empty, Input, Select, Table, Tabs, Tag, Toolbar, icons } from "@logicplanes/taso";
export const meta = {
  title: "Toolbar",
  description: "The bar over a list or a chart: what narrows it at the start, how it is sorted and shown at the end.",
  group: "Rows and tables",
  entry: "toolbar",
  import: "Toolbar",
  keyboard: [
    ["Tab", "Enters the bar on the control used last; a search, a Segmented and tabs are stops of their own"],
    ["Left Right", "Moves between controls, wrapping at the ends"],
  ],
  a11y: [
    "A toolbar with one tab stop for its buttons, selects and filters: arrows move between them.",
    "A field keeps its own tab stop, since its arrow keys move the caret: Tab leads from a filled search on to the filters.",
    "Tabs and the action stand outside the toolbar, which is named Filters unless it gets a name of its own; without controls there is no toolbar.",
  ],
  instead: [
    { when: "The views of a page, each with its own content", use: "tabs" },
    { when: "Settings that open from one button", use: "popover" },
  ],
};
export const examples = [{ id: "keys", title: "Over a table of keys", fn: "Keys" }];
export const kinds = [
  { name: "Search and sort", says: "for a list people look through by name", fn: "Projects", wide: true },
  { name: "The list's own views", says: "with a search and what adds to the list", fn: "Members", wide: true },
  { name: "Filters one adds", says: "on a line of their own, where there are more than a bar can show", fn: "Requests", wide: true },
];
export const conditions = [{ name: "Too narrow for one line", fn: "Narrow" }];

const owners = ["Ada Okafor", "Lin Park", "Tomas Reyes"];
const keys = [
  { name: "storefront", owner: "Ada Okafor", used: "4 min ago" },
  { name: "checkout-worker", owner: "Lin Park", used: "2 h ago" },
  { name: "nightly-report", owner: "Tomas Reyes", used: "9 h ago" },
  { name: "staging", owner: "Ada Okafor", used: "3 days ago" },
];

export function Keys() {
  const [query, setQuery] = useState("");
  const [owner, setOwner] = useState("all");
  const shown = keys.filter((k) => k.name.includes(query.trim().toLowerCase()) && (owner === "all" || k.owner === owner));
  return (
    <div className="flex w-full flex-col gap-8">
      <Toolbar
        aria-label="Filter keys"
        action={
          <Button size="sm" variant="primary" leadingIcon={icons.add}>
            Create key
          </Button>
        }
      >
        <Toolbar.Search aria-label="Search keys" placeholder="Name" value={query} onValueChange={setQuery} />
        <Select
          aria-label="Owner"
          size="sm"
          value={owner}
          onValueChange={(v) => setOwner(String(v))}
          options={[{ value: "all", label: "Every owner" }, ...owners.map((name) => ({ value: name, label: name }))]}
        />
      </Toolbar>
      {shown.length ? (
        <Table aria-label="Keys">
          <Table.Body>
            {shown.map((k) => (
              <Table.Row key={k.name}>
                <Table.Cell>{k.name}</Table.Cell>
                <Table.Cell>{k.owner}</Table.Cell>
                <Table.Cell align="end">{k.used}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      ) : (
        <Empty size="sm" title="No key by that name" />
      )}
    </div>
  );
}

export function Projects() {
  return (
    <div className="w-full">
      <Toolbar
        aria-label="Filter projects"
        end={
          <Select
            aria-label="Sort"
            size="sm"
            icon={icons.sort}
            defaultValue="name"
            options={[
              { value: "name", label: "Name" },
              { value: "newest", label: "Newest" },
            ]}
          />
        }
      >
        <Toolbar.Search aria-label="Search projects" placeholder="Project name" />
      </Toolbar>
    </div>
  );
}

export function Members() {
  return (
    <div className="w-full">
      <Toolbar
        aria-label="Filter members"
        tabs={
          <Tabs variant="pill" defaultValue="all">
            <Tabs.List aria-label="State">
              <Tabs.Tab value="all">All</Tabs.Tab>
              <Tabs.Tab value="invited">Invited</Tabs.Tab>
            </Tabs.List>
          </Tabs>
        }
        action={
          <Button size="sm" variant="primary" leadingIcon={icons.add}>
            Invite members
          </Button>
        }
      >
        <Toolbar.Search aria-label="Search members" placeholder="Name or email" />
      </Toolbar>
    </div>
  );
}

export function Requests() {
  const [filters, setFilters] = useState(["Status is 429", "Region is Europe"]);
  return (
    <div className="w-full">
      <Toolbar
        aria-label="Filter requests"
        filters={
          filters.length > 0 &&
          filters.map((f) => (
            <Tag key={f} onRemove={() => setFilters(filters.filter((other) => other !== f))}>
              {f}
            </Tag>
          ))
        }
        end={<Input type="search" size="sm" aria-label="Request id" placeholder="Request id" className="w-160" />}
      >
        <Select
          aria-label="Time range"
          size="sm"
          icon={icons.calendar}
          defaultValue="24h"
          options={[
            { value: "24h", label: "Last 24 hours" },
            { value: "7d", label: "Last 7 days" },
          ]}
        />
        <Button variant="ghost" size="sm" leadingIcon={icons.add}>
          Add filter
        </Button>
      </Toolbar>
    </div>
  );
}

export function Narrow() {
  return (
    <div className="w-320 max-w-full">
      <Requests />
    </div>
  );
}
export function States() {
  return (
    <>
      <StateSection title="Room for one line">
        <div className="w-640">
          <Keys />
        </div>
      </StateSection>
      <StateSection title="Views, a search and an action">
        <div className="w-640">
          <Members />
        </div>
      </StateSection>
      <StateSection title="Too narrow: the end stays on the first line, the filters on theirs">
        <Narrow />
      </StateSection>
    </>
  );
}
