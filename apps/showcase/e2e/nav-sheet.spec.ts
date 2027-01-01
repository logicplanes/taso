import { expect, test, type Page } from "@playwright/test";
import { hydrated, open, settle } from "./support";

const NAV_SHEET = /\/sidebar-sheet\.[\w-]+\.js(\?retry=\d+)?$/;

async function holdSheet(page: Page) {
  let release!: () => void;
  const arrived = new Promise<void>((resolve) => (release = resolve));
  const asked: string[] = [];
  await page.route(NAV_SHEET, async (route) => {
    asked.push(route.request().url());
    await arrived;
    await route.continue();
  });
  return { release, asked };
}

const example = (page: Page) => page.locator("#ex-page .pv-stage").first();
const sheet = (page: Page) => page.getByRole("dialog", { name: "Navigation" });

test.describe("phone width", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("the navigation toggle opens the sheet once the network is back after its code failed to load", async ({ page }) => {
    let offline = true;
    const asked: string[] = [];
    await page.route(NAV_SHEET, async (route) => {
      asked.push(new URL(route.request().url()).search);
      if (offline) return route.abort("internetdisconnected");
      return route.continue();
    });
    await open(page, "/components/sidebar/examples");
    await expect.poll(() => asked, { message: "the sheet's code was preloaded once the page was idle" }).toContain("");
    const toggle = example(page).getByRole("button", { name: "Open navigation" });
    await toggle.scrollIntoViewIfNeeded();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await settle(page);

    // The page asks for the code by itself; each tap then asks once more, under an address of its own.
    const before = asked.length;
    await toggle.tap();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(sheet(page)).toHaveCount(0);
    expect(asked).toHaveLength(before + 1);

    offline = false;
    await toggle.tap();
    await expect(sheet(page).getByRole("link", { name: "Overview" })).toBeVisible();
    expect(asked).toHaveLength(before + 2);
    expect(new Set(asked).size, "a failed address is never asked again").toBe(asked.length);
  });

  test("a tap taken back with Escape before the sheet's code arrives never opens the sheet late", async ({ page }) => {
    const held = await holdSheet(page);
    await page.goto("/components/sidebar/examples");
    const toggle = example(page).getByRole("button", { name: "Open navigation" });
    await toggle.scrollIntoViewIfNeeded();
    await hydrated(page);
    await expect.poll(() => held.asked.length, { message: "the sheet's code is on its way" }).toBeGreaterThan(0);

    await toggle.tap();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.tap();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await toggle.tap();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    held.release();
    await settle(page);
    await expect(sheet(page)).toHaveCount(0);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.tap();
    await expect(sheet(page).getByRole("link", { name: "Overview" })).toBeVisible();
  });
});
