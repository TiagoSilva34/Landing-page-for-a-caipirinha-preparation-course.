import { Check, ShieldCheck, Rocket } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { PRICING_PLANS } from "@/src/lib/constants";
import { cn } from "@/src/lib/utils";
import type { PricingPlan } from "@/src/types/types";

function PricingCard({ plan }: { readonly plan: PricingPlan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl border p-8",
        plan.highlight
          ? "border-primary bg-primary/5 shadow-[0_0_40px_rgba(100,200,60,0.1)]"
          : "border-border/50 bg-card",
      )}
    >
      {plan.highlight && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
          <Rocket className="mr-1 size-3" />
          MAIS POPULAR
        </Badge>
      )}

      <h3 className="font-serif text-xl font-bold">{plan.name}</h3>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-serif text-4xl font-bold text-primary">
          {plan.price}
        </span>
        <span className="text-sm text-muted-foreground line-through">
          {plan.originalPrice}
        </span>
      </div>
      <span className="mt-1 text-xs text-muted-foreground">
        Pagamento unico
      </span>

      <ul className="mt-6 flex flex-1 flex-col gap-3" role="list">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
            <span className="text-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        asChild
        size="lg"
        className={cn(
          "mt-8 w-full font-semibold",
          plan.highlight
            ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(100,200,60,0.3)]"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        )}
      >
        <a href="#" aria-label={`Comprar plano ${plan.name}`}>
          COMPRAR AGORA
        </a>
      </Button>

      <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <ShieldCheck className="size-3" />
          Compra Segura
        </span>
        <span>Garantia 30 dias</span>
      </div>
    </article>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" className="bg-secondary/50 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading
          title="Escolha sua oferta"
          subtitle="Invista em você e comece a surpreender hoje mesmo."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {PRICING_PLANS.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <span>Acesso no celular, computador ou tablet</span>
          <span>Pode ser impresso</span>
          <span>Para iniciantes e profissionais</span>
          <span>Acesso vitalicio</span>
        </div>
      </div>
    </section>
  );
}
