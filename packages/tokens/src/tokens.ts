import brand from "./brand/tokens.json" with { type: "json" };

type Mode = { light: string; dark: string };
const mode = (light: string, dark: string): Mode => ({ light, dark });

export const neutral = {
  "bg-panel": mode(brand.color.light.canvas, brand.color.dark.canvas),
  "bg-chrome": mode("#f5f5f5", brand.color.dark.surface),
  "bg-side": mode(brand.color.light.surface, "#0d0d0d"),
  "bg-raised": mode("#ffffff", "#111111"),
  "fill-1": mode(brand.color.light.muted, brand.color.dark.muted),
  "fill-2": mode("#ebebeb", "#1c1c1c"),
  "fill-3": mode("#e0e0e0", "#262626"),
  // What a control without a ground of its own shows under the pointer and under a press, on whatever it stands: the steps of
  // fill-1 and fill-2 from the page, seen through.
  "fill-over-1": mode("rgb(0 0 0 / 0.04)", "rgb(255 255 255 / 0.08)"),
  "fill-over-2": mode("rgb(0 0 0 / 0.08)", "rgb(255 255 255 / 0.11)"),
  "line-subtle": mode("#f0f0f0", "#1f1f1f"),
  line: mode(brand.color.light.border, brand.color.dark.border),
  "line-strong": mode(brand.color.light.borderEmphasized, brand.color.dark.borderEmphasized),
  "line-field": mode("#858585", "#757575"),
  "line-field-hover": mode("#575757", "#9e9e9e"),
  text: mode(brand.color.light.text, brand.color.dark.text),
  "text-secondary": mode(brand.color.light.textSecondary, brand.color.dark.textSecondary),
  "text-tertiary": mode("#696969", "#999999"),
  "text-disabled": mode(brand.color.light.textDisabled, brand.color.dark.textDisabled),
  ink: mode(brand.color.light.ink, brand.color.dark.ink),
  "ink-hover": mode("#262626", "#e0e0e0"),
  "ink-pressed": mode("#1a1a1a", "#d4d4d4"),
  "on-ink": mode(brand.color.light.onStrong, brand.color.dark.onStrong),
  focus: mode(brand.color.light.focus, brand.color.dark.focus),
  overlay: mode("rgb(0 0 0 / 0.12)", "rgb(0 0 0 / 0.5)"),
  "panel-ring": mode(brand.color.light.border, "#1a1a1a"),
  "image-outline": mode("oklch(0 0 0 / 0.1)", "oklch(1 0 0 / 0.1)"),
  "toast-bg": mode("#0a0a0a", "#1c1c1c"),
  scan: mode("#ffffff", "#ffffff"),
  "on-scan": mode("#0a0a0a", "#0a0a0a"),
  "toast-fg": mode("#fafafa", "#fafafa"),
  "toast-fg-secondary": mode("#a3a3a3", "#a3a3a3"),
  "toast-ring": mode("rgb(255 255 255 / 0.06)", "rgb(255 255 255 / 0.09)"),
  "toast-action": mode("rgb(255 255 255 / 0.12)", "rgb(255 255 255 / 0.1)"),
  "toast-action-hover": mode("rgb(255 255 255 / 0.2)", "rgb(255 255 255 / 0.16)"),
  "toast-danger": mode("#f87171", "#f87171"),
  "item-hover": mode("#f5f5f5", "#222222"),
  "item-pressed": mode("#ebebeb", "#2b2b2b"),
  "raised-hover": mode("#f5f5f5", "#1c1c1c"),
  "raised-pressed": mode("#ebebeb", "#262626"),
  "control-on-fill": mode("#ffffff", "#222222"),
  "control-on-fill-hover": mode("#fafafa", "#2b2b2b"),
  "bg-tooltip": mode("#ffffff", "#1c1c1c"),
} as const;

export const semantic = {
  success: { solid: mode("#22c55e", "#22c55e"), text: mode("#166534", "#4ade80"), tint: mode("#f0fdf4", "#18231a") },
  warning: { solid: mode("#f59e0b", "#f59e0b"), text: mode("#92400e", "#fbbf24"), tint: mode("#fffbeb", "#272017") },
  danger: { solid: mode("#ef4444", "#ef4444"), text: mode("#b91c1c", "#f87171"), tint: mode("#fef2f2", "#281918") },
  info: { solid: mode("#3b82f6", "#3b82f6"), text: mode("#1d4ed8", "#60a5fa"), tint: mode("#eff6ff", "#171d28") },
} as const;

export const diff = {
  added: { line: mode("#ebf9ef", "#0a2211"), word: mode("#aeeabf", "#133e26") },
  removed: { line: mode("#fef2f2", "#2a0d0e"), word: mode("#fbcbcb", "#5a1a1c") },
} as const;

export const code = {
  keyword: mode("#6d28d9", "#c4b5fd"),
  string: mode("#166534", "#86efac"),
  constant: mode("#9a3412", "#fdba74"),
  comment: mode("#696969", "#999999"),
  function: mode("#1d4ed8", "#93c5fd"),
  type: mode("#155e75", "#67e8f9"),
  property: mode("#a3157a", "#f9a8d4"),
  tag: mode("#a3157a", "#f9a8d4"),
  attribute: mode("#854d0e", "#fcd34d"),
  variable: mode("#a3157a", "#f9a8d4"),
  punctuation: mode("#595959", "#b3b3b3"),
  inserted: mode("#166534", "#4ade80"),
  deleted: mode("#991b1b", "#fca5a5"),
} as const;

export const dangerFill = mode("#dc2626", "#dc2626");
export const onDanger = mode("#ffffff", "#ffffff");

export const viz = [
  { name: "blue", light: "#3b82f6", dark: "#60a5fa", thin: "#3b82f6" },
  { name: "amber", light: "#cc6d05", dark: "#fbbf24", thin: "#cc6d05" },
  { name: "emerald", light: "#059669", dark: "#34d399", thin: "#059669" },
  { name: "rose", light: "#f43f5e", dark: "#fb7185", thin: "#f43f5e" },
  { name: "violet", light: "#8b5cf6", dark: "#a78bfa", thin: "#8b5cf6" },
  { name: "teal", light: "#0d9488", dark: "#2dd4bf", thin: "#0d9488" },
  { name: "orange", light: "#ea580c", dark: "#fb923c", thin: "#ea580c" },
  { name: "fuchsia", light: "#d946ef", dark: "#e879f9", thin: "#d946ef" },
] as const;

// The colours of things people name, such as projects: each keeps its swatch in its tile, its legend entry and its bars.
// Given out in this order, so the first few stand apart for every kind of colour vision: neighbours differ in lightness
// as well as hue, and every colour keeps 3:1 on the panel and the quiet fill in both modes.
export const swatches = [
  { name: "blue", light: "#1d4ed8", dark: "#3b82f6" },
  { name: "orange", light: "#ea580c", dark: "#fb923c" },
  { name: "teal", light: "#0d9488", dark: "#5eead4" },
  { name: "rose", light: "#be123c", dark: "#f43f5e" },
  { name: "fuchsia", light: "#d946ef", dark: "#f0abfc" },
  { name: "emerald", light: "#047857", dark: "#10b981" },
  { name: "violet", light: "#7c3aed", dark: "#a78bfa" },
  { name: "yellow", light: "#a16207", dark: "#fde047" },
  { name: "indigo", light: "#4338ca", dark: "#6366f1" },
  { name: "green", light: "#16a34a", dark: "#86efac" },
] as const;

// WCAG 2 relative luminance of a #rrggbb colour.
function luminance(hex: string): number {
  const linear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [r, g, b] = [1, 3, 5].map((i) => linear(parseInt(hex.slice(i, i + 2), 16) / 255)) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a: string, b: string) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (high + 0.05) / (low + 0.05);
};
const white = brand.color.light.onStrong;
const black = brand.color.dark.onStrong;
const inkOn = (swatch: string) => (contrast(swatch, white) >= contrast(swatch, black) ? white : black);

// The letter on a swatch's tile: white or black, whichever stands out more from the swatch, so it keeps 4.5:1 in
// both modes. The swatches keep the colours people know; only the letter changes with them.
export const swatchInk = swatches.map((s) => mode(inkOn(s.light), inkOn(s.dark)));

export const vizSoft = mode("#a7c7fb", "#3d72b8");

export const type = {
  micro: { size: 11, lineHeight: 14, weight: 500, tracking: 0.01 },
  caption: { size: 12, lineHeight: 16, weight: 500, tracking: 0 },
  small: { size: 13, lineHeight: 18, weight: 400, tracking: 0 },
  body: { size: 14, lineHeight: 20, weight: 400, tracking: 0 },
  touch: { size: 16, lineHeight: 22, weight: 400, tracking: -0.01 },
  "body-lg": { size: 15, lineHeight: 22, weight: 500, tracking: -0.005 },
  "title-sm": { size: 17, lineHeight: 24, weight: 600, tracking: -0.014 },
  title: { size: 20, lineHeight: 26, weight: 600, tracking: -0.022 },
  "title-lg": { size: 28, lineHeight: 32, weight: 600, tracking: -0.032 },
  display: { size: 40, lineHeight: 42, weight: 600, tracking: -0.042 },
  metric: { size: 28, lineHeight: 32, weight: 500, tracking: -0.04 },
} as const;

/** The line height of text one reads by the paragraph, at any size: 21 at 13, 22 at 14, 23 at 15. A line of a row or a form keeps its style's own. */
export const readingLeading = "calc(1em + 8px)";

export const weight = {
  regular: mode("400", "400"),
  medium: mode("500", "480"),
  semibold: mode("600", "580"),
} as const;

export const font = {
  sans: '"Inter Variable", Inter, "Inter Fallback", "Inter Fallback Roboto", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
  mono: '"Geist Mono Variable", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
  features: '"cv11", "ss01", "ss03"',
} as const;

export const control = {
  xs: { height: 24, padding: 10, icon: 14, gap: 4, text: "caption" },
  sm: { height: 32, padding: 12, icon: 16, gap: 6, text: "body" },
  md: { height: 36, padding: 16, icon: 16, gap: 6, text: "body" },
  lg: { height: 40, padding: 18, icon: 18, gap: 8, text: "body" },
  xl: { height: 48, padding: 22, icon: 20, gap: 8, text: "body-lg" },
} as const;

export const row = {
  list: 44,
  table: 40,
  tableCompact: 36,
  tableComfortable: 48,
  menu: 32,
  menuCoarse: 44,
  sidebar: 36,
  option: 32,
  settingsSingle: 48,
  groupHeader: 36,
} as const;

export const chrome = { header: 52, toolbar: 48, sidebar: 248, sidebarMin: 232, sidebarMax: 280, rail: 60, inset: 8 } as const;

export const space = [2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96] as const;

export const lengths = [
  0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 28, 30, 32, 34, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96, 112, 120, 140, 160, 180, 200, 220, 240,
  248, 260, 280, 320, 360, 400, 440, 480, 560, 640, 720, 760, 800,
] as const;

/* Whatever lies over the page has one of three corners: a row, a layer that hangs on the control that opened it,
   and a layer that takes the page's place. The names below keep one per part, so a part can be found by what it is. */
const corner = { row: "8px", hanging: "14px", over: "20px" } as const;

export const radius = {
  pill: "9999px",
  panel: "12px",
  menu: corner.hanging,
  item: corner.row,
  popover: corner.hanging,
  dialog: corner.over,
  sheet: corner.over,
  group: "12px",
  well: "4px",
  tooltip: corner.hanging,
  "palette-item": corner.row,
  sidebar: "8px",
  checkbox: "4px",
  org: "6px",
  kbd: "4px",
  code: "4px",
  bar: "2px",
  cell: "2px",
  avatar: "4px",
  field: "18px",
  textarea: "10px",
  "cell-lg": "8px",
  "tooltip-lg": corner.hanging,
  frame: "16px",
  toast: corner.hanging,
} as const;

export const shadow = {
  ring: mode("inset 0 0 0 1px var(--k-line)", "inset 0 0 0 1px var(--k-line)"),
  control: mode("inset 0 0 0 1px var(--k-line)", "inset 0 0 0 1px var(--k-line)"),
  "control-hover": mode("inset 0 0 0 1px var(--k-line-strong)", "inset 0 0 0 1px var(--k-line-strong)"),
  "control-on-fill": mode("inset 0 0 0 1px var(--k-line-strong)", "inset 0 0 0 1px var(--k-line-strong)"),
  "control-on-picture": mode(
    "inset 0 0 0 1px var(--k-line-strong), 0 1px 3px rgb(0 0 0 / 0.2)",
    "inset 0 0 0 1px var(--k-line-strong), 0 1px 3px rgb(0 0 0 / 0.5)",
  ),
  "control-selected": mode("inset 0 0 0 2px var(--k-ink)", "inset 0 0 0 2px var(--k-ink)"),
  field: mode("inset 0 0 0 1px var(--k-line-field)", "inset 0 0 0 1px var(--k-line-field)"),
  "field-hover": mode("inset 0 0 0 1px var(--k-line-field-hover)", "inset 0 0 0 1px var(--k-line-field-hover)"),
  selector: mode("inset 0 0 0 1px var(--k-line-field)", "inset 0 0 0 1px var(--k-line-field)"),
  "selector-hover": mode("inset 0 0 0 1px var(--k-line-field-hover)", "inset 0 0 0 1px var(--k-line-field-hover)"),
  frame: mode("0 0 0 1px var(--k-line)", "0 0 0 1px var(--k-line)"),
  xs: mode("0 0 0 1px var(--k-line)", "0 0 0 1px var(--k-line)"),
  raised: mode(
    "0 0 0 1px rgb(0 0 0 / 0.08), 0 1px 2px rgb(0 0 0 / 0.05), 0 12px 32px rgb(0 0 0 / 0.09)",
    "0 0 0 1px #303030, inset 0 1px 0 rgb(255 255 255 / 0.06), 0 12px 32px rgb(0 0 0 / 0.6)",
  ),
  dialog: mode(
    "0 0 0 1px rgb(0 0 0 / 0.08), 0 1px 2px rgb(0 0 0 / 0.05), 0 24px 64px rgb(0 0 0 / 0.14)",
    "0 0 0 1px #303030, inset 0 1px 0 rgb(255 255 255 / 0.06), 0 24px 64px rgb(0 0 0 / 0.6)",
  ),
  panel: mode("0 0 0 1px var(--k-panel-ring)", "0 0 0 1px var(--k-panel-ring)"),
  segment: mode("inset 0 0 0 1px var(--k-line-strong)", "inset 0 0 0 1px var(--k-line-strong)"),
  toast: mode("inset 0 0 0 1px var(--k-toast-ring), 0 16px 40px -16px rgb(0 0 0 / 0.35)", "inset 0 0 0 1px var(--k-toast-ring), 0 16px 40px rgb(0 0 0 / 0.8)"),
} as const;

export const themeDisplay = {
  "show-light": mode("block", "none"),
  "show-dark": mode("none", "block"),
} as const;

export const material = {
  "primary-gradient": mode("none", "none"),
  "primary-shadow": mode("none", "none"),
  "danger-gradient": mode("none", "none"),
  "danger-shadow": mode("none", "none"),
} as const;

export const motion = {
  duration: {
    fast: 120,
    press: 120,
    swap: 200,
    "close-overlay": 120,
    overlay: 180,
    "close-dialog": 150,
    dialog: 200,
    "close-sheet": 200,
    sheet: 260,
    "toast-in": 220,
    "toast-out": 160,
    indicator: 180,
    disclosure: 200,
    chart: 240,
    roll: 280,
    check: 140,
    radio: 160,
    copied: 1200,
    fresh: 1000,
  },
  ease: {
    standard: "cubic-bezier(0.23, 1, 0.32, 1)",
    overlay: "cubic-bezier(0.16, 1, 0.3, 1)",
    exit: "cubic-bezier(0.23, 1, 0.32, 1)",
    move: "cubic-bezier(0.77, 0, 0.175, 1)",
    drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
    pulse: "cubic-bezier(0.4, 0, 0.6, 1)",
  },
  /** `line` and `plate`: how much of the text's own colour a line of text and a larger shape take. */
  skeleton: { duration: 1600, low: 0.55, delay: 150, line: "14%", plate: "10%" },
  spinner: { turn: 1800, delay: 300, minimum: 400 },
} as const;

export const z = { sticky: 10, sheet: 40, overlay: 50, toast: 60, tooltip: 70 } as const;

export const optical = {
  "leading-icon": 2,
  "trailing-chevron": 2,
} as const;

export const width = {
  prose: "68ch",
  auth: 400,
  tooltipMax: 280,
  banner: 480,
  kv: 480,
  fieldRow: 480,
  /** The column of labels beside values. A share of the width, so every list in a sheet has the same one. */
  kvLabel: "clamp(112px, 27%, 160px)",
  chartLegend: 480,
} as const;

export const breakpoint = { sidebar: 768 } as const;
