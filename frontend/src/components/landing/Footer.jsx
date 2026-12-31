import { ArrowRight, Phone, MapPin, Mail, Instagram, MessageCircle } from "lucide-react";
import { NAV_ITEMS, PHONE_DISPLAY, PHONE_TEL, EMAIL_DISPLAY, WHATSAPP_URL } from "@/lib/siteData";
import Brand from "./Brand";
import Confidentiality, { PrivacyButton } from "./Confidentiality";
import { useI18n } from "@/lib/i18n";
import { scrollToId } from "@/lib/lenis";

const INSTAGRAM_URL = "https://www.instagram.com/infonexus.ma/";
const linkStyle = "inline-flex min-h-10 items-center gap-3 text-sm text-blue-100 transition-colors hover:text-white hover:underline underline-offset-4";
const iconStyle = "h-4 w-4 shrink-0 text-blue-300";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 pt-11 sm:px-8 sm:pt-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.85fr_1fr] lg:gap-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <button type="button" aria-label={`INFONEXUS · ${t.nav.accueil}`} onClick={() => scrollToId("#accueil")}
              className="inline-flex items-center rounded-lg bg-white px-4 py-2">
              <Brand />
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-blue-100/85">{t.footer.tagline}</p>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" data-testid="footer-instagram"
              aria-label={`@infonexus.ma · Instagram · ${t.footer.social}`} className={`${linkStyle} mt-2`}>
              <Instagram className={iconStyle} aria-hidden="true" />
              <span dir="ltr">@infonexus.ma</span>
            </a>
          </div>
          <nav aria-labelledby="footer-nav">
            <h2 id="footer-nav" className="mb-2 text-base font-bold">{t.footer.navTitle}</h2>
            <ul>
              {[...NAV_ITEMS, { key: "resultats", href: "#resultats" }].map((item) => (
                <li key={item.href}>
                  <a href={item.href} data-testid={`footer-nav-${item.href.replace("#", "")}`}
                    onClick={e => { e.preventDefault(); scrollToId(item.href); }} className={linkStyle}>
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-2 text-base font-bold">{t.footer.contactTitle}</h2>
            <ul>
              <li>
                <a href={`tel:${PHONE_TEL}`} data-testid="footer-phone-link" className={linkStyle}>
                  <Phone className={iconStyle} aria-hidden="true" />
                  <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-testid="footer-whatsapp-link" className={linkStyle}>
                  <MessageCircle className={iconStyle} aria-hidden="true" />
                  {t.contact.whatsappSub}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL_DISPLAY}`} data-testid="footer-email-link" className={linkStyle}>
                  <Mail className={iconStyle} aria-hidden="true" />
                  <bdi dir="ltr">{EMAIL_DISPLAY}</bdi>
                </a>
              </li>
            </ul>
            <button type="button" data-testid="footer-cta-button" onClick={() => scrollToId("#contact")}
              className="mt-3 inline-flex min-h-11 items-center gap-3 rounded-lg border border-blue-200/35 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-navy">
              {t.common.contact}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="mt-9 flex flex-col items-start justify-between gap-2 border-t border-white/15 py-6 text-[0.8125rem] text-blue-100/80 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} INFONEXUS. {t.footer.rights}</p>
          <PrivacyButton location="footer" className="min-h-10 font-semibold text-blue-100 underline underline-offset-4 hover:text-white" />
          <p className="inline-flex items-center gap-2"><MapPin className={iconStyle} aria-hidden="true" />{t.footer.baseline}</p>
        </div>
      </div>
      <Confidentiality />
    </footer>
  );
}
