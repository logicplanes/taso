import type { ShikiConfig } from "astro";
import { tasoShikiTheme } from "../../../../packages/ui/src/components/code-block/taso-theme";

export const codeTheme: NonNullable<ShikiConfig["theme"]> = tasoShikiTheme;
