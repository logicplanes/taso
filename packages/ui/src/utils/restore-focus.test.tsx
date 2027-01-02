import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AlertDialog, Dialog } from "../components/dialog/dialog.js";
import { CommandPalette } from "../components/command-palette/command-palette.js";
import { Sheet } from "../components/sheet/sheet.js";

const frames = () => act(() => vi.runAllTimersAsync());

beforeEach(() => vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame"] }));
afterEach(() => vi.useRealTimers());

/** An app that takes a layer out of the page instead of closing it, as one shown only while there is something to show. */
function Shown({ layer }: { layer: (close: () => void) => ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Edit key
      </button>
      <button type="button">Another</button>
      {open && layer(() => setOpen(false))}
    </>
  );
}

describe("a layer that leaves the page while it is open gives the focus back", () => {
  it.each<[string, (close: () => void) => ReactNode]>([
    [
      "Dialog",
      (close) => (
        <Dialog open onOpenChange={close} title="Edit key">
          <input aria-label="Name" />
        </Dialog>
      ),
    ],
    [
      "AlertDialog",
      (close) => (
        <AlertDialog open onOpenChange={close} title="Delete the key?" description="It is gone then." confirmLabel="Delete" onConfirm={() => undefined} />
      ),
    ],
    [
      "Sheet",
      (close) => (
        <Sheet open onOpenChange={close} title="Key">
          <input aria-label="Name" />
        </Sheet>
      ),
    ],
    ["CommandPalette", (close) => <CommandPalette open onOpenChange={close} groups={[{ label: "Go to", items: [{ id: "keys", label: "Keys" }] }]} />],
  ])("%s", async (_, layer) => {
    render(<Shown layer={layer} />);
    const opener = screen.getByRole("button", { name: "Edit key" });
    await userEvent.click(opener);
    await frames();
    expect(opener).not.toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await frames();
    expect(document.querySelector("[role=dialog], [role=alertdialog]")).toBeNull();
    expect(opener).toHaveFocus();
  });
});
