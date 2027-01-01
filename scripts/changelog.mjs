/** The changelog's section of a version, without its heading; null when it has none. */
export function sectionOf(changelog, version) {
  const lines = changelog.split("\n");
  const start = lines.findIndex((line) => line === `## ${version}` || line.startsWith(`## ${version} `));
  if (start === -1) return null;
  const length = lines.slice(start + 1).findIndex((line) => line.startsWith("## "));
  return lines
    .slice(start + 1, length === -1 ? undefined : start + 1 + length)
    .join("\n")
    .trim();
}

/** The changelog with what stood under Unreleased moved under the version and its day. */
export function released(changelog, version, day) {
  if (sectionOf(changelog, version) !== null) throw new Error(`CHANGELOG.md already has a section for ${version}.`);
  if (!sectionOf(changelog, "Unreleased")) throw new Error("CHANGELOG.md has nothing under Unreleased.");
  return changelog.replace("## Unreleased\n", `## Unreleased\n\n## ${version} (${day})\n`);
}
