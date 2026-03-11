import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import { SectionHeading } from "@/src/components/shared/section-heading";
import { CtaButton } from "@/src/components/shared/cta-button";
import { FAQ_ITEMS } from "@/src/lib/constants";

export function FaqSection() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading title="Duvidas frequentes" />

        <Accordion type="single" collapsible className="w-full">
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`item-${index}`}
              className="border-border/50"
            >
              <AccordionTrigger className="text-left text-base font-medium hover:no-underline hover:text-primary">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 flex justify-center">
          <CtaButton size="lg" />
        </div>
      </div>
    </section>
  );
}
