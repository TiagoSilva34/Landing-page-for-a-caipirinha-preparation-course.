import {
  BookOpen,
  Camera,
  GlassWater,
  Sparkles,
  Zap,
  Smartphone,
} from "lucide-react";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { BENEFITS } from "@/src/lib/constants";

const BENEFIT_ICONS = [
  BookOpen,
  Camera,
  GlassWater,
  Sparkles,
  Zap,
  Smartphone,
] as const;

export function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          title="O que voce vai receber"
          subtitle="Tudo o que voce precisa para se tornar um mestre dos drinks."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[index];
            return (
              <article
                key={benefit.title}
                className="group rounded-xl border border-border/50 bg-card p-6 transition-all hover:border-primary/30 hover:bg-card/80"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <Icon className="size-6" />
                </div>
                <h3 className="mb-2 font-serif text-lg font-semibold">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
