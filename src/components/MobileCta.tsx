import Link from "next/link";
import { site } from "@/data/site";
import { Icon } from "./Icon";

// Fixed bottom call-to-action bar — mobile only.
export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-coal/95 px-4 py-3 backdrop-blur lg:hidden">
      <div className="flex gap-3">
        <a
          href={site.phoneHref}
          aria-label={`Call ${site.businessName}`}
          className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/25 text-white"
        >
          <Icon name="phone" size={20} />
        </a>
        <Link
          href="/quote/"
          className="btn-shine flex h-12 flex-1 items-center justify-center gap-2 bg-accent font-display text-sm font-bold uppercase tracking-widest text-coal"
        >
          Request a Quote
          <Icon name="arrowRight" size={18} />
        </Link>
      </div>
    </div>
  );
}
