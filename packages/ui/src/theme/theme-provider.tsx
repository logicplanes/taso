import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useMediaQuery } from "../hooks/use-phone.js";
import { STORAGE_PREFIX, StoragePrefixProvider } from "../utils/storage-prefix.js";

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

const themeKey = (prefix: string) => `${prefix}:theme`;

export const THEME_STORAGE_KEY = /* @__PURE__ */ themeKey(STORAGE_PREFIX);
const THEME_EVENT = "taso:theme-change";

// Tab counts with Alt too: Safari reaches buttons and links by Option+Tab unless its settings say otherwise.
const modalitySource = `if(!window.__kModality){window.__kModality=1;document.addEventListener("pointerdown",function(){d.setAttribute("data-k-pointer","")},true);document.addEventListener("keydown",function(e){if(!e.metaKey&&!e.ctrlKey&&(!e.altKey||e.key==="Tab")){d.removeAttribute("data-k-pointer")}},true)}`;

export function installFocusModality(): void {
  if (typeof document === "undefined") return;
  const w = window as unknown as { __kModality?: number | undefined };
  if (w.__kModality) return;
  w.__kModality = 1;
  const d = document.documentElement;
  document.addEventListener("pointerdown", () => d.setAttribute("data-k-pointer", ""), true);
  document.addEventListener(
    "keydown",
    (e) => {
      if (!e.metaKey && !e.ctrlKey && (!e.altKey || e.key === "Tab")) d.removeAttribute("data-k-pointer");
    },
    true,
  );
}

const themeScriptFor = (key: string) =>
  `(function(){var d=document.documentElement;try{var t=localStorage.getItem("${key}");if(t==="light"||t==="dark"){d.setAttribute("data-theme",t)}}catch(e){}${modalitySource}})();`;

/** The script for the page's head that sets the stored theme before the first paint. */
export const themeScript = /* @__PURE__ */ themeScriptFor(THEME_STORAGE_KEY);

/** The same script for an app whose `ThemeProvider` has a `storagePrefix` of its own. */
export const createThemeScript = (storagePrefix: string): string => themeScriptFor(themeKey(storagePrefix));

interface ThemeContextValue {
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemePreference) => void;
}

const ThemeContext = createContext<(ThemeContextValue & { sheetsOnPhone: boolean }) | null>(null);

/** Whether menus, selects and popovers come from the foot of a phone's screen, as `sheetsOnPhone` says. */
export const usePhoneSheets = (): boolean => useContext(ThemeContext)?.sheetsOnPhone ?? true;

function readStored(key: string, fallback: ThemePreference): ThemePreference {
  try {
    const v = localStorage.getItem(key);
    return v === "light" || v === "dark" ? v : fallback;
  } catch {
    return fallback;
  }
}

export interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: ThemePreference | undefined;
  target?: (() => HTMLElement) | undefined;
  /** `false` keeps menus, selects and popovers beside their button on a phone; by default they come from the foot of its screen. */
  sheetsOnPhone?: boolean | undefined;
  /** What stands before every key the library writes to the browser's storage, such as `acme` for `acme:theme`; `taso` by default. */
  storagePrefix?: string | undefined;
}

// Every color changes at once; without this, each control's color transition replays the switch on its own,
// showing light controls on a dark page for a moment.
function holdTransitions(el: HTMLElement): () => void {
  el.setAttribute("data-k-theming", "");
  void getComputedStyle(el).color;
  const settled = requestAnimationFrame(() => el.removeAttribute("data-k-theming"));
  return () => {
    cancelAnimationFrame(settled);
    el.removeAttribute("data-k-theming");
  };
}

export function ThemeProvider({ children, defaultTheme = "system", target, sheetsOnPhone = true, storagePrefix = STORAGE_PREFIX }: ThemeProviderProps) {
  const key = themeKey(storagePrefix);
  const [chosen, setThemeState] = useState<ThemePreference | null>(null);
  const dark = useMediaQuery("(prefers-color-scheme: dark)");
  const was = useRef(dark);
  const theme = chosen ?? defaultTheme;
  const root = useRef(target);
  root.current = target;

  useEffect(() => {
    installFocusModality();
    setThemeState(readStored(key, defaultTheme));
    const follow = (event: Event) => setThemeState((event as CustomEvent<ThemePreference>).detail);
    window.addEventListener(THEME_EVENT, follow);
    return () => window.removeEventListener(THEME_EVENT, follow);
  }, [defaultTheme, key]);

  useLayoutEffect(() => {
    if (was.current !== dark) holdTransitions(root.current ? root.current() : document.documentElement);
    was.current = dark;
  }, [dark]);

  useEffect(() => {
    if (chosen === null) return;
    const el = target ? target() : document.documentElement;
    const next = chosen === "system" ? null : chosen;
    // On mount the head script has usually applied this theme already. Holding transitions then would restyle the
    // whole page twice for nothing, which on a large page is the longest task of its load.
    if (el.getAttribute("data-theme") === next) return;
    const release = holdTransitions(el);
    if (next === null) el.removeAttribute("data-theme");
    else el.setAttribute("data-theme", next);
    return release;
  }, [chosen, target]);

  const setTheme = useCallback(
    (next: ThemePreference) => {
      setThemeState(next);
      try {
        if (next === "system") localStorage.removeItem(key);
        else localStorage.setItem(key, next);
      } catch {}
      window.dispatchEvent(new CustomEvent<ThemePreference>(THEME_EVENT, { detail: next }));
    },
    [key],
  );

  const value = useMemo(
    () => ({ theme, resolvedTheme: theme === "system" ? (dark ? "dark" : "light") : theme, setTheme, sheetsOnPhone }),
    [theme, dark, setTheme, sheetsOnPhone],
  );
  return (
    <StoragePrefixProvider value={storagePrefix}>
      <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    </StoragePrefixProvider>
  );
}
ThemeProvider.displayName = "ThemeProvider";

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return { theme: "system", resolvedTheme: "light", setTheme: () => undefined };
  }
  return ctx;
}
