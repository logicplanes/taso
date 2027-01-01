import { Button, Skeleton, icons } from "@logicplanes/taso";
import { useNavigationSheet } from "@taso-src/components/sidebar/sidebar-context";
import SiteWordmark from "./SiteWordmark";
import { docsText, useDocsLang } from "~/lib/locale";
import { localizedPath } from "~/lib/languages";

/** The menu's first line: the page's own bar, so that the cross stands where the button was that opened the menu. */
export function SiteNavHead() {
  const { lang } = useDocsLang();
  const sheet = useNavigationSheet();
  return (
    <header className="phone-bar-line shrink-0">
      <SiteWordmark href={localizedPath(lang, "/")} label={docsText(lang, "Taso home")} />
      <span>
        <Button
          variant="ghost"
          size="sm"
          icon={icons.close}
          aria-label={docsText(lang, "Close navigation")}
          tooltip={false}
          data-sidebar-collapse=""
          onClick={sheet.close}
        />
      </span>
    </header>
  );
}

/** What a phone shows while its menu loads, with the button that closes it. */
export function SiteNavPending() {
  const { lang } = useDocsLang();
  // Built before it is opened, the menu waits for nothing yet.
  const { open } = useNavigationSheet();
  return (
    <nav aria-label={docsText(lang, "Documentation")} data-site-nav="" className="flex h-full w-full flex-col bg-panel text-fg">
      <SiteNavHead />
      <div role="status" aria-label={docsText(lang, "Loading navigation")} aria-busy={open} className="px-gutter pt-56">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="flex h-44 items-center">
            <Skeleton shape="line" style={{ width: `${30 + ((i * 37) % 30)}%` }} />
          </span>
        ))}
      </div>
    </nav>
  );
}
