import { Phone, MapPin, Mail, Linkedin, MessageCircle } from "lucide-react";
import { NAV_ITEMS, PHONE_DISPLAY, PHONE_TEL, EMAIL_DISPLAY, WHATSAPP_URL, LOGO_URL } from "@/lib/siteData";
import { useI18n } from "@/lib/i18n";
import { calAttrs } from "@/lib/calBooking";
import { scrollToId } from "@/lib/lenis";

const LINKEDIN_URL = "https://www.linkedin.com/company/infonexusconsulting";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="inline-flex items-center rounded-xl bg-white px-5 py-3">
              <img src={LOGO_URL} alt="Infonexus Consulting" className="h-14 w-auto object-contain" />
            </div>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-blue-100/70">
              {t.footer.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="text-sm font-semibold text-blue-100/80">{t.footer.social}</span>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-linkedin"
                aria-label="LinkedIn Infonexus Consulting"
                className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-azure transition-colors duration-300"
              >
                <Linkedin className="h-4 w-4 text-azure group-hover:text-white transition-colors duration-300" strokeWidth={2.2} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-blue-200">
              {t.footer.navTitle}
            </h4>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <button
                    data-testid={`footer-nav-${item.href.replace("#", "")}`}
                    onClick={() => scrollToId(item.href)}
                    className="text-[0.95rem] text-blue-100/70 hover:text-white transition-colors"
                  >
                    {t.nav[item.key]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-blue-200">
              {t.footer.contactTitle}
            </h4>
            <ul className="mt-5 space-y-4 text-[0.95rem] text-blue-100/70">
              <li>
                <a href={`tel:${PHONE_TEL}`} data-testid="footer-phone-link" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Phone className="h-4 w-4 text-azure shrink-0" /> <span dir="ltr">{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-testid="footer-whatsapp-link" className="flex items-center gap-3 hover:text-white transition-colors">
                  <MessageCircle className="h-4 w-4 text-azure shrink-0" /> <span dir="ltr">{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL_DISPLAY}`} className="flex items-center gap-3 hover:text-white transition-colors">
                  <Mail className="h-4 w-4 text-azure shrink-0" /> <span dir="ltr">{EMAIL_DISPLAY}</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-azure shrink-0" /> {t.common.zone}
              </li>
            </ul>
            <button
              data-testid="footer-cta-button"
              {...calAttrs}
              className="mt-6 inline-flex items-center rounded-full bg-azure px-5 py-2.5 text-sm font-semibold text-white hover:bg-white hover:text-navy transition-colors duration-300"
            >
              {t.common.appointment}
            </button>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-blue-100/80">
          <p>© {new Date().getFullYear()} INFONEXUS Consulting. {t.footer.rights}</p>
          <p>{t.footer.baseline}</p>
        </div>
      </div>
    </footer>
  );
}
