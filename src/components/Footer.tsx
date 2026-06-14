import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3 md:px-10">
        <div>
          <p className="font-serif text-2xl tracking-[0.35em] text-primary">VOUGIEFY</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Transforming You, Elevating Every Detail. A luxury house for styling, makeovers and
            image transformation.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-primary">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link to="/services" className="transition-colors hover:text-primary">
                Services
              </Link>
            </li>
            <li>
              <Link to="/what-we-do" className="transition-colors hover:text-primary">
                What We Do
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition-colors hover:text-primary">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-primary">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-primary">Connect</h4>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-3">
              <Mail className="size-4" />
              <a href="mailto:hello@vougiefy.com" className="transition-colors hover:text-primary">
                hello@vougiefy.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Instagram className="size-4" />
              <a
                href="https://instagram.com/vougiefy"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-primary"
              >
                @vougiefy
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="size-4" />
              <span>By appointment, worldwide</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60 py-6 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
        © {new Date().getFullYear()} VOUGIEFY — All rights reserved
      </div>
    </footer>
  );
}
