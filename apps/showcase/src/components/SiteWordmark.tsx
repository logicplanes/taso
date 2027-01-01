import { BrandWordmark } from "@taso-src/components/sidebar/sidebar-state";
import { TasoWordmark } from "~/lib/brand";

/** The wordmark of the phone's bar and menu, which leads home. */
export default function SiteWordmark({ href, label }: { href: string; label: string }) {
  return (
    <BrandWordmark href={href} label={label}>
      <TasoWordmark />
    </BrandWordmark>
  );
}
