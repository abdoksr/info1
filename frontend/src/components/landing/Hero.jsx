import { ArrowDown, ArrowUpRight, PhoneCall } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { scrollToId } from "@/lib/scroll";
import workstation from "@/assets/poste-numerique.webp";

export default function Hero({ onContact }) {
  const { t } = useI18n();
  const copy = t.hero;
  return (
    <section id="accueil" aria-labelledby="hero-title" className="pt-[76px]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-9 pb-10 sm:px-8 sm:py-14 lg:grid-cols-[1fr_1.05fr] lg:gap-10 xl:gap-14 xl:py-16">
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="block w-7 h-0.5 bg-azure shrink-0" aria-hidden="true" />
            {copy.badge}
          </p>
          <h1 id="hero-title" data-testid="hero-title" className="mt-5 font-extrabold text-navy text-[clamp(2.15rem,9.5vw,3.8rem)] leading-[1.07] tracking-[-0.05em] lg:text-[clamp(3rem,4.78vw,4.25rem)]">
            {copy.title} <span className="block text-balance text-azure">{copy.accent}</span>
          </h1>
          <p className="mt-5 max-w-xl text-[1.02rem] text-slate-600 leading-[1.75] sm:text-lg">{copy.subtitle}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => onContact("")} data-testid="hero-cta-contact" className="primary-action">
              <PhoneCall aria-hidden="true" className="h-4 w-4" /> {t.contact.request}
            </button>
            <button type="button" onClick={() => scrollToId("#preparer")} data-testid="hero-guide"
              className="inline-flex min-h-12 justify-center items-center gap-2 rounded-lg border border-blue-200 px-4 text-sm font-bold text-navy hover:bg-blue-50">
              {copy.guide}<ArrowUpRight aria-hidden="true" className="h-[18px] w-[18px] rtl:-rotate-90 text-azure" />
            </button>
          </div>
          <button type="button" data-testid="hero-cta-discover" onClick={() => scrollToId("#expertises")}
            className="mt-3 inline-flex items-center gap-2 min-h-11 font-semibold text-sm text-slate-600 hover:text-azure">
            {copy.services} <ArrowDown className="h-4 w-4 text-azure" aria-hidden="true" />
          </button>
        </div>
        <img src={workstation} width="1560" height="1041" alt={copy.alt} fetchPriority="high"
          className="office-photo block w-full aspect-[1.5] lg:aspect-[1.11] xl:aspect-[1.19] object-cover object-center" />
      </div>
    </section>
  );
}
