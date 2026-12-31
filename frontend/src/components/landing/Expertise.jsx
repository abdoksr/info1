import { ArrowRight, Files, ListChecks, BookOpen } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const services = [
  ["outils", "accompagnement", ListChecks],
  ["documents", "stockage", Files],
  ["formation", "formation", BookOpen],
];

export default function Expertise({ onContact }) {
  const { t } = useI18n();
  const copy = t.expertise;
  return (
    <section id="expertises" aria-labelledby="expertises-title" className="bg-[#f1f7fd] border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <p className="eyebrow">{copy.label}</p>
        <h2 id="expertises-title" className="section-title">{copy.heading}</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-7 md:gap-0">
          {copy.services.map(([title, text, result, cta], i) => {
            const [id, topic, Icon] = services[i];
            return (
              <article key={id} id={id} className="service">
                <Icon aria-hidden="true" strokeWidth={1.6} className="text-azure h-8 w-8" />
                <h3 className="mt-4 font-bold text-xl xl:text-2xl tracking-tight text-navy">{title}</h3>
                <p className="mt-3 mb-5 text-slate-700 leading-relaxed grow">{text}</p>
                <div>
                  <h4 className="font-bold text-sm text-navy">{copy.benefit}</h4>
                  <p className="mt-1 text-slate-700 text-sm leading-6">{result}</p>
                </div>
                <button type="button" data-testid={"service-" + i} onClick={() => onContact("", topic)} className="action-link mt-3">
                  {cta}<ArrowRight aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
