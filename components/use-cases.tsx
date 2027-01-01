"use client";

import compareDark from "@/assets/screenshots/feature-compare-dark.jpg";
import compareLight from "@/assets/screenshots/feature-compare-light.jpg";
import decodingDark from "@/assets/screenshots/feature-decoding-dark.jpg";
import decodingLight from "@/assets/screenshots/feature-decoding-light.jpg";
import inspectorDark from "@/assets/screenshots/feature-inspector-dark.jpg";
import inspectorLight from "@/assets/screenshots/feature-inspector-light.jpg";
import searchDark from "@/assets/screenshots/feature-search-dark.jpg";
import searchLight from "@/assets/screenshots/feature-search-light.jpg";
import { cn } from "@/utils/cn";
import {
  Braces,
  ChevronRight,
  Clock3,
  Code2,
  GitCompareArrows,
  Search,
} from "lucide-react";
import { useState } from "react";
import CodeBlock from "./primitives/code-block";
import SectionHeading from "./primitives/section-heading";
import ThemedScreenshot from "./primitives/themed-screenshot";

const cases = [
  {
    id: "search",
    icon: Search,
    title: "Track down a setting",
    body: 'Press / and search for "dark". Find the preference in a JSON object and a cookie, even when neither key contains the word.',
    image: { light: searchLight, dark: searchDark },
    alt: "A search for dark matches user-preferences in local storage and the theme cookie",
  },
  {
    id: "json",
    icon: Braces,
    title: "Edit nested JSON",
    body: "Expand a branch, change the sidebar width, and review your edits together before saving. No need to rewrite the whole object.",
    image: { light: inspectorLight, dark: inspectorDark },
    alt: "The JSON tree editor showing the expanded sidebar settings in user-preferences",
  },
  {
    id: "compare",
    icon: GitCompareArrows,
    title: "See what a test changed",
    body: "Capture a working state and run your test. Open Changes to spot new, missing, and modified keys before you restore the snapshot.",
    image: { light: compareLight, dark: compareDark },
    alt: "A snapshot comparison showing two changed values and one key only on the page",
  },
  {
    id: "expiry",
    icon: Clock3,
    title: "Check JWT expiry",
    body: "See how much time is left and read timestamps as dates. StorageKit decodes the header and payload on your device.",
    image: { light: decodingLight, dark: decodingDark },
    alt: "The decoded JWT view with a lifetime bar, expiry countdown, and payload",
  },
  {
    id: "copy",
    icon: Code2,
    title: "Turn a value into test code",
    body: "Use Copy as to turn a feature flag into a setItem() call, ready to paste into your local test setup.",
  },
];

export default function UseCases() {
  const [active, setActive] = useState(0);
  const current = cases[active];

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    let index: number;
    switch (event.key) {
      case "ArrowDown":
        index = (active + 1) % cases.length;
        break;
      case "ArrowUp":
        index = (active + cases.length - 1) % cases.length;
        break;
      case "Home":
        index = 0;
        break;
      case "End":
        index = cases.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActive(index);
    document.getElementById(`usecase-${cases[index].id}`)?.focus();
  }

  return (
    <section
      id="use-cases"
      className="border-border/70 bg-muted/20 scroll-mt-16 border-y py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 md:grid-cols-2 lg:gap-24">
        <div className="md:col-start-2">
          <SectionHeading
            align="left"
            label="Use cases"
            heading="Inside the panel."
          />
          <div
            className="divide-border border-border mt-6 divide-y border-y"
            role="tablist"
            aria-label="Use cases"
            aria-orientation="vertical"
          >
            {cases.map(({ id, title, body, icon: Icon }, index) => (
              <button
                key={id}
                id={`usecase-${id}`}
                role="tab"
                aria-selected={active === index}
                aria-controls="usecase-panel"
                tabIndex={active === index ? 0 : -1}
                onKeyDown={onKeyDown}
                onClick={() => setActive(index)}
                className="text-muted-foreground hover:text-foreground aria-selected:text-foreground flex w-full cursor-pointer items-start gap-3 py-4 text-left transition-colors"
              >
                <Icon
                  aria-hidden
                  size={18}
                  className={cn(
                    "mt-1 shrink-0",
                    active === index && "text-accent-text",
                  )}
                />
                <span className="flex-1">
                  <span className="font-medium">{title}</span>
                  {active === index && (
                    <span className="text-muted-foreground mt-1.5 block text-sm leading-relaxed">
                      {body}
                    </span>
                  )}
                </span>
                <ChevronRight
                  aria-hidden
                  size={16}
                  className={cn(
                    "mt-1 shrink-0",
                    active === index && "text-accent-text rotate-90",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
        <div
          id="usecase-panel"
          role="tabpanel"
          aria-labelledby={`usecase-${current.id}`}
          tabIndex={0}
          className="border-border bg-muted relative grid aspect-square w-full max-w-lg min-w-0 place-items-center justify-self-center overflow-hidden rounded-3xl border p-5 sm:p-8 md:col-start-1 md:row-start-1"
        >
          <div className="bg-grid absolute inset-0" aria-hidden />
          {current.image ? (
            <div
              className={cn(
                "ring-border relative w-full max-w-[380px] overflow-hidden rounded-xl shadow-xl ring-1 shadow-black/10 dark:shadow-black/30",
                // The editor is centered in the last 816px of the 1600x800
                // capture. Trim the neighboring pane's 2px edge on the left.
                current.id === "json"
                  ? "aspect-[816/800] [&>img]:scale-[1.01]"
                  : "aspect-[76/80]",
              )}
            >
              <ThemedScreenshot
                src={current.image}
                alt={current.alt}
                sizes={
                  current.id === "json"
                    ? "(min-width: 480px) 760px, 170vw"
                    : "(min-width: 480px) 380px, 85vw"
                }
                className="object-right"
              />
            </div>
          ) : (
            <CodeBlock
              title="setup.js"
              className="w-full min-w-0 shadow-xl"
              lines={[
                { tokens: [{ t: "comment", v: "// Enable the new editor" }] },
                { tokens: [{ t: "ident", v: "localStorage.setItem(" }] },
                {
                  indent: 2,
                  tokens: [{ t: "string", v: '"feature.newEditor",' }],
                },
                { indent: 2, tokens: [{ t: "string", v: '"true"' }] },
                { tokens: [{ t: "punct", v: ");" }] },
              ]}
            />
          )}
        </div>
      </div>
    </section>
  );
}
