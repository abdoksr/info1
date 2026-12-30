import { createContext, useContext, useEffect, useState } from "react";

export const translations = {
  fr: {
    title: "INFONEXUS MEDICAL | Logiciel de gynécologie et d’obstétrique au Maroc",
    nav: { accueil: "Accueil", application: "L’application", contact: "Contact" },
    common: { presentation: "Demander une présentation", zone: "Marrakech, Maroc", menu: "Menu", close: "Fermer le menu" },
    hero: {
      badge: "INFONEXUS MEDICAL · En développement",
      lines: [
        [{ t: "Un logiciel pour " }],
        [{ t: "la gynécologie ", accent: true }],
        [{ t: "et l’obstétrique.", accent: true }],
      ],
      subtitle: "Pour chaque patiente, retrouvez les notes de consultation, les résultats d’examens et les ordonnances dans un même dossier.",
      discover: "Découvrir l’application",
      chipMonitoring: "Pour les gynécologues",
      imageAlt: "Une gynécologue échange avec une patiente enceinte à son bureau, près d’un ordinateur et d’un échographe.",
    },
    application: {
      label: "L’application",
      heading: "Du rendez-vous à l’ordonnance",
      before: "Depuis l’agenda du cabinet, ouvrez le dossier de la patiente. Vous pouvez relire vos notes de la dernière visite et consulter ses antécédents avant de la recevoir.",
      during: "Pendant la consultation, consignez vos observations et préparez l’ordonnance. Elle reste associée à la visite. Fixez ensuite la date du prochain contrôle.",
      example: "Suivi de grossesse",
      fiction: "Dossier fictif",
      hint: "Sélectionnez une visite pour en voir le détail.",
      caption: "Maquette interactive avec des données fictives",
      visits: [
        {
          date: "5 mars", title: "Première visite prénatale", time: "09 h 30",
          rows: [["Dossier", "Antécédents et observations consignés."], ["Suivi", "Prochaine visite fixée au 2 avril."]],
        },
        {
          date: "2 avril", title: "Consultation de suivi", time: "11 h 00",
          rows: [["Examen", "Compte rendu d’échographie ajouté au dossier."], ["Ordonnance", "Ordonnance du jour prête à imprimer."]],
        },
        {
          date: "30 avril", title: "Prochain rendez-vous", time: "10 h 00",
          rows: [["Agenda", "Créneau réservé pour la visite prénatale."], ["À revoir", "Questions de la patiente sur le dernier examen."]],
        },
      ],
    },
    contact: {
      label: "Contact professionnel", heading: "Présentation de l’application",
      paragraph: "Nous vous rappelons pour convenir d’un créneau. Le jour de la présentation, notre équipe vous guide dans l’application à partir d’un dossier fictif et répond à vos questions.",
      callDirect: "Appelez-nous", whatsappSub: "Écrivez-nous sur WhatsApp", writeUs: "Envoyez-nous un e-mail",
      zoneLabel: "Localisation", request: "Demander un rappel", audience: "Ce formulaire est réservé aux professionnels. Pour un rendez-vous médical, contactez votre médecin.",
      fields: { nom: "Votre nom", etablissement: "Cabinet", telephone: "Téléphone professionnel", message: "Message (facultatif)" },
      placeholders: { nom: "Dr …", etablissement: "Nom du cabinet", telephone: "+212 …", message: "Vos disponibilités ou vos questions sur l’application" },
      submit: "Envoyer ma demande de rappel", submitting: "Envoi en cours…",
      privacy: "Utilisez uniquement vos coordonnées professionnelles. N’indiquez aucun nom de patiente ni aucune donnée médicale.",
      validationError: "Vérifiez votre nom et votre numéro de téléphone professionnel (7 à 15 chiffres).",
      success: "Votre demande a été envoyée. Nous vous rappellerons pour organiser la présentation.",
      error: "Envoi non confirmé. Votre saisie est conservée. Réessayez ou contactez-nous par téléphone.",
      preview: "Aperçu hors ligne. L’envoi du formulaire est désactivé.",
    },
    footer: {
      tagline: "Logiciel de gynécologie et d’obstétrique en développement au Maroc.",
      navTitle: "Navigation", contactTitle: "Contact", social: "Suivez-nous", rights: "Tous droits réservés.",
      baseline: "GYNÉCOLOGIE • OBSTÉTRIQUE",
    },
  },
  ar: {
    title: "إنفونكسوس ميديكال | برنامج لعيادات طب النساء والتوليد بالمغرب",
    nav: { accueil: "الرئيسية", application: "التطبيق", contact: "تواصل معنا" },
    common: { presentation: "طلب عرض للتطبيق", zone: "مراكش، المغرب", menu: "القائمة", close: "إغلاق القائمة" },
    hero: {
      badge: "INFONEXUS MEDICAL · قيد التطوير",
      lines: [[{ t: "برنامج لعيادات " }], [{ t: "طبّ النساء ", accent: true }], [{ t: "والتوليد.", accent: true }]],
      subtitle: "من الاستشارات النسائية إلى زيارات متابعة الحمل، تجدون في ملف واحد لكل مريضة تفاصيل الزيارات ونتائج الفحوصات والوصفات الطبية.",
      discover: "اكتشفوا التطبيق",
      chipMonitoring: "لأطباء وطبيبات النساء والتوليد",
      imageAlt: "طبيبة نساء وتوليد تتحدث مع مريضة حامل في عيادتها، بجوار حاسوب وجهاز تصوير بالموجات فوق الصوتية.",
    },
    application: {
      label: "التطبيق",
      heading: "من حجز الموعد إلى إعداد الوصفة",
      before: "افتحوا ملف المريضة من جدول مواعيد العيادة. قبل استقبالها، راجعوا ملاحظات الزيارة السابقة والسوابق الطبية ونتائج الفحوصات.",
      during: "أثناء الاستشارة، سجّلوا مستجدات المتابعة النسائية أو متابعة الحمل، وأعدّوا الوصفة الطبية. تُحفظ الوصفة ضمن سجل الزيارة، ويمكنكم بعدها تحديد الموعد المقبل.",
      example: "متابعة الحمل",
      fiction: "ملف افتراضي",
      hint: "اختاروا زيارة للاطّلاع على تفاصيلها.",
      caption: "نموذج تفاعلي ببيانات افتراضية",
      visits: [
        {
          date: "5 مارس", title: "أول زيارة لمتابعة الحمل", time: "09:30",
          rows: [["الملف", "تسجيل السوابق الطبية والملاحظات."], ["المتابعة", "تحديد موعد الزيارة المقبلة في 2 أبريل."]],
        },
        {
          date: "2 أبريل", title: "زيارة متابعة", time: "11:00",
          rows: [["الفحوصات", "إضافة تقرير التصوير بالموجات فوق الصوتية إلى الملف."], ["الوصفة الطبية", "وصفة اليوم جاهزة للطباعة."]],
        },
        {
          date: "30 أبريل", title: "الموعد المقبل", time: "10:00",
          rows: [["المواعيد", "حجز موعد لمتابعة الحمل."], ["للمراجعة", "أسئلة المريضة حول الفحص الأخير."]],
        },
      ],
    },
    contact: {
      label: "التواصل المهني", heading: "عرض التطبيق",
      paragraph: "نتّصل بكم لتحديد موعد مناسب. خلال العرض، يشرح لكم فريقنا سير الاستشارة داخل التطبيق باستخدام ملف افتراضي، ويجيب عن أسئلتكم.",
      callDirect: "اتصلوا بنا", whatsappSub: "راسلونا عبر واتساب", writeUs: "راسلونا عبر البريد الإلكتروني",
      zoneLabel: "الموقع", request: "طلب اتصال هاتفي", audience: "هذه الاستمارة مخصّصة للمهنيين. لحجز موعد طبي، يُرجى التواصل مع الطبيب المعالج.",
      fields: { nom: "الاسم", etablissement: "العيادة", telephone: "هاتف العمل", message: "رسالة (اختيارية)" },
      placeholders: { nom: "د. …", etablissement: "اسم العيادة", telephone: "+212 …", message: "الأوقات التي تناسبكم أو أسئلتكم حول التطبيق" },
      submit: "إرسال طلب الاتصال", submitting: "جارٍ الإرسال…",
      privacy: "استخدموا بيانات التواصل المهنية فقط. يُرجى عدم ذكر أسماء المريضات أو أي معلومات طبية.",
      validationError: "تحقّقوا من الاسم ورقم هاتف العمل (من 7 إلى 15 رقماً).",
      success: "تم إرسال طلبكم. سنتّصل بكم لتحديد موعد العرض.",
      error: "تعذّر تأكيد الإرسال. ما أدخلتموه لا يزال ظاهراً. حاولوا مجدداً أو اتصلوا بنا هاتفياً.",
      preview: "هذه معاينة دون اتصال بالإنترنت. إرسال الطلبات معطّل.",
    },
    footer: {
      tagline: "برنامج قيد التطوير لعيادات طب النساء والتوليد في المغرب.",
      navTitle: "تصفّح الموقع", contactTitle: "التواصل", social: "تابعونا", rights: "جميع الحقوق محفوظة.",
      baseline: "طب النساء • التوليد",
    },
  },
};

const I18nContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("infonexus_lang") === "ar" ? "ar" : "fr";
    } catch {
      return "fr";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("infonexus_lang", lang);
    } catch {
      // La navigation privée peut désactiver le stockage local.
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = translations[lang].title;
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang], isRTL: lang === "ar" }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

export function LanguageToggle({ className = "" }) {
  const { lang, setLang } = useI18n();
  return (
    <div
      data-testid="lang-toggle"
      dir="ltr"
      className={`inline-flex items-center rounded-full border border-navy/15 bg-white/60 p-0.5 text-xs font-bold ${className}`}
    >
      {["fr", "ar"].map((l) => (
        <button
          key={l}
          data-testid={`lang-toggle-${l}`}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`px-2.5 py-1 rounded-full transition-colors duration-200 ${
            lang === l ? "bg-navy text-white" : "text-slate-500 hover:text-navy"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
