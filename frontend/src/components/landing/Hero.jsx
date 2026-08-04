import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, ArrowRight, ShieldCheck, MapPin } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, IMAGES } from "@/lib/siteData";
import { scrollToId } from "@/lib/lenis";

const LINES = [
  [{ t: "Vous vous concentrez" }],
  [{ t: "sur vos " }, { t: "patients.", accent: false }],
  [{ t: "On s'occupe de la " }, { t: "sécurité.", accent: true }],
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const lineVar = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.9 + d, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section id="accueil" ref={ref} className="relative overflow-hidden hero-glow pt-[76px]">
      <img
        src={IMAGES.network}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 w-[55%] max-w-[720px] opacity-[0.10] mix-blend-multiply select-none"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-14 pb-16 md:pt-20 md:pb-24 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-10 items-center">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white/70 backdrop-blur px-4 py-1.5 text-xs font-semibold tracking-wide text-navy"
            data-testid="hero-badge"
          >
            <span className="h-2 w-2 rounded-full bg-azure animate-pulse" />
            MSSP local · Marrakech
          </motion.div>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-6 font-display font-extrabold tracking-tight text-ink text-[2.6rem] leading-[1.04] sm:text-5xl lg:text-6xl"
            data-testid="hero-title"
          >
            {LINES.map((line, i) => (
              <span key={i} className="block overflow-hidden py-[0.06em]">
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
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600"
            data-testid="hero-subtitle"
          >
            La cybersécurité discrète et fiable pour les professionnels de santé et les PME à
            Marrakech. Sans jargon, sans stress — juste la tranquillité d'esprit.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={0.12}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <button
              data-testid="hero-cta-appointment"
              onClick={() => scrollToId("#contact")}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(11,61,143,0.28)] hover:bg-azure hover:-translate-y-0.5 transition-[transform,background-color] duration-300"
            >
              Prendre rendez-vous
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button
              data-testid="hero-cta-solutions"
              onClick={() => scrollToId("#solutions")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/20 bg-white/50 px-7 py-3.5 text-sm font-semibold text-navy hover:border-navy hover:bg-white transition-[border-color,background-color] duration-300"
            >
              Découvrir nos solutions
            </button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={0.24}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-azure" strokeWidth={2.2} /> Surveillance continue
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-azure" strokeWidth={2.2} /> Marrakech et environs
            </span>
            <a
              href={`tel:${PHONE_TEL}`}
              data-testid="hero-phone-link"
              className="inline-flex items-center gap-2 font-semibold text-navy hover:text-azure transition-colors"
            >
              <Phone className="h-4 w-4" strokeWidth={2.2} /> {PHONE_DISPLAY}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <motion.div style={{ y: imgY }} className="relative">
            <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-black/5 shadow-[0_40px_80px_-30px_rgba(11,61,143,0.45)]">
              <img
                src={IMAGES.clinic}
                alt="Environnement médical moderne et serein"
                className="h-[360px] sm:h-[460px] lg:h-[540px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent" />
            </div>
          </motion.div>

          <motion.div
            style={{ y: badgeY }}
            className="absolute -left-4 sm:-left-8 bottom-10 max-w-[230px] rounded-2xl bg-white/85 backdrop-blur-md border border-white/60 p-4 shadow-[0_20px_40px_-15px_rgba(11,61,143,0.35)]"
            data-testid="hero-floating-card"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-azure/10">
                <ShieldCheck className="h-6 w-6 text-azure" strokeWidth={2} />
              </div>
              <div>
                <div className="font-display text-lg font-bold text-navy leading-none">100%</div>
                <div className="text-xs text-slate-500 mt-1">dédié à votre sérénité</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
