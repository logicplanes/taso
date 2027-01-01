import { useEffect, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode, type RefObject } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { cn } from "@logicplanes/taso";
import { usePortalContainer } from "@taso-src/utils/portal-context";
import { useSwipeDismiss } from "@taso-src/utils/swipe-dismiss";
import { SidebarFloatingContext, SidebarSheetContext } from "@taso-src/components/sidebar/sidebar-context";
import { docsText, useDocsLang } from "~/lib/locale";

const PEEK_LEAVE = 160;

export interface NavSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Only looked at, by resting on the button: it goes with the pointer. */
  peek: boolean;
  returnFocus?: RefObject<HTMLElement | null> | undefined;
  /** It holds a phone's menu, which fills the screen, instead of the sidebar itself. */
  screen: boolean;
  /** Keep it built while it is closed. */
  built: boolean;
  children: ReactNode;
}

// Closed it isn't taken out of the layout, only out of sight and reach, so opening it lays out nothing. Nor is it a dialog
// then: shortcuts and other dialogs look for one in the page and take it for open.
function waiting({ hidden, ...props }: HTMLAttributes<HTMLDivElement>) {
  if (!hidden) return <div {...props} />;
  const { role: _role, "aria-label": _name, "aria-labelledby": _by, "aria-modal": _modal, ...rest } = props;
  return <div {...rest} data-waiting="" inert aria-hidden />;
}

/** The navigation over the page: a phone's menu, the sidebar in a small window, or a look at a hidden one. */
export function NavSheet({ open, onOpenChange, peek, returnFocus, screen, built, children }: NavSheetProps) {
  const { lang } = useDocsLang();
  const leave = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(leave.current), []);
  const sheet = useMemo(() => ({ close: () => onOpenChange(false), peek, open }), [onOpenChange, peek, open]);
  const [popup, setPopup] = useState<HTMLDivElement | null>(null);
  // Swiped away it stays outside the screen, where the finger sent it; it opens where it belongs.
  useLayoutEffect(() => {
    if (open && popup) popup.style.transform = "";
  }, [open, popup]);
  useSwipeDismiss(popup, "left", sheet.close, open && !peek);
  return (
    <Dialog.Root open={open} onOpenChange={(next: boolean) => onOpenChange(next)} modal={screen ? "trap-focus" : !peek}>
      {/* A phone's menu is built before it is asked for, so a slow phone shows it with the tap instead of after it. */}
      <Dialog.Portal container={usePortalContainer()} keepMounted={screen && built}>
        {!peek && <Dialog.Backdrop data-backdrop="" className={cn("fixed inset-0 z-40", !screen && "bg-overlay backdrop-motion away")} />}
        <Dialog.Popup
          ref={setPopup}
          aria-label={docsText(lang, "Navigation")}
          data-side="left"
          data-nav-sheet=""
          {...(screen ? { render: waiting } : {})}
          {...(peek ? {} : { "data-phone-layer": "" })}
          initialFocus={peek ? false : () => popup?.querySelector<HTMLElement>('[aria-current="page"]') ?? true}
          {...(returnFocus ? { finalFocus: returnFocus } : {})}
          className={cn(
            "fixed top-0 bottom-0 left-0 z-40 flex touch-pan-y touch-pinch-zoom overflow-hidden outline-none",
            screen ? "bg-panel phone-screen" : "bg-chrome safe-area-sheet sheet-motion shadow-dialog away",
            !screen && !peek && "w-320 max-w-full",
          )}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a[href]")) onOpenChange(false);
          }}
          onPointerEnter={() => clearTimeout(leave.current)}
          onPointerLeave={() => {
            if (peek) leave.current = setTimeout(() => onOpenChange(false), PEEK_LEAVE);
          }}
        >
          <SidebarFloatingContext.Provider value>
            <SidebarSheetContext.Provider value={sheet}>{children}</SidebarSheetContext.Provider>
          </SidebarFloatingContext.Provider>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
