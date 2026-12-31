import { scrollToId } from "@/lib/lenis";
import { useRef } from "react";
import { ArrowRight, ChevronDown, Maximize2, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import screen from "@/assets/prototype.webp";
import screenAr from "@/assets/prototype-ar.webp";

export function Preview({ copy, source, id = "prototype" }) {
  const modal = useRef(null);
  return (
    <figure className="min-w-0">
      <button type="button" data-testid={"zoom-" + id} className="block w-full group text-start cursor-zoom-in"
        aria-haspopup="dialog" onClick={() => modal.current.showModal()}>
        <img src={source} alt={copy.alt} width={1863} height={1391} loading="lazy"
          className="w-full h-auto rounded-xl border border-slate-200 shadow-[0_16px_45px_rgba(3,38,72,0.10)] group-hover:border-blue-400" />
        <span className="mt-5 flex flex-wrap justify-between items-center gap-2 text-xs text-slate-600">
          <span>{copy.caption}</span>
          <span className="inline-flex gap-2 items-center text-azure font-bold"><Maximize2 aria-hidden="true" className="h-4 w-4" />{copy.zoom}</span>
        </span>
      </button>
      <dialog ref={modal} aria-labelledby={id + "-zoom-title"} data-lenis-prevent=""
        onClick={event => { if (event.target === modal.current) modal.current.close(); }}
        className="m-auto w-[96vw] max-w-[1440px] max-h-[95dvh] rounded-xl bg-white p-0 text-navy shadow-2xl backdrop:bg-slate-950/75">
        <div className="flex items-center justify-between gap-2 px-4 py-2">
          <p id={id + "-zoom-title"} className="text-sm font-bold">{copy.caption}</p>
          <button type="button" aria-label={copy.close} onClick={() => modal.current.close()}
            className="shrink-0 grid place-items-center rounded-lg w-10 h-10 bg-slate-100 hover:bg-slate-200">
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[calc(95dvh-5rem)] overflow-auto" tabIndex={0}>
          <img src={source} alt={copy.alt} loading="lazy" width="1863" height="1391" className="w-full h-auto min-w-[1160px]" />
        </div>
      </dialog>
    </figure>
  );
}

export default function Software({ open, onToggle, onContact, onEstimate }) {
  const { t, isRTL } = useI18n();
  const copy = t.software;
  return (
    <section id="logiciel" aria-labelledby="software-title" className="bg-[#f4f8fd] border-t border-slate-200/80">
      <div className="mx-auto grid max-w-7xl items-center px-5 py-12 sm:px-8 lg:py-20 gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <div>
          <p className="eyebrow">{copy.label}</p>
          <h2 id="software-title" className="mt-4 font-extrabold tracking-[-0.04em] text-navy text-[clamp(1.52rem,6vw,2.55rem)] lg:text-[clamp(1.7rem,3vw,2.55rem)]">
            <bdi dir="ltr">INFONEXUS MEDICAL</bdi>
          </h2>
          <p className="mt-5 leading-relaxed text-slate-700">{copy.text}</p>
          <p className="mt-4 leading-relaxed text-slate-700">{copy.details}</p>
          <button type="button" data-testid="presentation-cta" className="primary-action mt-6"
            onClick={() => onContact("gynecologie", "presentation")}>
            {t.application.presentation} <ArrowRight className="h-4 w-4 rtl:rotate-180 shrink-0" aria-hidden="true" />
          </button>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{copy.guided}</p>
          <button type="button" data-testid="see-proof" onClick={() => scrollToId("#resultats")}
            className="mt-3 flex min-h-11 items-center gap-2 text-start font-bold text-sm text-azure hover:text-navy">
            {copy.proof} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
          <button type="button" data-testid="software-budget" onClick={onEstimate}
            className="flex min-h-11 items-center gap-2 text-start font-bold text-sm text-azure hover:text-navy">
            {copy.estimate} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
          <button type="button" data-testid="example-toggle" onClick={onToggle} aria-expanded={open}
            aria-controls={open ? "application" : undefined} className="py-2.5 inline-flex items-center gap-2 text-start font-bold text-sm text-azure hover:text-navy">
            {open ? copy.hide : copy.show}
            <ChevronDown aria-hidden="true" className={"w-4 h-4 shrink-0 " + (open ? "rotate-180" : "")} />
          </button>
        </div>
        <Preview copy={copy} source={isRTL ? screenAr : screen} />
      </div>
    </section>
  );
}
