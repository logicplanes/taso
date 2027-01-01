import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../../utils/cn.js";

export const TASO_SWAP_TEXT_VARIANTS = {
  align: {
    center: { classes: "justify-items-center", description: "Centered in the reserved width (default)" },
    start: { classes: "justify-items-start", description: "Aligned to the start" },
  },
} as const;

export interface SwapTextProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  children: ReactNode;
  reserve: ReactNode[];
  align?: keyof typeof TASO_SWAP_TEXT_VARIANTS.align | undefined;
  wrap?: boolean | undefined;
}

/** Used inside the library; no component to choose. */
export const SwapText = forwardRef<HTMLSpanElement, SwapTextProps>(function SwapText(
  { children, reserve, align = "center", wrap = false, className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cn("inline-grid", wrap ? "whitespace-normal" : "whitespace-nowrap", TASO_SWAP_TEXT_VARIANTS.align[align].classes, className)}
      {...props}
    >
      <span className="col-start-1 row-start-1">{children}</span>
      {reserve.map((r, i) => (
        <span key={i} aria-hidden className="invisible col-start-1 row-start-1">
          {r}
        </span>
      ))}
    </span>
  );
});
SwapText.displayName = "SwapText";
