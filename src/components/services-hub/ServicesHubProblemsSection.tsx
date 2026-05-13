import { Droplets, Fence, Home, Layers, Move, DoorClosed, type LucideIcon } from "lucide-react";
import type { ServicesHubProblemCard } from "@/data/servicesHubPageContent";

const problemIcons: Record<string, LucideIcon> = {
  floors: Home,
  moisture: Droplets,
  supports: Layers,
  skirting: Fence,
  foundation: Move,
  doors: DoorClosed,
};

export type ServicesHubProblemsSectionProps = {
  cards: ServicesHubProblemCard[];
};

export function ServicesHubProblemsSection({ cards }: ServicesHubProblemsSectionProps) {
  return (
    <section className="bg-muted/30 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Symptoms we interpret
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
            Common Manufactured Home Problems
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Long-tail issues we see weekly — often before they become expensive guesses upstairs.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => {
            const Icon = problemIcons[c.id] ?? Home;
            return (
              <article
                key={c.id}
                className="rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:border-primary/35"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-tight text-foreground">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
