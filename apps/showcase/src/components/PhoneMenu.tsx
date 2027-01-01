import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Icon, cn, icons } from "@logicplanes/taso";
import { useUiText } from "@logicplanes/taso/i18n";
import { NewTabNote } from "@taso-src/utils/link-provider";
import { observeResize } from "@taso-src/utils/observe-resize";
import { useNavigationSheet } from "@taso-src/components/sidebar/sidebar-context";
import { FilterField } from "@taso-src/components/sidebar/sidebar-filter";
import { docsText, useDocsLang } from "~/lib/locale";
import { pageOfPath } from "~/lib/languages";
import { groupId, SIDEBAR_STORAGE_KEY } from "~/lib/places";
import { ALSO } from "~/lib/search-words";
import type { DocsNavProps } from "./DocsSidebar";
import { SiteNavHead } from "./SiteNavHead";

interface Page {
  /** Its address without a language, so that another one changes nothing here. */
  id: string;
  title: string;
  href: string;
  external?: boolean | undefined;
  /** What else the search finds it by. */
  words?: readonly string[] | undefined;
}
interface Family {
  id: string;
  title?: string | undefined;
  pages: readonly Page[];
}

const KEPT = `${SIDEBAR_STORAGE_KEY}:menu`;

interface Kept {
  current: string;
  open: string[];
  top: number;
}

function read(): Kept | undefined {
  try {
    return (JSON.parse(sessionStorage.getItem(KEPT) ?? "null") as Kept | null) ?? undefined;
  } catch {
    return undefined;
  }
}

const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\p{M}\s\p{Pd}]/gu, "")
    .toLowerCase();

/** How well a page answers: by its whole name, by how that begins, by a part of it, by another word for it; or not. */
function rank({ title, words = [] }: Page, wanted: string): number {
  const name = plain(title);
  if (name.includes(wanted)) return name === wanted ? 0 : name.startsWith(wanted) ? 1 : 2;
  const begins = (text: string) => text.split(" ").some((_, i, all) => plain(all.slice(i).join("")).startsWith(wanted));
  return words.some(begins) ? 3 : Infinity;
}

/** What is found, the best first: in its family, and the families by their best. */
function find(families: readonly Family[], wanted: string): Family[] {
  const best = (f: Family) => rank(f.pages[0]!, wanted);
  return families
    .map((f) => ({
      ...f,
      pages: f.pages.filter((p) => rank(p, wanted) < Infinity).sort((a, b) => rank(a, wanted) - rank(b, wanted)),
    }))
    .filter((f) => f.pages.length)
    .sort((a, b) => best(a) - best(b));
}

const familyOf = (families: readonly Family[], page: string) => families.find((f) => f.title && f.pages.some((p) => p.id === page))?.id;

/** The menu that fills a phone's screen: every page, in its family. */
export default function PhoneMenu({ sections, here, foot }: Omit<DocsNavProps, "kind"> & { foot: ReactNode }) {
  const { lang } = useDocsLang();
  const t = useUiText();
  const sheet = useNavigationSheet();
  const current = here.page;
  const families = useMemo(
    () =>
      sections.map((s, i): Family => ({
        id: groupId(s.title),
        title: i ? docsText(lang, s.title) : undefined,
        pages: s.items.map((it) => ({
          id: pageOfPath(it.href).path,
          title: i ? it.title : docsText(lang, it.title),
          href: it.href,
          external: it.external,
          words: ALSO[it.href.split("/").at(-1) ?? ""],
        })),
      })),
    [sections, lang],
  );
  const home = familyOf(families, current);
  const [kept] = useState(() => read());
  const [open, setOpen] = useState<string[]>(() => (kept?.current === current ? kept.open : home ? [home] : []));
  // A page chosen here leaves the families as they are; every other way to one shows its own family alone.
  const [pressed, setPressed] = useState<string>();
  const [shown, setShown] = useState(current);
  if (shown !== current) {
    setShown(current);
    setPressed(undefined);
    const own = home ? [home] : [];
    setOpen(pressed === current ? [...new Set([...open, ...own])] : own);
  }
  const [query, setQuery] = useState("");
  const wanted = plain(query);

  const list = useRef<HTMLDivElement>(null);
  const top = useRef(kept?.current === current ? kept.top : 0);
  const searching = useRef(false);
  const save = useCallback(() => {
    try {
      sessionStorage.setItem(KEPT, JSON.stringify({ current, open, top: top.current } satisfies Kept));
    } catch {}
  }, [current, open]);
  useEffect(() => {
    save();
    window.addEventListener("pagehide", save);
    return () => {
      save();
      window.removeEventListener("pagehide", save);
    };
  }, [save, sheet.open]);
  // It opens where it was left, with the current page in sight.
  useLayoutEffect(() => {
    if (!sheet.open) return setQuery("");
    const el = list.current;
    if (!el) return;
    el.scrollTop = top.current;
    const row = el.querySelector('[aria-current="page"]')?.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    if (row && (row.top < box.top || row.bottom > box.bottom)) el.scrollTop += row.top - box.top - (box.height - row.height) / 2;
  }, [sheet.open]);
  // Another way than its rows, such as going back, led to another page: the menu makes way for it.
  const closes = useRef(sheet);
  useLayoutEffect(() => {
    closes.current = sheet;
  });
  const seen = useRef(current);
  useEffect(() => {
    if (seen.current === current) return;
    seen.current = current;
    if (closes.current.open) closes.current.close();
  }, [current]);
  // What is found starts at the top; without a search the list stands where it was before.
  useLayoutEffect(() => {
    searching.current = !!wanted;
    if (list.current) list.current.scrollTop = wanted ? 0 : top.current;
  }, [wanted]);

  const found = useMemo(() => (wanted ? find(families, wanted) : undefined), [families, wanted]);
  const count = found?.reduce((n, f) => n + f.pages.length, 0) ?? 0;
  const nothing = docsText(lang, "No page by that name");
  // Said once typing rests.
  const says = found ? (count ? t("commandList.results", "{count, plural, one {# result} other {# results}}", { count }) : nothing) : "";
  const [said, setSaid] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setSaid(says), says ? SAY_AFTER : 0);
    return () => clearTimeout(timer);
  }, [says]);
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const rows = (family: Family, quiet: boolean) => <PageList items={family.pages} current={current} quiet={quiet} onPress={setPressed} />;
  return (
    <nav aria-label={docsText(lang, "Documentation")} data-site-nav="" className="flex h-full w-full flex-col bg-panel text-fg">
      <SiteNavHead />
      <div className="shrink-0 px-gutter pt-4 pb-8">
        <FilterField
          phone
          enterKeyHint="go"
          autoCapitalize="off"
          label={docsText(lang, "Find a component")}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          // Escape empties the field first, then closes the menu.
          onClear={() => setQuery("")}
          onKeyDown={(e) => e.key === "Enter" && wanted && list.current?.querySelector<HTMLElement>("a[href]")?.click()}
        />
      </div>
      <div role="status" className="sr-only">
        {said}
      </div>
      <div
        ref={list}
        data-site-nav-list=""
        onScroll={(e) => {
          if (!searching.current && e.currentTarget.clientHeight) top.current = e.currentTarget.scrollTop;
        }}
        className="relative min-h-0 flex-1 touch-pan-y touch-pinch-zoom overflow-y-auto overscroll-contain px-8 pb-16 sm:px-16 scroll-fade-y scrollbar-quiet"
      >
        {found && !count && (
          <p aria-hidden className="px-8 py-8 text-touch text-fg-secondary">
            {nothing}
          </p>
        )}
        {(found ?? families).map((family, i) =>
          !family.title ? (
            <div key={family.id} className={found ? cn(i > 0 && "pt-16") : "pb-8"}>
              {rows(family, false)}
            </div>
          ) : found ? (
            <section key={family.id} aria-label={family.title} className={i ? "pt-16" : undefined}>
              <div aria-hidden className="px-8 pb-4 text-body font-medium">
                {family.title}
              </div>
              {rows(family, false)}
            </section>
          ) : (
            <FamilyRows key={family.id} title={family.title} here={family.id === home} open={open.includes(family.id)} onToggle={() => toggle(family.id)}>
              {rows(family, true)}
            </FamilyRows>
          ),
        )}
      </div>
      <div data-phone-nav-areas="" data-line-end="" className="flex h-52 shrink-0 items-center justify-between gap-8 px-gutter hairline-t-strong">
        {foot}
      </div>
    </nav>
  );
}

/** From this width of its own the list has room for four columns of names. */
const FOUR_FROM = 600;
const SAY_AFTER = 500;

const ROW =
  "flex min-h-40 w-full min-w-0 cursor-pointer items-center gap-8 rounded-sidebar px-8 py-8 text-start text-touch transition-control hover:bg-fill-1 active:bg-fill-2 focus-ring-inset";

function FamilyRows({ title, here, open, onToggle, children }: { title: string; here: boolean; open: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <div role="group" aria-label={title} className={open ? "pb-8" : undefined}>
      <button type="button" aria-expanded={open} onClick={onToggle} className={cn(ROW, "justify-between", here && "font-medium")}>
        {title}
        <Icon icon={open ? icons.chevronDown : icons.chevronRight} size="xs" className="shrink-0 text-fg-tertiary" />
      </button>
      {open && children}
    </div>
  );
}

interface PageListProps {
  items: readonly Page[];
  current: string;
  quiet: boolean;
  onPress: (id: string) => void;
}

function PageList({ items, current, quiet, onPress }: PageListProps) {
  const list = useRef<HTMLUListElement>(null);
  // Every name is shown whole: where one needs more than its column, the family stands in one.
  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const names = [...el.querySelectorAll("[data-name]")];
    const whole = (columns: "data-four" | "data-two" | "data-one") => {
      for (const other of ["data-four", "data-two", "data-one"]) el.toggleAttribute(other, other === columns);
      return names.every((name) => name.scrollWidth <= name.clientWidth);
    };
    const fit = () => void ((el.clientWidth >= FOUR_FROM && whole("data-four")) || whole("data-two") || whole("data-one"));
    fit();
    return observeResize([el], fit);
  }, [items]);
  return (
    <ul ref={list} role="list" className="grid grid-cols-2 data-four:grid-cols-4 data-one:grid-cols-1">
      {items.map((page) => {
        const active = page.id === current;
        const inner = (
          <>
            <span data-name="" className="min-w-0 overflow-hidden whitespace-nowrap">
              {page.title}
            </span>
            {page.external && <Icon icon={icons.externalLink} size="xs" className="shrink-0 text-fg-tertiary" />}
            {page.external && <NewTabNote />}
          </>
        );
        const common = {
          href: page.href,
          ...(active ? { "aria-current": "page" as const } : {}),
          className: cn(ROW, quiet && "text-fg-secondary", active && "bg-fill-2 text-fg hover:bg-fill-3 active:bg-fill-3"),
        };
        return (
          <li key={page.id} className="min-w-0">
            {page.external ? (
              <a target="_blank" rel="noopener noreferrer" {...common}>
                {inner}
              </a>
            ) : (
              <a
                {...common}
                onClick={(e: MouseEvent<HTMLElement>) => {
                  if (!(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) onPress(page.id);
                }}
              >
                {inner}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
