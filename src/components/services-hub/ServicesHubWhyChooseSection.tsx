import type { ServicesHubWhyCard } from "@/data/servicesHubPageContent";

export type ServicesHubWhyChooseSectionProps = {
  cards: ServicesHubWhyCard[];
};

export function ServicesHubWhyChooseSection({ cards }: ServicesHubWhyChooseSectionProps) {
  return (
    <section className="bg-muted/25 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Trust</span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
            Why Homeowners Choose Us
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Practical signals — the kind you only get from crews who still crawl first when the
            story demands it.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.title}
              className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <h3 className="font-display text-lg font-bold uppercase tracking-tight text-foreground">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
