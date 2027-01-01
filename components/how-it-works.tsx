import pageDark from "@/assets/screenshots/hero-dark.jpg";
import pageLight from "@/assets/screenshots/hero-light.jpg";
import { Aperture, PanelRight, Search } from "lucide-react";
import BrowserFrame from "./primitives/browser-frame";
import SectionHeading from "./primitives/section-heading";
import ThemedScreenshot from "./primitives/themed-screenshot";

const steps = [
  {
    icon: PanelRight,
    title: "Open it from your toolbar",
    description:
      "Pin StorageKit for quick checks, or dock it in the side panel. It follows you as you switch tabs and reload pages.",
  },
  {
    icon: Search,
    title: "Search all three storage types",
    description:
      "Find a key or value across local storage, session storage, and cookies. Flip a flag right in the list.",
  },
  {
    icon: Aperture,
    title: "Save a starting point",
    description:
      "Capture a snapshot before a test. See exactly what changed, then restore the original values or export them as JSON.",
  },
];

export default function HowItWorks() {
  return (
    <section id="features" className="scroll-mt-16 py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            label="Features"
            heading="Keep your page in view."
          />
          <ul className="mt-8 space-y-6">
            {steps.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-4">
                <span className="bg-accent/10 text-accent-text mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg">
                  <Icon size={18} aria-hidden />
                </span>
                <div>
                  <h3 className="text-base font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="text-muted-foreground mt-1 max-w-lg text-sm leading-relaxed">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <BrowserFrame
          url="app.northwind.dev/dashboard"
          className="mx-auto w-full max-w-2xl"
          innerClassName="aspect-[7/5]"
        >
          <ThemedScreenshot
            src={{ light: pageLight, dark: pageDark }}
            alt="StorageKit docked to the right of the Northwind dashboard, with storage keys and snapshots beside the live page"
            sizes="(min-width: 1024px) 600px, (min-width: 720px) 672px, 100vw"
          />
        </BrowserFrame>
      </div>
    </section>
  );
}
