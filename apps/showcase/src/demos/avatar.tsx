import { Avatar, SWATCHES, icons, Table } from "@logicplanes/taso";
import { members, org, projects } from "~/fixtures/northwind";
import { StateCell, StateMatrix, StateRow, StateSection } from "~/lib/states";

export const meta = {
  title: "Avatar",
  description: "Shows whose something is, or who did it: a person, an organization or a project.",
  group: "Small marks",
  entry: "avatar",
  import: "Avatar",
  a11y: [
    "Beside the name it is decorative; pass it so, or the name is read twice.",
    "Alone it is a picture with the name as its text, and shows the name in a tooltip, to a finger with a tap. Where the name matters, write it.",
  ],
  instead: [
    { when: "Several facts about somebody", use: "key-value" },
    { when: "A page, a setting or an action", use: "icon" },
  ],
};
export const examples = [{ id: "members", title: "Who is in a project", fn: "Members" }];
export const kinds = [
  { name: "Person", says: "round, with a picture or a letter", fn: "Person" },
  { name: "Organization", says: "square, with a picture or a letter", fn: "Organization" },
  { name: "Project", says: "square, in the one color it has everywhere", fn: "Project" },
  { name: "Something else", says: "an icon, where neither a picture nor a letter fits", fn: "WithIcon" },
  { name: "Group", says: "for several people; the figure names the rest", fn: "Group" },
];
export const conditions = [
  { name: "A picture that doesn't load", fn: "Failed" },
  { name: "A sign before the name", fn: "Sign" },
  { name: "A name in Chinese", fn: "Chinese" },
];

const ADA = "/demos/person.svg";
const NORTHWIND = "/demos/organization.svg";
export function Person() {
  return (
    <div className="flex items-center gap-12">
      <Avatar name="Ada Okafor" src={ADA} size={32} />
      <Avatar name="Lin Park" size={32} />
    </div>
  );
}
export function Organization() {
  return (
    <div className="flex items-center gap-12">
      <Avatar name="Northwind Labs" kind="org" src={NORTHWIND} size={32} />
      <Avatar name="Harbor Studio" kind="org" size={32} />
    </div>
  );
}
export function Project() {
  return (
    <div className="flex items-center gap-12">
      {projects.map((p, i) => (
        <Avatar key={p.id} name={p.name} kind="org" color={SWATCHES[i]} size={32} />
      ))}
    </div>
  );
}
export function WithIcon() {
  return <Avatar name="checkout-worker" kind="org" icon={icons.key} size={32} />;
}
export function Group() {
  return <Avatar.Group people={members} max={3} size={32} />;
}
export function Failed() {
  return <Avatar name="Mira Sato" src="/demos/missing-picture.png" size={32} />;
}
export function Sign() {
  return <Avatar name="🚀 Launch" kind="org" color={SWATCHES[3]} size={32} />;
}
export function Chinese() {
  return <Avatar name="李娜" size={32} />;
}

const SIZES = [20, 24, 28, 32, 40] as const;
const SURFACES = [
  { label: "Panel", className: "" },
  { label: "Row hover", className: "bg-fill-1 controls-on-fill" },
  { label: "Selected row", className: "bg-fill-2 controls-on-fill" },
  { label: "Card", className: "bg-raised shadow-xs" },
];
const EVERY = [
  { label: "Person", of: { name: "Ada Okafor" } },
  { label: "Its picture", of: { name: "Ada Okafor", src: ADA } },
  { label: "Organization", of: { name: org.name, kind: "org" } },
  { label: "Project", of: { name: "Support triage", kind: "org", color: SWATCHES[1] } },
  { label: "An icon", of: { name: "Platform key", kind: "org", icon: icons.key } },
] as const;

export function States() {
  return (
    <>
      <StateMatrix title="Every kind at every size" columns={SIZES.map((s) => `${s}px`)}>
        {EVERY.map(({ label, of }) => (
          <StateRow key={label} label={label}>
            {SIZES.map((s) => (
              <StateCell key={s} id={`${label}-${s}`}>
                <Avatar {...of} size={s} />
              </StateCell>
            ))}
          </StateRow>
        ))}
      </StateMatrix>
      <StateSection title="On every surface it sits on">
        <div className="flex flex-col gap-8">
          {SURFACES.map((surface) => (
            <div key={surface.label} className={`flex h-44 w-400 items-center gap-8 rounded-item px-12 ${surface.className}`}>
              <span className="flex-1 text-small text-fg-secondary">{surface.label}</span>
              <Avatar name="Lin Park" />
              <Avatar name={org.name} kind="org" />
              <Avatar name="checkout-worker" kind="org" icon={icons.key} />
              <Avatar.Group people={members} max={3} />
            </div>
          ))}
        </div>
      </StateSection>
      <StateSection title="Wide and narrow letters, a sign before the name, a sign alone">
        <div className="flex items-center gap-12">
          {["Mira Sato", "Wen Li", "Ingrid Berg", "Émile Roy", "李娜", "🚀 Launch", "🚀"].map((name) => (
            <Avatar key={name} name={name} />
          ))}
        </div>
      </StateSection>
      <StateSection title="Groups">
        <div className="flex items-center gap-16">
          {SIZES.map((s) => (
            <Avatar.Group key={s} people={members} max={2} size={s} />
          ))}
        </div>
      </StateSection>
    </>
  );
}
export function Members() {
  return (
    <div className="w-400 max-w-full">
      <Table aria-label="Members">
        <Table.Body>
          {members.slice(0, 4).map((m) => (
            <Table.Row key={m.id}>
              <Table.Cell>
                <span className="flex items-center gap-8">
                  <Avatar name={m.name} size={24} decorative />
                  {m.name}
                </span>
              </Table.Cell>
              <Table.Cell align="end">{m.email}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </div>
  );
}
