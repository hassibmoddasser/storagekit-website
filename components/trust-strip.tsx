import type { StoreRating } from "@/utils/store-rating";
import { ShieldCheck, Star } from "lucide-react";
import Link from "next/link";

export default function TrustStrip({ rating }: { rating: StoreRating }) {
  return (
    <div className="text-muted-foreground mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13px] md:justify-start lg:gap-x-4">
      <a
        href="#testimonials"
        className="hover:text-foreground flex items-center gap-2 transition-colors"
      >
        <span className="flex gap-0.5" aria-hidden>
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
          ))}
        </span>
        <span className="text-foreground font-semibold">{rating.value}</span>
        <span className="max-[375px]:sr-only">({rating.count} ratings)</span>
      </a>
      <span aria-hidden className="bg-border h-4 w-px" />
      <Link
        href="/privacy"
        className="hover:text-foreground flex items-center gap-1.5 transition-colors"
      >
        <ShieldCheck aria-hidden size={16} className="text-accent-text" />
        100% local
      </Link>
    </div>
  );
}
