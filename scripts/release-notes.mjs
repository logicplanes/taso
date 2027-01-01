// `node scripts/release-notes.mjs <version>` prints the changelog's section of the version, for the release on GitHub.
import { readFileSync } from "node:fs";
import { sectionOf } from "./changelog.mjs";

const version = process.argv[2] ?? "";
const notes = sectionOf(readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8"), version);
if (!notes) {
  console.error(`CHANGELOG.md says nothing about ${version || "a version without a number"}.`);
  process.exit(1);
}
console.log(notes);
