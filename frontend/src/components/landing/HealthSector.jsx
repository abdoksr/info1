import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";
import { Quote, Heart, Clock, Lock } from "lucide-react";
import { IMAGES, MARQUEE_ITEMS } from "@/lib/siteData";
import { Reveal } from "./Reveal";

const POINTS = [
  { icon: Heart, title: "Continuité des soins", body: "Vos outils restent disponibles, jour après jour, sans interruption qui perturbe vos consultations." },
  { icon: Lock, title: "Confidentialité des dossiers", body: "Les données de vos patients sont protégées avec le plus grand soin, en toute discrétion." },
  { icon: Clock, title: "Disponibilité permanente", body: "Une veille continue de vos systèmes pour que rien ne s'arrête au mauvais moment." },
];

export default function HealthSector() {
  return (
    <section id="sante" className="relative py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-black/5 shadow-[0_40px_80px_-35px_rgba(11,61,143,0.5)]">
              <img
                src={IMAGES.doctor}
                alt="Professionnel de santé rassurant un patient"
                className="h-[420px] sm:h-[520px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/30 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-2 sm:right-6 max-w-[300px] rounded-2xl bg-white p-6 shadow-[0_25px_50px_-20px_rgba(11,61,143,0.4)] border border-slate-100" data-testid="health-testimonial">
              <Quote className="h-7 w-7 text-azure/40" />
              <p className="mt-3 text-[0.95rem] leading-relaxed text-slate-700 italic">
                « Je ne pense plus jamais à l'informatique. Je sais qu'ils veillent, et ça change
                tout dans mon quotidien. »
              </p>
              <div className="mt-4 text-sm">
                <div className="font-semibold text-navy">Dr. praticien</div>
                <div className="text-slate-400">Cabinet médical, Marrakech</div>
              </div>
            </div>
          </motion.div>

          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-azure">
                Secteur santé
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 font-display font-bold tracking-tight text-ink text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08]">
                Pensé pour le quotidien des cliniques et cabinets.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 text-base leading-relaxed text-slate-600 max-w-lg">
                Les établissements de santé ont des exigences particulières. Nous les avons faites
                nôtres, avec une approche calme et attentive, adaptée à la réalité du terrain.
              </p>
            </Reveal>

            <div className="mt-8 space-y-5">
              {POINTS.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex items-start gap-4"
                  data-testid={`health-point-${i}`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-azure/10">
                    <p.icon className="h-5 w-5 text-azure" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{p.title}</h3>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-slate-600 max-w-md">
                      {p.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 md:mt-28 border-y border-slate-200 py-6">
        <Marquee gradient={false} speed={28} autoFill>
          {MARQUEE_ITEMS.map((item) => (
            <div key={item} className="flex items-center" data-testid="marquee-item">
              <span className="mx-8 font-display text-2xl sm:text-3xl font-semibold text-slate-300">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-azure/50" />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
