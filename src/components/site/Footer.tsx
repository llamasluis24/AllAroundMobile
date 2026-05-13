import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { PHONE, PHONE_HREF } from "./Header";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#7B1324", color: "#FCFBF9" }}>
      <div className="container mx-auto grid gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="All Around Mobile Home Services logo"
              className="h-11 w-11 rounded bg-white object-contain p-1"
            />
            <span className="font-display text-lg font-bold uppercase tracking-tight">
              All Around Mobile Home Services
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm" style={{ color: "#FCFBF9", opacity: 0.85 }}>
            Family-owned mobile home leveling, foundation repair, inspections, and certifications.
            Honest work, accurate estimates, and trusted results.
          </p>
        </div>
        <div>
          <h3
            className="font-display text-sm font-bold uppercase tracking-wider"
            style={{ color: "#FCFBF9" }}
          >
            Company
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/services" className="hover:opacity-80 transition-opacity">
                Services
              </Link>
            </li>
            <li>
              <Link to="/inspections" className="hover:opacity-80 transition-opacity">
                Inspections
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:opacity-80 transition-opacity">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:opacity-80 transition-opacity">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3
            className="font-display text-sm font-bold uppercase tracking-wider"
            style={{ color: "#FCFBF9" }}
          >
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" style={{ color: "#FCFBF9" }} />
              <a href={PHONE_HREF} className="hover:opacity-80 transition-opacity">
                {PHONE}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" style={{ color: "#FCFBF9" }} />
              <span>info@allaroundmobilehome.com</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4" style={{ color: "#FCFBF9" }} />
              <span>Serving Southern California</span>
            </li>
          </ul>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(252, 251, 249, 0.2)" }}>
        <div
          className="container mx-auto px-4 py-5 text-center text-xs"
          style={{ color: "#FCFBF9", opacity: 0.75 }}
        >
          © {new Date().getFullYear()} All Around Mobile Home Services. Licensed & Insured.
        </div>
      </div>
    </footer>
  );
}
