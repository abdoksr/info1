import { ArrowRight, FolderClosed, FileText, Image, ListChecks, Files, FileCheck2, Cloud } from "lucide-react";
import { useI18n } from "@/lib/i18n";

function Sample({ service, documents }) {
  const icons = documents ? [FolderClosed, Image, FileText] : [ListChecks, FileText, FileCheck2];
  return (
    <figure className="rounded-xl bg-[#f4f8fd] p-4 sm:px-6 sm:py-5">
      <figcaption className="font-bold text-sm text-navy">{service.sample}</figcaption>
      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
        {service.rows.map((text, i) => {
          const Icon = icons[i];
          return (
            <li key={i} className={documents && i > 0 ? "ms-2.5 border-s border-slate-300 ps-4" : ""}>
              <span className="flex items-start gap-3">
                <Icon aria-hidden="true" className="mt-0.5 w-[18px] h-[18px] shrink-0 text-azure" />
                <span>{text}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

export default function Expertise({ onContact }) {
  const { t } = useI18n();
  const copy = t.expertise;
  return (
    <section id="expertises" aria-labelledby="expertises-title" className="bg-[#f2f7fc] border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <p className="eyebrow">{copy.label}</p>
        <h2 id="expertises-title" className="mt-3 font-bold tracking-tight text-navy text-3xl sm:text-4xl xl:text-[2.65rem] xl:leading-tight">{copy.heading}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-7">
          {copy.services.map((service, i) => {
            const Icon = i ? Files : ListChecks;
            return (
              <article key={i} id={i ? "documents" : "outils"} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 lg:p-8">
                <div className="flex items-center justify-between gap-3">
                  <Icon aria-hidden="true" strokeWidth={1.7} className="text-azure h-8 w-8" />
                  <p className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />{copy.available}
                  </p>
                </div>
                <h3 className="mt-5 font-bold text-xl sm:text-2xl tracking-tight text-navy">{service.title}</h3>
                <p className="mt-3 mb-6 text-slate-600 leading-relaxed grow">{service.text}</p>
                <Sample service={service} documents={i === 1} />
                <button type="button" data-testid={"service-" + i} onClick={() => onContact("", i ? "stockage" : "accompagnement")}
                  className="mt-4 inline-flex items-center gap-2 self-start text-start min-h-10 text-sm font-bold text-azure hover:text-navy">
                  {service.cta} <ArrowRight className="w-4 h-4 rtl:rotate-180 shrink-0" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
        <div className="mt-6 flex gap-3 text-sm text-slate-700 leading-relaxed">
          <Cloud className="text-azure w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
          <p><strong>{copy.study}</strong> {copy.cloud}</p>
        </div>
      </div>
    </section>
  );
}
