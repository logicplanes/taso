import { expect, test } from "@playwright/test";
import { componentPages, open } from "./support";
import families from "../src/lib/families.json" with { type: "json" };

test("the menu lists every component once, under its family", async ({ page }) => {
  await open(page, "/components/segmented");
  const nav = page.getByRole("navigation", { name: "Documentation" });
  const links = await nav.locator('a[href^="/components/"]').evaluateAll((els) => els.map((el) => el.getAttribute("href")));
  expect([...links].sort()).toEqual([...componentPages].sort());
  for (const family of families) await expect(nav.getByText(family, { exact: true })).toBeAttached();
});

test("a component's page shows its kinds, its states and when another fits better before its properties", async ({ page }) => {
  await open(page, "/components/select");
  expect(
    await page
      .locator("main h2[id]")
      .allTextContents()
      .then((all) => all.map((x) => x.trim())),
  ).toEqual(["Kinds", "States", "When to use another", "Examples", "Import", "Props"]);
  const kinds = page.locator("section").filter({ has: page.locator("#kinds") });
  await expect(kinds.getByRole("listitem")).toHaveCount(3);
  await expect(kinds.getByRole("combobox").first()).toBeVisible();
  await page.getByRole("link", { name: "Combobox", exact: true }).last().click();
  await expect(page).toHaveURL(/\/components\/combobox$/);
});

test("the cells of a page's kinds fill every row, wide and on a phone", async ({ page }) => {
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await open(page, "/components/segmented");
    const list = page
      .locator("section")
      .filter({ has: page.locator("#kinds") })
      .getByRole("list");
    const { cells, box } = await list.evaluate((ul) => ({
      box: ul.getBoundingClientRect().toJSON() as DOMRect,
      cells: [...ul.children].map((li) => li.getBoundingClientRect().toJSON() as DOMRect),
    }));
    const ends = new Map<number, number>();
    for (const c of cells) ends.set(Math.round(c.top), Math.max(ends.get(Math.round(c.top)) ?? 0, c.right));
    for (const end of ends.values()) expect(end, `at ${width}`).toBeCloseTo(box.right, 0);
  }
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  for (const [button, what] of [
    ["Open navigation", "navigation"],
    ["Search", "search"],
  ] as const)
    test(`a tap on the bar before the page is awake still opens the ${what}`, async ({ page }) => {
      let wake!: () => void;
      const awake = new Promise<void>((resolve) => (wake = resolve));
      await page.route(/\/DocsSidebar\.[\w-]+\.js$/, async (route) => {
        await awake;
        await route.continue();
      });
      await page.goto("/components/button");
      const bar = page.getByRole("banner").getByRole("button", { name: button });
      await expect.poll(() => bar.evaluate((el) => Boolean((el as HTMLButtonElement).onclick))).toBe(true);
      await bar.tap();
      await expect(page.getByRole("dialog")).toHaveCount(0);
      wake();
      await expect(page.getByRole("dialog")).toBeVisible();
    });
});
