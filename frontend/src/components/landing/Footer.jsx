import { Phone, MapPin, Mail } from "lucide-react";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_TEL, EMAIL_DISPLAY, LOGO_URL } from "@/lib/siteData";
import { scrollToId } from "@/lib/lenis";

export default function Footer() {
  return (
    <footer className="relative bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="inline-flex items-center rounded-xl bg-white px-4 py-3">
              <img src={LOGO_URL} alt="Infonexus Consulting" className="h-11 w-auto object-contain" />
            </div>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-blue-100/70">
              Votre partenaire cybersécurité de proximité à Marrakech. Vous vous concentrez sur
              votre activité, on veille sur vos systèmes.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-blue-200">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    data-testid={`footer-nav-${link.href.replace("#", "")}`}
                    onClick={() => scrollToId(link.href)}
                    className="text-[0.95rem] text-blue-100/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-blue-200">
              Contact
            </h4>
            <ul className="mt-5 space-y-4 text-[0.95rem] text-blue-100/70">
              <li>
                <a href={`tel:${PHONE_TEL}`} data-testid="footer-phone-link" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Phone className="h-4 w-4 text-azure" /> {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL_DISPLAY}`} className="flex items-center gap-3 hover:text-white transition-colors">
                  <Mail className="h-4 w-4 text-azure" /> {EMAIL_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-azure" /> Marrakech et environs
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-blue-100/80">
          <p>© {new Date().getFullYear()} Infonexus Consulting. Tous droits réservés.</p>
          <p>Cybersécurité sereine · Santé & PME</p>
        </div>
      </div>
    </footer>
  );
}
