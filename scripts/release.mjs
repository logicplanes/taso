// `pnpm release <version>`: sets the version of every package and moves the changelog's Unreleased section under it.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import semver from "semver";
import { released } from "./changelog.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifests = ["package.json", "packages/tokens/package.json", "packages/ui/package.json", "apps/showcase/package.json"];
const read = (file) => readFileSync(join(root, file), "utf8");
const write = (file, text) => writeFileSync(join(root, file), text);

const version = process.argv[2] ?? "";
const current = JSON.parse(read("package.json")).version;
if (semver.valid(version) !== version || semver.lt(version, current)) {
  console.error(`Usage: pnpm release <version>, such as ${semver.inc(current, "patch")}. The current version is ${current}.`);
  process.exit(1);
}
const day = new Date().toISOString().slice(0, 10);
write("CHANGELOG.md", released(read("CHANGELOG.md"), version, day));
for (const file of manifests) write(file, read(file).replace(/"version": "[^"]+"/, `"version": "${version}"`));
execFileSync("pnpm", ["build:packages"], { cwd: root, stdio: "inherit" });
execFileSync("pnpm", ["--filter", "taso-showcase", "lastmod", day], { cwd: root, stdio: "inherit" });
console.log(`Taso ${version}: merge this as a pull request, then tag its commit v${version} and push the tag.`);
