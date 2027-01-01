export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const NOW = new Date("2026-10-12T14:20:00Z");

export const org = { id: "org_01J9Z4", name: "Northwind Labs" };
export const projects = [
  { id: "proj_01J9Z5A", name: "Checkout assistant" },
  { id: "proj_01J9Z5B", name: "Support triage" },
  { id: "proj_01J9Z5C", name: "Internal tools" },
];

export const members = [
  { id: "usr_ada", name: "Ada Okafor", email: "ada@northwind.example", preset: "Owner" },
  { id: "usr_lin", name: "Lin Park", email: "lin@northwind.example", preset: "Admin" },
  { id: "usr_tomas", name: "Tomás Ruiz", email: "tomas@northwind.example", preset: "Developer" },
  { id: "usr_mira", name: "Mira Sato", email: "mira@northwind.example", preset: "Developer" },
  { id: "usr_jon", name: "Jon Weber", email: "jon@northwind.example", preset: "Viewer" },
];

export const regions = [
  { id: "eu", name: "Europe" },
  { id: "us", name: "North America" },
  { id: "ap", name: "Asia Pacific" },
];
export const regionNames: Record<string, string> = Object.fromEntries(regions.map((r) => [r.id, r.name]));

export const services = [
  { id: "storefront", name: "Storefront", region: "eu" },
  { id: "search", name: "Search", region: "eu" },
  { id: "payments", name: "Payments", region: "us" },
  { id: "email", name: "Email", region: "us" },
  { id: "reports", name: "Reports", region: "ap" },
];

export type KeyRow = {
  id: string;
  name: string;
  redacted: string;
  state: "active" | "disabled" | "expired" | "archived";
  access: "write" | "read";
  project: string;
  owner: string;
  lastUsed: string;
  expires?: string;
};

export const keys: KeyRow[] = [
  {
    id: "key_01JA1",
    name: "checkout-web",
    redacted: "nw_live_AbC123…wxyz",
    state: "active",
    access: "write",
    project: "Checkout assistant",
    owner: "Ada Okafor",
    lastUsed: "2026-10-12T14:12:00Z",
    expires: "2027-01-01",
  },
  {
    id: "key_01JA2",
    name: "checkout-worker",
    redacted: "nw_live_Xm91Lq…4f2a",
    state: "active",
    access: "write",
    project: "Checkout assistant",
    owner: "Lin Park",
    lastUsed: "2026-10-12T13:58:00Z",
  },
  {
    id: "key_01JA3",
    name: "ci-runner",
    redacted: "nw_live_Pz0Tt7…91cd",
    state: "active",
    access: "read",
    project: "Checkout assistant",
    owner: "Tomás Ruiz",
    lastUsed: "2026-10-11T22:04:00Z",
  },
  {
    id: "key_01JA4",
    name: "staging",
    redacted: "nw_live_Hq55Ra…0b7e",
    state: "disabled",
    access: "write",
    project: "Checkout assistant",
    owner: "Mira Sato",
    lastUsed: "2026-10-02T09:40:00Z",
  },
  {
    id: "key_01JA5",
    name: "load-test",
    redacted: "nw_live_Ty8Kc2…aa31",
    state: "expired",
    access: "write",
    project: "Checkout assistant",
    owner: "Tomás Ruiz",
    lastUsed: "2026-09-18T16:21:00Z",
    expires: "2026-09-30",
  },
  {
    id: "key_01JA6",
    name: "prototype",
    redacted: "nw_live_Ld3Nn0…5e60",
    state: "archived",
    access: "write",
    project: "Checkout assistant",
    owner: "Ada Okafor",
    lastUsed: "2026-08-01T11:00:00Z",
  },
];

export function usageSeries(days = 30) {
  const r = rng(7);
  return services.slice(0, 4).map((service, i) => ({
    id: service.id,
    label: service.name,
    points: Array.from({ length: days }, (_, d) => ({
      t: new Date(NOW.getTime() - (days - 1 - d) * 86_400_000),
      v: Math.max(0, Math.round((4 + i * 2.2 + Math.sin((d + i) / 3) * 2 + r() * 3) * 100) / 100),
    })),
  }));
}
