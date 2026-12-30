import { ArrowRight, ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import dental from "@/assets/dentaire.webp";
import consultation from "@/assets/consultation.webp";

export default function Specialties({ onContact, open, onToggle }) {
  const { t } = useI18n();
  const copy = t.specialties;
  return (
    <section id="specialites" aria-labelledby="specialties-title" className="mx-auto max-w-7xl px-5 sm:px-8 py-12 md:py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-azure">{copy.label}</p>
      <h2 id="specialties-title" className="mt-3 text-balance font-bold tracking-tight text-ink text-3xl sm:text-4xl xl:text-[2.75rem] xl:leading-[1.14]">{copy.heading}</h2>
      <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
        {["dental", "gyn"].map((key) => {
          const isDental = key === "dental";
          const text = copy[key];
          return (
            <article key={key} className="flex flex-col items-start">
              <img src={isDental ? dental : consultation} alt={text.alt} width={isDental ? 1536 : 1254}
                height={isDental ? 1024 : 1254} loading="lazy" decoding="async"
                className={`w-full aspect-[1.9/1] object-cover rounded-3xl ring-1 ring-black/5 ${isDental ? "object-[center_32%]" : "object-[center_33%]"}`} />
              <h3 className="mt-6 text-xl sm:text-2xl font-bold tracking-tight text-navy">{text.title}</h3>
              <p className="mt-2 text-[0.825rem] font-semibold text-azure">{text.status}</p>
              <p className="mt-3 mb-3 leading-relaxed text-slate-700">{text.text}</p>
              <button
                type="button"
                data-testid={isDental ? "dental-cta" : "example-toggle"}
                onClick={isDental ? () => onContact("dentaire", "stockage") : onToggle}
                aria-expanded={isDental ? undefined : open}
                aria-controls={!isDental && open ? "application" : undefined}
                className="mt-auto py-2.5 inline-flex items-center gap-2 text-start font-bold text-[0.95rem] text-azure hover:text-navy">
                {!isDental && open ? text.hide : text.action}
                {isDental
                  ? <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  : <ChevronDown className={`w-5 h-5 shrink-0 ${open ? "rotate-180" : ""}`} aria-hidden="true" />}
              </button>
            </article>
          );
        })}
      </div>
      <aside className="mt-9 md:mt-12 bg-navy text-white rounded-3xl p-6 sm:p-9 lg:px-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
        <div className="max-w-2xl">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight">{copy.other.title}</h3>
          <p className="mt-2 leading-relaxed text-blue-100">{copy.other.text}</p>
        </div>
        <button type="button" onClick={() => onContact("autre")} data-testid="other-cta"
          className="rounded-full bg-white text-navy px-5 py-3 inline-flex gap-2 items-center text-sm font-bold shrink-0 hover:bg-blue-100">
          {copy.other.action}<ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true"/>
        </button>
      </aside>
    </section>
  );
}
