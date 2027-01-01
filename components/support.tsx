import author from "@/assets/author.jpg";
import { siteConfig } from "@/config/site";
import { ArrowUpRight, Heart } from "lucide-react";
import Image from "next/image";

const tiers = [
  {
    title: "Say thanks",
    price: "Any amount",
    href: `${siteConfig.links.sponsor}?frequency=one-time`,
  },
  {
    title: "Shoutout on LinkedIn",
    price: "$10",
    href: `${siteConfig.links.sponsor}/sponsorships?tier_id=667111`,
  },
  {
    title: "Your name on the website",
    price: "$50",
    href: `${siteConfig.links.sponsor}/sponsorships?tier_id=604040`,
  },
];

export default function Support() {
  return (
    <section
      id="support"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 sm:px-6"
    >
      <div className="border-border grid items-center gap-8 border-t pt-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <div className="flex items-center gap-4">
            <Image
              src={author}
              alt={siteConfig.author.name}
              width={48}
              height={48}
              className="rounded-full"
            />
            <h2 className="text-2xl font-semibold tracking-tight">
              Keep StorageKit free
            </h2>
          </div>
          <p className="text-muted-foreground mt-4 max-w-md text-sm leading-relaxed">
            I build StorageKit independently, without ads or a paid tier. If it
            saves you time, you can support my work on GitHub.
          </p>
          <a
            href={siteConfig.links.sponsor}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-accent-text mt-4 inline-flex items-center gap-2 text-sm font-medium transition-colors"
          >
            <Heart className="text-pink-500" size={16} aria-hidden />
            Sponsor from $5 a month <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
        <div>
          <h3 className="text-muted-foreground font-mono text-xs">
            One-time sponsorships
          </h3>
          <ul className="divide-border mt-1 divide-y">
            {tiers.map((tier) => (
              <li key={tier.href}>
                <a
                  href={tier.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-text flex items-center gap-3 py-3 text-sm font-medium transition-colors"
                >
                  {tier.title}
                  <span className="text-muted-foreground ml-auto shrink-0 font-normal">
                    {tier.price}
                  </span>
                  <ArrowUpRight aria-hidden size={15} className="shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
