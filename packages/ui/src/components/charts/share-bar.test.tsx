import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { formatCompact } from "../../format/index.js";
import { ShareBar } from "./share-bar.js";

const slices = [
  { id: "a", label: "Checkout assistant", value: 990 },
  { id: "b", label: "Docs search", value: 9 },
  { id: "c", label: "Fraud screening", value: 1, color: "var(--k-viz-3)" },
];
const wide = (width: number) => {
  vi.spyOn(Element.prototype, "getClientRects").mockReturnValue([{}] as unknown as DOMRectList);
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(width);
};
const legend = () => screen.getByRole("list", { name: "Legend" });
const entries = () =>
  within(legend())
    .getAllByRole("listitem")
    .map((li) => li.textContent);
const parts = (c: HTMLElement) => [...c.querySelectorAll<HTMLElement>("[role=img] > span")];
const faded = (c: HTMLElement) => parts(c).map((el) => el.classList.contains("opacity-40"));
const tooltip = (c: HTMLElement) => c.querySelector("[role=presentation]");
const mouse = { pointerType: "mouse" };

afterEach(() => vi.restoreAllMocks());

describe("ShareBar", () => {
  it("names every part with its value and share, draws the ones there are, and passes both kinds of ref on", () => {
    const ref = createRef<HTMLDivElement>();
    const { container, rerender } = render(
      <ShareBar ref={ref} aria-label="Spend by project" slices={[...slices, { id: "d", label: "Unused", value: 0 }]} formatValue={(v) => `$${v}`} />,
    );
    expect(ref.current).toBe(container.firstElementChild);
    expect(screen.getByRole("img", { name: "Spend by project: Checkout assistant $990 (99%), Docs search $9 (1%), Fraud screening $1 (<1%)" })).toBeVisible();
    expect(parts(container)).toHaveLength(3);
    expect(parts(container)[2]!.style.background).toBe("var(--k-viz-3)");
    expect(entries()).toEqual(["Checkout assistant99%$990", "Docs search1%$9", "Fraud screening<1%$1", "Unused$0"]);
    const fnRef = vi.fn();
    rerender(<ShareBar ref={fnRef} aria-label="Spend by project" slices={slices} legend={false} />);
    expect(fnRef).toHaveBeenCalledWith(container.firstElementChild);
    expect(container.querySelector("ul")).toBeNull();
  });

  it("stands in columns where all parts fit on one line, and in rows with the figures at the end where they don't", () => {
    wide(760);
    const { unmount } = render(<ShareBar aria-label="Spend" slices={slices} />);
    expect(legend()).toHaveClass("flex");
    expect(entries()[0]).toBe("Checkout assistant99099%");
    unmount();
    wide(344);
    render(<ShareBar aria-label="Spend" slices={slices} />);
    expect(legend()).toHaveClass("grid");
    expect(entries()[0]).toBe("Checkout assistant99%990");
  });

  it("leaves the shares to the pointer where the columns have no room for them", () => {
    wide(496);
    const { container } = render(
      <ShareBar
        aria-label="Traffic"
        formatShort={formatCompact}
        slices={[
          { id: "search", label: "Search", value: 62_019_040 },
          { id: "direct", label: "Direct", value: 60_376_025 },
          { id: "newsletter", label: "Newsletter", value: 7_096_747 },
          { id: "partners", label: "Partners", value: 5_590_700 },
          { id: "print", label: "Print", value: 288_849 },
        ]}
      />,
    );
    expect(legend()).toHaveClass("flex");
    expect(entries()).toEqual(["Search62M", "Direct60.4M", "Newsletter7.1M", "Partners5.59M", "Print288.8K"]);
    fireEvent.pointerMove(within(legend()).getByText("62M"), mouse);
    expect(tooltip(container)).toHaveTextContent("Search62,019,04046%");
  });

  it("without a legend, says the name and figures of the part under the pointer and fades the others", () => {
    const { container } = render(<ShareBar aria-label="Spend" slices={slices} legend={false} />);
    const at = [
      { left: 0, right: 280 },
      { left: 282, right: 296 },
      { left: 298, right: 300 },
    ];
    parts(container).forEach((el, i) => {
      el.getBoundingClientRect = () => ({ ...at[i]!, width: at[i]!.right - at[i]!.left }) as DOMRect;
    });
    const bar = container.querySelector("[role=img]")!.parentElement!;
    fireEvent.pointerMove(bar, { ...mouse, clientX: 100 });
    expect(faded(container)).toEqual([false, true, true]);
    expect(tooltip(container)).toHaveTextContent("Checkout assistant99099%");
    fireEvent.pointerMove(bar, { ...mouse, clientX: 295 });
    expect(faded(container), "a part of two pixels is easy to reach").toEqual([true, true, false]);
    fireEvent.pointerMove(bar, { ...mouse, clientX: 288 });
    expect(faded(container)).toEqual([true, false, true]);
    fireEvent.pointerLeave(bar, mouse);
    expect(faded(container)).toEqual([false, false, false]);
    expect(tooltip(container)).toBeNull();
  });

  it("answers in its legend where that says everything, and covers nothing with a tooltip", () => {
    const { container } = render(<ShareBar aria-label="Spend" slices={slices} />);
    const quiet = () => [...legend().children].map((li) => li.classList.contains("opacity-50"));
    fireEvent.pointerMove(within(legend()).getByText("Docs search"), mouse);
    expect(faded(container)).toEqual([true, false, true]);
    expect(quiet()).toEqual([true, false, true]);
    fireEvent.pointerLeave(within(legend()).getByText("Docs search").closest("li")!, mouse);
    expect(quiet()).toEqual([false, false, false]);
    fireEvent.pointerMove(container.querySelector("[role=img]")!, { ...mouse, clientX: 0 });
    expect(quiet().filter(Boolean)).toHaveLength(2);
    expect(tooltip(container)).toBeNull();
  });

  it("is one stop for the keyboard, whose arrows go from part to part and are read out", () => {
    const { container } = render(<ShareBar aria-label="Spend" slices={slices} />);
    expect(container.querySelectorAll("[tabindex='0']")).toHaveLength(1);
    const bar = screen.getByRole("img");
    act(() => bar.focus());
    fireEvent.keyDown(bar, { key: "Home" });
    expect(faded(container)).toEqual([false, true, true]);
    fireEvent.keyDown(bar, { key: "ArrowRight" });
    expect(container.querySelector("[aria-live]")).toHaveTextContent("Docs search 9 (1%)");
    fireEvent.keyDown(bar, { key: "Escape" });
    expect(faded(container)).toEqual([false, false, false]);
  });

  it("names the parts it already knows while only their values load", () => {
    const { container, rerender } = render(<ShareBar aria-label="Spend" slices={slices.map((s) => ({ ...s, value: 0 }))} loading="values" />);
    const list = () => container.querySelector("ul")!;
    expect(container.firstElementChild).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByRole("img")).toBeNull();
    expect(list()).not.toHaveAttribute("aria-hidden");
    expect([...list().children].map((li) => li.textContent)).toEqual(slices.map((s) => s.label));
    rerender(<ShareBar aria-label="Spend" slices={slices} />);
    expect(container.firstElementChild).not.toHaveAttribute("aria-busy");
    expect(list()).toHaveTextContent(slices[0]!.label);
  });

  it("holds the room of the parts it may show while they load, in the form they will have", () => {
    wide(344);
    const names = ["Checkout assistant", "Docs search"];
    const { container, rerender } = render(<ShareBar aria-label="Spend" slices={[]} loading entries={3} names={names} />);
    const list = () => container.querySelector("ul")!;
    expect(container.firstElementChild).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByRole("img")).toBeNull();
    expect(list()).toHaveAttribute("aria-hidden", "true");
    expect(list().children).toHaveLength(3);
    expect(list()).toHaveClass("grid");
    expect(list().style.gridTemplateRows).toBe("repeat(3, var(--spacing-28))");
    rerender(<ShareBar aria-label="Spend" slices={slices.slice(0, 1)} entries={3} names={names} />);
    expect(list()).toHaveClass("grid");
    expect(list().style.gridTemplateRows, "one part keeps the room of three").toBe("repeat(3, var(--spacing-28))");
    expect(list()).not.toHaveAttribute("aria-hidden");
  });

  it("counts the longest names it may show, so the columns don't become rows when the parts come", () => {
    wide(500);
    const long = "A project whose name is longer than any column of a card has room for";
    const { container, rerender } = render(<ShareBar aria-label="Spend" slices={[]} loading entries={2} names={["Web", "App", long]} />);
    expect(container.querySelector("ul")).toHaveClass("grid");
    rerender(<ShareBar aria-label="Spend" slices={slices.slice(1)} entries={2} names={["Web", "App", long]} />);
    expect(container.querySelector("ul")).toHaveClass("grid");
    rerender(<ShareBar aria-label="Spend" slices={slices.slice(1)} entries={2} names={["Web", "App"]} />);
    expect(container.querySelector("ul")).toHaveClass("flex");
  });

  it("says that there is nothing in one quiet line under an empty bar, which is no stop for the keyboard", () => {
    const { container } = render(<ShareBar aria-label="Spend" slices={[]} />);
    expect(screen.getByRole("img", { name: "Spend: No data for this period" })).toHaveClass("bar-track");
    expect(screen.getByText("No data for this period")).toBeVisible();
    expect(container.querySelector("[tabindex]")).toBeNull();
  });
});
