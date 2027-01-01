import { expect, test, type Page } from "@playwright/test";
import { hydrated, open } from "./support";

const pane = (page: Page) => page.locator("[data-preview] .pv-stage").first();
test("Switch toggles once with Space", async ({ page }) => {
  await open(page, "/components/switch");
  const toggle = pane(page).locator("[role=switch]").first();
  const before = await toggle.getAttribute("aria-checked");
  await toggle.focus();
  await page.keyboard.press(" ");
  await expect(toggle).not.toHaveAttribute("aria-checked", before ?? "");
});

test("Menu opens with Enter, moves with arrows and returns focus on Escape", async ({ page }) => {
  await open(page, "/components/menu");
  const trigger = page.getByRole("button", { name: "Move to project" });
  await trigger.scrollIntoViewIfNeeded();
  await hydrated(page);
  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.waitForSelector("[data-side][role=menu]");
  await page.keyboard.press("ArrowDown");
  const role = await page.evaluate(() => document.activeElement?.getAttribute("role"));
  expect(["menuitem", "menuitemcheckbox", "menuitemradio"]).toContain(role);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("Dialog traps focus and returns it", async ({ page }) => {
  await open(page, "/components/dialog/examples");
  const trigger = page.locator("#ex-form .pv-stage button").first();
  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.waitForSelector("[role=dialog]");
  const inDialog = () => page.evaluate(() => !!document.activeElement?.closest("[role=dialog]"));
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    await expect.poll(inDialog).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

for (const [name, path, id] of [["CommandPalette returns focus to what opened it", "/components/command-palette", "basic"]] as const) {
  test(name, async ({ page }) => {
    await open(page, path);
    const opener = page.locator(`#ex-${id} .pv-stage button`).first();
    await opener.scrollIntoViewIfNeeded();
    await hydrated(page);
    await opener.focus();
    await page.keyboard.press("Enter");
    await page.waitForSelector("[role=dialog]");
    await expect.poll(() => page.evaluate(() => !!document.activeElement?.closest("[role=dialog]"))).toBe(true);
    await page.keyboard.press("Escape");
    await expect(opener).toBeFocused();
  });
}

test("Segmented moves with arrows", async ({ page }) => {
  await open(page, "/components/segmented");
  const radios = pane(page).locator("[role=radio]");
  const checked = () => radios.evaluateAll((els) => els.findIndex((e) => e.getAttribute("aria-checked") === "true" || e.hasAttribute("data-checked")));
  const start = await checked();
  await radios.nth(start).focus();
  await page.keyboard.press("ArrowRight");
  expect(await checked()).not.toBe(start);
});

test("Tabs move with arrows", async ({ page }) => {
  await open(page, "/components/tabs");
  const tab = pane(page).locator("[role=tab]").first();
  await tab.focus();
  await page.keyboard.press("ArrowRight");
  expect(
    await page.evaluate(
      () => document.activeElement?.getAttribute("role") === "tab" && document.activeElement !== document.querySelector(".pv-stage [role=tab]"),
    ),
  ).toBe(true);
});

test("Select opens with Enter and returns focus on Escape", async ({ page }) => {
  await open(page, "/components/select");
  const trigger = pane(page).locator("[role=combobox]").first();
  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.waitForSelector("[role=listbox]");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("⌘K opens the search and Escape closes it", async ({ page }) => {
  await open(page, "/installation");
  await page.keyboard.press("Meta+k");
  await page.waitForSelector("[role=dialog] input");
  expect(await page.evaluate(() => document.activeElement?.tagName)).toBe("INPUT");
  await page.keyboard.press("Escape");
  await expect(page.locator("[role=dialog]")).toHaveCount(0);
});

test("Sidebar collapses with [ and hands focus to the control that brings it back", async ({ page }) => {
  await open(page, "/components/button");
  await page.locator("nav[data-sidebar-root] a").first().focus();
  await page.keyboard.press("[");
  await expect(page.locator("html")).toHaveAttribute("data-sidebar-collapsed", /.*/);
  await expect(page.locator("[data-sidebar-expand]").first()).toBeFocused();
  await page.keyboard.press("[");
  await expect(page.locator("html")).not.toHaveAttribute("data-sidebar-collapsed", /.*/);
});
