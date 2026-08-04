import { motion } from "framer-motion";
import { REASONS } from "@/lib/siteData";
import { Reveal } from "./Reveal";

export default function WhyInfonexus() {
  return (
    <section id="pourquoi" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
          <div className="lg:sticky lg:top-28 self-start">
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-azure">
                Pourquoi Infonexus
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 font-display font-bold tracking-tight text-ink text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08]">
                La confiance se construit sur des gestes simples.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600">
                Nous ne vendons pas de la peur. Nous offrons un partenaire fiable qui prend en
                charge la sécurité de vos systèmes pour que vous puissiez vous consacrer à
                l'essentiel : votre métier et vos patients.
              </p>
            </Reveal>
          </div>

          <div className="space-y-2">
            {REASONS.map((r, i) => (
              <motion.div
                key={r.num}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative grid grid-cols-[auto_1fr] gap-6 border-t border-slate-200 py-8 hover:border-azure/40 transition-colors duration-300"
                data-testid={`reason-${r.num}`}
              >
                <span className="font-display text-4xl sm:text-5xl font-extrabold text-slate-200 group-hover:text-azure/30 transition-colors duration-500 leading-none">
                  {r.num}
                </span>
                <div className="pt-1">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ink group-hover:text-navy transition-colors">
                    {r.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600 max-w-lg">
                    {r.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
