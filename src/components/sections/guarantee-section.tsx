import { ShieldCheck } from "lucide-react"

export function GuaranteeSection() {
  return (
    <section className="bg-secondary/50 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10">
          <ShieldCheck className="size-8 text-primary" />
        </div>

        <h2 className="font-serif text-3xl font-bold md:text-4xl">
          Garantia incondicional de{" "}
          <span className="text-primary">30 dias</span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Se por qualquer motivo voce nao ficar satisfeito, devolvemos 100% do
          seu dinheiro. Sem perguntas, sem burocracia. O risco e todo nosso.
        </p>
      </div>
    </section>
  )
}
