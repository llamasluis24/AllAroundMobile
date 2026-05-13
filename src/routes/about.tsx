import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";
import { PageHeader } from "./services";
import { PHONE, PHONE_HREF } from "@/components/site/Header";
import tomFamily from "@/assets/tom-family.avif";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | All Around Mobile Home Services" },
      {
        name: "description",
        content:
          "Family-owned mobile home contractor specializing in leveling, foundation repair, and inspections. Honest work and trusted reputation.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A Family-Owned Business Built on Trust"
        subtitle="Southern California homeowners have trusted our family for over 20 years."
      />
      <section className="py-20">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2">
          <div className="space-y-5 text-lg text-foreground">
            <p>
              All Around Mobile Home Services specializes in leveling, foundation repair, and
              inspections throughout Southern California.
            </p>
            <p>
              After years of seeing homeowners pressured into unnecessary repairs, we built our
              company around honest evaluations and straightforward recommendations.
            </p>
            <p>
              If your home needs work, we'll explain exactly why. If it doesn't, we'll tell you that
              too.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-muted/40 p-8">
            <h3 className="font-display text-2xl font-bold uppercase text-primary">Our Promise</h3>
            <ul className="mt-5 space-y-3 text-foreground">
              <li>• We always inspect underneath the home.</li>
              <li>• We never recommend unnecessary repairs.</li>
              <li>• We provide written estimates on-site.</li>
              <li>• We respect your time and property.</li>
              <li>• We stand behind our work.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-xl border border-border shadow-lg">
            <img
              src={tomFamily}
              alt="Owner Tom Warren with his family"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="space-y-5 text-lg text-foreground">
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-primary">
              About Us
            </p>
            <h2 className="font-display text-3xl font-bold uppercase text-foreground sm:text-4xl">
              Small but Mighty
            </h2>
            <p>
              As a family-owned company with over 20 years of experience, we believe in treating
              every customer with honesty and respect.
            </p>
            <p>
              Many of our clients are seniors and longtime homeowners who trust us because we take
              the time to explain what's happening underneath their home — without pressure or
              unnecessary upsells.
            </p>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <p className="font-display text-sm font-semibold uppercase tracking-wide text-primary">
            Meet the Owner
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-foreground sm:text-4xl">
            Meet Tom Warren
          </h2>
          <p className="mt-6 text-lg text-foreground">
            Tom began working in the mobile home industry in 1990 and founded All Around Mobile Home
            Services in 2002. Since then, he has helped hundreds of homeowners throughout Southern
            California with leveling, inspections, and foundation repairs.
          </p>
        </div>
      </section>
      <section className="bg-muted/40 py-16">
        <div className="container mx-auto flex flex-col items-center gap-5 px-4 text-center">
          <h2 className="font-display text-2xl font-bold uppercase md:text-4xl">
            Need an Honest Inspection?
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Schedule an on-site inspection and get a professional written estimate.
          </p>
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
    </>
  );
}
