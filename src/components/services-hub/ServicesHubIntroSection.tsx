import { CheckCircle2 } from "lucide-react";
import type { ServicesHubIntroContent } from "@/data/servicesHubPageContent";

export type ServicesHubIntroSectionProps = {
  content: ServicesHubIntroContent;
};

export function ServicesHubIntroSection({ content }: ServicesHubIntroSectionProps) {
  return (
    <section className="border-b border-border bg-background py-16 md:py-20">
      <div className="container mx-auto max-w-4xl px-4">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
          {content.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
          {content.heading}
        </h2>
        <p className="mt-6 text-foreground/85 md:text-lg">{content.paragraphs[0]}</p>
        <p className="mt-4 text-foreground/85 md:text-lg">{content.paragraphs[1]}</p>
        <ul className="mt-10 space-y-4">
          {content.trustBullets.map((line) => (
            <li key={line} className="flex gap-3 text-sm leading-snug text-foreground md:text-base">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
