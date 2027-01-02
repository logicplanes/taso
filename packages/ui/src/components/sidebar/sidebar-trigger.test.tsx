import { afterEach, describe, expect, it, vi } from "vitest";
import { StrictMode } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Sidebar } from "./sidebar.js";
import { screenOf } from "../../../test/phone.js";

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

const page = (button = true, hideBelow?: number) => (
  <StrictMode>
    <Sidebar.Provider hideBelow={hideBelow}>
      <Sidebar aria-label="Pages">
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.Item href="#logs" active>
              Logs
            </Sidebar.Item>
            <Sidebar.Item href="#keys">Keys</Sidebar.Item>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar>
      <main data-sidebar-follows="">{button && <Sidebar.Trigger />}</main>
    </Sidebar.Provider>
  </StrictMode>
);
const app = (hideBelow?: number) => render(page(true, hideBelow));

describe("Sidebar.Trigger", () => {
  it("opens the sidebar over the page in a small window, on the current page, and gets the focus back", async () => {
    screenOf({ width: 390, height: 844, touch: true });
    app();
    expect(screen.queryByRole("navigation", { name: "Pages" })).not.toBeInTheDocument();
    const button = screen.getByRole("button", { name: "Open navigation" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(button);
    expect(await screen.findByRole("dialog", { name: "Navigation" })).toBeVisible();
    await waitFor(() => expect(screen.getByRole("link", { name: "Logs" })).toHaveFocus());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(button).toHaveFocus());
  });

  it("closes the sidebar with the link that is followed", async () => {
    screenOf({ width: 390, height: 844, touch: true });
    app();
    await userEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    await userEvent.click(await screen.findByRole("link", { name: "Keys" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("closes what lies over the page when the window becomes wide, where the sidebar stands beside it", async () => {
    const turn = screenOf({ width: 390, height: 844, touch: true });
    app();
    await userEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    await screen.findByRole("dialog", { name: "Navigation" });
    turn({ width: 1280 });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(screen.getByRole("navigation", { name: "Pages" })).toBeInTheDocument();
  });

  it("brings a hidden sidebar back in a wide window", async () => {
    screenOf({ width: 1280 });
    app();
    await userEvent.keyboard("[[");
    const column = document.querySelector(".sidebar-motion")!;
    expect(column).toHaveStyle({ width: "0px" });
    await userEvent.click(screen.getByRole("button", { name: "Expand sidebar" }));
    expect(column).toHaveStyle({ width: "248px" });
  });

  it("leaves the sidebar beside the page in a small window of an app without the button, where nothing could open it", () => {
    screenOf({ width: 390, height: 844, touch: true });
    render(page(false));
    expect(screen.getByRole("navigation", { name: "Pages" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Logs" })).toBeInTheDocument();
  });

  it("knows about a button that comes later, and doesn't bring the sidebar back while the next page has none yet", () => {
    screenOf({ width: 390, height: 844, touch: true });
    const { rerender } = render(page(false));
    rerender(page(true));
    expect(screen.queryByRole("navigation", { name: "Pages" })).not.toBeInTheDocument();
    rerender(page(false));
    expect(screen.queryByRole("navigation", { name: "Pages" })).not.toBeInTheDocument();
  });

  it("keeps a picture of a sidebar in its place in a small window", () => {
    screenOf({ width: 390, height: 844, touch: true });
    app(0);
    expect(screen.getByRole("navigation", { name: "Pages" })).toBeInTheDocument();
  });
});
