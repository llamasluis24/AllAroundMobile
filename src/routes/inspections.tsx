import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Camera, FileCheck, Eye } from "lucide-react";
import { PageHeader, CTASection } from "./services";

export const Route = createFileRoute("/inspections")({
  head: () => ({
    meta: [
      { title: "Mobile Home Inspections & Foundation Certifications" },
      {
        name: "description",
        content:
          "Full under-home inspections and foundation certifications for mobile home buyers, sellers, realtors, and lenders.",
      },
    ],
  }),
  component: InspectionsPage,
});

function InspectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Inspections & Certifications"
        title="Inspections That Actually Look at Your Home"
        subtitle="Full under-home inspections, photo documentation, and the certifications you need to close a deal."
      />
      <section className="py-20">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase">What's Included</h2>
            <ul className="mt-6 space-y-4">
              {[
                { icon: Eye, t: "Full under-home inspection — we get under the home, every time." },
                { icon: Camera, t: "Photo documentation of every key area." },
                {
                  icon: FileCheck,
                  t: "Clear, written report of findings — easy to read and share.",
                },
                { icon: CheckCircle2, t: "Foundation certification documentation when required." },
              ].map((i) => (
                <li key={i.t} className="flex gap-3">
                  <i.icon className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span>{i.t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-muted/40 p-8">
            <h3 className="font-display text-2xl font-bold uppercase text-primary">
              For Realtors & Lenders
            </h3>
            <p className="mt-3 text-muted-foreground">
              Closings move fast. We deliver inspections and foundation certifications quickly,
              professionally, and in the format your lender expects. No back-and-forth, no
              surprises.
            </p>
            <p className="mt-4 text-muted-foreground">
              We help you understand exactly what your home needs and provide the documentation
              required to move forward with confidence.
            </p>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
