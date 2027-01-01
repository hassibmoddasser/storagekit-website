import { siteConfig } from "@/config/site";
import { Heart } from "lucide-react";
import BrowserLogo, {
  browsers,
  type BrowserId,
} from "./primitives/browser-logo";

const supported: BrowserId[] = [
  "chrome",
  "edge",
  "brave",
  "arc",
  "opera",
  "vivaldi",
];

export default function WorksIn() {
  return (
    <section
      aria-label="Browser support"
      className="border-border/70 bg-muted/20 border-y"
    >
      <div className="mx-auto max-w-6xl px-5 py-6 sm:px-6">
        <div className="flex flex-col items-center gap-5 lg:flex-row lg:gap-14">
          <p className="text-muted-foreground text-sm">Works with</p>
          <ul
            aria-label="Supported browsers"
            className="text-foreground/70 grid w-full flex-1 grid-cols-3 gap-y-5 sm:flex sm:justify-between"
          >
            {supported.map((id) => (
              <li
                key={id}
                className="flex items-center justify-center gap-1.5 text-sm font-semibold tracking-tight sm:gap-2.5 sm:text-base"
              >
                <BrowserLogo id={id} size={21} />
                {browsers[id].name}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-muted-foreground mt-5 flex flex-col items-center justify-center gap-1 text-center text-[13px] leading-6 md:flex-row">
          <span className="text-balance">
            I&apos;d love to bring StorageKit to{" "}
            <span className="inline-flex items-center gap-1 align-bottom">
              <BrowserLogo id="firefox" /> Firefox
            </span>{" "}
            and{" "}
            <span className="inline-flex items-center gap-1 align-bottom">
              <BrowserLogo id="safari" /> Safari,
            </span>{" "}
            too.
          </span>
          <a
            href={siteConfig.links.sponsor}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="A little support goes a long way. Sponsor StorageKit on GitHub"
            title="Support StorageKit on GitHub Sponsors"
            className="group text-foreground inline-flex items-center gap-1.5 font-medium underline decoration-pink-500/40 underline-offset-4 transition-colors hover:decoration-pink-500"
          >
            A little support goes a long way.
            <Heart
              size={14}
              aria-hidden
              className="text-pink-500 transition-colors group-hover:fill-pink-500"
            />
          </a>
        </p>
      </div>
    </section>
  );
}
