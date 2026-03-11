import { Gift } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/src/components/ui/badge";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { BONUSES } from "@/src/lib/constants";
import type { Bonus } from "@/src/lib/types";

function BonusCard({ bonus }: { readonly bonus: Bonus }) {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-accent/30 bg-card p-6 transition-all hover:border-accent/50">
      <Badge className="mb-4 bg-accent text-accent-foreground">
        <Gift className="mr-1 size-3" />
        GRATIS
      </Badge>
      <h3 className="font-serif text-lg font-semibold">{bonus.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {bonus.description}
      </p>
      <p className="mt-3 text-sm text-muted-foreground">
        <span className="line-through">{`de ${bonus.originalPrice}`}</span>{" "}
        <span className="font-semibold text-accent">GRATIS HOJE!</span>
      </p>
    </article>
  );
}

export function BonusesSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          title="Bonus exclusivos de hoje"
          subtitle="Adquira agora e receba esses bonus incriveis totalmente gratis."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BONUSES.map((bonus) => (
            <BonusCard key={bonus.title} bonus={bonus} />
          ))}
        </div>

        <div className="relative mt-12 overflow-hidden rounded-2xl">
          <Image
            src="/images/bonus-ebook.jpg"
            alt="Materiais bonus inclusos"
            width={1200}
            height={400}
            className="h-48 w-full object-cover md:h-64"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-background/70">
            <p className="text-center font-serif text-2xl font-bold md:text-3xl">
              <span className="text-accent">+R$ 141</span> em bonus{" "}
              <span className="text-primary">gratis</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
