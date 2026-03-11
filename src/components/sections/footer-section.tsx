import { SITE_CONFIG } from "@/src/lib/constants";

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 py-8">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="font-serif text-lg font-semibold text-foreground">
          {SITE_CONFIG.name}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {`${currentYear} ${SITE_CONFIG.name}. Todos os direitos reservados.`}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Este produto nao garante a obtencao de resultados. Qualquer referencia
          ao desempenho nao e garantia de resultado futuro.
        </p>
      </div>
    </footer>
  );
}
