import { ArrowRight, Printer, Check, ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { PHONE_DISPLAY, EMAIL_DISPLAY } from "@/lib/siteData";
import Brand from "./Brand";

const guide = {
  fr: {
    title: "Préparez votre premier échange",
    intro: "Deux choix suffisent pour créer une fiche de discussion à partager avec votre équipe.",
    priority: "Votre priorité", action: "Discuter de cette priorité", print: "Imprimer la fiche",
    note: "Seuls ces deux choix seront repris dans le formulaire. Vous pourrez les modifier avant tout envoi.",
    footer: "Utilisez des exemples fictifs, sans nom ni donnée de santé.",
    headings: ["Question à poser à l’équipe", "À préparer ensemble", "Comment vérifier le progrès ?"],
    questions: {
      dentaire: ["Quand l’accueil est occupé, qui vérifie que le fauteuil est prêt pour la séance suivante ?", "Comment reconnaître la dernière radio reçue quand deux versions portent le même nom ?", "Quels gestes une nouvelle assistante doit-elle savoir faire seule dès la première semaine ?"],
      gynecologie: ["Quand un résultat arrive entre deux consultations, qui prévient le praticien ?", "Comment retrouver le dernier compte rendu si plusieurs examens ont eu lieu le même mois ?", "Qui peut expliquer à une remplaçante comment signaler un document en attente ?"],
      clinique: ["Quand le service destinataire change d’équipe, comment vérifier qu’une demande a été reprise ?", "Si deux services modifient un document, comment chacun repère-t-il la version validée ?", "Comment les équipes de jour et de nuit apprennent-elles la même consigne ?"],
      autre: ["Quelle information demandez-vous plusieurs fois au cours d’une même visite ?", "Où les collègues cherchent-ils en premier quand un document manque ?", "Quelle tâche reste bloquée dès que la personne qui la connaît est absente ?"],
    },
    topics: {
      accompagnement: ["Dessinez le trajet d’une demande fictive. Entourez l’étape qui oblige à rappeler un collègue.", "Rejouez le même cas avec la nouvelle répartition des rôles et comptez les appels nécessaires."],
      stockage: ["Créez deux documents vierges de dates différentes et demandez à deux collègues où ils les rangeraient.", "Après avoir convenu d’une règle, vérifiez que chacun retrouve la même version sans demander d’aide."],
      formation: ["Choisissez une tâche courte. Demandez à deux collègues de l’expliquer séparément et relevez les différences.", "Faites essayer la consigne à une personne qui ne la connaît pas. Notez les étapes qui nécessitent encore une explication."],
    },
  },
  ar: {
    title: "استعدّوا للمكالمة الأولى",
    intro: "اختاروا نشاطكم وأولويتكم للحصول على ورقة نقاش تشاركونها مع فريقكم.",
    priority: "أولويتكم", action: "مناقشة هذه الأولوية", print: "طباعة الورقة",
    note: "نُدرج هذين الاختيارين فقط في استمارة التواصل ويمكنكم تعديلهما قبل الإرسال.",
    footer: "استخدموا أمثلة افتراضية دون أسماء أو معلومات صحية.",
    headings: ["سؤال للفريق", "ما الذي نحضّره معاً؟", "كيف نتحقّق من التحسّن؟"],
    questions: {
      dentaire: ["عند انشغال الاستقبال، من يتأكّد من جاهزية كرسي العلاج للحصة التالية؟", "كيف نميّز أحدث صورة أشعة إذا كانت هناك نسختان تحملان الاسم نفسه؟", "ما المهام التي ينبغي أن تُنجزها المساعدة الجديدة بمفردها في الأسبوع الأول؟"],
      gynecologie: ["من يُشعر الطبيب بوصول نتيجة فحص بين استشارتين؟", "كيف نعثر على أحدث تقرير عند إجراء عدة فحوصات في الشهر نفسه؟", "من يشرح للمساعدة البديلة كيفية الإبلاغ عن وثيقة تنتظر المراجعة؟"],
      clinique: ["عند تغيير فريق المداومة، كيف نتأكد من أن الفريق الجديد تسلّم الطلب؟", "إذا عدّلت مصلحتان وثيقة واحدة، كيف يتعرّف كل فريق على النسخة المعتمدة؟", "كيف يتعلّم فريقا النهار والليل التعليمات نفسها؟"],
      autre: ["ما المعلومة التي تطلبونها عدة مرات خلال الزيارة نفسها؟", "أين يبحث الزملاء أولاً عندما لا يجدون وثيقة؟", "ما المهمة التي تتوقف عند غياب الشخص الذي يعرف كيفية إنجازها؟"],
    },
    topics: {
      accompagnement: ["ارسموا مسار طلب افتراضي وضعوا دائرة حول الخطوة التي تستدعي الاتصال بزميل.", "كرّروا التجربة بعد توزيع الأدوار من جديد وقارنوا عدد الاتصالات اللازمة."],
      stockage: ["أنشئوا وثيقتين فارغتين بتاريخين مختلفين واسألوا زميلين أين سيحفظانهما.", "بعد الاتفاق على قاعدة موحّدة، تأكّدوا من أن كل زميل يعثر على النسخة نفسها دون مساعدة."],
      formation: ["اختاروا مهمة قصيرة واطلبوا من زميلين شرحها كلّ على حدة وسجّلوا الاختلافات.", "اطلبوا من شخص يجهل هذه المهمة أن يجرّب التعليمات وسجّلوا الخطوات التي لا تزال تحتاج إلى شرح."],
    },
  },
};

export default function Guide({ plan, onChange, onContact }) {
  const { t, lang } = useI18n();
  const g = guide[lang];
  const { activity, topic } = plan;
  const { specialite, sujet } = t.contact.options;
  const topics = Object.keys(g.topics);
  const items = [g.questions[activity][topics.indexOf(topic)], ...g.topics[topic]];
  const title = specialite[activity] + " · " + sujet[topic];
  return (
    <section id="preparer" aria-labelledby="guide-title" className="bg-[#052445] text-white">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-[0.86fr_1.14fr] items-center gap-8 xl:gap-20 px-5 sm:px-8 py-12 md:py-16">
        <div>
          <p className="eyebrow !text-blue-200">{t.nav.preparer}</p>
          <h2 id="guide-title" className="section-title !text-white">{g.title}</h2>
          <p className="mt-4 leading-relaxed text-blue-100">{g.intro}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {[
              ["activity", t.contact.fields.specialite, Object.keys(g.questions), specialite],
              ["topic", g.priority, topics, sujet],
            ].map(([key,label,keys,options]) => (
              <label key={key} className="min-w-0 block text-sm font-semibold">
                {label}
                <span className="relative block mt-2">
                  <select id={"guide-"+key} value={plan[key]} onChange={e => onChange({...plan,[key]:e.target.value})}
                    className="appearance-none w-full min-h-12 rounded-lg border border-blue-200/50 bg-[#10375d] text-base ps-3 pe-8">
                    {keys.map(code => <option key={code} value={code}>{options[code]}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute end-3 top-4 w-4 h-4" aria-hidden="true" />
                </span>
              </label>
            ))}
          </div>
        </div>
        <div id="worksheet" className="rounded-2xl bg-white text-navy p-5 sm:p-8 lg:p-9">
          <div className="hidden print:block mb-8"><Brand /></div>
          <div aria-live="polite" aria-atomic="true">
            <h3 className="text-xl font-bold tracking-tight text-navy">{title}</h3>
            <ol className="mt-4 border-t">
              {items.map((item,i) => (
                <li className="flex items-start gap-3 mt-4" key={i}>
                  <Check className="shrink-0 h-5 w-5 text-azure" aria-hidden="true"/>
                  <div>
                    <h4 className="font-bold text-sm text-azure">{g.headings[i]}</h4>
                    <p className="mt-1 text-slate-700 leading-relaxed text-sm sm:text-base">{item}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="print:hidden">
            <div className="mt-6 flex items-center flex-wrap gap-x-6 gap-y-2">
              <button type="button" className="primary-action" id="guide-contact" onClick={() => onContact(activity,topic)}>
                {g.action} <ArrowRight aria-hidden="true" className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button type="button" id="guide-print" className="inline-flex items-center gap-2 min-h-11 text-sm font-bold text-azure hover:text-navy" onClick={() => window.print()}>
                <Printer className="h-4 w-4" aria-hidden="true" />{g.print}
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">{g.note}</p>
          </div>
          <div className="hidden print:block border-t pt-5 mt-10">
            <p>{g.footer}</p>
            <p dir="ltr" className="mt-4 font-bold">{EMAIL_DISPLAY} · {PHONE_DISPLAY}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
