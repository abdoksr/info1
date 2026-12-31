import { useRef } from "react";
import { LockKeyhole, Mail, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { EMAIL_DISPLAY } from "@/lib/siteData";

const notice = {
  fr: {
    link: "Confidentialité et données",
    close: "Fermer la notice de confidentialité",
    warning: "Utilisez uniquement vos coordonnées professionnelles. Ne partagez jamais de nom de patient, de document médical ou d’identifiant de connexion, quel que soit le canal choisi.",
    sections: [
      ["Demande de rappel", "Votre nom et votre téléphone suffisent. Vous pouvez préciser votre établissement, votre activité, le sujet de l’échange, votre préférence horaire et la langue du rappel."],
      ["Utilisation de vos coordonnées", "Le formulaire transmet vos réponses à INFONEXUS par e-mail pour préparer l’échange et vous rappeler. Vous pouvez les effacer avant l’envoi. La version hors ligne ne permet aucun envoi par formulaire."],
      ["Langue du site", "Le navigateur mémorise le français ou l’arabe sur cet appareil lorsque le stockage local est disponible. Effacer les données du site réinitialise ce choix."],
      ["Liens externes", "Le lien WhatsApp ouvre un service externe soumis à ses propres règles. Le site ne lui transmet pas vos réponses au formulaire."],
    ],
    help: "Une question sur vos coordonnées ou une correction à demander ? Écrivez-nous.",
  },
  ar: {
    link: "الخصوصية والبيانات",
    close: "إغلاق إشعار الخصوصية",
    warning: "استخدموا بيانات التواصل المهنية فقط. لا تشاركوا أسماء المرضى أو الوثائق الطبية أو بيانات تسجيل الدخول عبر أي وسيلة تواصل.",
    sections: [
      ["طلب اتصال هاتفي", "يكفي اسمكم ورقم هاتفكم. يمكنكم إضافة اسم المؤسسة ونشاطكم وموضوع الطلب والوقت واللغة المفضّلين للمكالمة."],
      ["استخدام بيانات التواصل", "ترسل الاستمارة إجاباتكم إلى إنفونكسوس عبر البريد الإلكتروني للتحضير للمكالمة والاتصال بكم. يمكنكم مسح إجاباتكم قبل الإرسال. لا تتيح النسخة غير المتصلة بالإنترنت الإرسال عبر الاستمارة."],
      ["لغة الموقع", "يتذكّر المتصفح اختياركم للعربية أو الفرنسية على هذا الجهاز إذا كان التخزين المحلي متاحاً. يؤدي مسح بيانات الموقع إلى إعادة ضبط هذا الاختيار."],
      ["روابط خارجية", "يفتح رابط واتساب خدمة خارجية تخضع لقواعد خصوصية خاصة بها. لا ينقل الموقع إليها إجاباتكم في الاستمارة."],
    ],
    help: "إذا كان لديكم سؤال حول بيانات الاتصال بكم أو رغبتم في تصحيحها، راسلونا.",
  },
};

export function PrivacyButton({ location, className }) {
  const { lang } = useI18n();

  function show(event) {
    const dialog = document.getElementById("privacy-dialog");
    // Le dialogue natif rend le focus au bouton qui l’a ouvert, y compris au clic tactile.
    event.currentTarget.focus({ preventScroll: true });
    dialog.showModal();
    dialog.querySelector("[data-privacy-content]").scrollTop = 0;
  }

  return (
    <button type="button" aria-controls="privacy-dialog" aria-haspopup="dialog"
      data-testid={location + "-privacy-button"} onClick={show} className={className}>
      {notice[lang].link}
    </button>
  );
}

export default function Confidentiality() {
  const dialog = useRef(null);
  const { lang } = useI18n();
  const copy = notice[lang];
  return (
    <dialog id="privacy-dialog" data-testid="privacy-dialog" data-lenis-prevent="" ref={dialog}
      aria-labelledby="privacy-title" aria-describedby="privacy-warning"
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
      className="m-auto w-[94vw] max-w-xl max-h-[94dvh] rounded-2xl bg-white p-0 text-start text-navy shadow-2xl backdrop:bg-navy/70">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 sm:px-6">
        <h2 id="privacy-title" className="text-lg font-bold tracking-tight sm:text-xl">{copy.link}</h2>
        <button type="button" data-testid="privacy-close" onClick={() => dialog.current.close()} aria-label={copy.close}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-slate-100 hover:bg-slate-200">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div data-privacy-content="" tabIndex={0} role="region" aria-labelledby="privacy-title"
        className="max-h-[calc(94dvh-6rem)] overflow-y-auto overscroll-contain px-4 py-5 text-sm leading-relaxed focus-visible:outline-offset-[-3px] sm:px-6">
        <p id="privacy-warning" className="flex items-start gap-2.5 rounded-xl bg-blue-50 p-4 text-blue-950">
          <LockKeyhole className="mt-0.5 h-[18px] w-[18px] shrink-0 text-azure" aria-hidden="true" />
          {copy.warning}
        </p>
        {copy.sections.map(([title, text]) => (
          <div className="mt-4" key={title}>
            <h3 className="font-bold">{title}</h3>
            <p className="mt-1 text-slate-700">{text}</p>
          </div>
        ))}
        <p className="mt-5 border-t border-slate-200 pt-4 text-slate-700">{copy.help}</p>
        <a href={`mailto:${EMAIL_DISPLAY}`} data-testid="privacy-email"
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-azure underline underline-offset-4 hover:text-navy">
          <Mail aria-hidden="true" className="h-4 w-4" /><bdi dir="ltr">{EMAIL_DISPLAY}</bdi>
        </a>
      </div>
    </dialog>
  );
}
