import { forwardRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../utils/cn.js";
import { useHydrating } from "../../hooks/use-hydrating.js";
import { useUiText } from "../../i18n/context.js";
import { Icon, type IconData } from "../icon/icon.js";
import { Tooltip } from "../tooltip/tooltip.js";
import { swatchInk } from "./swatches.js";

export const TASO_AVATAR_VARIANTS = {
  size: {
    20: { classes: "size-20 text-caption", description: "20px: in a row of one line, a menu or a table" },
    24: { classes: "size-24 text-caption", description: "24px: the switchers (default)" },
    28: { classes: "size-28 text-body", description: "28px" },
    32: { classes: "size-32 text-body", description: "32px: in a row of two lines, and where a picture is changed" },
    40: { classes: "size-40 text-title-sm", description: "40px: the head of an account's menu, a profile" },
  },
  kind: {
    person: { classes: "rounded-pill", description: "People are round (default)" },
    org: { classes: "rounded-org", description: "Everything else, such as an organization or a project: a cut square, radius 6 (4 at 24px and under)" },
  },
} as const;
export const TASO_AVATAR_DEFAULT_VARIANTS = { size: 24, kind: "person" } as const;

const letter = (word: string) => /[\p{L}\p{N}]\p{M}*/u.exec(word)?.[0];

export function initials(name: string, max: 1 | 2 = 2): string {
  const words = name.split(/\s+/).filter(letter);
  // A name of signs alone, such as an emoji, shows the first of them.
  if (words.length === 0) return [...name.trim()][0] ?? "?";
  return [words[0], ...(max === 2 && words.length > 1 ? [words[words.length - 1]] : [])]
    .map((w) => letter(w ?? ""))
    .join("")
    .toUpperCase();
}

// A swatch's tile takes the letter colour that keeps 4.5:1 on it; any other colour keeps the ink's.
const tile = (color: string): CSSProperties => {
  const ink = swatchInk(color);
  return ink ? { backgroundColor: color, color: ink } : { backgroundColor: color };
};
const ICON = { 20: "xs", 24: "sm", 28: "md", 32: "lg", 40: "xl" } as const;

export interface AvatarProps {
  name: string;
  src?: string | undefined;
  color?: string | undefined;
  icon?: IconData | undefined;
  size?: keyof typeof TASO_AVATAR_VARIANTS.size | undefined;
  kind?: keyof typeof TASO_AVATAR_VARIANTS.kind | undefined;
  decorative?: boolean | undefined;
  className?: string | undefined;
}

const Root = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar({ decorative, ...face }, ref) {
  if (decorative) return <Face ref={ref} {...face} aria-hidden />;
  return (
    <Tooltip content={face.name}>
      <Face ref={ref} {...face} role="img" aria-label={face.name} />
    </Tooltip>
  );
});
Root.displayName = "Avatar";

type FaceProps = Omit<AvatarProps, "decorative"> & Omit<HTMLAttributes<HTMLSpanElement>, "color">;

const Face = forwardRef<HTMLSpanElement, FaceProps>(function Face({ name, src, color, icon, size = 24, kind = "person", className, ...props }, ref) {
  const [failedSrc, setFailedSrc] = useState<string | undefined>(undefined);
  const hydrating = useHydrating();
  const pictured = !icon && !!src && src !== failedSrc;
  const colored = !icon && !pictured && color;
  return (
    <span
      ref={ref}
      {...props}
      {...(colored ? { style: tile(colored) } : {})}
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden bg-fill-3 font-semibold text-fg select-none prints-fill forced-colors:outline forced-colors:-outline-offset-1",
        TASO_AVATAR_VARIANTS.size[size].classes,
        TASO_AVATAR_VARIANTS.kind[kind].classes,
        size <= 24 && kind !== "person" && "rounded-avatar",
        colored && "text-on-ink",
        className,
      )}
    >
      {pictured ? (
        <img
          ref={(img) => {
            // A server-rendered picture that failed before hydration fired its error event before React listened for it.
            if (hydrating && img?.complete && img.naturalWidth === 0) setFailedSrc(src);
          }}
          src={src}
          alt=""
          className="size-full object-cover image-outline"
          onError={() => setFailedSrc(src)}
        />
      ) : icon ? (
        <Icon icon={icon} size={ICON[size]} />
      ) : (
        initials(name, 1)
      )}
    </span>
  );
});
Face.displayName = "Avatar";

export interface AvatarGroupProps {
  people: { name: string; src?: string | undefined }[];
  size?: keyof typeof TASO_AVATAR_VARIANTS.size | undefined;
  max?: number | undefined;
  className?: string | undefined;
  children?: ReactNode | undefined;
}

const GROUP_OVERLAP = { 20: 4, 24: 4, 28: 4, 32: 6, 40: 8 } as const;
const OVERLAP_CLASS = { 4: "-ms-4", 6: "-ms-6", 8: "-ms-8" } as const;
const GAP = 2;

function cutFor(size: number, overlap: number): CSSProperties {
  return {
    "--k-cut-x-ltr": `${1.5 * size - overlap}px`,
    "--k-cut-x-rtl": `${overlap - 0.5 * size}px`,
    "--k-cut-r": `${size / 2 + GAP}px`,
  } as CSSProperties;
}

export const Group = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup({ people, size = 24, max = 4, className, children }, ref) {
  const t = useUiText();
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  const overlap = GROUP_OVERLAP[size];
  const items = shown.length + (rest > 0 ? 1 : 0);
  const slot = (i: number, child: ReactNode, key: string) => (
    <span
      key={key}
      className={cn("flex shrink-0 rounded-pill", i > 0 && OVERLAP_CLASS[overlap], i < items - 1 && "cutout")}
      style={i < items - 1 ? cutFor(size, overlap) : undefined}
    >
      {child}
    </span>
  );
  return (
    <div
      ref={ref}
      role="group"
      aria-label={people.map((p) => p.name).join(t("avatarGroup.listSeparator", ", "))}
      className={cn("flex items-center", className)}
    >
      {shown.map((p, i) =>
        slot(
          i,
          <Tooltip content={p.name}>
            <Face name={p.name} src={p.src} size={size} aria-hidden />
          </Tooltip>,
          p.name + i,
        ),
      )}
      {rest > 0 &&
        slot(
          shown.length,
          <Tooltip
            content={people
              .slice(max)
              .map((p) => p.name)
              .join(t("avatarGroup.listSeparator", ", "))}
          >
            <span
              tabIndex={0}
              className={cn(
                "inline-flex shrink-0 items-center justify-center rounded-pill bg-fill-3 font-medium text-fg-secondary tabular focus-ring forced-colors:outline forced-colors:-outline-offset-1",
                TASO_AVATAR_VARIANTS.size[size].classes,
                size <= 24 ? "text-micro" : "text-caption",
              )}
            >
              +{rest}
            </span>
          </Tooltip>,
          "rest",
        )}
      {children && <span className="ms-8 inline-flex items-center">{children}</span>}
    </div>
  );
});
Group.displayName = "Avatar.Group";

export const Avatar = Object.assign(Root, { Group });
