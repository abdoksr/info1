import { ArrowRight, Building2, Stethoscope } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import filing from "@/assets/classement.webp";
import reception from "@/assets/secretariat.webp";

export default function Specialties({ onPrepare }) {
  const { t } = useI18n();
  const copy = t.specialties;
  return (
    <section id="specialites" aria-labelledby="specialties-title" className="mx-auto max-w-7xl px-5 sm:px-8 py-12 md:py-20">
      <p className="eyebrow">{copy.label}</p>
      <h2 id="specialties-title" className="section-title">{copy.heading}</h2>
      <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {["dental", "gyn"].map(key => {
          const isDental = key === "dental";
          const text = copy[key];
          return (
            <article key={key} className="flex min-w-0 flex-col items-start">
              <img src={isDental ? filing : reception} alt={text.alt} width={1560}
                height={isDental ? 2340 : 1040} loading="lazy" decoding="async"
                className={isDental ? "room object-[center_74%]" : "room object-[center_65%]"} />
              <h3 className="mt-6 text-xl sm:text-2xl font-bold tracking-tight text-navy">{text.title}</h3>
              <p className="mt-3 mb-2 leading-relaxed text-slate-700">{text.text}</p>
              <button type="button" data-testid={key+"-cta"} aria-label={text.action+" · "+text.title}
                onClick={() => isDental ? onPrepare("dentaire","stockage") : onPrepare("gynecologie","accompagnement")}
                className="action-link mt-auto">
                {text.action}<ArrowRight aria-hidden="true" />
              </button>
            </article>
          );
        })}
        {["clinic","other"].map(key => {
          const [title,text,action] = copy[key];
          const Icon = key === "clinic" ? Building2 : Stethoscope;
          return (
            <article key={key} className="border-t pt-6 flex items-start gap-4">
              <Icon className="w-6 h-6 text-azure shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-bold text-xl text-navy">{title}</h3>
                <p className="mt-2 text-slate-700 leading-relaxed">{text}</p>
                <button type="button" data-testid={key+"-cta"} className="action-link mt-2"
                  onClick={() => key === "clinic" ? onPrepare("clinique","accompagnement") : onPrepare("autre","formation")}>
                  {action}<ArrowRight aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
