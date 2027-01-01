import { afterEach, describe, expect, it, vi } from "vitest";
import { devWarn, warnControlled, warnMissingName, warnStylingClassName } from "../utils/dev.js";

afterEach(() => vi.restoreAllMocks());

describe("developer warnings", () => {
  it("warns once per message about styling, names and controlled values", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    warnStylingClassName("Button", "mt-8 bg-red-500 rounded-lg");
    warnStylingClassName("Button", "mt-8 w-full");
    warnStylingClassName("Button", undefined);
    warnMissingName("Button", false);
    warnMissingName("Button", true);
    warnControlled("Switch", "checked", true, undefined);
    warnControlled("Switch", "checked", true, () => undefined);
    devWarn("same message");
    devWarn("same message");
    expect(warn.mock.calls.map((c) => c[0])).toEqual([
      expect.stringContaining("Remove bg-red-500, rounded-lg"),
      expect.stringContaining("an icon-only control needs an aria-label"),
      expect.stringContaining("Use `defaultChecked`"),
      "[@logicplanes/taso] same message",
    ]);
  });
});
