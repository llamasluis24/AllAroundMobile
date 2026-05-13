import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { ServicesHubFaqItem } from "@/data/servicesHubPageContent";

export type ServicesHubFaqSectionProps = {
  faqs: ServicesHubFaqItem[];
  heading?: string;
};

export function ServicesHubFaqSection({
  faqs,
  heading = "Manufactured Home Service FAQs",
}: ServicesHubFaqSectionProps) {
  return (
    <section className="border-t border-border bg-background py-16 md:py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <h2 className="text-center font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          {heading}
        </h2>
        <Accordion
          type="single"
          collapsible
          className="mt-10 rounded-xl border border-border bg-card px-4 sm:px-6"
        >
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.question}
              value={`services-hub-faq-${i}`}
              className="border-border last:border-b-0"
            >
              <AccordionTrigger className="text-left font-display text-base font-bold uppercase tracking-tight text-foreground">
                {f.question}
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">{f.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
