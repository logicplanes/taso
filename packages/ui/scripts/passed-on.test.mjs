import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { merged, passedOn, passedOnBy } from "./passed-on.mjs";

test("knows which modules a collecting file passes values on from, each once, and leaves out types", () => {
  const root = mkdtempSync(join(tmpdir(), "passed-on-"));
  mkdirSync(join(root, "menu"));
  for (const file of ["cn.ts", "tone.ts", "menu/menu.tsx"]) writeFileSync(join(root, file), "");
  const index = join(root, "index.ts");
  writeFileSync(
    index,
    [
      'export { cn } from "./cn.js";',
      'export { mergeConfig, type Config } from "./cn.js";',
      'export type { Tone } from "./tone.js";',
      'export { type ToneName } from "./tone.js";',
      'export {\n  Menu,\n  MenuItem,\n} from "./menu/menu.js";',
    ].join("\n"),
  );
  expect([...passedOn(index)]).toEqual([
    [join(root, "cn.ts"), ["cn", "mergeConfig"]],
    [join(root, "menu/menu.tsx"), ["Menu", "MenuItem"]],
  ]);
  const utils = join(root, "utils.ts");
  writeFileSync(utils, 'export { cn } from "./cn.js";\nexport { toneOf } from "./tone.js";');
  expect([...passedOnBy([index, utils])]).toEqual([
    [join(root, "cn.ts"), ["cn", "mergeConfig"]],
    [join(root, "menu/menu.tsx"), ["Menu", "MenuItem"]],
    [join(root, "tone.ts"), ["toneOf"]],
  ]);
  writeFileSync(index, 'export { gone } from "./gone.js";');
  expect(() => passedOn(index)).toThrow("there is no ./gone.ts");
});

test("names the built files where whoever takes one module loads another with it", () => {
  const files = [
    ["a.js", ["/src/pointer.ts", "/src/list.tsx"]],
    ["b.js", ["/src/cn.ts", "/src/private.ts"]],
  ];
  expect(merged(files, ["/src/pointer.ts", "/src/list.tsx", "/src/cn.ts"])).toEqual([["a.js", ["/src/pointer.ts", "/src/list.tsx"]]]);
});
