import { forwardRef, useLayoutEffect } from "react";
import { cn } from "../../utils/cn.js";
import { useUiText } from "../../i18n/context.js";
import { icons } from "../../icons/vocabulary.js";
import { Button } from "../button/button.js";
import { useSidebar } from "./sidebar-state.js";

export interface SidebarTriggerProps {
  className?: string | undefined;
}

/** In a small window it opens the sidebar over the page; in a wider one it stands there while the sidebar is hidden. */
export const Trigger = forwardRef<HTMLButtonElement, SidebarTriggerProps>(function SidebarTrigger({ className }, ref) {
  const { small, collapsed, setCollapsed, peeking, setPeeking, shortcut, trigger, hasTrigger } = useSidebar();
  useLayoutEffect(hasTrigger, [hasTrigger]);
  const t = useUiText();
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="sm"
      icon={small ? icons.menu : icons.sidebar}
      data-sidebar-expand=""
      aria-label={small ? t("sidebar.openNavigation", "Open navigation") : t("sidebar.expand", "Expand sidebar")}
      {...(small ? { "aria-haspopup": "dialog" as const, "aria-expanded": peeking, tooltip: false } : {})}
      shortcut={!small && shortcut ? ["["] : undefined}
      onClick={(e) => {
        trigger.current = e.currentTarget;
        if (small) setPeeking(!peeking);
        else setCollapsed(false, { animate: e.detail > 0 });
      }}
      className={cn("beside:hidden", collapsed && "beside:inline-flex", className)}
    />
  );
});
Trigger.displayName = "Sidebar.Trigger";
