import type { FormEvent } from "react";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import { PHONE_HREF } from "@/components/site/Header";
import {
  CITY_SERVICE_LEAD_STORAGE_KEY,
  type CityServiceLeadPayload,
} from "@/lib/cityServiceLeadBridge";

type CityServiceLeadFormProps = {
  data: CityServicePageConfig;
};

export function CityServiceLeadForm({ data }: CityServiceLeadFormProps) {
  const headline = `Request ${data.serviceName} in ${data.cityName}, ${data.state}`;
  const subhead = `Tell us what is happening with your manufactured home in ${data.cityName}, ${data.state} and our team will contact you about next steps.`;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    const payload: CityServiceLeadPayload = {
      name,
      phone,
      message,
      serviceName: data.serviceName,
      serviceSlug: data.serviceSlug,
      cityName: data.cityName,
      citySlug: data.citySlug,
      state: data.state,
    };

    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(CITY_SERVICE_LEAD_STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // ignore quota / private mode
      }
      window.location.assign("/contact");
    }
  }

  return (
    <section className="border-t border-border bg-background py-16 md:py-20">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Local estimate request
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-foreground md:text-3xl">
            {headline}
          </h2>
          <p className="mt-3 text-muted-foreground md:text-lg">{subhead}</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="city-svc-lead-name">Name</Label>
              <Input
                id="city-svc-lead-name"
                name="name"
                required
                autoComplete="name"
                className="h-11"
                placeholder="Your name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city-svc-lead-phone">Phone</Label>
              <Input
                id="city-svc-lead-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                className="h-11"
                placeholder="Best number to reach you"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city-svc-lead-message">Brief message / issue</Label>
              <Textarea
                id="city-svc-lead-message"
                name="message"
                required
                rows={4}
                placeholder="What are you noticing under or inside the home?"
              />
            </div>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Button
                type="submit"
                size="lg"
                className="h-12 w-full font-bold uppercase tracking-wide sm:w-auto"
              >
                Request estimate
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 w-full font-bold uppercase tracking-wide sm:w-auto"
              >
                <a href={PHONE_HREF}>
                  <Phone className="mr-2 h-4 w-4" /> Call now
                </a>
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
