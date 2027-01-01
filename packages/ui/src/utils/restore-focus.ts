import { useCallback, useRef } from "react";
import { followFocus, standIn } from "./stand-in.js";

function focused(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  const a = document.activeElement;
  return a instanceof HTMLElement && a !== document.body ? a : null;
}

/** Whether the focus has moved on. One that goes away while it is open still stands in the page at that moment, with the focus in it. */
function focusedElsewhere(own: HTMLElement | null): boolean {
  const layer = focused()?.closest("[role=dialog], [role=alertdialog]");
  return layer === null || (!!layer && layer !== own && layer.hasAttribute("data-open"));
}

/** Whether a dialog stands where this one was, as the form does once its loading has a dialog of its own: the focus is its. */
function replaced(opener: HTMLElement | null, own: HTMLElement | null): boolean {
  const next = [...document.querySelectorAll("[data-dialog-frame]")]
    .filter((frame) => !own?.contains(frame))
    .pop()
    ?.closest("[data-open]");
  return !!next && !!opener?.isConnected && !next.contains(opener);
}

export function useRestoreFocus(open: boolean | undefined, first: () => HTMLElement | boolean = () => true) {
  const opener = useRef<HTMLElement | null>(null);
  const app = useRef<Element | null>(null);
  const wasOpen = useRef(false);
  const own = useRef<HTMLElement | null>(null);
  // Kept when it leaves the page: where the focus goes is asked while it does.
  const layer = useCallback((el: HTMLElement | null) => {
    if (el) own.current = el;
  }, []);
  if (open && !wasOpen.current) {
    opener.current = focused();
    app.current = opener.current?.closest("body > *") ?? null;
  }
  if (open !== undefined) wasOpen.current = open;
  return {
    layer,
    initialFocus: () => first(),
    finalFocus: () => {
      // Base UI focuses a returned element even after the focus moved on; its moved-focus check covers only `true` (floating-ui/floating-ui#2607).
      if (focusedElsewhere(own.current) || replaced(opener.current, own.current)) return false;
      if (open === undefined || !opener.current) return true;
      const back = opener.current;
      // It can leave between this answer and the focus, as the button of a list does that has just got its first row.
      followFocus(back, app.current);
      return back.isConnected ? back : (standIn(back) ?? true);
    },
  };
}
