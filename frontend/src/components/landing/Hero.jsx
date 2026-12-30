import { motion } from "framer-motion";
import { ArrowRight, MapPin, Stethoscope } from "lucide-react";
import consultation from "@/assets/consultation.webp";
import { useI18n } from "@/lib/i18n";
import { scrollToId } from "@/lib/lenis";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
};
const lineVar = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.32 + d, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Hero() {
  const { t } = useI18n();
  return (
    <section id="accueil" className="relative overflow-hidden hero-glow pt-[76px]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-7 pb-12 md:pt-14 md:pb-20 grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-8 lg:gap-12 items-center">
        <div className="relative z-10 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white/70 backdrop-blur px-3 sm:px-4 py-1.5 text-[0.68rem] sm:text-xs font-semibold tracking-wide text-navy"
            data-testid="hero-badge"
          >
            <span className="h-2 w-2 rounded-full bg-azure animate-pulse" />
            {t.hero.badge}
          </motion.div>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-6 font-display font-extrabold tracking-tight text-ink text-[clamp(1.9rem,9.25vw,2.65rem)] leading-[1.08] sm:text-5xl xl:text-[3.5rem]"
            data-testid="hero-title"
          >
            {t.hero.lines.map((line, i) => (
              <span key={i} className="block overflow-hidden py-[0.16em] -my-[0.1em]">
                <motion.span variants={lineVar} className="block">
                  {line.map((seg, j) => (
                    <span key={j} className={seg.accent ? "text-azure" : ""}>
                      {seg.t}
                    </span>
                  ))}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={0}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-[33rem] text-base sm:text-lg leading-relaxed text-slate-600"
            data-testid="hero-subtitle"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={0.12}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <button
              data-testid="hero-cta-discover"
              onClick={() => scrollToId("#application")}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-5 xl:px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(1,13,31,0.28)] hover:bg-azure hover:-translate-y-0.5 transition-[transform,background-color] duration-300"
            >
              {t.hero.discover}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300 rtl:rotate-180" />
            </button>
            <button
              data-testid="hero-cta-presentation"
              onClick={() => scrollToId("#contact")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/20 bg-white/50 px-5 xl:px-6 py-3.5 text-sm font-semibold text-navy hover:border-navy hover:bg-white transition-[border-color,background-color] duration-300"
            >
              {t.common.presentation}
            </button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={0.24}
            initial="hidden"
            animate="show"
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.825rem] text-slate-600"
          >
            <span className="inline-flex items-center gap-2">
              <Stethoscope className="h-4 w-4 text-azure" strokeWidth={2.2} /> {t.hero.chipMonitoring}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-azure" strokeWidth={2.2} /> {t.common.zone}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-xl mx-auto overflow-hidden rounded-[1.75rem] ring-1 ring-black/5 shadow-[0_34px_72px_-34px_rgba(1,13,31,0.42)]"
        >
          <img
            src={consultation}
            alt={t.hero.imageAlt}
            width="1254"
            height="1254"
            fetchPriority="high"
            className="aspect-square w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
