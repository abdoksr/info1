import { scrollToId } from "@/lib/lenis";
import { ArrowRight, ArrowDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import dental from "@/assets/dentaire.webp";
import consultation from "@/assets/consultation.webp";
import { ClinicExample, DentalExample } from "./PracticeExamples";

export default function Specialties({ onContact }) {
  const { t } = useI18n();
  const copy = t.specialties;
  return (
    <section id="specialites" aria-labelledby="specialties-title" className="mx-auto max-w-7xl px-5 sm:px-8 py-12 md:py-20">
      <p className="eyebrow">{copy.label}</p>
      <h2 id="specialties-title" className="mt-3 text-balance font-bold tracking-tight text-ink text-3xl sm:text-4xl xl:text-[2.75rem] xl:leading-[1.14]">{copy.heading}</h2>
      <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
        {["dental", "gyn"].map((key) => {
          const isDental = key === "dental";
          const text = copy[key];
          return (
            <article key={key} className="flex min-w-0 flex-col items-start">
              <img src={isDental ? dental : consultation} alt={text.alt} width={1400}
                height={isDental ? 936 : 2097} loading="lazy" decoding="async"
                className={`w-full aspect-[16/9] object-cover rounded-2xl ring-1 ring-black/5 ${isDental ? "object-center" : "object-[center_78%]"}`} />
              <h3 className="mt-6 text-xl sm:text-2xl font-bold tracking-tight text-navy">{text.title}</h3>
              <p className="mt-2 text-[0.825rem] font-semibold text-azure">{text.status}</p>
              <p className="mt-3 mb-3 leading-relaxed text-slate-700">{text.text}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1">
                {isDental && <DentalExample />}
                <button
                  type="button"
                  data-testid={isDental ? "dental-cta" : "specialty-software"}
                  onClick={isDental ? () => onContact("dentaire", "stockage") : () => scrollToId("#logiciel")}
                  className="min-h-11 inline-flex items-center gap-2 text-start font-bold text-sm text-azure hover:text-navy">
                  {text.action}
                  {isDental
                    ? <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                    : <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />}
                </button>
              </div>
            </article>
          );
        })}
      </div>
      <ClinicExample onContact={onContact} />
    </section>
  );
}
