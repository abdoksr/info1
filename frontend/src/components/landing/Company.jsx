import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Company({ onContact }) {
  const { t } = useI18n();
  const copy = t.company;
  return (
    <section id="entreprise" className="mx-auto max-w-7xl px-5 sm:px-8 py-12 md:py-20" aria-labelledby="company-title">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <p className="eyebrow">{copy.label}</p>
          <h2 id="company-title" className="mt-4 font-bold tracking-tight text-3xl sm:text-4xl xl:text-[2.65rem] xl:leading-[1.16] text-navy text-balance">{copy.title}</h2>
          <p className="mt-6 text-slate-700 leading-relaxed">{copy.intro}</p>
          <p className="mt-4 text-slate-700 leading-relaxed">{copy.experience}</p>
          <div className="mt-6 border-s-[3px] border-azure ps-5 text-sm leading-6">
            <h3 className="font-bold text-navy">{copy.role}</h3>
            <p className="mt-1 text-slate-600">{copy.scope}</p>
          </div>
          <button type="button" onClick={() => onContact("", "accompagnement")} className="mt-5 py-2.5 inline-flex items-center gap-2 font-bold text-sm text-azure hover:text-navy">
            {copy.action} <ArrowRight aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />
          </button>
        </div>
        <div>
          <h3 className="mb-5 text-xl font-bold tracking-tight text-navy">{copy.method}</h3>
          <ol className="divide-y divide-slate-200 border-y border-slate-200">
          {copy.steps.map(([title, text], i) => (
            <li className="flex gap-5 sm:gap-8 py-5" key={i}>
              <span dir="ltr" className="text-azure text-lg font-bold tabular-nums" aria-hidden="true">0{i + 1}</span>
              <div>
                <h4 className="font-bold text-lg text-navy">{title}</h4>
                <p className="mt-1 leading-relaxed text-slate-600">{text}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
