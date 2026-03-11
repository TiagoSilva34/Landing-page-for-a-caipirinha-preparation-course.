import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { SITE_CONFIG } from "@/src/lib/constants";
import { cn } from "@/src/lib/utils";

interface CtaButtonProps {
  readonly size?: "default" | "lg";
  readonly className?: string;
  readonly label?: string;
}

export function CtaButton({
  size = "default",
  className,
  label,
}: CtaButtonProps) {
  return (
    <Button
      asChild
      size={size}
      className={cn(
        "group bg-primary font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(100,200,60,0.3)]",
        size === "lg" && "h-14 rounded-xl px-10 text-lg",
        className,
      )}
    >
      <Link href={SITE_CONFIG.ctaUrl}>
        {label ?? SITE_CONFIG.ctaText}
        <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
      </Link>
    </Button>
  );
}
