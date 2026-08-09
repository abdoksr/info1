import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";

export default function Process() {
  const { t } = useI18n();
  return (
    <section id="process" className="relative py-24 md:py-32 bg-navy overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
          backgroundSize: "38px 38px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-azure/90">
              {t.process.label}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 font-display font-bold tracking-tight text-white text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08]">
              {t.process.heading}
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 relative">
          <div className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-white/10" />
          {t.process.steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
              data-testid={`process-step-${i}`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 border border-white/10 backdrop-blur relative z-10">
                <span className="font-display text-lg font-bold text-azure">{s.num}</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-white">{s.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-blue-100/70">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
