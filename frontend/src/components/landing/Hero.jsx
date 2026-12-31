import { ArrowDown, ArrowRight, MessageCircle, ListChecks, Files, Monitor, BookOpen } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { WHATSAPP_URL } from "@/lib/siteData";
import { scrollToId } from "@/lib/lenis";
import office from "@/assets/cabinet.webp";

const destinations = ["#outils", "#documents", "#logiciel", "#entreprise"];
const symbols = [ListChecks, Files, Monitor, BookOpen];

export default function Hero({ onContact }) {
  const { t } = useI18n();
  const copy = t.hero;
  return (
    <section id="accueil" aria-labelledby="hero-title" className="pt-[76px]">
      <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-9 sm:px-8 sm:py-14 lg:grid-cols-[1fr_1.02fr] lg:gap-11 xl:gap-16 xl:py-[4.25rem]">
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="block w-7 h-0.5 bg-azure" aria-hidden="true" />
            {copy.badge}
          </p>
          <h1 id="hero-title" data-testid="hero-title"
            className="mt-5 font-extrabold text-navy text-[clamp(2.1rem,9vw,3.4rem)] leading-[1.08] tracking-[-0.048em] lg:text-[clamp(2.95rem,4.45vw,3.85rem)]">
            {copy.title} <span className="block text-balance text-azure">{copy.accent}</span>
          </h1>
          <p className="mt-5 max-w-xl text-[1.02rem] text-slate-600 leading-[1.75] sm:text-lg">{copy.subtitle}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => onContact("")} data-testid="hero-cta-contact" className="primary-action">
              {t.contact.request} <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
            </button>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-testid="hero-whatsapp"
              className="inline-flex min-h-12 justify-center items-center gap-2 rounded-lg border border-emerald-700/30 px-4 text-sm font-bold text-emerald-800 hover:bg-emerald-50">
              <MessageCircle aria-hidden="true" className="h-[18px] w-[18px]" /> WhatsApp
            </a>
          </div>
          <button type="button" data-testid="hero-cta-discover" onClick={() => scrollToId("#expertises")}
            className="mt-3 inline-flex items-center gap-2 min-h-11 font-semibold text-sm text-slate-600 hover:text-azure">
            {copy.services} <ArrowDown className="h-4 w-4 text-azure" aria-hidden="true" />
          </button>
        </div>
        <img src={office} width="1800" height="1202" alt={copy.alt} fetchPriority="high"
          className="block w-full aspect-[4/3] lg:aspect-[1.16] xl:aspect-[1.24] object-cover object-center rounded-2xl" />
      </div>
      <nav aria-label={t.expertise.more} className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4 px-5 sm:px-8 py-3 lg:py-4 gap-y-1">
          {destinations.map((destination, i) => {
            const Icon = symbols[i];
            return (
              <button type="button" key={destination} data-testid={"area-" + i} onClick={() => scrollToId(destination)}
                className="group min-h-14 flex items-center justify-start text-start gap-2 sm:gap-3 px-1 sm:px-3 text-xs sm:text-sm font-semibold text-navy hover:text-azure lg:justify-center lg:border-s border-slate-200 first:border-0">
                <Icon className="w-5 h-5 shrink-0 text-azure" aria-hidden="true" strokeWidth={1.7} />
                <span>{t.expertise.areas[i]}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </section>
  );
}
