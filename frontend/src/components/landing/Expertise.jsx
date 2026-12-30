import { ArrowDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { scrollToId } from "@/lib/lenis";
import { Assessment, Documents, PracticeSoftware } from "./ServiceIllustrations";

const illustrations = [Assessment, Documents, PracticeSoftware];

export default function Expertise() {
  const { t } = useI18n();
  const copy = t.expertise;
  return (
    <section id="expertises" aria-labelledby="expertise-title" className="bg-[#F3F8FF] border-y border-slate-200/75">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-[1fr_auto] items-end gap-x-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-azure">{copy.label}</p>
          <h2 id="expertise-title" className="mt-3 text-balance font-bold tracking-tight text-ink text-3xl sm:text-4xl xl:text-[2.75rem] xl:leading-[1.14]">{copy.heading}</h2>
        </div>
        <div className="lg:col-span-2 mt-9 grid gap-9 md:grid-cols-3 md:gap-5 xl:gap-8">
          {copy.areas.map((area, i) => {
            const Illustration = illustrations[i];
            return (
              <article key={i} className="min-w-0">
                <Illustration alt={area.alt} />
                <h3 className="mt-5 text-navy font-bold text-xl md:min-h-[3.5rem] lg:min-h-0 lg:text-lg xl:text-[1.35rem] tracking-tight text-balance">{area.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-700">{area.text}</p>
              </article>
            );
          })}
        </div>
        <button type="button" onClick={() => scrollToId("#specialites")} data-testid="see-specialties"
          className="inline-flex items-center gap-2 mt-5 lg:mt-0 py-2 justify-self-start lg:col-start-2 lg:row-start-1 text-sm text-azure font-bold hover:text-navy">
          {t.hero.sectors}<ArrowDown className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
