import { CheckCircle2 } from "lucide-react";
import type { ServicesHubSpecializedContent } from "@/data/servicesHubPageContent";
import { servicesHubSpecializedPhoto } from "@/data/servicesHubThumbnails";

export type ServicesHubSpecializedSectionProps = {
  content: ServicesHubSpecializedContent;
};

export function ServicesHubSpecializedSection({ content }: ServicesHubSpecializedSectionProps) {
  return (
    <section className="border-y border-border bg-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
              {content.heading}
            </h2>
            <p className="mt-5 text-foreground/85 md:text-lg">{content.lead}</p>
            <ul className="mt-8 space-y-4">
              {content.bullets.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-foreground md:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
            <img
              src={servicesHubSpecializedPhoto}
              alt={content.imageAlt}
              width={960}
              height={720}
              className="aspect-[4/3] h-auto w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
