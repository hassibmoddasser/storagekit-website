import { siteConfig } from "@/config/site";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Logo from "./logo";

const sections = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Use cases", href: "/#use-cases" },
      { label: "Compare", href: "/#compare" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "/#faq" },
      { label: "Reviews", href: "/#testimonials" },
      { label: "Privacy", href: "/privacy" },
      { label: "Contact", href: siteConfig.links.contact },
      { label: "Sponsor", href: siteConfig.links.sponsor, external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-border/70 bg-muted/20 border-t pt-12 pb-8 sm:pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-2 gap-9 md:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 max-w-xs md:col-span-1">
            <Logo />
            <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
              A free browser extension for inspecting, editing, and saving your
              site&apos;s storage.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.links.chromeWebStore}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-text inline-flex items-center gap-1 text-sm font-medium transition-colors"
              >
                Chrome Web Store <ArrowUpRight size={14} aria-hidden />
              </a>
              <Link
                href={`/changelog?v=${siteConfig.version}`}
                className="border-border text-muted-foreground hover:text-foreground rounded-md border px-2 py-1 font-mono text-xs transition-colors"
              >
                v{siteConfig.version}
              </Link>
            </div>
          </div>

          {sections.map((sec) => (
            <div key={sec.title}>
              <h3 className="text-sm font-semibold">{sec.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {sec.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                    >
                      {link.label}
                      {link.external && <ArrowUpRight size={14} aria-hidden />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-border/70 text-muted-foreground mt-12 flex flex-col justify-between gap-2 border-t pt-6 text-xs max-xl:pr-12 sm:flex-row">
          <p>
            Built by{" "}
            <a
              href={siteConfig.author.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent-text font-medium transition-colors"
            >
              {siteConfig.author.name}
            </a>{" "}
            · © {new Date().getFullYear()}
          </p>
          <p className="text-syntax-comment">Made with love far from home.</p>
        </div>
      </div>
    </footer>
  );
}
