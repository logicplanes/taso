import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

const src = join(__dirname, "..");
const css = readFileSync(join(__dirname, "taso.css"), "utf8");
const filesIn = (dir: string, kind: RegExp) =>
  readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((file) => kind.test(file) && !/\.test\./.test(file))
    .map((file) => readFileSync(join(dir, file), "utf8"));
// What the parts and the site are written with, and what the rules of the package offer an app.
const uses = [
  ...filesIn(src, /\.tsx?$/),
  ...filesIn(join(src, "../foundations"), /\.md$/),
  ...filesIn(join(src, "../../../apps/showcase/src"), /\.(?:tsx?|astro|css|mdx)$/),
  ...[...css.matchAll(/@(?:apply|variant) [^;{]+/g)].map(([use]) => use),
].join("\n");

const names = (rule: string) => [...css.matchAll(new RegExp(`^@${rule} ([\\w-]+\\*?)`, "gm"))].map(([, name]) => name!);

it("has no variant that nothing here uses: what only one app needs stands in that app", () => {
  expect(names("custom-variant").filter((name) => !new RegExp(`(?<![\\w-])${name}:|@variant ${name}\\b`).test(uses))).toEqual([]);
});

it("has no utility that nothing here uses", () => {
  const used = (name: string) => new RegExp(name.endsWith("*") ? `(?<![\\w-])${name.slice(0, -1)}` : `(?<![\\w-])${name}(?![\\w-])`).test(uses);
  expect(names("utility").filter((name) => !used(name))).toEqual([]);
});
