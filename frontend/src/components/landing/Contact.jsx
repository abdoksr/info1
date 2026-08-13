import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { Phone, Mail, MapPin, ArrowRight, Loader2, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL_DISPLAY, WHATSAPP_URL } from "@/lib/siteData";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact({ selectedPackIndex }) {
  const { t } = useI18n();
  const [form, setForm] = useState({ nom: "", etablissement: "", telephone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const selectedPackName =
    selectedPackIndex === "diagnostic"
      ? t.audit.interest
      : typeof selectedPackIndex === "number"
      ? t.solutions.packs[selectedPackIndex]?.name || ""
      : "";

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.nom.trim() || !form.telephone.trim()) {
      toast.error(t.contact.validationError);
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, { ...form, pack: selectedPackName });
      toast.success(t.contact.success);
      setForm({ nom: "", etablissement: "", telephone: "", message: "" });
    } catch (err) {
      toast.error(t.contact.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16">
          <div>
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-azure">
                {t.contact.label}
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 font-display font-bold tracking-tight text-ink text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08]">
                {t.contact.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 text-base leading-relaxed text-slate-600 max-w-md">
                {t.contact.paragraph}
              </p>
            </Reveal>

            <div className="mt-10 space-y-4">
              <a
                href={`tel:${PHONE_TEL}`}
                data-testid="contact-phone-block"
                className="group flex items-center gap-4 rounded-2xl bg-navy p-5 text-white shadow-[0_20px_45px_-25px_rgba(1,13,31,0.7)] hover:-translate-y-0.5 transition-transform duration-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                  <Phone className="h-5 w-5" strokeWidth={2.2} />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-blue-200">{t.contact.callDirect}</div>
                  <div dir="ltr" className="font-display text-lg font-bold">{PHONE_DISPLAY}</div>
                </div>
                <ArrowRight className="h-5 w-5 opacity-60 group-hover:translate-x-1 group-hover:opacity-100 transition-all rtl:rotate-180" />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-whatsapp-block"
                className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 hover:border-azure/40 transition-colors duration-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-azure/10">
                  <MessageCircle className="h-5 w-5 text-azure" strokeWidth={2.2} />
                </div>
                <div>
                  <div className="text-xs text-slate-400">{t.contact.whatsappSub}</div>
                  <div className="font-semibold text-navy" dir="ltr">{PHONE_DISPLAY}</div>
                </div>
              </a>

              <a
                href={`mailto:${EMAIL_DISPLAY}`}
                data-testid="contact-email-block"
                className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 hover:border-azure/40 transition-colors duration-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-azure/10">
                  <Mail className="h-5 w-5 text-azure" strokeWidth={2.2} />
                </div>
                <div>
                  <div className="text-xs text-slate-400">{t.contact.writeUs}</div>
                  <div className="font-semibold text-navy">{EMAIL_DISPLAY}</div>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-azure/10">
                  <MapPin className="h-5 w-5 text-azure" strokeWidth={2.2} />
                </div>
                <div>
                  <div className="text-xs text-slate-400">{t.contact.zoneLabel}</div>
                  <div className="font-semibold text-navy">{t.common.zone}</div>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 shadow-[0_40px_80px_-45px_rgba(1,13,31,0.35)]"
          >
            {selectedPackName && (
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-azure/10 px-4 py-1.5 text-sm font-medium text-navy" data-testid="selected-pack-badge">
                {t.contact.interest} {selectedPackName}
              </div>
            )}
            <form onSubmit={submit} className="space-y-5" data-testid="contact-form">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="nom" className="text-sm font-medium text-slate-700">{t.contact.fields.nom} *</Label>
                  <Input
                    id="nom"
                    data-testid="contact-input-nom"
                    value={form.nom}
                    onChange={update("nom")}
                    placeholder={t.contact.placeholders.nom}
                    className="h-12 rounded-xl border-slate-200 bg-slate-50/50 focus-visible:ring-azure focus-visible:border-azure"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="etablissement" className="text-sm font-medium text-slate-700">{t.contact.fields.etablissement}</Label>
                  <Input
                    id="etablissement"
                    data-testid="contact-input-etablissement"
                    value={form.etablissement}
                    onChange={update("etablissement")}
                    placeholder={t.contact.placeholders.etablissement}
                    className="h-12 rounded-xl border-slate-200 bg-slate-50/50 focus-visible:ring-azure focus-visible:border-azure"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="telephone" className="text-sm font-medium text-slate-700">{t.contact.fields.telephone} *</Label>
                <Input
                  id="telephone"
                  data-testid="contact-input-telephone"
                  value={form.telephone}
                  onChange={update("telephone")}
                  placeholder={t.contact.placeholders.telephone}
                  dir="ltr"
                  className="h-12 rounded-xl border-slate-200 bg-slate-50/50 focus-visible:ring-azure focus-visible:border-azure"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium text-slate-700">{t.contact.fields.message}</Label>
                <Textarea
                  id="message"
                  data-testid="contact-input-message"
                  value={form.message}
                  onChange={update("message")}
                  placeholder={t.contact.placeholders.message}
                  className="min-h-[130px] rounded-xl border-slate-200 bg-slate-50/50 focus-visible:ring-azure focus-visible:border-azure resize-none"
                />
              </div>

              <button
                type="submit"
                data-testid="contact-submit-button"
                disabled={loading}
                className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-azure px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(15,129,253,0.6)] hover:bg-navy disabled:opacity-60 disabled:cursor-not-allowed transition-[transform,background-color] duration-300 hover:-translate-y-0.5"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> {t.contact.submitting}
                  </>
                ) : (
                  <>
                    {t.contact.submit}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300 rtl:rotate-180" />
                  </>
                )}
              </button>
              <p className="text-xs text-slate-500 text-center">
                {t.contact.privacy}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
