import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  label: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  label,
  heading,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto text-center" : "text-left",
        "max-w-2xl",
        className,
      )}
    >
      {/* text-foreground/75 rather than muted-foreground: at 11px on a tinted
          pill, zinc-500 lands just under 4.5:1. */}
      <span
        className={cn(
          "inline-flex items-center text-[11px] font-medium tracking-[0.12em] uppercase",
          align === "left"
            ? "text-accent-text font-mono"
            : "border-border/70 bg-muted/60 text-foreground/75 rounded-full border px-3 py-1",
        )}
      >
        {label}
      </span>

      <h2
        className={cn(
          "font-semibold tracking-tight text-balance",
          align === "left"
            ? "mt-3 text-3xl leading-[1.12] tracking-[-0.045em] md:text-[2.5rem]"
            : "mt-5 text-2xl md:text-4xl",
        )}
      >
        {heading}
      </h2>

      {description && (
        <p
          className={cn(
            "text-muted-foreground mt-4 max-w-xl text-base text-pretty",
            align === "left" ? "leading-relaxed" : "mx-auto md:text-lg",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
