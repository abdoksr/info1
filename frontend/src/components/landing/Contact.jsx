import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Phone, Mail, MapPin, ArrowRight, Loader2, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL_DISPLAY, WHATSAPP_URL } from "@/lib/siteData";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";

const emptyForm = { nom: "", etablissement: "", specialite: "", sujet: "", telephone: "", message: "", website: "" };
const offlinePreview = window.location.protocol === "file:" ||
  document.querySelector('meta[name="offline-preview"]') !== null;

export default function Contact({ request }) {
  const { t } = useI18n();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!request) return;
    setForm(previous => ({ ...previous, ...request }));
    setFeedback("");
  }, [request]);

  const update = (k) => (e) => {
    const value = e.target.value;
    setFeedback("");
    setForm((previous) => ({ ...previous, [k]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (loading || offlinePreview) return;
    const phone = form.telephone.replace(/[\s().-]/gu, "");
    if (!form.nom.trim() || !/^\+?[0-9٠-٩۰-۹]{7,15}$/.test(phone)) {
      setFeedback("validationError");
      return;
    }
    setFeedback("");
    setLoading(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        signal: controller.signal,
        redirect: "error",
      });
      if (!response.ok || (await response.json()).status !== "success") {
        throw new Error("Contact request was not confirmed");
      }
      setFeedback("success");
      toast.success(t.contact.success);
      setForm(emptyForm);
    } catch {
      setFeedback("error");
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-14 md:py-20 border-t border-slate-200 bg-[#F7FAFD]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-y-7 lg:gap-x-16 items-start">
          <div>
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-azure">
                {t.contact.label}
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 font-display font-bold tracking-tight text-ink text-3xl sm:text-4xl xl:text-[2.75rem] xl:leading-[1.14]">
                {t.contact.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 text-base leading-relaxed text-slate-600 max-w-md">
                {t.contact.paragraph}
              </p>
            </Reveal>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 max-w-md">{t.contact.audience}</p>
          </div>
          <div className="space-y-3 lg:col-start-1 lg:row-start-2">
            <a
              href={`tel:${PHONE_TEL}`}
              data-testid="contact-phone-block"
              className="group flex items-center gap-3 sm:gap-4 rounded-2xl bg-navy p-4 sm:p-5 text-white shadow-[0_20px_45px_-25px_rgba(1,13,31,0.7)] hover:-translate-y-0.5 transition-transform duration-300"
            >
              <div className="shrink-0 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-white/10">
                <Phone className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <div className="flex-1">
                <div className="text-xs text-blue-200">{t.contact.callDirect}</div>
                <div dir="ltr" className="font-display text-base sm:text-lg font-bold w-fit">{PHONE_DISPLAY}</div>
              </div>
              <ArrowRight className="h-5 w-5 opacity-60 group-hover:translate-x-1 group-hover:opacity-100 transition-all rtl:rotate-180" />
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-whatsapp-block"
              className="flex items-center gap-3 sm:gap-4 rounded-2xl border border-slate-200 p-4 sm:p-5 hover:border-azure/40 transition-colors duration-300"
            >
              <div className="shrink-0 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-azure/10">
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
              className="flex items-center gap-3 sm:gap-4 rounded-2xl border border-slate-200 p-4 sm:p-5 hover:border-azure/40 transition-colors duration-300"
            >
              <div className="shrink-0 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-azure/10">
                <Mail className="h-5 w-5 text-azure" strokeWidth={2.2} />
              </div>
              <div>
                <div className="text-xs text-slate-400">{t.contact.writeUs}</div>
                <div className="break-all font-semibold text-navy" dir="ltr">{EMAIL_DISPLAY}</div>
              </div>
            </a>

            <div className="flex items-center gap-3 sm:gap-4 rounded-2xl border border-slate-200 p-4 sm:p-5">
              <div className="shrink-0 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-azure/10">
                <MapPin className="h-5 w-5 text-azure" strokeWidth={2.2} />
              </div>
              <div>
                <div className="text-xs text-slate-400">{t.contact.zoneLabel}</div>
                <div className="font-semibold text-navy">{t.common.zone}</div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="row-start-2 lg:row-start-1 lg:row-span-2 lg:col-start-2 rounded-3xl bg-white border border-slate-200 p-5 sm:p-9 shadow-[0_40px_80px_-45px_rgba(1,13,31,0.35)]"
          >
            <h3 className="text-xl text-navy font-bold mb-3">{t.contact.request}</h3>
            <form onSubmit={submit} className="space-y-5" data-testid="contact-form" aria-busy={loading}>
              {offlinePreview && (
                <p className="rounded-lg px-3 py-2.5 bg-blue-50 text-blue-900 text-sm" role="note">{t.contact.preview}</p>
              )}
              <input aria-hidden="true" className="hidden" tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={update("website")} />
              <p id="contact-privacy" className="text-sm leading-relaxed text-slate-600">{t.contact.privacy}</p>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="nom" className="text-sm font-medium text-slate-700">{t.contact.fields.nom} *</Label>
                  <Input
                    id="nom" name="nom" disabled={loading} autoComplete="name" required maxLength={120}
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
                    id="etablissement" name="etablissement" disabled={loading} autoComplete="organization" maxLength={160}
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
                  id="telephone" name="telephone" disabled={loading} type="tel" autoComplete="tel" required maxLength={40}
                  data-testid="contact-input-telephone"
                  value={form.telephone}
                  onChange={update("telephone")}
                  placeholder={t.contact.placeholders.telephone}
                  dir="ltr"
                  className="h-12 rounded-xl border-slate-200 bg-slate-50/50 focus-visible:ring-azure focus-visible:border-azure"
                />
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-5">
                {["specialite", "sujet"].map(key => (
                  <div className="space-y-2 min-w-0" key={key}>
                    <Label htmlFor={key} className="text-sm font-medium text-slate-700">{t.contact.fields[key]}</Label>
                    <select id={key} name={key} value={form[key]} onChange={update(key)} disabled={loading}
                      data-testid={`contact-input-${key}`}
                      className="block w-full h-12 px-2 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-700">
                      {Object.entries(t.contact.options[key]).map(([code, label]) => (
                        <option key={code} value={code}>{label}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
              {form.sujet === "presentation" && <p className="text-sm text-slate-600">{t.application.explanation}</p>}
              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium text-slate-700">{t.contact.fields.message}</Label>
                <Textarea
                  id="message" name="message" disabled={loading} maxLength={3000} aria-describedby="contact-privacy"
                  data-testid="contact-input-message"
                  value={form.message}
                  onChange={update("message")}
                  placeholder={t.contact.placeholders.message}
                  className="min-h-[102px] rounded-xl border-slate-200 bg-slate-50/50 focus-visible:ring-azure focus-visible:border-azure resize-none"
                />
              </div>

              <button
                type="submit"
                data-testid="contact-submit-button"
                disabled={loading || offlinePreview}
                className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-azure px-4 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(15,129,253,0.6)] hover:bg-navy disabled:opacity-60 disabled:cursor-not-allowed transition-[transform,background-color] duration-300 hover:-translate-y-0.5"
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
              {!offlinePreview && (
                <p role="status" aria-live="polite" className={`text-sm leading-relaxed text-center ${feedback === "error" || feedback === "validationError" ? "text-red-700" : "text-navy"}`}>
                  {feedback && t.contact[feedback]}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
