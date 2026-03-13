import Image from "next/image";
import { Clock } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { CtaButton } from "@/src/components/shared/cta-button";
import { DRINKS } from "@/src/lib/constants";

function DrinkCard({ drink }: { readonly drink: (typeof DRINKS)[number] }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border/50 bg-card transition-all hover:border-primary/30">
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={drink.image}
          alt={drink.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent" />
        <Badge className="absolute bottom-3 right-3 bg-primary/90 text-primary-foreground">
          <Clock className="mr-1 size-3" />
          {drink.time}
        </Badge>
      </div>
      <div className="p-5">
        <h3 className="font-serif text-lg font-semibold">{drink.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {drink.description}
        </p>
      </div>
    </article>
  );
}

export function DrinksSection() {
  return (
    <section id="drinks" className="bg-secondary/50 py-20 md:py-28">
      <div className="relative flex justify-center">
        <Image
          src="/images/logo.png"
          alt="Logo"
          className="absolute rounded-full bottom-8 border-4 border-gray-700"
          width={150}
          height={150}
        />
      </div>
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          title="Algumas receitas de caipirinha que você vai aprender"
          subtitle="bebidas premium e muito mais."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DRINKS.map((drink) => (
            <DrinkCard key={drink.name} drink={drink} />
          ))}
        </div>

        <p className="mt-10 text-center text-lg text-muted-foreground">
          E muito mais...{" "}
          <span className="font-semibold text-foreground">
            Sao +200 receitas incriveis!
          </span>
        </p>

        <div className="mt-8 flex justify-center">
          <CtaButton size="lg" />
        </div>
      </div>
    </section>
  );
}
