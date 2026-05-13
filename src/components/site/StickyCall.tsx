import { Phone } from "lucide-react";
import { PHONE_HREF } from "./Header";

export function StickyCall() {
  return (
    <a
      href={PHONE_HREF}
      className="fixed bottom-4 left-4 right-4 z-40 flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-bold uppercase tracking-wide text-primary-foreground shadow-[var(--shadow-elegant)] md:hidden"
    >
      <Phone className="h-5 w-5" /> Call Now
    </a>
  );
}
