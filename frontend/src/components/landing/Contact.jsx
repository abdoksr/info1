import { useEffect, useState } from "react";
import { Phone, Mail, ArrowRight, Loader2, MessageCircle, ChevronDown, LockKeyhole, ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL_DISPLAY, WHATSAPP_URL } from "@/lib/siteData";
import { useI18n } from "@/lib/i18n";
import { PrivacyButton } from "./Confidentiality";

const emptyForm = { nom: "", etablissement: "", specialite: "", sujet: "", telephone: "", message: "", langue: "", website: "" };
const offlinePreview = window.location.protocol === "file:" ||
  document.querySelector('meta[name="offline-preview"]') !== null;

const fieldStyle = "h-11 scroll-mt-32 aria-[invalid=true]:border-red-700 rounded-lg border-slate-300 bg-white shadow-none focus-visible:ring-azure focus-visible:border-azure";
const labelStyle = "block text-sm font-semibold leading-5 text-slate-800";

const guidance = {
  fr: {
    required: "Seuls votre nom et votre téléphone professionnel sont obligatoires.",
    nom: "Indiquez votre nom.",
    telephone: "Entrez un numéro professionnel de 7 à 15 chiffres.",
    clear: "Effacer mes réponses",
    message: { "": "Sans préférence", matin: "Matin", "apres-midi": "Après-midi" },
    langue: { "": "Sans préférence", fr: "Français", ar: "Arabe" },
    questions: [
      {
        question: "Faut-il changer nos outils pour commencer ?",
        answer: "Vous pouvez commencer avec vos outils actuels. Nous examinons d’abord comment votre équipe les utilise. Si une adaptation paraît utile, nous en vérifions la faisabilité avec vous.",
      },
      {
        question: "Comment préparer le premier échange ?",
        answer: "Choisissez une tâche qui prend du temps, par exemple retrouver un compte rendu. Notez qui intervient et à quel moment. Un exemple fictif suffit, sans aucun dossier patient.",
      },
      {
        question: "L’équipe d’accueil peut-elle participer ?",
        answer: "Oui. Une personne de l’accueil peut décrire le parcours d’un document, du premier contact à la consultation. Le praticien peut alors préciser les informations dont il a besoin.",
      },
      {
        question: "Comment se passe le rappel ?",
        answer: "Choisissez le français ou l’arabe et le moment qui vous convient le mieux. Nous tenons compte de votre préférence pour vous joindre. Le formulaire ne réserve pas d’heure précise.",
      },
    ],
  },
  ar: {
    required: "يكفي إدخال اسمكم ورقم هاتفكم المهني. باقي الحقول اختيارية.",
    nom: "أدخلوا اسمكم.",
    telephone: "أدخلوا رقم هاتف العمل من 7 إلى 15 رقماً.",
    clear: "مسح الإجابات",
    message: { "": "دون تفضيل", matin: "صباحاً", "apres-midi": "بعد الظهر" },
    langue: { "": "دون تفضيل", fr: "الفرنسية", ar: "العربية" },
    questions: [
      {
        question: "هل نحتاج إلى تغيير أدواتنا قبل البدء؟",
        answer: "يمكنكم البدء بالأدوات التي تستخدمونها حالياً. نتعرّف أولاً على طريقة استعمال الفريق لها. وإذا كان من المفيد إدخال تعديل، نتحقّق معكم من إمكانية تنفيذه.",
      },
      {
        question: "كيف نستعد للمكالمة الأولى؟",
        answer: "اختاروا مهمة تستغرق وقتاً، مثل البحث عن تقرير. دوّنوا من يشارك فيها وفي أي مرحلة. يكفي مثال افتراضي دون أي ملف لمريض.",
      },
      {
        question: "هل يمكن لفريق الاستقبال المشاركة؟",
        answer: "نعم. يمكن لأحد أفراد فريق الاستقبال شرح مسار وثيقة من أول تواصل إلى غاية الفحص، ثم يحدّد الطبيب المعلومات التي يحتاج إليها.",
      },
      {
        question: "كيف يتم الاتصال بنا؟",
        answer: "اختاروا العربية أو الفرنسية والوقت الأنسب لكم. نراعي اختياركم عند الاتصال بكم، دون حجز موعد محدّد عبر الاستمارة.",
      },
    ],
  },
};

export default function Contact({ request }) {
  const { t, lang } = useI18n();
  const copy = guidance[lang];
  const [form, setForm] = useState(emptyForm);
  const [invalid, setInvalid] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!request) return;
    const { specialite = "", sujet = "" } = request;
    setForm(previous => ({ ...previous, specialite, sujet }));
    setInvalid("");
    setFeedback("");
  }, [request]);

  function clearForm() {
    setForm(emptyForm);
    setFeedback("");
    setInvalid("");
    document.getElementById("nom")?.focus();
  }

  const update = (k) => (e) => {
    const value = e.target.value;
    setFeedback("");
    if (invalid === k) setInvalid("");
    setForm(previous => ({ ...previous, [k]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (loading || offlinePreview) return;
    const phone = form.telephone.replace(/[\s().-]/gu, "");
    if (!form.nom.trim() || !/^\+?[0-9٠-٩۰-۹]{7,15}$/.test(phone)) {
      const field = !form.nom.trim() ? "nom" : "telephone";
      setInvalid(field);
      requestAnimationFrame(() => document.getElementById(field)?.focus());
      setFeedback("");
      return;
    }
    setFeedback("");
    setInvalid("");
    setLoading(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        referrerPolicy: "no-referrer",
        signal: controller.signal,
        redirect: "error",
      });
      if (!response.ok || (await response.json()).status !== "success") {
        throw new Error("Contact request was not confirmed");
      }
      setFeedback("success");
      setForm(emptyForm);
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
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.17em] text-azure">{c.label}</span>
            <h2 id="contact-heading" className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl xl:text-[2.65rem] xl:leading-[1.15]">
              {c.heading}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">{c.paragraph}</p>
          </div>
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

        <div
          className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_15px_50px_-30px_rgba(1,13,31,0.2)] sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1 xl:p-8"
        >
          <h3 id="request-heading" className="mb-1 text-xl font-bold tracking-tight text-navy sm:text-2xl">{c.request}</h3>
          <p id="request-requirements" className="mb-5 text-sm leading-relaxed text-slate-600">{copy.required}</p>
          <form onSubmit={submit} noValidate className="grid grid-cols-1 gap-4" data-testid="contact-form"
            aria-busy={loading} aria-labelledby="request-heading" aria-describedby="request-requirements contact-privacy">
            {offlinePreview && (
              <p className="rounded-lg bg-blue-50 px-3 py-2.5 text-sm text-blue-900" role="note">{c.preview}</p>
            )}
            <input aria-hidden="true" className="hidden" tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={update("website")} />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="nom" className={labelStyle}>{c.fields.nom} *</Label>
                <Input
                  id="nom" name="nom" disabled={loading} autoComplete="name" dir="auto" required maxLength={120}
                  aria-invalid={invalid === "nom"} aria-describedby={invalid === "nom" ? "nom-error" : undefined}
                  data-testid="contact-input-nom" value={form.nom} onChange={update("nom")}
                  placeholder={c.placeholders.nom} className={fieldStyle}
                />
                {invalid === "nom" && <p id="nom-error" role="alert" className="text-sm text-red-700">{copy.nom}</p>}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="telephone" className={labelStyle}>{c.fields.telephone} *</Label>
                <Input
                  id="telephone" name="telephone" disabled={loading} type="tel" autoComplete="tel" required maxLength={40}
                  aria-invalid={invalid === "telephone"} aria-describedby={invalid === "telephone" ? "telephone-error" : undefined}
                  data-testid="contact-input-telephone" value={form.telephone} onChange={update("telephone")}
                  placeholder={c.placeholders.telephone} dir="ltr" className={fieldStyle}
                />
                {invalid === "telephone" && <p id="telephone-error" role="alert" className="text-sm text-red-700">{copy.telephone}</p>}
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="etablissement" className={labelStyle}>
                {c.fields.etablissement} <span className="text-xs font-normal text-slate-500">({c.optional})</span>
              </Label>
              <Input
                id="etablissement" name="etablissement" disabled={loading} autoComplete="organization" dir="auto" maxLength={160}
                data-testid="contact-input-etablissement" value={form.etablissement} onChange={update("etablissement")}
                placeholder={c.placeholders.etablissement} className={fieldStyle}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {["specialite", "sujet", "message", "langue"].map(key => (
                <div className="min-w-0 space-y-1.5" key={key}>
                  <Label htmlFor={key} className={labelStyle}>{c.fields[key]}</Label>
                  <div className="relative">
                    <select id={key} name={key} value={form[key]} onChange={update(key)} disabled={loading}
                      data-testid={`contact-input-${key}`}
                      className={`${fieldStyle} block w-full appearance-none border pe-8 ps-3 text-base text-slate-700 disabled:opacity-50 md:text-sm`}>
                      {Object.entries(c.options[key] || copy[key]).map(([code, label]) => (
                        <option key={code} value={code}>{label}</option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute end-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2 text-[0.8125rem] leading-relaxed text-slate-600">
              <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-azure" aria-hidden="true" />
              <div>
                <p id="contact-privacy">{c.privacy}</p>
                <PrivacyButton location="contact" className="min-h-9 text-start font-semibold text-azure underline underline-offset-4 hover:text-navy" />
              </div>
            </div>
            <button
              type="submit" data-testid="contact-submit-button" disabled={loading || offlinePreview}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-azure px-4 py-3 text-sm font-semibold text-white transition-colors enabled:hover:bg-navy disabled:cursor-not-allowed disabled:bg-slate-500"
            >
              {loading ? (
                <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />{c.submitting}</>
              ) : (
                <>{c.submit}<ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /></>
              )}
            </button>
            <div role="status" aria-atomic="true" data-testid="contact-status"
              className="text-center text-sm leading-relaxed empty:-mt-4">
              {feedback === "success" && <p className="rounded-lg bg-emerald-50 p-3 font-semibold text-emerald-900">{c.success}</p>}
              {feedback === "error" && (
                <p className="rounded-lg bg-red-50 px-3 pt-3 text-red-900">
                  {c.error}
                  <a className="flex min-h-11 items-center justify-center gap-2 font-semibold underline underline-offset-4" href={`tel:${PHONE_TEL}`}>
                    <Phone aria-hidden="true" className="h-4 w-4" />
                    <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
                  </a>
                </p>
              )}
            </div>
            {Object.values(form).some(Boolean) && (
              <button type="button" disabled={loading} onClick={clearForm} data-testid="contact-clear"
                className="min-h-11 justify-self-center text-sm font-semibold text-slate-600 underline underline-offset-4 hover:text-navy">
                {copy.clear}
              </button>
            )}
          </form>
        </div>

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
