"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { SITE_CONFIG } from "@/src/lib/constants";
import { cn } from "@/src/lib/utils";

export function FloatingCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 600);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 border-t border-border/50 bg-background/95 p-3 backdrop-blur-md transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <Button
        asChild
        size="lg"
        className="w-full bg-primary font-semibold text-primary-foreground hover:bg-primary/90"
      >
        <Link href={SITE_CONFIG.ctaUrl}>
          {SITE_CONFIG.ctaText}
          <ArrowRight className="ml-2 size-4" />
        </Link>
      </Button>
    </div>
  );
}
