import { CodeBlock } from "@logicplanes/taso";
import { StateSection } from "~/lib/states";

export const meta = {
  title: "CodeBlock",
  description: "Highlighted code on a well in a quiet syntax palette, in every common language: copy in the header or on hover, tabs, line numbers, collapse.",
  group: "Text and code",
  entry: "code-block",
  import: "CodeBlock",
  a11y: [
    "The copy circle is named “Copy code” and confirms with “Copied”; with a title or tabs it stays in the header.",
    "The code is one tab stop, named after its title, and scrolls sideways with the arrow keys.",
  ],
};
const long = Array.from({ length: 30 }, (_, i) => `  { "id": "service_${String(i + 1).padStart(2, "0")}", "region": "${i % 2 ? "us" : "eu"}" },`).join("\n");
export const examples = [
  { id: "tabs", title: "SDK tabs", fn: "Tabs" },
  { id: "file", title: "File with highlighted lines", fn: "File" },
  { id: "collapse", title: "Collapsed beyond 24 lines", fn: "Collapse" },
  { id: "languages", title: "Languages", fn: "Languages" },
];
const sdks = [
  {
    label: "TypeScript",
    lang: "ts" as const,
    code: `import { Northwind } from "northwind";\n\nconst northwind = new Northwind({ apiKey: process.env.NORTHWIND_API_KEY });\n\nconst project = await northwind.projects.create({ name: "Checkout assistant" });\nconsole.log(project.id);`,
  },
  {
    label: "Python",
    lang: "python" as const,
    code: `import os\nfrom northwind import Northwind\n\nnorthwind = Northwind(api_key=os.environ["NORTHWIND_API_KEY"])\n\nproject = northwind.projects.create(name="Checkout assistant")\nprint(project.id)`,
  },
  {
    label: "cURL",
    lang: "bash" as const,
    code: `curl https://api.northwind.example/v1/projects \\\n  -H "Authorization: Bearer $NORTHWIND_API_KEY" \\\n  -d '{"name": "Checkout assistant"}'`,
  },
];
export function Tabs() {
  return (
    <div className="w-full">
      <CodeBlock tabs={sdks} />
    </div>
  );
}
export function File() {
  return (
    <div className="w-full">
      <CodeBlock
        title="compose.yaml"
        lang="yaml"
        lineNumbers
        highlightLines={[5, 6]}
        code={`services:\n  api:\n    image: ghcr.io/northwind/api:0.4.0\n    environment:\n      NORTHWIND_MASTER_KEY: \${NORTHWIND_MASTER_KEY}\n      NORTHWIND_DATABASE_URL: postgres://northwind@db/northwind\n    ports:\n      - "8080:8080"`}
      />
    </div>
  );
}
export function Collapse() {
  return (
    <div className="w-full">
      <CodeBlock lang="json" code={`[\n${long}\n]`} />
    </div>
  );
}
const languages = [
  {
    label: "Rust",
    lang: "rust" as const,
    code: `use std::time::Duration;\n\n/// Retries a request that failed.\n#[derive(Debug, Clone)]\npub struct Retry {\n    attempts: u32,\n    backoff: Duration,\n}\n\nimpl Retry {\n    pub fn next(&self, attempt: u32) -> Option<Duration> {\n        (attempt < self.attempts).then(|| self.backoff * 2u32.pow(attempt))\n    }\n}`,
  },
  {
    label: "Go",
    lang: "go" as const,
    code: `package main\n\nimport (\n\t"fmt"\n\t"os"\n)\n\n// main lists the services a key can call.\nfunc main() {\n\tkey := os.Getenv("NORTHWIND_API_KEY")\n\tif key == "" {\n\t\tfmt.Fprintln(os.Stderr, "set NORTHWIND_API_KEY")\n\t\tos.Exit(1)\n\t}\n\tfmt.Printf("reading services with %d characters of key\\n", len(key))\n}`,
  },
  {
    label: "SQL",
    lang: "sql" as const,
    code: `-- Requests and cost per service in the last 7 days\nSELECT service, count(*) AS requests, sum(cost_usd) AS cost\nFROM request_logs\nWHERE project = 'checkout' AND created_at > now() - INTERVAL '7 days'\nGROUP BY service\nORDER BY cost DESC\nLIMIT 10;`,
  },
  {
    label: "Dockerfile",
    lang: "dockerfile" as const,
    code: `FROM node:24-alpine AS build\nWORKDIR /app\nCOPY package.json pnpm-lock.yaml ./\nRUN corepack enable && pnpm install --frozen-lockfile\n# The server listens on 8080 inside the container\nENV PORT=8080\nCMD ["node", "dist/server.js"]`,
  },
  {
    label: ".env",
    lang: "dotenv" as const,
    code: `# Northwind\nNORTHWIND_URL=https://api.northwind.example\nNORTHWIND_API_KEY="nw_live_AbC123"\nNORTHWIND_TIMEOUT_SECONDS=30`,
  },
];
export function Languages() {
  return (
    <div className="w-full">
      <CodeBlock tabs={languages} />
    </div>
  );
}
const families = [
  {
    lang: "tsx" as const,
    code: `export function KeyRow({ name, created }: { name: string; created: Date }) {\n  return <Row label={name} onClick={() => open(name)}>{format(created)}</Row>;\n}`,
  },
  {
    lang: "python" as const,
    code: `@retry(times=3)\ndef order(number: str) -> Order:\n    """Read one order, by its number."""\n    return client.orders.get(f"order_{number}")`,
  },
  {
    lang: "bash" as const,
    code: `export NORTHWIND_URL="https://api.northwind.example"\n# List the services this key can call\ncurl -sS "$NORTHWIND_URL/v1/services" -H "Authorization: Bearer \${NORTHWIND_API_KEY}" | jq -r '.data[].id'`,
  },
  {
    lang: "shellsession" as const,
    code: `$ docker compose up -d --wait\n ✔ Container northwind-api  Healthy\n$ curl -s https://api.northwind.example/healthz\nok`,
  },
  { lang: "toml" as const, code: `[server]\nlisten = "0.0.0.0:8080"\nmax_body_bytes = 10_485_760 # 10 MiB\nstream = true` },
  { lang: "html" as const, code: `<!-- Sign-in link in an email -->\n<a href="https://api.northwind.example/sign-in" class="button">Sign in to Northwind</a>` },
  { lang: "css" as const, code: `.code-well > pre:hover {\n  color: var(--k-text);\n  padding: 16px;\n}` },
  {
    lang: "diff" as const,
    code: `--- a/compose.yaml\n+++ b/compose.yaml\n@@ -2,3 +2,3 @@\n   api:\n-    image: ghcr.io/northwind/api:0.4.0\n+    image: ghcr.io/northwind/api:0.4.1`,
  },
  {
    lang: "markdown" as const,
    code: `## Rotate a key\nOpen **Keys**, choose the key and select \`Rotate\`. See [API keys](https://docs.northwind.example/keys).`,
  },
];
const thousand = Array.from({ length: 1003 }, (_, i) => `log.info("request ${i + 1} routed to storefront")`).join("\n");

export function States() {
  return (
    <>
      <StateSection title="Variants">
        <div className="flex w-640 flex-col gap-24">
          <Tabs />
          <File />
          <CodeBlock lang="bash" code="curl -s https://api.northwind.example/healthz" />
        </div>
      </StateSection>
      <StateSection title="Collapsed, a long title, more than 999 lines, plain surface">
        <div className="flex w-640 flex-col gap-24">
          <Collapse />
          <CodeBlock title="deploy/northwind/production/eu-west-1/api/compose.override.yaml" lang="yaml" code={"services:\n  api:\n    restart: always"} />
          <CodeBlock lang="ts" lineNumbers highlightLines={[2, 3]} collapseAfter={6} code={thousand} />
          <div className="rounded-well bg-fill-1 p-8">
            <CodeBlock surface="plain" lang="json" code={'{ "service": "storefront", "active": true, "region": null }'} />
          </div>
        </div>
      </StateSection>
      <StateSection title="Languages">
        <div className="flex w-full max-w-640 flex-col gap-24">
          <Languages />
          {families.map((f) => (
            <CodeBlock key={f.lang} title={f.lang} lang={f.lang} code={f.code} copy={false} />
          ))}
        </div>
      </StateSection>
      <StateSection title="Wraps on phones">
        <div className="flex w-full max-w-640 flex-col gap-24">
          <CodeBlock
            lang="bash"
            wrap="phone"
            code={
              'curl https://api.northwind.example/v1/orders \\\n  -H "Authorization: Bearer $NORTHWIND_API_KEY" \\\n  -d \'{"customer": "cus_014", "items": ["sku_0042", "sku_0108"]}\''
            }
          />
          <CodeBlock
            lang="bash"
            wrap
            code={'curl https://api.northwind.example/v1/services -H "Authorization: Bearer $NORTHWIND_API_KEY" -H "Accept: application/json"'}
          />
        </div>
      </StateSection>
      <StateSection title="Wraps at 320px between words, never inside a flag; a word wider than the line wraps inside itself">
        <div className="flex w-320 max-w-full flex-col gap-24">
          <CodeBlock lang="bash" wrap code="docker compose -f deploy/compose.yaml up -d --wait --force-recreate api web" />
          <CodeBlock lang="text" wrap code="docker compose -f deploy/compose.yaml up -d --wait --force-recreate api web" />
          <CodeBlock lang="bash" wrap code="curl https://api.northwind.example/v1/projects/proj_01JC8Z3V5N2M4K7Q9R6T/services/email/routes" />
        </div>
      </StateSection>
    </>
  );
}
