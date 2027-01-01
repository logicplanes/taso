import { useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { usePortalContainer } from "../../utils/portal-context.js";
import { useSwipeDismiss } from "../../utils/swipe-dismiss.js";
import { useUiText } from "../../i18n/context.js";
import { cn } from "../../utils/cn.js";
import { SidebarFloatingContext, SidebarSheetContext } from "./sidebar-context.js";
import { LayoutCtx, useLayout } from "./sidebar-state.js";

// A link leaves the navigation; so does one in a switcher's menu, whose clicks bubble here through its portal.
const LEAVES = "a[href], [data-leaves-navigation]";

export interface SidebarSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocus: RefObject<HTMLElement | null>;
  children: ReactNode;
}

/** The sidebar in a small window: over the page, from its start. */
export function SidebarSheet({ open, onOpenChange, returnFocus, children }: SidebarSheetProps) {
  const t = useUiText();
  const popup = useRef<HTMLDivElement | null>(null);
  const [swiped, setSwiped] = useState<HTMLDivElement | null>(null);
  const sheet = useMemo(() => ({ close: () => onOpenChange(false), peek: false, open }), [onOpenChange, open]);
  const { storageKey } = useLayout();
  // Icons alone name their pages in tooltips, which a finger doesn't get.
  const layout = useMemo(() => ({ rail: false, storageKey }), [storageKey]);
  const refs = (el: HTMLDivElement | null) => {
    popup.current = el;
    setSwiped(el);
  };
  useSwipeDismiss(swiped, "left", sheet.close, open);
  return (
    <Dialog.Root open={open} onOpenChange={(next: boolean) => onOpenChange(next)}>
      <Dialog.Portal container={usePortalContainer()}>
        <Dialog.Backdrop data-backdrop="" className="fixed inset-0 z-40 bg-overlay backdrop-motion away" />
        <Dialog.Popup
          ref={refs}
          aria-label={t("sidebar.navigation", "Navigation")}
          data-side="left"
          data-phone-layer=""
          initialFocus={() => popup.current?.querySelector<HTMLElement>('[aria-current="page"]') ?? true}
          finalFocus={returnFocus}
          className={cn(
            "fixed top-0 bottom-0 left-0 z-40 flex w-320 max-w-full touch-pan-y touch-pinch-zoom overflow-hidden outline-none",
            "bg-chrome safe-area-sheet sheet-motion shadow-dialog away",
          )}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest(LEAVES)) onOpenChange(false);
          }}
        >
          <SidebarFloatingContext.Provider value>
            <SidebarSheetContext.Provider value={sheet}>
              <LayoutCtx.Provider value={layout}>{children}</LayoutCtx.Provider>
            </SidebarSheetContext.Provider>
          </SidebarFloatingContext.Provider>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
