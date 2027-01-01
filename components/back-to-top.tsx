"use client";

import { cn } from "@/utils/cn";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("hero");
      setVisible(
        hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > 400,
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Back to top"
      inert={!visible}
      className={cn(
        "border-border/60 bg-background/80 text-muted-foreground hover:text-foreground hover:border-border fixed right-3 bottom-4 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border shadow-lg backdrop-blur-sm transition-all duration-300 sm:right-6 sm:bottom-6",
        visible
          ? "translate-y-0 opacity-100"
          : "invisible translate-y-4 opacity-0",
      )}
    >
      <ArrowUp size={16} aria-hidden />
    </button>
  );
}
