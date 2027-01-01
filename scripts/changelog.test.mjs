import assert from "node:assert/strict";
import { test } from "node:test";
import { released, sectionOf } from "./changelog.mjs";

const LOG = "# Changelog\n\n## Unreleased\n\n### Added\n\n- A part.\n\n## 0.1.1 (2027-01-02)\n\n- A fix.\n\n## 0.1.10 (2027-01-01)\n\n- The first.\n";

test("a version's section is found by its whole number and ends before the next", () => {
  assert.equal(sectionOf(LOG, "0.1.1"), "- A fix.");
  assert.equal(sectionOf(LOG, "0.1.10"), "- The first.");
  assert.equal(sectionOf(LOG, "Unreleased"), "### Added\n\n- A part.");
  assert.equal(sectionOf(LOG, "0.1"), null);
});

test("a release takes what was unreleased and leaves the heading empty for the next", () => {
  const log = released(LOG, "0.2.0", "2027-01-03");
  assert.equal(sectionOf(log, "Unreleased"), "");
  assert.equal(sectionOf(log, "0.2.0"), "### Added\n\n- A part.");
  assert.equal(sectionOf(log, "0.1.1"), "- A fix.");
});

test("a release needs something new and a version of its own", () => {
  assert.throws(() => released(LOG, "0.1.1", "2027-01-03"), /already has a section/);
  assert.throws(() => released(released(LOG, "0.2.0", "2027-01-03"), "0.2.1", "2027-01-03"), /nothing under Unreleased/);
});
