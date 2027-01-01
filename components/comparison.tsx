"use client";

import {
  Braces,
  Camera,
  ChevronDown,
  Cookie,
  CopyX,
  Database,
  FileJson2,
  Gauge,
  GitCompareArrows,
  KeyRound,
  Layers,
  PanelRight,
  Search,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/utils/cn";
import SectionHeading from "./primitives/section-heading";

type Tone = "good" | "neutral" | "weak";

interface Cell {
  tone: Tone;
  text: string;
}

interface Row {
  icon: LucideIcon;
  label: string;
  storagekit: Cell;
  application: Cell;
  others: Cell;
}

/* Every StorageKit and Application-panel cell is checked against what each one
   actually does. The third column is deliberately hedged — there is no way to
   verify a claim about every other extension on the store. */
const rows: Row[] = [
  {
    icon: PanelRight,
    label: "Where it lives",
    storagekit: { tone: "good", text: "Popup or side panel" },
    application: { tone: "neutral", text: "Inside DevTools" },
    others: { tone: "neutral", text: "Popup window" },
  },
  {
    icon: Layers,
    label: "All three storage types in one list",
    storagekit: { tone: "good", text: "Local, session, cookies" },
    application: { tone: "neutral", text: "Separate trees" },
    others: { tone: "neutral", text: "Varies" },
  },
  {
    icon: Braces,
    label: "Editing nested JSON values",
    storagekit: { tone: "good", text: "Visual tree editor" },
    application: { tone: "weak", text: "Raw text only" },
    others: { tone: "weak", text: "Rarely" },
  },
  {
    icon: KeyRound,
    label: "JWT decoding",
    storagekit: { tone: "good", text: "Built in, with expiry" },
    application: { tone: "weak", text: "No" },
    others: { tone: "weak", text: "Rarely" },
  },
  {
    icon: Camera,
    label: "Save and restore snapshots",
    storagekit: { tone: "good", text: "Yes, scoped per site" },
    application: { tone: "weak", text: "No" },
    others: { tone: "weak", text: "Rarely" },
  },
  {
    icon: GitCompareArrows,
    label: "Compare a snapshot with the live page",
    storagekit: { tone: "good", text: "Key by key" },
    application: { tone: "weak", text: "No" },
    others: { tone: "weak", text: "Rarely" },
  },
  {
    icon: FileJson2,
    label: "Export and import as JSON",
    storagekit: { tone: "good", text: "Yes" },
    application: { tone: "weak", text: "No" },
    others: { tone: "neutral", text: "Some" },
  },
  {
    icon: Search,
    label: "Search inside values",
    storagekit: { tone: "good", text: "Keys and values" },
    application: { tone: "good", text: "Keys and values" },
    others: { tone: "neutral", text: "Usually keys only" },
  },
  {
    icon: Gauge,
    label: "Size and item count per type",
    storagekit: { tone: "good", text: "Yes" },
    application: { tone: "neutral", text: "Partial" },
    others: { tone: "neutral", text: "Varies" },
  },
  {
    icon: Cookie,
    label: "Cookie attributes",
    storagekit: { tone: "neutral", text: "Full detail, read-only" },
    application: { tone: "good", text: "Editable" },
    others: { tone: "neutral", text: "Varies" },
  },
  {
    icon: CopyX,
    label: "Duplicate key warning",
    storagekit: { tone: "good", text: "Yes" },
    application: { tone: "weak", text: "No" },
    others: { tone: "weak", text: "Rarely" },
  },
  {
    icon: TriangleAlert,
    label: "Quota errors explained in place",
    storagekit: { tone: "good", text: "Yes" },
    application: { tone: "weak", text: "No" },
    others: { tone: "weak", text: "Rarely" },
  },
  {
    icon: Database,
    label: "IndexedDB and Cache Storage",
    storagekit: { tone: "weak", text: "Not yet" },
    application: { tone: "good", text: "Yes" },
    others: { tone: "neutral", text: "Some" },
  },
];

const toneClass: Record<Tone, string> = {
  good: "bg-lime-500/10 text-lime-700 dark:text-lime-300",
  neutral: "text-foreground/80",
  weak: "text-muted-foreground",
};

function Pill({ cell }: { cell: Cell }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-1 text-right text-xs font-medium md:text-center lg:text-[13px]",
        toneClass[cell.tone],
      )}
    >
      {cell.text}
    </span>
  );
}

export default function Comparison() {
  const [expanded, setExpanded] = useState(false);
  const visibleRows = expanded ? rows : rows.slice(0, 5);

  return (
    <section id="compare" className="scroll-mt-16 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          align="left"
          label="Comparison"
          heading="Where StorageKit fits."
          description="Use StorageKit for everyday edits and snapshots. Keep Chrome DevTools handy for IndexedDB and Cache Storage."
        />

        {/* Stacked cards on narrow screens. A min-width table there forces the
            whole page to scroll sideways, and squeezing the columns instead
            wraps every label onto five lines. */}
        <ul
          id="comparison-mobile"
          className="divide-border border-border mt-8 divide-y border-y md:hidden"
        >
          {visibleRows.map((row) => {
            const Icon = row.icon;
            return (
              <li key={row.label} className="py-4">
                <div className="flex items-start gap-2.5">
                  <Icon
                    size={15}
                    aria-hidden
                    className="text-accent-text mt-0.5 shrink-0"
                  />
                  <h3 className="text-sm font-medium">{row.label}</h3>
                </div>
                <dl className="mt-2 text-xs">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-foreground font-medium">StorageKit</dt>
                    <dd>
                      <Pill cell={row.storagekit} />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-muted-foreground">Application panel</dt>
                    <dd>
                      <Pill cell={row.application} />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-muted-foreground">Other extensions</dt>
                    <dd>
                      <Pill cell={row.others} />
                    </dd>
                  </div>
                </dl>
              </li>
            );
          })}
        </ul>

        <div
          id="comparison-table"
          className="border-border bg-background mt-10 hidden overflow-hidden rounded-2xl border md:block"
        >
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              StorageKit compared with the Chrome Application panel and other
              storage extensions
            </caption>
            <thead>
              <tr className="border-border/70 border-b">
                <th
                  scope="col"
                  className="text-foreground/75 px-6 py-4 text-[11px] font-medium tracking-[0.12em] uppercase"
                >
                  Feature
                </th>
                <th
                  scope="col"
                  className="bg-accent/[0.06] text-accent-text px-6 py-4 text-center text-[11px] font-semibold tracking-[0.12em] uppercase"
                >
                  StorageKit
                </th>
                <th
                  scope="col"
                  className="text-foreground/75 px-6 py-4 text-center text-[11px] font-medium tracking-[0.12em] uppercase"
                >
                  Chrome DevTools
                </th>
                <th
                  scope="col"
                  className="text-foreground/75 px-6 py-4 text-center text-[11px] font-medium tracking-[0.12em] uppercase"
                >
                  Other extensions
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => {
                const Icon = row.icon;
                return (
                  <tr
                    key={row.label}
                    className="border-border/50 border-t first:border-t-0"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 align-middle text-sm font-normal"
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          size={16}
                          aria-hidden
                          className="text-accent-text shrink-0"
                        />
                        {row.label}
                      </span>
                    </th>
                    <td className="bg-accent/[0.06] px-6 py-4 text-center">
                      <Pill cell={row.storagekit} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Pill cell={row.application} />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Pill cell={row.others} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-col-reverse items-center justify-between gap-4 sm:flex-row">
          <p className="text-muted-foreground text-center text-xs sm:text-left">
            Other extensions vary. This column shows common behavior.
          </p>
          <button
            type="button"
            aria-controls="comparison-table comparison-mobile"
            aria-expanded={expanded}
            onClick={() => {
              if (expanded)
                document.getElementById("compare")?.scrollIntoView();
              setExpanded(!expanded);
            }}
            className="border-border hover:bg-muted inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors"
          >
            {expanded
              ? "Show fewer features"
              : `Compare all ${rows.length} features`}
            <ChevronDown
              size={15}
              aria-hidden
              className={cn("transition-transform", expanded && "rotate-180")}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
