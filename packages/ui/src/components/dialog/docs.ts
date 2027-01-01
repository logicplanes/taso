import type { ComponentDocs } from "../../component-docs.js";

export const docs = {
  AlertDialog: {
    description:
      "A question before something is lost for good: it names the action, says what follows, and can ask to type a name first. It has two answers and nothing else. It is in the middle of the window; on a phone it rises from the foot of the screen.",
    props: {
      cancelLabel: 'Defaults to "Cancel" in the provider\'s language.',
      confirmLabel: 'The confirm label, the verb and object: "Delete key".',
      confirmText:
        "What has to be typed before it can be confirmed: the name of what goes, for something that holds a lot. Upper and lower case count; what a keyboard changes by itself, such as curly quotes or a space at the end, doesn't.",
      defaultOpen: "Whether it starts open, when the component keeps its own state.",
      description: "The practical consequence.",
      inline: "Renders in place, without a trigger, for review pages and tests.",
      loading: "Shows a spinner on the confirm while work runs (also automatic for a promise); until it ends, the dialog stays open.",
      onConfirm:
        "Called when the action is confirmed; return a promise to keep the dialog busy until it ends. It closes when the promise resolves and stays open for another try when it rejects, so toast the error there.",
      onOpenChange:
        "Called when it opens or closes. Escape and `closeTopLayer`, for Back, answer with Cancel; a press outside does nothing, since a question waits for its answer.",
      open: "Whether it is open, when you control it.",
      title: 'Names the action and the object: "Delete “checkout-web”?"',
      tone: "How serious the confirmation is: `danger` for an action that can't be undone (a danger confirm, the focus on Cancel), `warning` for a risky one that can (a primary confirm, the focus still on Cancel), `info` for a neutral one (the focus on the confirm), `leave` for one that would lose what was entered (staying is the main button and has the focus).",
      trigger: "The element that opens it.",
    },
  },
  Dialog: {
    description:
      "A window over the page that asks for one thing or shows one: its title, one sentence, the content, and at its foot Cancel and the button that does it. With `submitLabel` it draws that foot itself: the button works while `busy`, is off while there is a `blockedReason`, and Enter in a single-line field, or ⌘/Ctrl+Enter anywhere, does the same; pressed too early, the reason stands beside the buttons and is read out. One that only shows something needs no foot, since the close circle closes it. It is in the middle of the window for as long as it is open: while its content loads, and when it grows or shrinks for whatever reason, its size and its place in one movement. While somebody searches in a list in it (a search field) it keeps its height. The body scrolls between the head and the foot when it is taller than the window, with a line where it goes on. The focus goes to the first field, also to one that loads after the dialog has opened, and back to what opened it. Its content unmounts once it has closed; state kept beside it, like a field, a step or a secret, goes in a component inside a DialogScope. On a phone it rises from the foot of the screen.",
    props: {
      blockedReason:
        'What is missing before the dialog can be sent: "Give the project a name". While there is one, the button of `submitLabel` is off and says it, and Enter shows it at the foot instead of calling `onSubmit`. Null or undefined once nothing is missing.',
      busy: "Keeps the dialog open while work it started is underway: Escape, a press outside, the close circle, Dialog.Close, Enter and ⌘Enter do nothing, so a request is never abandoned or sent twice.",
      children: "The dialog's content.",
      defaultOpen: "Whether it starts open, when the component keeps its own state.",
      description: "One sentence under the title.",
      footer: "The foot, where `submitLabel` isn't enough: right-aligned actions, Cancel (secondary) and then the primary.",
      footerStart:
        "What else can be done, at the foot's start: Remove limit, Use recommended. With `submitLabel` it has a row of its own on a phone, over the two answers.",
      toolbar: "Controls that stay under the title while the body scrolls, such as a search over the list below; a hairline shows once the body is scrolled.",
      hideClose: "Hide the close circle (rare).",
      inline: "Render without a portal and backdrop, for documentation and state matrices.",
      onOpenChange: "Called when it opens or closes.",
      onSubmit:
        "Enter in a single-line field and ⌘/Ctrl+Enter anywhere call this (usually the primary action); Enter in a text area, a search field, a combobox or a picker, and the Enter that confirms an input method's text, keep their own meaning.",
      open: "Whether it is open, when you control it.",
      picture:
        "A large picture above the title, to the dialog's edges, 16:9, with what it shows for people who can't see it. It scrolls with the title and the text, and there is no close circle on it: the foot holds the way out.",
      reading: "What it holds is a text to read: its body has the focus, so the keys scroll it, and Enter presses no button by itself.",
      persistent: "A press outside doesn't close it or move the focus, for forms that would lose what was typed; Escape and the close circle still close it.",
      size: "The dialog's width.",
      submitLabel:
        'The button that does what the dialog is for, a verb and its object: "Create project". It calls `onSubmit` and stands beside Cancel, which closes at once.',
      tone: "`danger` for an action that stops or removes something: the button of `submitLabel` turns red.",
      unsaved:
        "The question to ask when closing now would lose what a person entered. While it is set, Escape, the close circle and a press outside ask it first; a Cancel button closes at once.",
      title: "The dialog's heading, also its accessible name; a long one, or an id, wraps.",
      trigger: "The trigger, a single element.",
    },
  },
  DialogScope: {
    description:
      "Opens a dialog's flow fresh every time: its children mount anew when `open` turns true and unmount once the Dialog, AlertDialog, Sheet or CommandPalette inside has finished closing. Fields, steps, errors, results and secrets shown once never come back on the next open, and nothing changes while the dialog animates out.",
    props: {
      children: "The component that keeps the flow's state and renders the dialog with the same `open`.",
      open: "Whether the dialog inside is open; pass the value its `open` gets.",
    },
  },
} satisfies ComponentDocs;
