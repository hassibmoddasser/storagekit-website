import { siteConfig } from "@/config/site";
import type { StoreRating } from "@/utils/store-rating";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import AddToBrowser, { UnsupportedNote } from "./add-to-browser";
import { SidePanelPreview } from "./hero-browser";
import ButtonLink from "./primitives/button";
import TrustStrip from "./trust-strip";

export default function Hero({ rating }: { rating: StoreRating }) {
  return (
    <section id="hero" className="relative isolate overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 sm:px-6 sm:py-12 md:grid-cols-[1.05fr_1fr] md:gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pt-30 lg:pb-14">
        <div className="relative z-10 text-center md:text-left">
          <Link
            href={`/changelog?v=${siteConfig.version}`}
            className="group border-border bg-background hover:border-accent/50 inline-flex items-center gap-2.5 rounded-full border py-1.5 pr-2.5 pl-3.5 text-xs font-medium transition-colors"
          >
            <span className="text-accent-text font-mono">
              v{siteConfig.version}
            </span>
            <span className="bg-border h-3.5 w-px" aria-hidden />
            Now with a side panel
            <ChevronRight
              aria-hidden
              size={14}
              className="text-muted-foreground transition-transform group-hover:translate-x-0.5"
            />
          </Link>

          <h1 className="mt-6 text-[clamp(1.875rem,10vw,4.25rem)] leading-[1.04] font-bold tracking-[-0.055em] md:text-[min(5.35vw,4rem)]">
            Browser storage,{" "}
            <span className="text-accent-text-lg block">without DevTools.</span>
          </h1>

          <p className="text-muted-foreground mx-auto mt-5 max-w-[30rem] text-base leading-relaxed text-pretty md:mx-0 lg:text-lg">
            Inspect and edit <code>localStorage</code>,{" "}
            <code>sessionStorage</code>, and cookies in one panel beside your
            page. Take a snapshot and restore it anytime.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3 md:items-start lg:mt-8">
            <ButtonLink
              href={siteConfig.links.chromeWebStore}
              external
              className="h-12 px-6 text-[15px] max-sm:w-full"
            >
              <AddToBrowser iconSize={19} suffix=", it's free" />
            </ButtonLink>
            <UnsupportedNote />
          </div>

          <TrustStrip rating={rating} />
        </div>

        <SidePanelPreview />
      </div>
    </section>
  );
}
