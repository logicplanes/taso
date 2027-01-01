import { expect, test } from "@playwright/test";
import { componentPages, examplePages, growToContent, nextFrame, open } from "./support";

const pages = [...componentPages, ...examplePages];

test.describe("phone width", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  for (const path of pages) {
    test(path, async ({ page }) => {
      await open(page, path);
      await growToContent(page, 390);
      const found = await page.evaluate(() => {
        const out: string[] = [];
        const overflow = document.documentElement.scrollWidth - innerWidth;
        if (overflow > 0) out.push(`the page scrolls sideways by ${overflow}px`);
        for (const pane of document.querySelectorAll("[data-preview]")) {
          const box = pane.getBoundingClientRect();
          for (const el of pane.querySelectorAll(".pv-stage *")) {
            const r = el.getBoundingClientRect();
            if (!r.width || !r.height) continue;
            const cs = getComputedStyle(el);
            if (el.tagName === "INPUT" && (cs.opacity === "0" || r.width <= 2)) continue;
            if (cs.position === "fixed") continue;
            let scroller = el.parentElement;
            let contained = false;
            while (scroller && scroller !== pane) {
              if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(scroller).overflowX)) {
                contained = true;
                break;
              }
              scroller = scroller.parentElement;
            }
            if (contained) continue;
            if (r.right > box.right + 1 || r.left < box.left - 1) {
              out.push(
                `${pane.id || "preview"}: ${el.tagName.toLowerCase()} "${(el.textContent ?? "").trim().slice(0, 32)}" spans ${Math.round(r.left - box.left)}–${Math.round(r.right - box.left)} of ${Math.round(box.width)}px`,
              );
              break;
            }
          }
        }
        return out;
      });
      expect(found).toEqual([]);
    });
  }
});

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test.describe(`no resize loops with ${reducedMotion}`, () => {
    test.use({ reducedMotion });
    for (const path of pages) {
      test(path, async ({ page }) => {
        await page.addInitScript(() => {
          Object.assign(window, { resizeLoops: 0 });
          window.addEventListener("error", (event) => {
            if (String(event.message).includes("ResizeObserver loop")) {
              Object.assign(window, { resizeLoops: (window as unknown as { resizeLoops: number }).resizeLoops + 1 });
            }
          });
        });
        await open(page, path);
        for (const width of [1024, 390, 1440]) {
          await page.setViewportSize({ width, height: 900 });
          await nextFrame(page);
        }
        const triggers = page.locator("main [aria-haspopup='dialog']:not(:disabled, [aria-disabled=true], [inert] *):visible");
        const popups = page.locator(":is([role=dialog], [role=alertdialog]):visible");
        const count = Math.min(await triggers.count(), 6);
        for (let i = 0; i < count; i++) {
          const before = await popups.count();
          await triggers.nth(i).click({ timeout: 5000 });
          await expect.poll(() => popups.count()).toBeGreaterThan(before);
          await page.keyboard.type("g");
          await nextFrame(page);
          await page.keyboard.press("Escape");
          await page.keyboard.press("Escape");
          await expect(popups).toHaveCount(before);
        }
        expect(await page.evaluate(() => (window as unknown as { resizeLoops: number }).resizeLoops)).toBe(0);
      });
    }
  });
}

test("the home page counts the components the sidebar lists, each with its own page", async ({ page }) => {
  await open(page, "/");
  const listed = page.locator('nav[data-sidebar-root] a[href^="/components/"]');
  await expect(page.getByRole("heading", { level: 2, name: "Components" })).toContainText(String(componentPages.length));
  await expect(listed).toHaveCount(componentPages.length);
});

test("table rows keep their padding when text and links wrap, and one-line rows stay 40px", async ({ page }) => {
  await open(page, "/components/table/states");
  const rows = await page.locator("main table tbody tr").evaluateAll((trs) =>
    trs.map((tr) => {
      const cells = [...tr.querySelectorAll("td")];
      return {
        height: tr.getBoundingClientRect().height,
        wraps: cells.some((td) => {
          const range = document.createRange();
          range.selectNodeContents(td);
          return range.getBoundingClientRect().height > parseFloat(getComputedStyle(td).lineHeight) * 1.5;
        }),
        padding: cells.map((td) => {
          const range = document.createRange();
          range.selectNodeContents(td);
          const text = range.getBoundingClientRect();
          const box = td.getBoundingClientRect();
          return Math.min(text.top - box.top, box.bottom - text.bottom);
        }),
      };
    }),
  );
  expect(rows.some((r) => r.wraps)).toBe(true);
  for (const row of rows) {
    if (!row.wraps) expect(row.height).toBe(40);
    for (const padding of row.padding) expect(padding).toBeGreaterThanOrEqual(10);
  }
  const links = await page
    .locator("main table a")
    .evaluateAll((as) => as.map((a) => ({ display: getComputedStyle(a).display, fragments: a.getClientRects().length })));
  expect(links.every((l) => l.display === "inline")).toBe(true);
  expect(links.some((l) => l.fragments > 1)).toBe(true);
});

test("a name stands on the line of its row's figures, and every row of a table ends on a line", async ({ page }) => {
  await open(page, "/components/table/states");
  const table = page.getByRole("table", { name: "Plans" }).first();
  const rows = await table.locator("tbody tr").evaluateAll((trs) =>
    trs.map((tr) => {
      const middles = [...tr.querySelectorAll("td")].map((td) => {
        const words = document.createTreeWalker(td, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        range.selectNodeContents(words.nextNode()!);
        const box = range.getBoundingClientRect();
        return (box.top + box.bottom) / 2;
      });
      return {
        off: Math.max(...middles) - Math.min(...middles),
        lines: [...tr.querySelectorAll("td")].every((td) => getComputedStyle(td).boxShadow !== "none"),
      };
    }),
  );
  expect(rows.length).toBeGreaterThan(2);
  for (const row of rows) {
    expect(row.off).toBeLessThanOrEqual(1);
    expect(row.lines).toBe(true);
  }
});

for (const at of ["", "/de", "/zh-CN"])
  test(`a share bar's parts stand whole on one line or in rows that end with the bar ${at}`, async ({ page }) => {
    await open(page, `${at}/components/share-bar`);
    const bar = page.getByRole("img", { name: /^Requests by region[:：]/ }).nth(1);
    const legend = bar.locator("xpath=../../ul");
    await legend.scrollIntoViewIfNeeded();
    const stands = async () => {
      const end = (await bar.boundingBox())!;
      const items = await legend.locator("li").evaluateAll((all) =>
        all.map((li) => {
          const box = li.getBoundingClientRect();
          const words = [...li.querySelectorAll<HTMLElement>("span")];
          return {
            top: Math.round(box.top),
            right: Math.round(box.right),
            cut: words.some((w) => w.scrollWidth > w.clientWidth && getComputedStyle(w).overflow !== "visible"),
          };
        }),
      );
      expect(items).toHaveLength(3);
      return {
        cut: items.filter((i) => i.cut).length,
        lines: new Set(items.map((i) => i.top)).size,
        inside: items.every((i) => i.right <= Math.round(end.x + end.width)),
        flush: items.every((i) => i.right === Math.round(end.x + end.width)),
      };
    };
    await expect.poll(stands).toMatchObject({ cut: 0, inside: true, lines: 1 });
    await page.setViewportSize({ width: 390, height: 844 });
    await expect.poll(stands).toMatchObject({ cut: 0, flush: true, lines: 3 });
  });
