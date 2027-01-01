import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { screenOf } from "../../../test/phone.js";
import { lazyModulesSettled } from "../../utils/lazy-module.js";
import { Sidebar } from "./sidebar.js";

const gate = vi.hoisted(() => {
  let open!: () => void;
  const promise = new Promise<void>((resolve) => (open = resolve));
  return { promise, open };
});
vi.mock("./sidebar-sheet.js", async (importOriginal) => {
  await gate.promise;
  return importOriginal();
});
await vi.importActual("./sidebar-sheet.js");

it("takes back with Escape or a press elsewhere what was asked for before its code came, and opens it once it is there", async () => {
  screenOf({ width: 390, height: 844, touch: true });
  const user = userEvent.setup();
  render(
    <Sidebar.Provider>
      <Sidebar aria-label="Pages">
        <Sidebar.Content>
          <Sidebar.Item href="#logs">Logs</Sidebar.Item>
        </Sidebar.Content>
      </Sidebar>
      <main data-sidebar-follows="">
        <Sidebar.Trigger />
        <button type="button">Elsewhere</button>
      </main>
    </Sidebar.Provider>,
  );
  const trigger = screen.getByRole("button", { name: "Open navigation" });
  await user.click(trigger);
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  await user.keyboard("{Escape}");
  expect(trigger).toHaveAttribute("aria-expanded", "false");

  await user.click(trigger);
  await user.click(screen.getByRole("button", { name: "Elsewhere" }));
  expect(trigger).toHaveAttribute("aria-expanded", "false");

  await user.click(trigger);
  await user.click(trigger);
  expect(trigger).toHaveAttribute("aria-expanded", "false");

  gate.open();
  await act(() => lazyModulesSettled());
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  await user.click(trigger);
  expect(await screen.findByRole("link", { name: "Logs" })).toBeVisible();
});
