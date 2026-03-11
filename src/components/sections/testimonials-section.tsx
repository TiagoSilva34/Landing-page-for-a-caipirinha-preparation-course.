import { Star } from "lucide-react";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { TESTIMONIALS } from "@/src/lib/constants";
import type { Testimonial } from "@/src/lib/types";

function StarRating({ rating }: { readonly rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-4 ${
            i < rating ? "fill-accent text-accent" : "fill-muted text-muted"
          }`}
        />
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
}: {
  readonly testimonial: Testimonial;
}) {
  return (
    <article className="flex flex-col gap-4 rounded-xl border border-border/50 bg-card p-6">
      <StarRating rating={testimonial.rating} />
      <blockquote className="flex-1 text-sm leading-relaxed text-muted-foreground italic">
        {`"${testimonial.text}"`}
      </blockquote>
      <p className="text-sm font-semibold text-foreground">
        {testimonial.name}
      </p>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <section className="bg-secondary/50 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          title="O que estao dizendo"
          subtitle="Veja como nossos alunos estao amando os drinks."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
