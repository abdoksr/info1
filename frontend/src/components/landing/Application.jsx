import { useState } from "react";
import { ArrowRight, CalendarDays, ChevronDown, FolderHeart } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";

function FollowUpExample({ copy }) {
  const [active, setActive] = useState(1);
  return (
    <figure className="w-full max-w-xl mx-auto" data-testid="follow-up">
      <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-[0_24px_55px_-30px_rgba(1,28,70,0.3)]">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-navy px-4 py-5 sm:px-7 sm:py-6 text-white">
          <h3 className="flex items-center gap-2.5 text-base sm:text-xl font-bold">
            <FolderHeart className="w-6 h-6 text-blue-300" aria-hidden="true" />
            {copy.example}
          </h3>
          <span className="text-xs font-medium bg-white/10 rounded-full px-3 py-1.5 text-blue-100">
            {copy.fiction}
          </span>
        </div>
        <p className="px-4 pt-5 pb-3 sm:px-7 text-[0.85rem] text-slate-600">{copy.hint}</p>
        <ol className="px-4 pb-2 sm:px-7 divide-y divide-slate-200">
          {copy.visits.map((visit, index) => {
            const expanded = index === active;
            return (
              <li key={index}>
                <button
                  type="button"
                  id={`visit-${index}`}
                  aria-controls={`details-${index}`}
                  aria-expanded={expanded}
                  data-testid={`visit-${index}`}
                  onClick={() => setActive(expanded ? null : index)}
                  className="flex w-full items-center text-start py-4 gap-3 sm:gap-4 group rounded-md"
                >
                  <span className={`hidden sm:grid shrink-0 w-10 h-10 place-items-center rounded-xl ${expanded ? "text-white bg-azure" : "text-slate-600 bg-slate-100"}`}>
                    <CalendarDays className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-[4rem] sm:min-w-[5rem]">
                    <span className={`block text-sm font-bold ${expanded ? "text-azure" : "text-slate-700"}`}>{visit.date}</span>
                    <bdi dir="ltr" className="block w-fit mt-1 text-xs text-slate-600">{visit.time}</bdi>
                  </span>
                  <span className="flex-1 text-sm sm:text-base font-semibold text-navy group-hover:text-azure">{visit.title}</span>
                  <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${expanded ? "rotate-180 text-azure" : "text-slate-500"}`} aria-hidden="true" />
                </button>
                <div id={`details-${index}`} role="region" aria-labelledby={`visit-${index}`} hidden={!expanded}>
                  <dl className="rounded-xl mb-5 px-4 py-3 bg-[#f0f6ff] text-sm text-slate-700 space-y-2.5">
                    {visit.rows.map(([label, detail]) => (
                      <div key={label} className="grid gap-x-2 gap-y-1 sm:grid-cols-[7rem_1fr]">
                        <dt className="font-semibold text-navy">{label}</dt>
                        <dd>{detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="text-center text-xs text-slate-600 mt-4">{copy.caption}</figcaption>
    </figure>
  );
}

export default function Application({ onContact }) {
  const { t } = useI18n();
  const copy = t.application;
  return (
    <section id="application" aria-labelledby="application-title" className="bg-[#F4F8FD] border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-11 md:py-20 grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-16 items-center">
        <Reveal className="max-w-xl mx-auto lg:mx-0">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-azure">{copy.label}</span>
          <h2 id="application-title" tabIndex={-1} className="focus:outline-none mt-4 text-balance font-bold tracking-tight text-ink text-3xl sm:text-4xl xl:text-[2.75rem] xl:leading-[1.14]">{copy.heading}</h2>
          <p className="mt-5 text-base leading-7 text-slate-700">{copy.before}</p>
          <p className="mt-4 text-base leading-7 text-slate-700">{copy.during}</p>
          <button
            type="button"
            data-testid="application-cta"
            onClick={() => onContact("gynecologie", "presentation")}
            className="group mt-5 inline-flex items-center gap-2 py-2 text-start text-[0.95rem] font-bold text-azure hover:text-navy"
          >
            {copy.presentation}
            <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
          </button>
          <p className="text-sm text-slate-600 leading-relaxed max-w-lg">{copy.explanation}</p>
        </Reveal>
        <FollowUpExample copy={copy} />
      </div>
    </section>
  );
}
