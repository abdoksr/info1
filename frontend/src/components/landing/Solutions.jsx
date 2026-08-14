import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { scrollToId } from "@/lib/lenis";

export default function Solutions({ onSelectPack }) {
  const { t } = useI18n();
  return (
    <section id="solutions" className="relative py-24 md:py-32 bg-[#F6F9FD]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-azure">
              {t.solutions.label}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 font-display font-bold tracking-tight text-ink text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08]">
              {t.solutions.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              {t.solutions.paragraph}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {t.solutions.packs.map((pack, i) => (
            <motion.div
              key={pack.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              data-testid={`pack-card-${i}`}
              className={`group relative flex flex-col rounded-3xl p-8 transition-[transform,box-shadow,border-color] duration-400 hover:-translate-y-1.5 ${
                pack.highlighted
                  ? "bg-navy text-white shadow-[0_40px_70px_-30px_rgba(1,13,31,0.6)]"
                  : "bg-white border border-slate-200 hover:border-azure/40 hover:shadow-[0_30px_60px_-30px_rgba(1,13,31,0.3)]"
              }`}
            >
              {pack.highlighted && (
                <div className="absolute -top-3 left-8 rtl:left-auto rtl:right-8 inline-flex items-center rounded-full bg-azure px-3 py-1 text-xs font-semibold text-white shadow-lg">
                  {t.solutions.duration}
                </div>
              )}
              <h3
                className={`font-display text-2xl font-bold tracking-tight ${
                  pack.highlighted ? "text-white" : "text-ink"
                }`}
              >
                {pack.name}
              </h3>
              <p
                className={`mt-3 text-[0.95rem] leading-relaxed ${
                  pack.highlighted ? "text-blue-100" : "text-slate-500"
                }`}
              >
                {pack.tagline}
              </p>
              {pack.note && (
                <p className={`mt-2 text-xs ${pack.highlighted ? "text-blue-200" : "text-slate-400"}`}>
                  {pack.note}
                </p>
              )}

              <div
                className={`my-6 h-px w-full ${pack.highlighted ? "bg-white/15" : "bg-slate-100"}`}
              />

              <ul className="space-y-3.5 flex-1">
                {pack.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        pack.highlighted ? "bg-azure" : "bg-azure/10"
                      }`}
                    >
                      <Check
                        className={`h-3 w-3 ${pack.highlighted ? "text-white" : "text-azure"}`}
                        strokeWidth={3}
                      />
                    </span>
                    <span
                      className={`text-[0.95rem] leading-snug ${
                        pack.highlighted ? "text-blue-50" : "text-slate-600"
                      }`}
                    >
                      {b}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                data-testid={`pack-cta-${i}`}
                onClick={() => {
                  onSelectPack?.(i);
                  scrollToId("#contact");
                }}
                className={`group/btn mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-[transform,background-color,color] duration-300 ${
                  pack.highlighted
                    ? "bg-white text-navy hover:bg-azure hover:text-white"
                    : "bg-navy text-white hover:bg-azure"
                }`}
              >
                {t.solutions.cta}
                <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300 rtl:rotate-180" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
