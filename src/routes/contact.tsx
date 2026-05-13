import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { PageHeader } from "./services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PHONE, PHONE_HREF } from "@/components/site/Header";
import { useState, useEffect } from "react";
import {
  CITY_SERVICE_LEAD_STORAGE_KEY,
  type CityServiceLeadPayload,
} from "@/lib/cityServiceLeadBridge";
import { SITE_EMAIL } from "@/lib/siteContact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Schedule a Mobile Home Inspection" },
      {
        name: "description",
        content:
          "Schedule an inspection or request an estimate. Call or send a message — we'll get right back to you.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [cityServiceLeadBanner, setCityServiceLeadBanner] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(CITY_SERVICE_LEAD_STORAGE_KEY);
      if (!raw) return;
      const lead = JSON.parse(raw) as CityServiceLeadPayload;
      sessionStorage.removeItem(CITY_SERVICE_LEAD_STORAGE_KEY);
      setName(lead.name);
      setPhone(lead.phone);
      const note = lead.message.trim().length > 0 ? `${lead.message.trim()}\n\n` : "";
      setMessage(
        `${note}Estimate context: ${lead.serviceName} · ${lead.cityName}, ${lead.state}`.trim(),
      );
      setCityServiceLeadBanner(
        `Continuing your ${lead.serviceName} estimate request for ${lead.cityName}, ${lead.state}.`,
      );
    } catch {
      try {
        sessionStorage.removeItem(CITY_SERVICE_LEAD_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Schedule an Inspection"
        subtitle="Call us directly or fill out the form — we usually respond same day."
      />
      <section className="py-20">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <a
              href={PHONE_HREF}
              className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 hover:border-primary"
            >
              <Phone className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="font-display font-bold uppercase">Call</div>
                <div className="text-muted-foreground">{PHONE}</div>
              </div>
            </a>
            <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
              <Mail className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="font-display font-bold uppercase">Email</div>
                <div className="text-muted-foreground">{SITE_EMAIL}</div>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
              <MapPin className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="font-display font-bold uppercase">Service Area</div>
                <div className="text-muted-foreground">
                  Serving the local region and surrounding counties
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
              <Clock className="mt-1 h-5 w-5 text-primary" />
              <div>
                <div className="font-display font-bold uppercase">Hours</div>
                <div className="text-muted-foreground">Mon–Sat · 7am – 6pm</div>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-5 rounded-xl border border-border bg-card p-8 lg:col-span-3"
          >
            <h2 className="font-display text-2xl font-bold uppercase">Request an Inspection</h2>
            {cityServiceLeadBanner ? (
              <p className="rounded-lg border border-primary/25 bg-primary/5 px-4 py-3 text-sm text-foreground/90">
                {cityServiceLeadBanner}
              </p>
            ) : null}
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" autoComplete="email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Home Address</Label>
              <Input id="address" name="address" autoComplete="street-address" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="msg">How can we help?</Label>
              <Textarea
                id="msg"
                name="message"
                rows={5}
                placeholder="Tell us about your home, what you're noticing, or if you need a certification for a sale."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <Button type="submit" size="lg" className="w-full font-bold uppercase">
              Send Request
            </Button>
            {sent && <p className="text-sm text-primary">Thanks — we'll be in touch shortly.</p>}
          </form>
        </div>
      </section>
    </>
  );
}
