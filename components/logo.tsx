"use client";

import icon from "@/assets/icon.svg";
import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      onNavigate={(e) => {
        if (window.location.pathname === "/") {
          e.preventDefault();
          if (window.location.hash) {
            window.history.replaceState(null, "", `/${window.location.search}`);
          }
          window.scrollTo({ top: 0 });
        }
      }}
      className="group flex w-fit items-center gap-2.5 text-xl font-bold tracking-[-0.04em]"
    >
      <Image
        src={icon}
        alt=""
        width={29}
        height={29}
        className="ring-border/40 rounded-md ring-1 transition-transform group-hover:rotate-3"
      />
      <span className="font-heading">
        Storage<span className="text-accent-text">Kit</span>
      </span>
    </Link>
  );
}
