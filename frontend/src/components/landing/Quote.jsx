import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Printer, MessageCircle } from "lucide-react";
import { useI18n, translations } from "@/lib/i18n";
import { WHATSAPP_URL } from "@/lib/siteData";
import { estimate, rates } from "@/lib/budget.mjs";

const copy = {
  fr: {
    label: "Tarifs et devis", title: "Quel budget prévoir ?",
    intro: "Choisissez votre activité et votre besoin pour préparer une demande ou estimer le coût du logiciel.",
    structure: "Activité", service: "Votre besoin", seats: "Postes de travail", many: "6 ou plus",
    offers: { accompagnement: "Conseil et choix des outils", stockage: "Classement et stockage", logiciel: "Logiciel de gynécologie" },
    plan: "Licence locale envisagée", standard: "Standard", custom: "Sur mesure",
    choose: "Logiciel de gynécologie en développement", from: "Dès", currency: "DH",
    conditions: "Tarifs indicatifs de décembre 2026, hors matériel. Taxes, compatibilité et délais à confirmer au devis.",
    preview: "En développement · Estimation indicative", terms: "Installation et formation initiale prévues, jusqu’à deux postes après validation technique. Chaque poste au-delà du deuxième est estimé à 1 000 DH, sous réserve de compatibilité. Aucun abonnement obligatoire pour cette licence.",
    customText: "La base Standard est incluse. Les adaptations à prévoir seront chiffrées ensemble, sans compter deux fois une option.",
    model: "Un modèle d’ordonnance personnalisé", session: "Une séance de formation en plus", support: "Assistance facultative", yearly: "par an",
    extras: "Postes au-delà des deux premiers", initial: "Budget initial estimé", example: "Licence locale de gynécologie",
    separate: "Le coût annuel reste séparé de l’achat initial.", compare: "Voir les options d’intervention",
    local: "Intervention à distance dès 250 DH ou sur place à Marrakech dès 500 DH, par intervention convenue. Migration et stockage externe sur étude.",
    large: "Pour six postes ou plus, demandez un chiffrage adapté à votre configuration.",
    customPrice: "Sur devis", included: "Ce que vous recevez", decide: "À préciser avant le devis",
    accompagnement: ["Un état des lieux de vos outils", "Un plan d’action par ordre de priorité", "Les logiciels en place et les tâches qui se répètent."],
    stockage: ["Un modèle de classement pour votre équipe", "Une estimation de la capacité nécessaire", "Le volume actuel et les types de fichiers à conserver. L’hébergement est exclu."],
    factors: "Le prix dépend du nombre de postes, du travail à réaliser et de la formation souhaitée. Nous précisons le délai et le coût sur le devis.",
    cta: "Préparer ma demande", softwareCta: "Discuter de cette estimation", print: "Imprimer la fiche",
    summary: "Mon projet", reset: "Réinitialiser", wa: "Préparer un message WhatsApp", quote: "Périmètre à confirmer",
  },
  ar: {
    label: "الأسعار وعروض الأسعار", title: "ما الميزانية المتوقعة؟",
    intro: "اختاروا نوع نشاطكم واحتياجاتكم لتحضير الطلب أو تقدير تكلفة البرنامج.",
    structure: "النشاط", service: "الخدمة المطلوبة", seats: "عدد أجهزة العمل", many: "6 أو أكثر",
    offers: { accompagnement: "الاستشارة واختيار الأدوات", stockage: "تنظيم الملفات وتقدير السعة", logiciel: "برنامج طب النساء" },
    plan: "الرخصة المحلية المقترحة", standard: "الأساسية", custom: "حسب الطلب",
    choose: "برنامج طب النساء قيد التطوير", from: "ابتداءً من", currency: "درهم",
    conditions: "أسعار تقريبية لشهر دجنبر 2026 لا تشمل الأجهزة. تحدد الضرائب وعدد الأجهزة المتوافقة والآجال في عرض السعر.",
    preview: "قيد التطوير · ميزانية تقريبية", terms: "تشمل الصيغة المقترحة التثبيت والتكوين الأولي على جهازين كحد أقصى بعد التحقق التقني. تُقدّر تكلفة كل جهاز إضافي بعد الجهاز الثاني بألف درهم بشرط التوافق. لا تتطلب الرخصة اشتراكاً إجبارياً.",
    customText: "تشمل هذه الصيغة العرض الأساسي. تُحدّد كلفة التعديلات بالتشاور معكم دون احتساب أي خيار مرتين.",
    model: "تخصيص نموذج وصفة واحد", session: "حصة تكوين إضافية", support: "دعم اختياري", yearly: "سنوياً",
    extras: "الأجهزة الإضافية بعد الجهازين الأولين", initial: "تقدير التكلفة الأولية", example: "رخصة محلية لطب النساء",
    separate: "تكلفة الدعم السنوي منفصلة عن تكلفة الشراء.", compare: "خيارات التدخل التقني",
    local: "كل تدخل متفق عليه يبدأ من 250 درهماً عن بُعد أو 500 درهم بعين المكان في مراكش. نقل البيانات والتخزين الخارجي يخضعان للدراسة.",
    large: "عند اختيار ستة أجهزة أو أكثر نحتاج إلى دراسة التجهيزات. تظل أسعار الوحدات تقريبية.",
    customPrice: "حسب عرض السعر", included: "ما تتسلّمونه", decide: "ما نحدّده قبل عرض السعر",
    accompagnement: ["جرد الأدوات المستخدمة", "خطة عمل مرتبة حسب الأولوية", "البرامج الحالية والمهام التي تتكرر."],
    stockage: ["نموذج تصنيف مناسب لفريقكم", "تقدير لسعة التخزين المطلوبة", "الحجم الحالي وأنواع الملفات المراد الاحتفاظ بها. لا تشمل الخدمة استضافة الملفات."],
    factors: "تتحدد التكلفة حسب عدد الأجهزة والعمل المطلوب والتكوين المرغوب. نوضّح المدة والسعر في عرض السعر.",
    cta: "تحضير طلبي", softwareCta: "مناقشة هذا التقدير", print: "طباعة الملخص",
    summary: "مشروعي", reset: "إعادة الضبط", wa: "تحضير رسالة على WhatsApp", quote: "نطاق العمل المقترح",
  },
};

const money = (amount, lang) => new Intl.NumberFormat("fr-FR").format(amount) + " " + copy[lang].currency;
const initial = { specialite:"", service:"accompagnement", seats:"2", plan:"standard", model:false, session:false, support:false };

function summary(form, lang, cost) {
  const c = copy[lang];
  const activity = translations[lang].contact.options.specialite[form.specialite];
  const lines = [c.summary + " · " + activity, c.offers[form.service],
    c.seats + " · " + (form.seats === "6" ? c.many : form.seats)];
  if (form.service !== "logiciel") return [...lines, c.customPrice, ...c[form.service].slice(0, 2)].join("\n");
  lines.push(c.preview, c[form.plan]);
  if (cost) lines.push(c.plan + " · " + money(cost.base,lang));
  if (cost?.extras) lines.push(c.extras + " · " + money(cost.extras,lang));
  if (form.model && form.plan === "standard") lines.push(c.model + " · " + money(rates.model,lang));
  if (form.session) lines.push(c.session + " · " + money(rates.session,lang));
  if (cost) lines.push(c.initial + " · " + c.from + " " + money(cost.initial, lang));
  else lines.push(c.large);
  if (form.support) lines.push(c.support + " · " + money(rates.support, lang) + " " + c.yearly);
  return [...lines, c.conditions].join("\n");
}

function Choice({ id, title, value, options, onChange }) {
  return (
    <label className="block min-w-0 text-sm font-semibold text-slate-700">
      {title}
      <select value={value} data-testid={"devis-" + id} onChange={event => onChange(event.target.value)}
        className="mt-2 block h-12 w-full rounded-lg border border-slate-300 bg-white px-2 text-sm text-navy focus:border-azure">
        {Object.entries(options).map(([v,label]) => <option value={v} key={v}>{label}</option>)}
      </select>
    </label>
  );
}

export default function Quote({ onContact, startSoftware }) {
  const { t, lang } = useI18n();
  const c = copy[lang];
  const [form,setForm] = useState(() => startSoftware ? {...initial,service:"logiciel",specialite:"gynecologie"} : initial);
  const isApp = form.service === "logiciel";
  const canEstimate = !form.specialite || form.specialite === "gynecologie";
  const offers = { ...c.offers };
  if (!canEstimate) delete offers.logiciel;
  const price = isApp ? estimate(form) : null;
  const set = values => setForm(previous => ({...previous,...values}));
  function changeService(service) {
    set(service === "logiciel" ? {service,specialite:"gynecologie"} : {service});
  }
  function changeActivity(specialite) {
    set({specialite,service: isApp && specialite !== "gynecologie" ? "accompagnement" : form.service});
  }
  function attach() {
    onContact(form.specialite,form.service,{fr:summary(form,"fr",price),ar:summary(form,"ar",price)});
  }
  const format = v => money(v,lang);
  const seats = {1:"1",2:"2",3:"3",4:"4",5:"5",6:c.many};
  return (
    <section id="devis" aria-labelledby="quote-title" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-[1fr_0.96fr] gap-8 lg:gap-16 px-5 py-12 md:py-16 sm:px-8">
        <div className="min-w-0">
          <p className="eyebrow">{c.label}</p>
          <h2 id="quote-title" className="mt-3 text-3xl sm:text-4xl xl:text-[2.65rem] font-bold tracking-tight text-navy">{c.title}</h2>
          <p className="mt-4 leading-relaxed text-slate-600">{c.intro}</p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-[1.65fr_1fr]">
            <Choice id="structure" title={c.structure} value={form.specialite} options={t.contact.options.specialite} onChange={changeActivity} />
            <Choice id="postes" title={c.seats} value={form.seats} options={seats} onChange={seats => set({seats})} />
            <div className="sm:col-span-2">
              <Choice id="service" title={c.service} value={form.service} options={offers} onChange={changeService} />
            </div>
          </div>
          {isApp ? (
            <fieldset className="mt-5">
              <legend className="font-semibold text-sm text-navy">{c.plan}</legend>
              <div className="grid gap-2 sm:grid-cols-2 mt-2">
                {["standard","custom"].map(plan => (
                  <label key={plan} className={"cursor-pointer flex items-center gap-3 p-3 rounded-xl border " + (form.plan === plan ? "bg-blue-50 border-azure" : "border-slate-200")}>
                    <input type="radio" name="plan" data-testid={"plan-" + plan} value={plan} checked={form.plan === plan} onChange={() => set({plan,model:false})} className="accent-blue-700 h-4 w-4" />
                    <span className="text-sm font-bold">{c[plan]}<span className="block mt-1 text-slate-600 font-medium">{c.from} {format(rates[plan])}</span></span>
                  </label>
                ))}
              </div>
              {form.plan === "custom" && <p className="my-2 text-sm leading-6 text-slate-600">{c.customText}</p>}
              {["model","session","support"].filter(k => k !== "model" || form.plan === "standard").map(k => (
                <label key={k} className="flex items-center gap-3 cursor-pointer min-h-11 text-sm py-2 border-b border-slate-100">
                  <input type="checkbox" className="w-4 h-4 shrink-0 accent-blue-700" checked={form[k]} data-testid={"option-" + k} onChange={e => set({[k]:e.target.checked})} />
                  <span>{c[k]}</span><span className="ms-auto text-end font-semibold">{format(rates[k])} {k === "support" && c.yearly}</span>
                </label>
              ))}
            </fieldset>
          ) : canEstimate ? (
            <button type="button" className="mt-4 text-start flex items-center gap-2 min-h-11 text-sm font-bold text-azure hover:text-navy" data-testid="estimate-software"
              onClick={() => changeService("logiciel")}>{c.choose} · {c.from.toLocaleLowerCase("fr")} {format(rates.standard)}
              <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <div className="rounded-2xl bg-[#082440] text-white px-5 sm:px-8 py-7 sm:py-8 self-start min-w-0">
          <div aria-live="polite" aria-atomic="true" data-testid="quote-result">
            <p className="font-semibold text-sm text-blue-200">{isApp ? c.preview : c.quote}</p>
            <h3 className="mt-2 font-bold text-2xl tracking-tight">{isApp ? c.example : c.offers[form.service]}</h3>
            {isApp ? (
              <>
                <p className="mt-3 text-blue-50 text-sm leading-6">{c.terms}</p>
                {price ? (
                  <dl className="mt-5 space-y-3 text-sm text-blue-100">
                    {[[c[form.plan],price.base],[c.extras,price.extras],[c.model,price.template],[c.session,price.training]].filter(([,n])=>n).map(([label,n]) =>
                      <div key={label} className="flex gap-2 justify-between"><dt>{label}</dt><dd className="shrink-0">{format(n)}</dd></div>)}
                    <div className="flex flex-wrap gap-2 justify-between items-center border-t border-white/25 pt-4 font-bold text-white">
                      <dt>{c.initial}</dt><dd data-testid="quote-initial" className="text-xl">{c.from} {format(price.initial)}</dd>
                    </div>
                  </dl>
                ) : <p className="mt-4 leading-6">{c.large}</p>}
                {form.support && <p className="mt-3 text-sm text-blue-100" data-testid="quote-annual">{c.support} · {format(rates.support)} {c.yearly}. {c.separate}</p>}
                <p className="mt-4 text-sm leading-relaxed text-blue-100">{c.conditions}</p>
              </>
            ) : (
              <>
                <h4 className="mt-5 text-sm font-bold">{c.included}</h4>
                {c[form.service].slice(0,2).map(text =>
                  <p key={text} className="mt-2 flex gap-2 text-sm leading-relaxed text-blue-50"><Check className="h-4 w-4 shrink-0 mt-1 text-teal-300" aria-hidden="true" />{text}</p>)}
                <p className="mt-4 text-sm leading-6 text-blue-100"><strong className="text-white">{c.decide}</strong> · {c[form.service][2]}</p>
                <h4 className="mt-4 pt-4 border-t border-white/20 font-bold text-lg">{c.customPrice}</h4>
                <p className="mt-1 text-sm leading-relaxed text-blue-100">{c.factors}</p>
              </>
            )}
          </div>
          {isApp && <details className="group mt-3 text-sm">
            <summary className="flex gap-2 items-center min-h-10 cursor-pointer font-semibold">{c.compare}<ChevronDown className="h-4 w-4 group-open:rotate-180" aria-hidden="true" /></summary>
            <p className="pb-2 text-blue-100 leading-relaxed">{c.local}</p>
          </details>}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 print:hidden">
            <button type="button" data-testid="devis-cta" onClick={attach} className="min-h-12 rounded-lg bg-white hover:bg-blue-50 text-navy font-bold text-sm inline-flex items-center gap-2 px-4 py-2">
              {isApp ? c.softwareCta : c.cta}<ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            </button>
            <a data-testid="devis-whatsapp" href={WHATSAPP_URL + "?text=" + encodeURIComponent(summary(form,lang,price))}
              target="_blank" rel="noopener noreferrer" aria-label={c.wa} title={c.wa}
              className="min-h-11 inline-flex items-center gap-2 text-sm font-semibold text-blue-100 hover:text-white">
              <MessageCircle aria-hidden="true" className="h-4 w-4" /> WhatsApp
            </a>
            <button type="button" data-testid="devis-print" onClick={() => {
              document.body.classList.add("print-brief");
              try { window.print(); } finally { document.body.classList.remove("print-brief"); }
            }} className="min-h-11 inline-flex items-center gap-2 text-sm font-semibold text-blue-100 hover:text-white">
              <Printer aria-hidden="true" className="h-4 w-4" /> {c.print}
            </button>
            <button type="button" data-testid="devis-reset" className="text-xs underline underline-offset-4 min-h-10" onClick={() => setForm(initial)}>{c.reset}</button>
          </div>
        </div>
      </div>
      <section id="project-print" className="hidden">
        <h2 dir="ltr">INFONEXUS · Marrakech</h2>
        <h3>{c.title}</h3>
        <p>{summary(form,lang,price)}</p>
        <p>{isApp ? c.terms : c.factors}</p>
        <p dir="ltr">contact@infonexus.ma · +212 705 034 031</p>
      </section>
    </section>
  );
}
