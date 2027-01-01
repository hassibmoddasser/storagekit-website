import { siteConfig } from "@/config/site";
import { cn } from "@/utils/cn";
import type { StoreRating } from "@/utils/store-rating";
import { ArrowUpRight, Star } from "lucide-react";
import SectionHeading from "./primitives/section-heading";

const testimonials = [
  {
    name: "Shafiq Farokhi",
    quote:
      "Clean UI, good performance, and very practical features. It improved my workflow a lot.",
  },
  {
    name: "Mohammad Emad Rasooli",
    quote:
      "Nice extensions for All developers, I use it and it look amazing and useful. Thanks to developer.",
  },
  {
    name: "Ab.Raziq Quraishi",
    quote:
      "Really handy tool for day-to-day debugging. Saving and restoring snapshots is a huge time-saver.",
  },
  {
    name: "Monira Karimi",
    quote: "Much easier to manage browser storage than using DevTools.",
  },
  {
    name: "Mujtaba Sadat",
    quote: "Very efficient tool.",
  },
  {
    name: "Mohammad Hojjat Mahdave",
    quote:
      "I was tired of going through DevTools just to change a single value. A handy tool for inspecting browser storage.",
  },
  {
    name: "Zalmai Yaghoobi",
    quote:
      "It has made debugging much easier. With this extension, everything is in one place and clearly organized.",
  },
  {
    name: "Omid Ibrahimy",
    quote: "I love how the storage inspection and snapshot come in one place.",
  },
  {
    name: "Sohrab Rokhshan",
    quote:
      "Very useful extension for developers. Clean interface and simple to use. Great work by the developer!",
  },
  {
    name: "Mohsen Amani",
    quote: "Great, handy tool.",
  },
];

const split = Math.ceil(testimonials.length / 2);
const rows = [testimonials.slice(0, split), testimonials.slice(split)];
const palette = [
  "from-teal-500/30 to-sky-500/30",
  "from-violet-500/30 to-fuchsia-500/30",
  "from-amber-500/30 to-rose-500/30",
  "from-emerald-500/30 to-lime-500/30",
  "from-sky-500/30 to-indigo-500/30",
];

function ReviewCard({
  name,
  quote,
  color,
}: {
  name: string;
  quote: string;
  color: string;
}) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <li className="border-border bg-background flex w-[min(19rem,calc(100vw-4rem))] shrink-0 flex-col rounded-xl border p-4">
      <div role="img" aria-label="Rated 5 out of 5" className="flex gap-0.5">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
        ))}
      </div>
      <blockquote className="text-foreground/85 mt-2.5 flex-1 text-sm leading-relaxed">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="mt-4 flex items-center gap-2.5">
        <span
          aria-hidden
          className={cn(
            "border-border/60 grid size-7 shrink-0 place-items-center rounded-full border bg-linear-to-br text-[10px] font-semibold tracking-wider",
            color,
          )}
        >
          {initials}
        </span>
        <p className="text-xs font-medium">{name}</p>
      </div>
    </li>
  );
}

export default function Testimonials({ rating }: { rating: StoreRating }) {
  return (
    <section
      id="testimonials"
      className="border-border/70 bg-muted/20 scroll-mt-16 border-y py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          align="left"
          label="Reviews"
          heading="What developers say."
        />
        <a
          href={siteConfig.links.chromeWebStore}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-foreground mt-3 inline-flex items-center gap-1.5 text-sm transition-colors"
        >
          {rating.value} from {rating.count} ratings on the Chrome Web Store
          <ArrowUpRight aria-hidden size={15} />
        </a>
        <div
          role="region"
          aria-label="Chrome Web Store reviews"
          tabIndex={0}
          className="group/reviews mt-8 space-y-4 overflow-clip focus-visible:[mask-image:none] motion-safe:[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto"
        >
          {rows.map((reviews, row) => {
            const cards = reviews.map((review, index) => (
              <ReviewCard
                key={review.name}
                {...review}
                color={palette[(index + row * 2) % palette.length]}
              />
            ));

            return (
              <div
                key={row}
                className={cn(
                  "flex w-max group-focus-within/reviews:[animation-play-state:paused] hover:[animation-play-state:paused]",
                  row === 0
                    ? "motion-safe:animate-marquee"
                    : "motion-safe:animate-marquee-reverse",
                )}
              >
                <ul className="flex gap-4 pr-4">{cards}</ul>
                <ul
                  aria-hidden
                  className="flex gap-4 pr-4 motion-reduce:hidden"
                >
                  {cards}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
