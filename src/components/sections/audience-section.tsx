import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { TARGET_AUDIENCE } from "@/src/lib/constants";

export function AudienceSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading title="Perfeito para voce que e..." />

        <ul className="grid gap-4 sm:grid-cols-2" role="list">
          {TARGET_AUDIENCE.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-lg border border-border/50 bg-card p-4 transition-colors hover:border-primary/30"
            >
              <CheckCircle2 className="size-5 shrink-0 text-primary" />
              <span className="text-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
