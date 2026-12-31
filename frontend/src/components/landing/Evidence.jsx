import Trial from "./Trial";
import { useState } from "react";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Preview } from "./Software";
import record from "@/assets/fiche.webp";
import recordAr from "@/assets/fiche-ar.webp";
import notes from "@/assets/dossier.webp";
import notesAr from "@/assets/dossier-ar.webp";

const content = {
  fr: {
    label: "Test du prototype · INFONEXUS MEDICAL",
    title: "Du rendez-vous au dossier en deux clics",
    text: "Le médecin est déjà connecté. Depuis les rendez-vous du jour, le premier clic sur le nom ouvre la fiche. Le second affiche le dossier médical.",
    labels: ["Fiche de la patiente", "Dossier médical"],
    alts: ["Fiche de démonstration après sélection d’un rendez-vous fictif.", "Volet médical ouvert sur le dossier fictif après le deuxième clic."],
    fiction: "Données fictives", result: "28 parcours réussis sur 28",
    detail: "Nous avons testé les 7 mêmes rendez-vous fictifs en français et en arabe sur deux largeurs d’écran.",
    method: "Comment le test a été réalisé",
    protocol: "Test automatisé du 31 décembre 2026 dans Chromium sur la version locale 1.4.7. Chaque parcours vérifie l’ouverture de la fiche attendue, puis de l’onglet médical. Le décompte exclut la connexion et le défilement, nécessaire sur petit écran.",
    limitation: "Ce test mesure la navigation dans le prototype. Le gain de temps en cabinet reste à mesurer.",
    cols: ["Langue", "Largeur", "Réussites", "Clics"],
    action: "Proposer un test dans mon cabinet", ask: "Je souhaite évaluer un parcours sur des données fictives avec mon équipe.",
    csv: "Télécharger la grille d’essai", pilot: "Essai avec votre équipe",
    hint: "Choisissez une tâche et comparez les deux méthodes sur les mêmes exemples fictifs. Notez le temps et les erreurs, sans nom ni donnée de patient.",
    headers: ["Exercice fictif", "Méthode actuelle (secondes)", "Prototype (secondes)", "Erreurs avant", "Erreurs après"],
    tasks: ["Retrouver un rendez-vous", "Ouvrir le dossier associé", "Retrouver un compte rendu"],
  },
  ar: {
    label: "اختبار النموذج الأولي · إنفونكسوس ميديكال", title: "من الموعد إلى الملف الطبي بنقرتين",
    text: "بعد تسجيل الدخول، ينقر الطبيب على الاسم في مواعيد اليوم لفتح بطاقة المريضة، ثم ينقر مرة ثانية لعرض الملف الطبي.",
    labels: ["بطاقة المريضة", "الملف الطبي"],
    alts: ["بطاقة المريضة في النسخة التجريبية بعد اختيار موعد افتراضي.", "الملف الطبي الافتراضي بعد النقرة الثانية."],
    fiction: "بيانات افتراضية", result: "نجحت 28 تجربة من أصل 28",
    detail: "اختبرنا المواعيد الافتراضية السبعة نفسها بالفرنسية والعربية على مقاسين للشاشة.",
    method: "كيف أجرينا الاختبار؟",
    protocol: "اختبار آلي في متصفح كروميوم يوم 31 دجنبر 2026 على النسخة المحلية 1.4.7. تحققنا من فتح البطاقة المطلوبة ثم تبويب الملف الطبي. لا يشمل العدّ تسجيل الدخول أو تمرير الصفحة، وهو ضروري على شاشة صغيرة.",
    limitation: "يقيس الاختبار التنقّل داخل النموذج الأولي. لم نقس بعد مقدار الوقت الذي يمكن توفيره داخل العيادة.",
    cols: ["اللغة", "العرض", "النجاح", "النقرات"],
    action: "اقتراح تجربة داخل عيادتي", ask: "أرغب في تقييم مسار داخل البرنامج مع فريقي باستخدام بيانات افتراضية.",
    csv: "تنزيل جدول التجربة", pilot: "تجربة مع فريقكم",
    hint: "اختاروا مهمة وقارنوا الطريقتين على الأمثلة الافتراضية نفسها. سجّلوا الوقت والأخطاء دون أي اسم أو بيانات تخص المرضى.",
    headers: ["مهمة افتراضية", "الطريقة الحالية بالثواني", "النموذج الأولي بالثواني", "الأخطاء قبل", "الأخطاء بعد"],
    tasks: ["العثور على موعد", "فتح الملف المرتبط بالموعد", "البحث عن تقرير"],
  },
};

function trialSheet(c) {
  const lines = [c.headers, ...c.tasks.map(task => [task,"","","",""])];
  return "data:text/csv;charset=utf-8," + encodeURIComponent("\uFEFF" + lines.map(line => line.join(";")).join("\r\n") + "\r\n");
}

export default function Evidence({ onContact }) {
  const { t, lang, isRTL } = useI18n();
  const c = content[lang];
  const [step, setStep] = useState(0);
  const screens = isRTL ? [recordAr,notesAr] : [record,notes];
  return (
    <section id="resultats" aria-labelledby="evidence-title" className="border-t border-slate-200 bg-[#f7faff]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] items-start lg:gap-16">
          <div className="min-w-0">
            <p className="eyebrow">{c.label}</p>
            <h2 id="evidence-title" className="mt-4 font-bold tracking-tight text-navy text-[1.8rem] leading-tight sm:text-4xl xl:text-[2.55rem] xl:leading-[1.13] text-balance">{c.title}</h2>
            <p className="mt-4 leading-relaxed text-slate-700">{c.text}</p>
            <h3 className="mt-6 text-lg font-bold text-navy">{c.result}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">{c.detail} {c.limitation}</p>
            <details className="mt-3 group text-sm" data-testid="proof-method">
              <summary className="list-none flex min-h-11 items-center gap-2 font-bold text-azure cursor-pointer">{c.method}<ChevronDown className="h-4 w-4 group-open:rotate-180" aria-hidden="true" /></summary>
              <p className="leading-relaxed text-slate-600">{c.protocol}</p>
              <table className="mt-4 w-full text-center tabular-nums text-xs sm:text-sm">
                <thead><tr>{c.cols.map(label => <th className="py-2 text-slate-600" key={label}>{label}</th>)}</tr></thead>
                <tbody>{["FR","AR"].map(locale => [390,1380].map(width => (
                  <tr className="border-t border-slate-200" key={locale + width}>
                    <th scope="row" className="p-2">{locale}</th><td dir="ltr">{width} px</td><td dir="ltr">7 / 7</td><td>2</td>
                  </tr>
                )))}</tbody>
              </table>
            </details>
          </div>
          <div className="min-w-0">
            <div role="group" aria-labelledby="evidence-title" className="flex items-stretch mb-4 gap-1 border-b border-slate-300">
              {c.labels.map((label,i) => (
                <button type="button" className="flex-1 border-b-2 border-transparent py-3 text-center text-sm font-bold text-slate-600 aria-pressed:border-azure aria-pressed:text-azure"
                  data-testid={"proof-step-" + i} key={i} aria-pressed={i===step} onClick={() => setStep(i)}>
                  {i+1} · {label}
                </button>
              ))}
            </div>
            <Preview id="evidence" source={screens[step]} copy={{...t.software, alt:c.alts[step],caption:c.labels[step]+" · "+c.fiction}} />
          </div>
        </div>
        <aside className="mt-9 flex flex-col lg:flex-row lg:items-center gap-5 justify-between border-t border-slate-200 pt-7">
          <div className="max-w-xl">
            <h3 className="text-lg font-bold text-navy">{c.pilot}</h3>
            <p className="mt-2 text-sm text-slate-700 leading-6">{c.hint}</p>
          </div>
          <div className="flex flex-col items-start">
            <button type="button" data-testid="pilot-cta" className="primary-action text-start" onClick={() => onContact("gynecologie","presentation",{fr:content.fr.ask,ar:content.ar.ask})}>
              {c.action} <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            </button>
            <a data-testid="pilot-download" href={trialSheet(c)} download={"INFONEXUS-essai-" + lang + ".csv"}
              className="text-azure hover:text-navy min-h-11 inline-flex gap-2 items-center text-sm font-bold">
              <Download aria-hidden="true" className="w-4 h-4 shrink-0" /> {c.csv}
            </a>
          </div>
        </aside>
        <Trial tasks={c.tasks} headers={c.headers} />
      </div>
    </section>
  );
}
