import { TooltipProvider } from "@logicplanes/taso";
import { DocsLocale } from "~/lib/locale";
import CopyLine from "./CopyLine";

const COMMAND = "npm install @logicplanes/taso";

export default function InstallLine() {
  return (
    <DocsLocale>
      <TooltipProvider>
        <CopyLine command={COMMAND} shape="pill" />
      </TooltipProvider>
    </DocsLocale>
  );
}
