import { MessagesSquare, FolderOpen, PanelsTopLeft, ArrowDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { scrollToId } from "@/lib/lenis";
import { Reveal } from "./Reveal";

const icons = [MessagesSquare, FolderOpen, PanelsTopLeft];

export default function Expertise() {
  const { t } = useI18n();
  const copy = t.expertise;
  return (
    <section id="expertises" aria-labelledby="expertise-title" className="bg-[#F3F8FF] border-y border-slate-200/75">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 md:py-20 grid lg:grid-cols-[0.8fr_1.2fr] items-center gap-8 lg:gap-20">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-azure">{copy.label}</p>
          <h2 id="expertise-title" className="mt-4 text-balance font-bold tracking-tight text-ink text-3xl sm:text-4xl xl:text-[2.75rem] xl:leading-[1.14]">{copy.heading}</h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-700">{copy.intro}</p>
          <button type="button" onClick={() => scrollToId("#specialites")} data-testid="see-specialties"
            className="inline-flex items-center gap-2 mt-5 py-2 text-sm text-azure font-bold hover:text-navy">
            {t.hero.sectors}<ArrowDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </Reveal>
        <div className="divide-y divide-[#d1deef]">
          {copy.areas.map((area, i) => {
            const Icon = icons[i];
            return (
              <article className="flex items-start gap-4 sm:gap-6 py-6 first:pt-0 last:pb-0" key={i}>
                <Icon className="h-6 w-6 sm:h-7 sm:w-7 shrink-0 mt-0.5 text-azure" strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h3 className="text-navy font-bold text-lg sm:text-xl">{area.title}</h3>
                  <p className="mt-2 text-[0.965rem] leading-relaxed text-slate-700">{area.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
