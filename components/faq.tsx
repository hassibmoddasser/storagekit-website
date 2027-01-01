import { siteConfig } from "@/config/site";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import SectionHeading from "./primitives/section-heading";

const faqs: {
  question: string;
  answer: string;
  link?: { text: string; href: string };
}[] = [
  {
    question: "How is this different from Chrome's Application panel?",
    answer:
      "Both can read and edit storage. StorageKit puts local storage, session storage, and cookies in one searchable list. It also adds restorable snapshots, JWT decoding, and a nested JSON editor. For IndexedDB and Cache Storage, use DevTools.",
  },
  {
    question: "Why does it need access to all websites?",
    answer:
      "Chrome groups the permissions needed to read and edit storage on any site under “Read and change all your data on all websites.” StorageKit works on the site in your current tab while the extension is open.",
  },
  {
    question: "Where do I find it after installing?",
    answer:
      "Open the puzzle-piece menu in the Chrome toolbar and pin StorageKit. Click its icon for a quick look or choose “Open in side panel” to keep it beside your page. Refresh any tabs that were open before you installed it.",
  },
  {
    question: "Is StorageKit free?",
    answer:
      "Yes, completely free. No premium tiers, no feature limits, no hidden costs. If it saves you time, you can support it with a one-time sponsorship on GitHub.",
    link: { text: "a one-time sponsorship on GitHub", href: "#support" },
  },
  {
    question: "Does it work on other browsers?",
    answer:
      "StorageKit works on desktop Chrome and Chromium browsers including Edge, Brave, Arc, Opera, and Vivaldi. Edge may ask you to allow extensions from other stores. The side panel requires browser support. Firefox and Safari aren't supported yet.",
  },
  {
    question: "Is my data sent anywhere?",
    answer:
      "No. The extension runs on your device, with no tracking or analytics. StorageKit never sends your storage data to a server. Read the privacy policy for more detail.",
    link: { text: "privacy policy", href: "/privacy" },
  },
  {
    question: "How are snapshots stored?",
    answer:
      "Snapshots stay in the extension's local storage on this device. They don't sync and uninstalling the extension removes them. You can export and import snapshots as JSON. Keep those files private, as they can contain sensitive data.",
  },
  {
    question: "Can I use it on any website?",
    answer:
      "Yes, on any regular website. It can't access restricted browser pages (like the Chrome Web Store itself) due to browser security policies.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FAQ() {
  return (
    <section id="faq" className="scroll-mt-16 py-16 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 sm:px-6 lg:grid-cols-[1fr_1.65fr] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            label="FAQ"
            heading="Frequently asked questions"
          />
          <a
            href={siteConfig.links.contact}
            className="text-muted-foreground hover:text-foreground mt-4 inline-flex items-center gap-1.5 text-sm transition-colors"
          >
            Ask another question <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>

        <div className="border-border divide-border divide-y border-y">
          {faqs.map((faq) => (
            <details key={faq.question} className="acc">
              <summary className="hover:text-accent-text flex items-start justify-between gap-4 py-5 font-medium tracking-tight transition-colors">
                {faq.question}
                <ChevronRight
                  size={16}
                  aria-hidden
                  className="acc-chevron text-muted-foreground mt-1 shrink-0"
                />
              </summary>
              <div className="acc-body">
                <div>
                  <p className="text-muted-foreground pr-6 pb-6 text-[0.9375rem] leading-7">
                    {faq.link ? (
                      <>
                        {faq.answer.split(faq.link.text)[0]}
                        <a
                          href={faq.link.href}
                          className="text-accent-text hover:text-accent-text/80 font-medium transition-colors"
                        >
                          {faq.link.text}
                        </a>
                        {faq.answer.split(faq.link.text)[1]}
                      </>
                    ) : (
                      faq.answer
                    )}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
