import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AlertDialog, Dialog } from "./dialog.js";
import { Button } from "../button/button.js";
import { icons } from "../../icons/vocabulary.js";
import { Combobox } from "../combobox/combobox.js";
import { createRef, useState } from "react";
import { phone } from "../../../test/phone.js";

beforeEach(() => vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame"] }));
afterEach(() => vi.useRealTimers());

const frames = () => act(() => vi.runAllTimersAsync());

function OpenedFromOutside() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Rename key</Button>
      <Dialog open={open} onOpenChange={setOpen} title="Rename key">
        <input aria-label="Name" autoFocus />
      </Dialog>
    </>
  );
}

const QUESTION = {
  title: "Close without saving?",
  description: "What you entered here is lost.",
  confirmLabel: "Close without saving",
  cancelLabel: "Go back",
};

describe("Dialog", () => {
  it("with a picture is named by the title below it, and the picture scrolls with its text", async () => {
    render(
      <Dialog open title="Northwind on your own computer" picture={{ src: "/overview.webp", alt: "The overview" }} footer={<Button>Close</Button>}>
        <p>Your keys stay with you.</p>
      </Dialog>,
    );
    await frames();
    const dialog = screen.getByRole("dialog", { name: "Northwind on your own computer" });
    const picture = screen.getByRole("img", { name: "The overview" });
    expect(picture.compareDocumentPosition(screen.getByRole("heading", { name: "Northwind on your own computer" }))).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    const body = picture.closest("[data-dialog-body]");
    expect(body).not.toBeNull();
    expect(body).toContainElement(screen.getByText("Your keys stay with you."));
    expect(picture.closest("[data-layer-handle]"), "a finger on the picture scrolls").toBeNull();
    expect(dialog.querySelectorAll("[data-layer-handle]"), "it is dragged away by its top").toHaveLength(1);
  });

  it("to read has the focus on its text, whatever stands at its foot", async () => {
    render(
      <Dialog open reading title="News" footer={<Button variant="primary">Continue</Button>}>
        <p>A long text.</p>
      </Dialog>,
    );
    await frames();
    expect(screen.getByRole("group", { name: "News" })).toHaveFocus();
    expect(screen.getByRole("group", { name: "News" })).toContainElement(screen.getByText("A long text."));
  });

  it("opens from its trigger, closes with Escape and returns focus", async () => {
    render(
      <Dialog trigger={<Button>Create key</Button>} title="Create key" description="Applications use a key to call the gateway.">
        <p>Body</p>
      </Dialog>,
    );
    const trigger = screen.getByRole("button", { name: "Create key" });
    await userEvent.click(trigger);
    await frames();
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAccessibleName("Create key");
    await userEvent.keyboard("{Escape}");
    await frames();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
  it("asks before Escape or the close circle loses what was entered, and lets Cancel close at once", async () => {
    const onOpenChange = vi.fn();
    const dialog = (unsaved: boolean) => (
      <Dialog
        open
        onOpenChange={onOpenChange}
        unsaved={unsaved ? QUESTION : undefined}
        title="Edit role"
        footer={
          <Dialog.Close>
            <Button>Cancel</Button>
          </Dialog.Close>
        }
      >
        <input aria-label="Name" />
      </Dialog>
    );
    const { rerender } = render(dialog(true));
    await frames();
    await userEvent.keyboard("{Escape}");
    await frames();
    expect(screen.getByRole("alertdialog", { name: "Close without saving?" })).toHaveAccessibleDescription("What you entered here is lost.");
    await userEvent.keyboard("{Escape}");
    await frames();
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await frames();
    await userEvent.click(screen.getByRole("button", { name: "Go back" }));
    await frames();
    expect(onOpenChange).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    await frames();
    await userEvent.click(screen.getByRole("button", { name: "Close without saving" }));
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
    await frames();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onOpenChange).toHaveBeenCalledTimes(2);
    rerender(dialog(false));
    await userEvent.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledTimes(3);
  });
  it("closes a dialog that keeps its own state once the question is answered", async () => {
    render(
      <Dialog defaultOpen unsaved={QUESTION} title="Edit role">
        <input aria-label="Name" />
      </Dialog>,
    );
    await frames();
    await userEvent.keyboard("{Escape}");
    await frames();
    await userEvent.click(screen.getByRole("button", { name: "Close without saving" }));
    await frames();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
  it("opens on its first field", async () => {
    render(
      <Dialog defaultOpen title="Rename" footer={<Button variant="primary">Save</Button>}>
        <p>Applications use the name in logs.</p>
        <input aria-label="Name" />
      </Dialog>,
    );
    await frames();
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
  });
  it.each([
    [
      "on its primary action when it has no field",
      <Button key="d" variant="primary">
        Done
      </Button>,
      "Done",
    ],
    [
      "on the safe action when the primary one destroys",
      <Button key="d" variant="danger">
        Delete key
      </Button>,
      "Cancel",
    ],
    [
      "on the safe action when the primary one is unavailable",
      <Button key="d" variant="primary" disabled disabledReason="Copy the key first">
        Done
      </Button>,
      "Cancel",
    ],
  ])("opens %s, never on the dialog box", async (_, primary, name) => {
    render(
      <Dialog
        defaultOpen
        title="Key created"
        footer={
          <>
            <Button>Cancel</Button>
            {primary}
          </>
        }
      >
        <p>The key is shown once.</p>
        <Button>Copy key</Button>
      </Dialog>,
    );
    await frames();
    expect(screen.getByRole("button", { name })).toHaveFocus();
  });
  it("without a field or a footer, opens on its first control, and on the dialog itself when it has none", async () => {
    const { unmount } = render(
      <Dialog defaultOpen title="Key created">
        <p>The key is shown once.</p>
        <Button>Copy key</Button>
      </Dialog>,
    );
    await frames();
    expect(screen.getByRole("button", { name: "Copy key" })).toHaveFocus();
    unmount();
    render(
      <Dialog defaultOpen title="Keyboard shortcuts">
        <p>Search and commands</p>
      </Dialog>,
    );
    await frames();
    expect(screen.getByRole("dialog", { name: "Keyboard shortcuts" })).toHaveFocus();
  });
  it("prefers the control marked data-autofocus over the first field", async () => {
    render(
      <Dialog defaultOpen title="Rename">
        <input aria-label="Name" />
        <input aria-label="Description" data-autofocus />
      </Dialog>,
    );
    await frames();
    expect(screen.getByRole("textbox", { name: "Description" })).toHaveFocus();
  });
  it("opens on the dialog itself where answers of one weight stand behind a link, so none is picked", async () => {
    render(
      <Dialog
        open
        title="Send a report?"
        footer={
          <>
            <a href="https://docs.example.com">What's sent</a>
            <Button>Don't send</Button>
            <Button>Send the report</Button>
          </>
        }
      >
        <p>Once a day.</p>
      </Dialog>,
    );
    await frames();
    expect(screen.getByRole("dialog", { name: "Send a report?" })).toHaveFocus();
  });

  it("leaves the focus to a field that takes it itself just before the dialog would give it", async () => {
    // Base UI looks where the focus is in a layout effect and asks for the first control in a microtask; in between, the field.
    const ask = globalThis.queueMicrotask;
    const between = vi.spyOn(globalThis, "queueMicrotask").mockImplementationOnce((answer) => {
      ask(() => {
        screen.getByRole("textbox", { name: "Address" }).focus();
        answer();
      });
    });
    render(
      <Dialog defaultOpen title="Invite">
        <button type="button">Paste a list</button>
        <input aria-label="Name" onFocus={(e) => e.currentTarget.blur()} />
        <input aria-label="Address" />
      </Dialog>,
    );
    await frames();
    between.mockRestore();
    expect(screen.getByRole("textbox", { name: "Address" })).toHaveFocus();
  });
  it("opens at its top in a low window: its first field takes the focus without being scrolled to", async () => {
    const focus = vi.spyOn(HTMLElement.prototype, "focus");
    render(
      <Dialog defaultOpen title="Delete organization?">
        <p>Every API key stops working.</p>
        <input aria-label="Name" />
      </Dialog>,
    );
    await frames();
    const name = screen.getByRole("textbox", { name: "Name" });
    expect(name).toHaveFocus();
    const calls = focus.mock.calls.filter((_, i) => focus.mock.contexts[i] === name);
    expect(calls).toEqual([[{ preventScroll: true }]]);
    focus.mockRestore();
  });
  describe("on a touch screen", () => {
    afterEach(() => vi.restoreAllMocks());
    it("takes the focus itself where a field would bring the keyboard up, and leaves it to a field on a computer", async () => {
      const Rename = () => (
        <Dialog defaultOpen title="Rename">
          <input aria-label="Name" />
        </Dialog>
      );
      const { unmount } = render(<Rename />);
      await frames();
      expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
      unmount();
      phone();
      render(<Rename />);
      await frames();
      expect(screen.getByRole("dialog", { name: "Rename" })).toHaveFocus();
    });
    it("still starts on a first control that is no field to type in", async () => {
      phone();
      render(
        <Dialog defaultOpen title="Alerts">
          <input type="checkbox" aria-label="Email" />
          <input aria-label="Address" />
        </Dialog>,
      );
      await frames();
      expect(screen.getByRole("checkbox", { name: "Email" })).toHaveFocus();
    });
    it("is inert while its content arrives, so a field with autoFocus can't bring the keyboard up", async () => {
      phone();
      const arrived = vi.fn();
      const Field = () => <input aria-label="Name" ref={(el) => void (el && arrived(!!el.closest("[inert]")))} />;
      render(
        <Dialog defaultOpen title="Rename">
          <Field />
        </Dialog>,
      );
      await frames();
      expect(arrived.mock.calls[0]).toEqual([true]);
      expect(screen.getByRole("textbox", { name: "Name" }).closest("[inert]")).toBeNull();
    });
    it("asks for the word to type with the focus on Cancel", async () => {
      phone();
      render(<AlertDialog defaultOpen title="Delete?" description="It is gone then." confirmLabel="Delete" confirmText="acme" onConfirm={() => {}} />);
      await frames();
      expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
    });
  });
  it("opened from a button outside it, gives the focus back to that button when it closes", async () => {
    render(<OpenedFromOutside />);
    const opener = screen.getByRole("button", { name: "Rename key" });
    await userEvent.click(opener);
    await frames();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await frames();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });
  it("closing after another dialog opened leaves the focus and the search in the new one", async () => {
    function RenameThenAddOwner() {
      const [renaming, setRenaming] = useState(false);
      const [adding, setAdding] = useState(false);
      return (
        <>
          <Button onClick={() => setRenaming(true)}>Rename</Button>
          <Button onClick={() => setAdding(true)}>Add owner</Button>
          <Dialog open={renaming} onOpenChange={setRenaming} title="Rename the organization">
            <Button onClick={() => setRenaming(false)}>Save name</Button>
          </Dialog>
          <Dialog open={adding} onOpenChange={setAdding} title="Add an owner">
            <Combobox label="User" options={[{ value: "usr_lin", label: "Lin Park" }]} />
          </Dialog>
        </>
      );
    }
    let finishClosing = () => undefined as void;
    const closing = { finished: new Promise<void>((resolve) => (finishClosing = resolve)) } as unknown as Animation;
    const animations = vi.spyOn(Element.prototype, "getAnimations").mockImplementation(function (this: Element) {
      return this.closest("[data-ending-style]") ? [closing] : [];
    });
    render(<RenameThenAddOwner />);
    await userEvent.click(screen.getByRole("button", { name: "Rename" }));
    await frames();
    await userEvent.click(screen.getByRole("button", { name: "Save name" }));
    await userEvent.click(screen.getByRole("button", { name: "Add owner" }));
    await frames();
    const search = screen.getByRole("combobox", { name: "User" });
    await userEvent.type(search, "Lin");
    expect(screen.getByRole("dialog", { name: "Rename the organization", hidden: true })).toBeInTheDocument();
    finishClosing();
    await frames();
    animations.mockRestore();
    expect(screen.queryByRole("dialog", { name: "Rename the organization" })).not.toBeInTheDocument();
    expect(search).toHaveFocus();
    expect(search).toHaveValue("Lin");
    expect(screen.getByRole("option", { name: "Lin Park" })).toBeVisible();
  });
  it("⌘Enter submits", async () => {
    const onSubmit = vi.fn();
    render(
      <Dialog defaultOpen title="Rename" onSubmit={onSubmit}>
        <input aria-label="Name" />
      </Dialog>,
    );
    await frames();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.keyboard("{Meta>}{Enter}{/Meta}");
    expect(onSubmit).toHaveBeenCalledOnce();
  });
  it("Enter in a single-line field submits, like a form", async () => {
    const onSubmit = vi.fn();
    render(
      <Dialog defaultOpen title="Sign in again to continue" onSubmit={onSubmit}>
        <input aria-label="Password" type="password" />
      </Dialog>,
    );
    await frames();
    await userEvent.type(screen.getByLabelText("Password"), "correct horse{Enter}");
    expect(onSubmit).toHaveBeenCalledOnce();
  });
  it("Enter keeps its own meaning in a text area, a combobox, a search field, on a button and while an input method composes", async () => {
    const onSubmit = vi.fn();
    render(
      <Dialog defaultOpen title="Edit prompt" onSubmit={onSubmit}>
        <textarea aria-label="Prompt" />
        <input aria-label="Model" role="combobox" />
        <input aria-label="Name" />
        <input aria-label="Search models" type="search" />
        <input aria-label="Tag" onKeyDown={(e) => e.key === "Enter" && e.preventDefault()} />
        <input aria-label="Notify" type="checkbox" />
        <button type="button">Preview</button>
      </Dialog>,
    );
    await frames();
    await userEvent.type(screen.getByLabelText("Prompt"), "one{Enter}two");
    expect(screen.getByLabelText("Prompt")).toHaveValue("one\ntwo");
    await userEvent.type(screen.getByRole("combobox", { name: "Model" }), "{Enter}");
    await userEvent.type(screen.getByLabelText("Tag"), "eu{Enter}");
    screen.getByLabelText("Notify").focus();
    await userEvent.keyboard("{Enter}");
    screen.getByRole("button", { name: "Preview" }).focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.type(screen.getByRole("searchbox", { name: "Search models" }), "gpt{Enter}");
    const field = screen.getByRole("textbox", { name: "Name" });
    fireEvent.keyDown(field, { key: "Enter", isComposing: true });
    fireEvent.keyDown(field, { key: "Enter", keyCode: 229 });
    expect(onSubmit).not.toHaveBeenCalled();
    fireEvent.keyDown(field, { key: "Enter", keyCode: 13 });
    expect(onSubmit).toHaveBeenCalledOnce();
    onSubmit.mockClear();
    await userEvent.type(screen.getByLabelText("Prompt"), "{Control>}{Enter}{/Control}");
    expect(onSubmit).toHaveBeenCalledOnce();
  });
  it("⌘Enter submits from a control that handles Enter itself", async () => {
    const onSubmit = vi.fn();
    render(
      <Dialog defaultOpen title="Edit limit" onSubmit={onSubmit}>
        <button type="button" role="switch" aria-checked="false" onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}>
          Hard limit
        </button>
      </Dialog>,
    );
    await frames();
    screen.getByRole("switch").focus();
    await userEvent.keyboard("{Enter}");
    expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.keyboard("{Meta>}{Enter}{/Meta}");
    expect(onSubmit).toHaveBeenCalledOnce();
  });
  it("Enter does nothing while the dialog is busy", async () => {
    const onSubmit = vi.fn();
    render(
      <Dialog defaultOpen busy title="Rename project" onSubmit={onSubmit}>
        <input aria-label="Name" />
      </Dialog>,
    );
    await frames();
    await userEvent.type(screen.getByLabelText("Name"), "Atlas{Enter}");
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

function TwoFactor() {
  const [codes, setCodes] = useState(false);
  return (
    <Dialog open title={codes ? "Store your recovery codes" : "Set up two-factor authentication"}>
      {codes ? (
        <input type="checkbox" aria-label="I stored these codes" />
      ) : (
        <button type="button" onClick={() => setCodes(true)}>
          Turn on
        </button>
      )}
    </Dialog>
  );
}

describe("Dialog content that changes", () => {
  it("keeps the same dialog and moves the focus into the new content when the focused control goes away", async () => {
    render(<TwoFactor />);
    await frames();
    const dialog = screen.getByRole("dialog");
    await userEvent.click(screen.getByRole("button", { name: "Turn on" }));
    await frames();
    expect(screen.getByRole("dialog")).toBe(dialog);
    expect(dialog).toHaveAccessibleName("Store your recovery codes");
    expect(screen.getByRole("checkbox", { name: "I stored these codes" })).toHaveFocus();
  });
  it("leaves the focus where it is while it stays in the dialog", async () => {
    function Growing() {
      const [more, setMore] = useState(false);
      return (
        <Dialog open title="Invite member">
          <button type="button" onClick={() => setMore(true)}>
            Add projects
          </button>
          {more && <input aria-label="Project" />}
        </Dialog>
      );
    }
    render(<Growing />);
    await frames();
    await userEvent.click(screen.getByRole("button", { name: "Add projects" }));
    expect(screen.getByRole("button", { name: "Add projects" })).toHaveFocus();
  });
});

describe("where the focus goes when a dialog opens", () => {
  const field = <input aria-label="Name" />;
  it("stays in the one that takes another's place, and goes back to what opened the first", async () => {
    function Limits() {
      const [shown, setShown] = useState<"no" | "loading" | "form">("no");
      return (
        <>
          <Button onClick={() => setShown("loading")}>Agent protection</Button>
          <button type="button" data-testid="loaded" onClick={() => setShown("form")} />
          {shown !== "no" && (
            <Dialog key={shown} open onOpenChange={() => setShown("no")} title="Agent protection" footer={shown === "form" && <Button>Save</Button>}>
              {shown === "form" && field}
            </Dialog>
          )}
        </>
      );
    }
    render(<Limits />);
    await userEvent.click(screen.getByRole("button", { name: "Agent protection" }));
    await frames();
    expect(screen.getByRole("dialog")).toHaveFocus();
    fireEvent.click(screen.getByTestId("loaded"));
    await frames();
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await frames();
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("button", { name: "Agent protection" })).toHaveFocus();
  });
  it("follows to the first field once it has loaded, unless somebody has pressed a key by then", async () => {
    const dialog = (loaded: boolean) => (
      <Dialog open title="Choose guardrails" submitLabel="Save" onSubmit={() => undefined}>
        {loaded && field}
      </Dialog>
    );
    const { rerender, unmount } = render(dialog(false));
    await frames();
    expect(screen.getByRole("button", { name: "Save" })).toHaveFocus();
    rerender(dialog(true));
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
    unmount();
    const second = render(dialog(false));
    await frames();
    await userEvent.tab({ shift: true });
    await userEvent.tab();
    second.rerender(dialog(true));
    expect(screen.getByRole("button", { name: "Save" })).toHaveFocus();
  });
});

it("opens on a button without its tooltip, so one Escape closes it", async () => {
  function ToRead() {
    const [open, setOpen] = useState(true);
    return (
      <Dialog open={open} onOpenChange={setOpen} title="Connect a coding tool">
        <Button icon={icons.copy} aria-label="Copy the command" />
      </Dialog>
    );
  }
  render(<ToRead />);
  await frames();
  expect(screen.getByRole("button", { name: "Copy the command" })).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await frames();
  expect(screen.queryByRole("dialog")).toBeNull();
});

describe("a dialog that sends one thing", () => {
  it("has Cancel and the button that names it, with Enter for the same, and closes at once with Cancel", async () => {
    const onSubmit = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <Dialog open title="Remove price?" tone="danger" submitLabel="Remove price" onSubmit={onSubmit} onOpenChange={onOpenChange} unsaved={QUESTION}>
        <input aria-label="Starts" />
      </Dialog>,
    );
    await frames();
    await userEvent.keyboard("{Enter}");
    await userEvent.click(screen.getByRole("button", { name: "Remove price" }));
    expect(onSubmit).toHaveBeenCalledTimes(2);
    expect(screen.getByRole("button", { name: "Remove price" })).toHaveClass("material-danger");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
  it("says at its foot what is missing when Enter is pressed too early, and leaves the focus in the field", async () => {
    const onSubmit = vi.fn();
    function CreateProject() {
      const [name, setName] = useState("");
      return (
        <Dialog open title="Create project" submitLabel="Create project" blockedReason={name ? null : "Give the project a name"} onSubmit={onSubmit}>
          <input aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} />
        </Dialog>
      );
    }
    render(<CreateProject />);
    await frames();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("button", { name: "Create project" })).toHaveAccessibleDescription("Give the project a name");
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("alert")).toHaveTextContent("Give the project a name");
    expect(screen.getByRole("alert").closest("[data-dialog-footer]")).not.toBeNull();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByRole("textbox")).toHaveFocus();
    await userEvent.keyboard("Search");
    expect(screen.queryByRole("alert")).toBeNull();
    await userEvent.keyboard("{Enter}");
    expect(onSubmit).toHaveBeenCalledOnce();
  });
  it("puts what else can be done before the two, and waits while it is busy", async () => {
    render(
      <Dialog
        open
        busy
        title="Edit limit"
        submitLabel="Save"
        onSubmit={() => undefined}
        footerStart={<Button variant="danger-secondary">Remove limit</Button>}
      />,
    );
    await frames();
    const footer = screen.getByRole("button", { name: "Save" }).closest("[data-dialog-footer]") as HTMLElement;
    expect([...footer.querySelectorAll("button")].map((b) => b.textContent)).toEqual(["Remove limit", "Cancel", "Save"]);
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute("aria-busy", "true");
  });
});

describe("busy dialogs", () => {
  it("stay open while their work is underway: Escape, a press outside, the close circle, Cancel and ⌘Enter do nothing", async () => {
    const onOpenChange = vi.fn();
    const onSubmit = vi.fn();
    function Saving() {
      const [busy, setBusy] = useState(true);
      return (
        <Dialog
          open
          busy={busy}
          onOpenChange={onOpenChange}
          onSubmit={onSubmit}
          title="Rename key"
          footer={
            <>
              <Dialog.Close>
                <Button>Cancel</Button>
              </Dialog.Close>
              <Button onClick={() => setBusy(false)}>Saved</Button>
            </>
          }
        >
          <input aria-label="Name" />
        </Dialog>
      );
    }
    render(<Saving />);
    await frames();
    expect(screen.getByRole("button", { name: "Close" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    await userEvent.keyboard("{Escape}");
    await userEvent.click(document.querySelector<HTMLElement>(".bg-overlay")!);
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    screen.getByRole("textbox", { name: "Name" }).focus();
    await userEvent.keyboard("{Control>}{Enter}{/Control}{Meta>}{Enter}{/Meta}");
    await frames();
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Saved" }));
    expect(screen.getByRole("button", { name: "Close" })).toBeEnabled();
    screen.getByRole("textbox", { name: "Name" }).focus();
    await userEvent.keyboard("{Control>}{Enter}{/Control}");
    expect(onSubmit).toHaveBeenCalledOnce();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
  it("keep an uncontrolled dialog open too", async () => {
    render(
      <Dialog defaultOpen busy title="Rename key">
        <p>Saving</p>
      </Dialog>,
    );
    await frames();
    await userEvent.keyboard("{Escape}");
    await frames();
    expect(screen.getByRole("dialog", { name: "Rename key" })).toBeInTheDocument();
  });
  it("include an alert dialog while the promise it waits for is pending, with Cancel waiting", async () => {
    const onOpenChange = vi.fn();
    let finish: () => void = () => undefined;
    render(
      <AlertDialog
        open
        onOpenChange={onOpenChange}
        title="Delete key?"
        description="Apps using it stop working."
        confirmLabel="Delete key"
        onConfirm={() => new Promise<void>((resolve) => (finish = resolve))}
      />,
    );
    await frames();
    await userEvent.click(screen.getByRole("button", { name: "Delete key" }));
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    await userEvent.keyboard("{Escape}");
    await frames();
    expect(onOpenChange).not.toHaveBeenCalled();
    await act(async () => finish());
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe("a dialog's place", () => {
  it("is the middle of the window", () => {
    render(
      <Dialog open title="Rename key">
        <p>Body</p>
      </Dialog>,
    );
    expect(screen.getByRole("dialog").parentElement).toHaveClass("dialog-middle");
  });
  it("is the middle for a question too", () => {
    render(<AlertDialog open title="Delete this key?" description="Apps that use it stop working." confirmLabel="Delete key" onConfirm={() => undefined} />);
    expect(screen.getByRole("alertdialog").parentElement).toHaveClass("dialog-middle");
  });
});

describe("dialog refs", () => {
  it("reach Dialog's frame when inline", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Dialog ref={ref} inline title="Rename key">
        <p>The new name shows in logs.</p>
      </Dialog>,
    );
    expect(ref.current).toHaveAttribute("data-dialog-frame");
    expect(ref.current).toContainElement(screen.getByRole("heading", { name: "Rename key" }));
  });
  it("reach AlertDialog's dialog when open, and its frame when inline", async () => {
    const ref = createRef<HTMLDivElement>();
    const { unmount } = render(
      <AlertDialog ref={ref} open title="Revoke key?" description="Requests with it fail at once." confirmLabel="Revoke key" onConfirm={vi.fn()} />,
    );
    expect(ref.current).toBe(await screen.findByRole("alertdialog", { name: "Revoke key?" }));
    unmount();
    render(<AlertDialog ref={ref} inline title="Revoke key?" description="Requests with it fail at once." confirmLabel="Revoke key" onConfirm={vi.fn()} />);
    expect(ref.current).toContainElement(screen.getByRole("heading", { name: "Revoke key?" }));
    expect(ref.current).toContainElement(screen.getByRole("button", { name: "Revoke key" }));
  });
});

describe("dialog toolbar and footer start", () => {
  it("keeps the toolbar outside the scrolling body, focuses its search first and puts the footer start before the actions", async () => {
    render(
      <Dialog
        open
        title="Add models"
        toolbar={<input aria-label="Search models" data-autofocus />}
        footerStart={<Button>Add a custom model</Button>}
        footer={<Button variant="primary">Add models</Button>}
      >
        <input aria-label="Notes" />
      </Dialog>,
    );
    await frames();
    const search = screen.getByRole("textbox", { name: "Search models" });
    expect(search.closest("[data-dialog-toolbar]")).not.toBeNull();
    expect(search.closest("[data-dialog-body]")).toBeNull();
    expect(search).toHaveFocus();
    const footer = screen.getByRole("button", { name: "Add models" }).closest("[data-dialog-footer]") as HTMLElement;
    expect([...footer.querySelectorAll("button")].map((b) => b.textContent)).toEqual(["Add a custom model", "Add models"]);
  });

  it("draws a hairline under the header once the body scrolls, and over the footer while content is below", () => {
    render(
      <Dialog open title="Add models" footer={<Button variant="primary">Add models</Button>}>
        <p>gpt-5</p>
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog");
    const header = dialog.querySelector<HTMLElement>("[data-dialog-header]")!;
    const body = dialog.querySelector<HTMLElement>("[data-dialog-body]")!;
    const footer = dialog.querySelector<HTMLElement>("[data-dialog-footer]")!;
    expect(header).not.toHaveClass("hairline-b-strong");
    expect(footer).not.toHaveClass("hairline-t-strong");
    Object.defineProperty(body, "scrollHeight", { configurable: true, value: 800 });
    Object.defineProperty(body, "clientHeight", { configurable: true, value: 400 });
    body.scrollTop = 120;
    fireEvent.scroll(body);
    expect(header).toHaveClass("hairline-b-strong");
    expect(footer).toHaveClass("hairline-t-strong");
  });

  it("shows a footer start on its own, without other actions", () => {
    render(<Dialog open title="Add models" footerStart={<Button>Add a custom model</Button>} />);
    expect(screen.getByRole("button", { name: "Add a custom model" }).closest("[data-dialog-footer]")).not.toBeNull();
  });
});

describe("Dialog backdrop", () => {
  it("keeps the focus in a persistent dialog when the backdrop is pressed, so typing and ⌘Enter still reach it", async () => {
    const onSubmit = vi.fn();
    render(
      <Dialog open persistent title="Create key" onSubmit={onSubmit}>
        <input aria-label="Name" />
      </Dialog>,
    );
    await frames();
    const field = screen.getByRole("textbox", { name: "Name" });
    expect(field).toHaveFocus();
    const viewport = screen.getByRole("dialog").parentElement!;
    await userEvent.click(viewport);
    await frames();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(field).toHaveFocus();
    await userEvent.keyboard("{Meta>}{Enter}{/Meta}");
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});

describe("what leaves and what stays", () => {
  const unsaved = { title: "Close without saving?", description: "What you entered will be lost.", confirmLabel: "Discard", cancelLabel: "Keep editing" };
  it("makes staying the main button of the question before what was entered is lost, last and with the focus", async () => {
    render(
      <Dialog open title="Create key" unsaved={unsaved}>
        <input aria-label="Name" />
      </Dialog>,
    );
    await userEvent.click(await screen.findByRole("button", { name: "Close" }));
    const question = await screen.findByRole("alertdialog", { name: "Close without saving?" });
    await frames();
    const stay = screen.getByRole("button", { name: "Keep editing" });
    expect(stay).toHaveClass("material-primary");
    expect(screen.getByRole("button", { name: "Discard" })).toHaveClass("material-secondary");
    expect([...question.querySelectorAll("button")].at(-1)).toBe(stay);
    expect(stay).toHaveFocus();
  });
  it("puts the focus of a deletion on Cancel, and leaves its ring to the keyboard", async () => {
    render(<AlertDialog open title="Delete key?" description="Its requests stay." confirmLabel="Delete key" onConfirm={vi.fn()} />);
    await frames();
    const cancel = screen.getByRole("button", { name: "Cancel" });
    expect(cancel).toHaveFocus();
    expect(cancel).toHaveClass("focus-ring");
    expect(cancel.className).not.toMatch(/(^| )focus:/);
  });
  it("is never wider than its plate, so a window narrower than it cuts nothing off", async () => {
    render(
      <>
        <Dialog open size="lg" title="Compare models">
          rows
        </Dialog>
        <AlertDialog open title="Delete?" description="It is gone then." confirmLabel="Delete" cancelLabel="Cancel" onConfirm={vi.fn()} />
      </>,
    );
    await frames();
    for (const frame of [document.querySelector("[data-dialog-frame]"), document.querySelector("[data-answers]")!.parentElement])
      expect(frame).toHaveClass("max-w-full");
  });
  it("comes from its starting place also when it is put into the page already open", async () => {
    const seen: string[] = [];
    const watch = new MutationObserver((records) => {
      for (const r of records)
        for (const n of r.addedNodes) if (n instanceof Element && n.querySelector("[role=dialog][data-starting-style]")) seen.push("start");
    });
    watch.observe(document.body, { childList: true, subtree: true });
    render(
      <Dialog open title="Rename key">
        <input aria-label="Name" />
      </Dialog>,
    );
    await frames();
    watch.disconnect();
    expect(screen.getByRole("dialog", { name: "Rename key" })).toHaveAttribute("data-open");
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
    expect(seen.length + Number(screen.getByRole("dialog").hasAttribute("data-starting-style"))).toBeGreaterThan(0);
  });
});

describe("a dialog under another one", () => {
  function SignInOver() {
    const [over, setOver] = useState(false);
    const [renders, setRenders] = useState(0);
    return (
      <>
        <Dialog open title="Create key">
          <input aria-label="Name" />
          <span>{renders}</span>
        </Dialog>
        <Dialog open={over} onOpenChange={setOver} title="Sign in again">
          <input aria-label="Password" type="password" />
        </Dialog>
        <button type="button" data-testid="ask" onClick={() => setOver(true)} />
        <button type="button" data-testid="again" onClick={() => setRenders((n) => n + 1)} />
      </>
    );
  }
  // Pressed by a script: the pointer never leaves the dialog, as when an answer from the server draws the lower one again.
  const press = (id: string) => act(() => screen.getByTestId(id).click());

  it("leaves the focus above when it draws again, also while nothing has it, so a password never lands in it", async () => {
    render(<SignInOver />);
    await frames();
    expect(screen.getByLabelText("Name")).toHaveFocus();
    press("ask");
    await frames();
    const password = screen.getByLabelText("Password");
    expect(password).toHaveFocus();
    press("again");
    await frames();
    expect(password).toHaveFocus();
    act(() => password.blur());
    press("again");
    await frames();
    expect(screen.getByLabelText("Name")).not.toHaveFocus();
  });

  it("isn't saved by Enter in a layer that was opened from it", async () => {
    const onSubmit = vi.fn();
    render(
      <Dialog open title="Add key" onSubmit={onSubmit} submitLabel="Add">
        <Combobox
          label="Owner"
          options={[
            { value: "ada", label: "Ada" },
            { value: "lin", label: "Lin" },
          ]}
        />
      </Dialog>,
    );
    await frames();
    await userEvent.type(screen.getByRole("combobox", { name: "Owner" }), "li");
    await userEvent.keyboard("{ArrowDown}{Control>}{Enter}{/Control}");
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
