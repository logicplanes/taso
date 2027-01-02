import { expect, test } from "@playwright/test";
import { open, slowMachine } from "./support";

test.use({ reducedMotion: "no-preference" });

test("an opening collapsible never scrolls its content inside the clip, so a press lands where it was aimed", async ({ page }) => {
  await slowMachine(page);
  await open(page, "/components/collapsible/examples");
  const trigger = page.getByRole("button", { name: "Retries" }).first();
  await trigger.scrollIntoViewIfNeeded();
  // From the keyboard it would open at once.
  await page.mouse.down();
  await page.mouse.up();
  const frames = await trigger.evaluate(
    (button) =>
      new Promise<{ moving: boolean; offset: number; scrollTop: number }[]>((done) => {
        const seen: { moving: boolean; offset: number; scrollTop: number }[] = [];
        (button as HTMLElement).click();
        const tick = () => {
          const panel = document.getElementById(button.getAttribute("aria-controls") ?? "");
          const content = panel?.firstElementChild;
          if (panel && content) {
            content.lastElementChild?.scrollIntoView({ block: "end" });
            const moving = panel.getAnimations().length > 0 || panel.hasAttribute("data-starting-style");
            seen.push({ moving, offset: Math.round(content.getBoundingClientRect().top - panel.getBoundingClientRect().top), scrollTop: panel.scrollTop });
            if (!moving && seen.length > 1) return done(seen);
          }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
  );
  expect(frames.filter((f) => f.moving).length, "frames sampled while the panel opens").toBeGreaterThan(2);
  expect(frames.filter((f) => f.offset !== 0 || f.scrollTop !== 0)).toEqual([]);
  const heights = await trigger.evaluate((button) => {
    const panel = document.getElementById(button.getAttribute("aria-controls") ?? "");
    return { panel: panel?.getBoundingClientRect().height, content: panel?.firstElementChild?.getBoundingClientRect().height };
  });
  expect(heights.panel).toBeGreaterThan(0);
  expect(heights.panel).toBe(heights.content);
});

test("a code block's tab shows its code in the frame after the press, in colour once its language is there, and nothing below it moves", async ({ page }) => {
  await slowMachine(page);
  let release!: () => void;
  const arrived = new Promise<void>((resolve) => (release = resolve));
  let asked = 0;
  await page.route(/\/python\.[\w-]+\.js$/, async (route) => {
    asked++;
    await arrived;
    await route.continue();
  });
  await page.goto("/components/code-block");
  const block = page.locator("[data-preview]").first();
  const panel = block.getByRole("tabpanel");
  await expect(block.locator("astro-island[ssr]")).toHaveCount(0);
  // Nothing is measured yet: on a machine this slow the highlighter alone takes seconds.
  await expect(panel.locator(".text-code-keyword").first()).toHaveText("import", { timeout: 15_000 });
  await expect.poll(() => asked, { message: "the other tabs' languages load once the page is idle" }).toBeGreaterThan(0);

  const press = (...names: string[]) =>
    block.evaluate(async (preview, labels) => {
      const tabs = [...preview.querySelectorAll<HTMLElement>("[role=tab]")];
      const below = document.querySelector("[data-toggle-code]")!;
      const before = below.getBoundingClientRect().top;
      for (const label of labels) {
        await new Promise((resolve) => setTimeout(resolve));
        tabs.find((tab) => tab.textContent === label)!.click();
      }
      return new Promise<{ tab: string | null | undefined; first: string | null | undefined; coloured: boolean; moved: number }>((done) =>
        requestAnimationFrame(() =>
          done({
            tab: preview.querySelector('[role=tab][aria-selected="true"]')?.textContent,
            first: preview.querySelector("[role=tabpanel] code > span")?.textContent,
            coloured: !!preview.querySelector("[role=tabpanel] [class*='text-code-']"),
            moved: below.getBoundingClientRect().top - before,
          }),
        ),
      );
    }, names);

  const python = { tab: "Python", first: "import os", moved: 0 };
  expect(await press("Python")).toEqual({ ...python, coloured: false });
  release();
  await expect(panel.locator(".text-code-string").first()).toHaveText('"NORTHWIND_API_KEY"');
  expect(await press("TypeScript")).toMatchObject({ tab: "TypeScript", coloured: true, moved: 0 });
  expect(await press("Python")).toEqual({ ...python, coloured: true });
  expect(await press("TypeScript", "cURL", "Python", "TypeScript", "Python")).toEqual({ ...python, coloured: true });
});
