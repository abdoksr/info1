import { motion } from "framer-motion";
import { Stethoscope, ArrowRight, ShieldCheck, ClipboardList, Lock, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { scrollToId } from "@/lib/lenis";

const CHIP_ICONS = [ShieldCheck, ClipboardList, Lock, MapPin];

export default function AuditFlash({ onRequestDiagnostic }) {
  const { t } = useI18n();
  return (
    <section id="audit" className="relative py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[1.75rem] border border-navy/10 bg-white p-8 sm:p-12 shadow-[0_40px_80px_-45px_rgba(1,13,31,0.35)]"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(15,129,253,0.12) 0%, rgba(15,129,253,0) 70%)" }}
          />
          <div className="relative grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-azure/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-azure" data-testid="audit-label">
                <Stethoscope className="h-4 w-4" strokeWidth={2.2} /> {t.audit.label}
              </div>
              <h2 className="mt-5 font-display font-bold tracking-tight text-ink text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.12]">
                {t.audit.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                {t.audit.desc}
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {t.audit.chips.map((chip, i) => {
                  const Icon = CHIP_ICONS[i];
                  return (
                    <span
                      key={chip}
                      data-testid={`audit-chip-${i}`}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-medium text-slate-700"
                    >
                      <Icon className="h-4 w-4 text-azure" strokeWidth={2.2} /> {chip}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="lg:justify-self-end">
              <button
                data-testid="audit-cta-diagnostic"
                onClick={() => {
                  onRequestDiagnostic?.();
                  scrollToId("#contact");
                }}
                className="group inline-flex w-full lg:w-auto items-center justify-center gap-2 rounded-full border-2 border-navy bg-transparent px-8 py-4 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5"
              >
                {t.audit.cta}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
