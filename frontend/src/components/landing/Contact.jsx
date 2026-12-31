import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Phone, Mail, ArrowRight, Loader2, MessageCircle, ChevronDown, LockKeyhole, ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL_DISPLAY, WHATSAPP_URL } from "@/lib/siteData";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { PrivacyButton } from "./Confidentiality";

const emptyForm = { nom: "", etablissement: "", specialite: "", sujet: "", telephone: "", message: "", website: "" };
const MAX_MESSAGE = 3000;
const offlinePreview = window.location.protocol === "file:" ||
  document.querySelector('meta[name="offline-preview"]') !== null;

const fieldStyle = "h-11 rounded-lg border-slate-300 bg-white shadow-none focus-visible:ring-azure focus-visible:border-azure";
const labelStyle = "block text-sm font-semibold leading-5 text-slate-800";

const guidance = {
  fr: {
    summary: "Résumé joint à votre demande",
    remove: "Retirer le résumé",
    capacity: "Caractères disponibles pour votre message",
    tooLong: "Le résumé et le message dépassent 3 000 caractères. Raccourcissez le message ou retirez le résumé.",
    questions: [
      {
        question: "Comment se déroule le premier échange ?",
        answer: "Avant l’appel, notez vos outils et la tâche qui vous ralentit. Pendant l’échange, décrivez un exemple fictif. Nous précisons ensemble le résultat attendu, sans consulter de dossier patient.",
      },
      {
        question: "Comment obtenir un devis pour mon cabinet ?",
        answer: "Pour le conseil et le classement, indiquez vos outils, le nombre de postes et le volume approximatif de documents. Ces éléments nous aident à préciser la mission, ce que vous recevrez, le délai et le prix.",
      },
      {
        question: "La formation et l’assistance sont-elles incluses ?",
        answer: "L’offre envisagée pour la licence locale de gynécologie inclut l’installation et la formation initiale sur deux postes au maximum, sous réserve de validation technique. Le matériel est exclu. L’assistance reste facultative. Sa durée et les moyens de contact sont à convenir avant de vous engager.",
      },
      {
        question: "Puis-je déjà utiliser le logiciel ou le stockage cloud ?",
        answer: "INFONEXUS MEDICAL est en développement. Vous pouvez demander une présentation guidée sur un dossier fictif. L’hébergement cloud reste à l’étude. Nous pouvons déjà évaluer vos besoins de stockage.",
      },
    ],
  },
  ar: {
    summary: "الملخّص المرفق بطلبكم",
    remove: "حذف الملخّص",
    capacity: "عدد الأحرف المتبقية لرسالتكم",
    tooLong: "يتجاوز مجموع أحرف الرسالة والملخّص 3000 حرف. اختصروا الرسالة أو احذفوا الملخّص.",
    questions: [
      {
        question: "كيف يجري الاتصال الأول؟",
        answer: "قبل المكالمة، دوّنوا الأدوات التي تستخدمونها والمهمة التي تستغرق وقتاً. أثناء النقاش، صفوا لنا مثالاً افتراضياً لنحدّد معاً النتيجة المطلوبة دون الاطلاع على ملفات المرضى.",
      },
      {
        question: "كيف أحصل على عرض سعر لعيادتي؟",
        answer: "لطلب الاستشارة أو تنظيم الملفات، حدّدوا الأدوات المستخدمة وعدد محطات العمل والحجم التقريبي للوثائق. تساعدنا هذه المعلومات على تحديد نطاق الخدمة وما ستتسلّمونه ومدة الإنجاز والتكلفة.",
      },
      {
        question: "هل يشمل العرض التكوين والدعم؟",
        answer: "يشمل العرض المبدئي للرخصة المحلية لبرنامج طب النساء التثبيت والتكوين الأولي على جهازين كحد أقصى بعد التحقق من المتطلبات التقنية. لا يشمل السعر الأجهزة. الدعم اختياري ونتفق مسبقاً على مدته ووسائل التواصل.",
      },
      {
        question: "هل يمكنني استخدام البرنامج أو التخزين السحابي حالياً؟",
        answer: "برنامج إنفونكسوس ميديكال قيد التطوير. يمكنكم طلب عرض توضيحي باستخدام ملف افتراضي. ما زالت الاستضافة السحابية قيد الدراسة، ويمكننا حالياً تقييم احتياجاتكم من مساحة التخزين.",
      },
    ],
  },
};

export default function Contact({ request }) {
  const { t, lang } = useI18n();
  const copy = guidance[lang];
  const [form, setForm] = useState(emptyForm);
  const [brief, setBrief] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!request) return;
    const { specialite = "", sujet = "", brief = "" } = request;
    setForm(previous => ({ ...previous, specialite, sujet }));
    setBrief(brief);
    setFeedback("");
  }, [request]);

  const summary = (typeof brief === "string" ? brief : brief?.[lang] || "").trim();
  const prefix = summary ? summary + "\n\n" : "";
  const messageLimit = Math.max(0, MAX_MESSAGE - prefix.length);
  // Ne jamais tronquer une saisie si un nouveau résumé ou un changement de langue la rend trop longue.
  const overLimit = prefix.length + form.message.length > MAX_MESSAGE;

  function removeBrief() {
    setBrief("");
    setFeedback("");
    document.getElementById("message")?.focus({ preventScroll: true });
  }

  const update = (k) => (e) => {
    const value = e.target.value;
    setFeedback("");
    if (k === "specialite" || k === "sujet") setBrief("");
    setForm((previous) => ({ ...previous, [k]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (loading || offlinePreview || overLimit) return;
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
        body: JSON.stringify({ ...form, message: prefix + form.message }),
        signal: controller.signal,
        redirect: "error",
      });
      if (!response.ok || (await response.json()).status !== "success") {
        throw new Error("Contact request was not confirmed");
      }
      setFeedback("success");
      toast.success(t.contact.success);
      setForm(emptyForm);
      setBrief("");
    } catch {
      setFeedback("error");
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  };

  const c = t.contact;
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative border-t border-slate-200 bg-[#F6F9FD] py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-y-7 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-14 xl:gap-x-20">
        <div className="min-w-0">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.17em] text-azure">{c.label}</span>
            <h2 id="contact-heading" className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl xl:text-[2.65rem] xl:leading-[1.15]">
              {c.heading}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">{c.paragraph}</p>
          </Reveal>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold text-navy">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-testid="contact-whatsapp-block"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-white transition-colors hover:bg-azure">
              <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              {c.whatsappSub}
              <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-200 rtl:-scale-x-100" aria-hidden="true" />
            </a>
            <a href={`tel:${PHONE_TEL}`} data-testid="contact-phone-block"
              className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-azure">
              <Phone className="h-4 w-4 shrink-0 text-azure" aria-hidden="true" />
              <span className="sr-only">{c.callDirect} </span>
              <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
            </a>
            <a href={`mailto:${EMAIL_DISPLAY}`} data-testid="contact-email-block"
              className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-azure">
              <Mail className="h-4 w-4 shrink-0 text-azure" aria-hidden="true" />
              <span className="sr-only">{c.writeUs} </span>
              <bdi dir="ltr">{EMAIL_DISPLAY}</bdi>
            </a>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.audience}</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_15px_50px_-30px_rgba(1,13,31,0.2)] sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1 xl:p-8"
        >
          <h3 id="request-heading" className="mb-5 text-xl font-bold tracking-tight text-navy sm:text-2xl">{c.request}</h3>
          <form onSubmit={submit} className="grid grid-cols-1 gap-4" data-testid="contact-form"
            aria-busy={loading} aria-labelledby="request-heading" aria-describedby="contact-privacy">
            {offlinePreview && (
              <p className="rounded-lg bg-blue-50 px-3 py-2.5 text-sm text-blue-900" role="note">{c.preview}</p>
            )}
            <input aria-hidden="true" className="hidden" tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={update("website")} />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="nom" className={labelStyle}>{c.fields.nom} *</Label>
                <Input
                  id="nom" name="nom" disabled={loading} autoComplete="name" required maxLength={120}
                  data-testid="contact-input-nom" value={form.nom} onChange={update("nom")}
                  placeholder={c.placeholders.nom} className={fieldStyle}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="telephone" className={labelStyle}>{c.fields.telephone} *</Label>
                <Input
                  id="telephone" name="telephone" disabled={loading} type="tel" autoComplete="tel" required maxLength={40}
                  data-testid="contact-input-telephone" value={form.telephone} onChange={update("telephone")}
                  placeholder={c.placeholders.telephone} dir="ltr" className={fieldStyle}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="etablissement" className={labelStyle}>
                {c.fields.etablissement} <span className="text-xs font-normal text-slate-500">({c.optional})</span>
              </Label>
              <Input
                id="etablissement" name="etablissement" disabled={loading} autoComplete="organization" maxLength={160}
                data-testid="contact-input-etablissement" value={form.etablissement} onChange={update("etablissement")}
                placeholder={c.placeholders.etablissement} className={fieldStyle}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {["specialite", "sujet"].map(key => (
                <div className="min-w-0 space-y-1.5" key={key}>
                  <Label htmlFor={key} className={labelStyle}>{c.fields[key]}</Label>
                  <div className="relative">
                    <select id={key} name={key} value={form[key]} onChange={update(key)} disabled={loading}
                      data-testid={`contact-input-${key}`}
                      className={`${fieldStyle} block w-full appearance-none border pe-8 ps-3 text-base text-slate-700 disabled:opacity-50 md:text-sm`}>
                      {Object.entries(c.options[key]).map(([code, label]) => (
                        <option key={code} value={code}>{label}</option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute end-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                  </div>
                </div>
              ))}
            </div>
            {form.sujet === "presentation" && <p className="text-sm leading-relaxed text-slate-600">{t.application.explanation}</p>}
            {summary && (
              <div data-testid="contact-brief" className="min-w-0 rounded-xl bg-blue-50 px-4 pt-3 pb-1 text-sm leading-relaxed text-slate-700">
                <h4 className="font-bold text-navy">{copy.summary}</h4>
                <p dir="auto" className="mt-1 whitespace-pre-line [overflow-wrap:anywhere]">{summary}</p>
                <button type="button" disabled={loading} onClick={removeBrief} data-testid="contact-remove-brief"
                  className="min-h-10 text-start text-xs font-bold text-azure underline underline-offset-4 hover:text-navy disabled:opacity-50">
                  {copy.remove}
                </button>
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="message" className={labelStyle}>{c.fields.message}</Label>
              <Textarea
                id="message" name="message" disabled={loading} maxLength={messageLimit} aria-invalid={overLimit}
                aria-describedby={summary ? "contact-privacy contact-message-capacity" : "contact-privacy"}
                data-testid="contact-input-message" value={form.message} onChange={update("message")}
                placeholder={c.placeholders.message} className={`${fieldStyle} min-h-[88px] resize-y`}
              />
              {summary && (
                <p id="contact-message-capacity" data-testid="contact-message-capacity"
                  role={overLimit ? "alert" : undefined}
                  className={overLimit ? "text-sm font-semibold text-red-700" : "text-xs text-slate-600"}>
                  {overLimit ? copy.tooLong : <>{copy.capacity} · <bdi>{messageLimit - form.message.length}</bdi></>}
                </p>
              )}
            </div>
            <div className="flex gap-2 text-[0.8125rem] leading-relaxed text-slate-600">
              <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-azure" aria-hidden="true" />
              <div>
                <p id="contact-privacy">{c.privacy}</p>
                <PrivacyButton location="contact" className="min-h-9 text-start font-semibold text-azure underline underline-offset-4 hover:text-navy" />
              </div>
            </div>
            <button
              type="submit" data-testid="contact-submit-button" disabled={loading || offlinePreview || overLimit}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-azure px-4 py-3 text-sm font-semibold text-white transition-colors enabled:hover:bg-navy disabled:cursor-not-allowed disabled:bg-slate-500"
            >
              {loading ? (
                <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />{c.submitting}</>
              ) : (
                <>{c.submit}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></>
              )}
            </button>
            {!offlinePreview && (
              <p role="status" aria-live="polite" className={`text-center text-sm leading-relaxed empty:-mt-4 ${feedback === "error" || feedback === "validationError" ? "text-red-700" : "text-navy"}`}>
                {feedback && c[feedback]}
              </p>
            )}
          </form>
        </motion.div>

        <div className="min-w-0 self-start lg:col-start-1 lg:row-start-2">
          <h3 className="mb-3 text-xl font-bold tracking-tight text-navy">{c.faqTitle}</h3>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {copy.questions.map(({ question, answer }, index) => (
              <details key={index} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold leading-relaxed text-navy hover:text-azure [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown className="h-4 w-4 shrink-0 text-azure transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-4 pe-5 text-sm leading-relaxed text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
