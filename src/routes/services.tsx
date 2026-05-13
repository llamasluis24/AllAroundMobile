import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/components/site/Header";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
          {eyebrow}
        </span>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold uppercase tracking-tight text-foreground md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && <p className="mt-5 max-w-2xl text-muted-foreground md:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}

export function CTASection({
  headline = "Ready to get started?",
  subtitle = "Schedule an on-site inspection or give us a call.",
}: {
  headline?: string;
  subtitle?: string;
} = {}) {
  return (
    <section className="bg-muted/40 py-16">
      <div className="container mx-auto flex flex-col items-center gap-5 px-4 text-center">
        <h2 className="font-display text-2xl font-bold uppercase md:text-4xl">{headline}</h2>
        <p className="max-w-xl text-muted-foreground">{subtitle}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link to="/contact">
              Schedule Inspection <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={PHONE_HREF}>
              <Phone className="mr-1 h-4 w-4" /> {PHONE}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export const Route = createFileRoute("/services")({
  component: ServicesLayout,
});

function ServicesLayout() {
  return <Outlet />;
}
