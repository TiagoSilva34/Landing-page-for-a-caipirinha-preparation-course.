import Image from "next/image";
import { Badge } from "@/src/components/ui/badge";
import { CtaButton } from "@/src/components/shared/cta-button";
import { SITE_CONFIG } from "@/src/lib/constants";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-drinks.jpg"
          alt="Drinks e coqueteis profissionais"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/85" />
        <div className="absolute inset-0 bg-linear-to-b from-background/60 via-transparent to-background" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-24 md:py-32">
        <div className="flex flex-col items-center text-center">
          {/* <Badge
            variant="outline"
            className="mb-6 border-primary/40 bg-primary/10 px-4 py-1.5 text-sm text-primary"
          >
            OFERTA ESPECIAL
          </Badge> */}

          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-balance md:text-6xl lg:text-7xl">
            Aprenda a fazer{" "}
            <span className="text-primary">as caipirinhas de sucesso</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Do classico ao premium. Receitas passo a passo com fotos
            profissionais para voce surpreender em qualquer ocasiao.
          </p>

          <p className="mt-4 text-sm text-muted-foreground">
            por{" "}
            <span className="font-semibold text-accent">
              {SITE_CONFIG.author}
            </span>
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <div className="flex items-baseline gap-3">
              <span className="text-sm text-muted-foreground line-through">
                De R$ 97
              </span>
              <span className="text-sm text-muted-foreground">por apenas</span>
            </div>
            <span className="font-serif text-5xl font-bold text-primary md:text-6xl">
              R$ 19
            </span>
            <CtaButton size="lg" />
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
