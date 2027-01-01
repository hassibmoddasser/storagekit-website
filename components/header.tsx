"use client";

import { siteConfig } from "@/config/site";
import { Heart, Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import AddToBrowser from "./add-to-browser";
import Logo from "./logo";
import ButtonLink from "./primitives/button";
import ThemeToggle from "./theme-toggle";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "Use cases", href: "/#use-cases" },
  { label: "Compare", href: "/#compare" },
  { label: "FAQ", href: "/#faq" },
  { label: "Changelog", href: "/changelog" },
];

export default function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const navigation = (
    <nav
      aria-label="Main"
      className="text-muted-foreground flex flex-col font-medium lg:flex-row lg:items-center lg:gap-5 lg:text-sm xl:gap-7"
    >
      {navLinks.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          className="hover:text-foreground py-3 transition-colors"
        >
          {label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="bg-background/90 border-border/70 sticky top-0 z-50 w-full border-b backdrop-blur-xl lg:fixed">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-5 sm:px-6 lg:h-18">
        <Logo />
        <div className="hidden lg:block">{navigation}</div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/#support"
            className="text-muted-foreground hover:text-foreground hidden h-9 items-center gap-1.5 px-1 text-sm font-medium transition-colors lg:flex"
          >
            <Heart size={16} aria-hidden className="text-pink-500" />
            <span className="max-xl:sr-only">Sponsor</span>
          </Link>
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <ButtonLink
            href={siteConfig.links.chromeWebStore}
            external
            size="sm"
            className="px-3 text-xs shadow-none max-[360px]:hidden sm:px-4 sm:text-sm"
          >
            <AddToBrowser iconSize={16} />
          </ButtonLink>
          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls="mobile-menu"
            className="hover:bg-muted -mr-2 grid size-10 cursor-pointer place-items-center rounded-lg lg:hidden"
          >
            <Menu size={21} aria-hidden />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        id="mobile-menu"
        aria-label="Navigation"
        className="bg-background text-foreground border-border m-0 max-h-dvh w-full max-w-none border-b backdrop:bg-black/45 backdrop:backdrop-blur-sm"
        onKeyDown={(event) => {
          if (event.key === "Escape") event.currentTarget.close();
        }}
        onClick={(event) => {
          if (
            event.target === event.currentTarget ||
            (event.target instanceof Element && event.target.closest("a"))
          ) {
            event.currentTarget.close();
          }
        }}
      >
        <div className="px-5 pb-6 sm:px-6">
          <div className="border-border flex h-16 items-center justify-between border-b">
            <Logo />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => menu.current?.close()}
              className="hover:bg-muted -mr-2 grid size-10 cursor-pointer place-items-center rounded-lg"
            >
              <X size={21} aria-hidden />
            </button>
          </div>
          <div className="py-3">{navigation}</div>
          <div className="border-border flex items-center justify-between border-t pt-4">
            <Link
              className="flex items-center gap-2 text-sm font-medium"
              href="/#support"
            >
              <Heart size={16} aria-hidden className="text-pink-500" /> Sponsor
            </Link>
            <ThemeToggle />
          </div>
          <ButtonLink
            href={siteConfig.links.chromeWebStore}
            external
            className="mt-5 h-11 w-full shadow-none"
          >
            <AddToBrowser iconSize={17} suffix=", it's free" />
          </ButtonLink>
        </div>
      </dialog>
    </header>
  );
}
