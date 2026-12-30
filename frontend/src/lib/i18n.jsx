import { createContext, useContext, useEffect, useState } from "react";

export const translations = {
  fr: {
    title: "INFONEXUS MEDICAL | Logiciel de gynécologie et d’obstétrique au Maroc",
    nav: { accueil: "Accueil", solutions: "Fonctionnalités", pourquoi: "Le cabinet", sante: "Suivi de grossesse", contact: "Contact" },
    common: { appointment: "Demander une démo", zone: "Marrakech, Maroc", menu: "Menu", close: "Fermer le menu" },
    hero: {
      badge: "INFONEXUS MEDICAL · En développement",
      lines: [
        [{ t: "Un logiciel pour " }],
        [{ t: "votre cabinet de " }],
        [{ t: "gynécologie.", accent: true }],
      ],
      subtitle: "Du premier rendez-vous au suivi de grossesse, retrouvez les consultations, les ordonnances et les prochains contrôles dans le dossier de chaque patiente.",
      ctaPrimary: "Demander une démo", ctaSecondary: "Voir les fonctionnalités",
      chipMonitoring: "Pour les gynécologues", cardTitle: "Suivi obstétrical", cardLabel: "Les visites par date",
      imageAlt: "Intérieur d’un établissement de santé",
    },
    why: {
      label: "Au cabinet",
      heading: "Où en étiez-vous à la dernière visite ?",
      paragraph: "Une patiente revient pour un contrôle. Avant de commencer, vous voulez relire vos notes, vérifier la dernière ordonnance et retrouver les examens prévus.",
      items: [
        { num: "01", title: "Commencer par l’agenda", body: "Depuis la liste du jour, repérez la prochaine consultation et ouvrez le dossier de la patiente." },
        { num: "02", title: "Relire la visite précédente", body: "Retrouvez le motif de consultation, vos observations et les prescriptions dans leur ordre chronologique." },
        { num: "03", title: "Documenter la consultation", body: "Consignez les éléments de la visite et préparez l’ordonnance dans le même dossier." },
        { num: "04", title: "Prévoir la suite", body: "Notez les points à revoir et convenez du prochain rendez-vous avant le départ de la patiente." },
      ],
    },
    demo: {
      label: "Démonstration",
      title: "Explorez un dossier fictif, visite après visite.",
      desc: "INFONEXUS MEDICAL est en développement pour les gynécologues-obstétriciens au Maroc. Lors de la démonstration, choisissez le parcours qui correspond à votre pratique et partagez vos besoins.",
      cta: "Demander une démo",
      chips: ["Agenda", "Dossier de la patiente", "Suivi obstétrical", "Ordonnances"],
    },
    solutions: {
      label: "Fonctionnalités",
      heading: "De l’agenda à l’ordonnance",
      paragraph: "Sélectionnez le module que vous souhaitez découvrir en priorité lors de la démonstration.",
      duration: "Gynécologie et obstétrique", cta: "Découvrir ce module",
      packs: [
        { name: "Agenda du cabinet", tagline: "Organisez les consultations de la journée et les visites à venir.", benefits: ["Planning des rendez-vous", "Motif de la visite", "Modification d’un créneau", "Prochain contrôle"] },
        { name: "Dossier de la patiente", tagline: "Gardez le fil des consultations gynécologiques et du suivi de grossesse.", highlighted: true, benefits: ["Antécédents de la patiente", "Historique des consultations", "Visites prénatales", "Notes et examens de suivi"] },
        { name: "Ordonnances", tagline: "Retrouvez les prescriptions dans le contexte de chaque consultation.", benefits: ["Préparation de l’ordonnance", "Lien avec la consultation", "Historique des prescriptions", "Impression au cabinet"] },
      ],
    },
    health: {
      label: "Suivi de grossesse", heading: "D’une consultation prénatale à la suivante",
      paragraph: "À chaque visite, les informations de la grossesse en cours complètent l’historique gynécologique de la patiente.",
      points: [
        { title: "Repères de la grossesse", body: "Situez la visite dans la chronologie de la grossesse et retrouvez les dates importantes." },
        { title: "Observations et examens", body: "Relisez vos notes et les examens consignés à chaque consultation." },
        { title: "Prochaine visite", body: "Gardez les points à revoir à portée de main lorsque vous fixez le prochain rendez-vous." },
      ],
      commitment: "Pour la démonstration, nous utilisons uniquement des dossiers fictifs. Vous n’avez aucun dossier de patiente à préparer.",
      signature: "INFONEXUS MEDICAL", imageAlt: "Espace d’accueil d’un établissement de santé",
      marquee: ["Agenda", "Gynécologie", "Dossier de la patiente", "Suivi de grossesse", "Consultations", "Ordonnances"],
    },
    process: {
      label: "Votre démonstration", heading: "Comment se déroule la présentation ?",
      steps: [
        { num: "01", title: "Votre demande", body: "Indiquez vos coordonnées professionnelles et le module qui vous intéresse." },
        { num: "02", title: "Un premier échange", body: "Nous vous rappelons pour convenir d’un créneau et préciser les usages à explorer." },
        { num: "03", title: "Un exemple concret", body: "Suivez une consultation fictive, de la prise de rendez-vous à la prescription." },
        { num: "04", title: "Vos retours", body: "Dites-nous ce qui manque pour adapter le logiciel à l’organisation de votre cabinet." },
      ],
    },
    contact: {
      label: "Contact professionnel", heading: "Demandez votre démonstration",
      paragraph: "Cette présentation s’adresse aux gynécologues-obstétriciens. Pour un rendez-vous médical, contactez directement votre médecin.",
      callDirect: "Appelez-nous", whatsappSub: "Écrivez-nous sur WhatsApp", writeUs: "Envoyez-nous un e-mail",
      zoneLabel: "Localisation", interest: "Module choisi", remove: "Retirer le module",
      fields: { nom: "Votre nom", etablissement: "Cabinet", telephone: "Téléphone professionnel", message: "Votre demande" },
      placeholders: { nom: "Dr …", etablissement: "Nom du cabinet", telephone: "+212 …", message: "Quels aspects du logiciel souhaitez-vous découvrir ?" },
      submit: "Envoyer ma demande", submitting: "Envoi en cours…",
      privacy: "Utilisez uniquement vos coordonnées professionnelles. N’indiquez aucun nom de patiente ni aucune donnée médicale.",
      validationError: "Vérifiez votre nom et votre numéro de téléphone professionnel (7 à 15 chiffres).",
      success: "Votre demande a été envoyée. Nous vous recontacterons pour organiser la démonstration.",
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
    nav: { accueil: "الرئيسية", solutions: "الوظائف", pourquoi: "في العيادة", sante: "متابعة الحمل", contact: "تواصل معنا" },
    common: { appointment: "طلب عرض توضيحي", zone: "مراكش، المغرب", menu: "القائمة", close: "إغلاق القائمة" },
    hero: {
      badge: "INFONEXUS MEDICAL · قيد التطوير",
      lines: [[{ t: "برنامج لعيادات " }], [{ t: "طبّ النساء " }], [{ t: "والتوليد.", accent: true }]],
      subtitle: "من الموعد الأول إلى متابعة الحمل، تجدون تفاصيل الاستشارات والوصفات الطبية والمواعيد المقبلة في ملف كل مريضة.",
      ctaPrimary: "طلب عرض توضيحي", ctaSecondary: "اكتشاف وظائف البرنامج",
      chipMonitoring: "لأطباء وطبيبات النساء والتوليد", cardTitle: "متابعة الحمل", cardLabel: "كل الزيارات في سجل واحد",
      imageAlt: "فضاء داخلي بمؤسسة صحية",
    },
    why: {
      label: "في العيادة", heading: "ماذا سجّلتم في الزيارة السابقة؟",
      paragraph: "عندما تعود المريضة للمتابعة، تحتاجون إلى مراجعة ملاحظاتكم وآخر وصفة طبية والفحوصات المقررة قبل بدء الاستشارة.",
      items: [
        { num: "01", title: "البدء بجدول المواعيد", body: "اطّلعوا على استشارات اليوم وافتحوا ملف المريضة انطلاقاً من موعدها." },
        { num: "02", title: "مراجعة الزيارة السابقة", body: "راجعوا سبب الاستشارة والملاحظات والوصفات حسب تسلسلها الزمني." },
        { num: "03", title: "توثيق الاستشارة", body: "سجّلوا تفاصيل الزيارة وأعدّوا الوصفة الطبية في الملف نفسه." },
        { num: "04", title: "الاستعداد للزيارة المقبلة", body: "دوّنوا ما يحتاج إلى متابعة وحدّدوا مع المريضة موعدها المقبل قبل مغادرتها." },
      ],
    },
    demo: {
      label: "عرض توضيحي", title: "اكتشفوا ملفاً افتراضياً، زيارة بعد أخرى.",
      desc: "إنفونكسوس ميديكال برنامج قيد التطوير، مخصّص لأطباء وطبيبات النساء والتوليد في المغرب. اختاروا خلال العرض ما يهمّكم في عملكم اليومي وشاركونا احتياجاتكم.",
      cta: "طلب عرض توضيحي", chips: ["المواعيد", "ملف المريضة", "متابعة الحمل", "الوصفات الطبية"],
    },
    solutions: {
      label: "وظائف البرنامج", heading: "من الموعد إلى الوصفة الطبية",
      paragraph: "اختاروا القسم الذي تودّون استكشافه أولاً أثناء العرض.",
      duration: "طب النساء والتوليد", cta: "استكشاف هذا القسم",
      packs: [
        { name: "مواعيد العيادة", tagline: "نظّموا استشارات اليوم والزيارات المقبلة.", benefits: ["جدول المواعيد", "سبب الزيارة", "تعديل الموعد", "تحديد موعد المتابعة"] },
        { name: "ملف المريضة", tagline: "تابعوا الاستشارات النسائية وزيارات الحمل في ملف واحد.", highlighted: true, benefits: ["السوابق الطبية", "سجل الاستشارات", "زيارات متابعة الحمل", "الملاحظات والفحوصات"] },
        { name: "الوصفات الطبية", tagline: "ارجعوا إلى كل وصفة في سياق الاستشارة الخاصة بها.", benefits: ["إعداد الوصفة الطبية", "ربط الوصفة بالاستشارة", "سجل الوصفات السابقة", "الطباعة في العيادة"] },
      ],
    },
    health: {
      label: "متابعة الحمل", heading: "من زيارة إلى أخرى خلال الحمل",
      paragraph: "تُستكمل المعلومات الخاصة بالحمل الحالي مع كل زيارة، إلى جانب السجل الطبي النسائي للمريضة.",
      points: [
        { title: "محطّات الحمل", body: "حدّدوا موقع الزيارة ضمن مراحل الحمل وراجعوا التواريخ المهمة." },
        { title: "الملاحظات والفحوصات", body: "ارجعوا إلى ملاحظاتكم والفحوصات المسجّلة خلال كل استشارة." },
        { title: "الزيارة المقبلة", body: "راجعوا النقاط التي تستدعي المتابعة عند تحديد الموعد المقبل." },
      ],
      commitment: "نستخدم في العرض ملفات افتراضية فقط. لا حاجة إلى تحضير أي ملف حقيقي لمريضة.",
      signature: "INFONEXUS MEDICAL", imageAlt: "قاعة استقبال بمؤسسة صحية",
      marquee: ["المواعيد", "طب النساء", "ملف المريضة", "متابعة الحمل", "الاستشارات", "الوصفات الطبية"],
    },
    process: {
      label: "العرض التوضيحي", heading: "كيف يتمّ عرض البرنامج؟",
      steps: [
        { num: "01", title: "طلب العرض", body: "أدخلوا بيانات التواصل المهنية وحدّدوا القسم الذي يهمّكم." },
        { num: "02", title: "مكالمة أولى", body: "نتصل بكم للاتفاق على موعد وتحديد ما تودّون تجربته." },
        { num: "03", title: "مثال عملي", body: "تابعوا استشارة افتراضية من حجز الموعد إلى إعداد الوصفة الطبية." },
        { num: "04", title: "ملاحظاتكم", body: "شاركونا ما تحتاجونه لكي يتلاءم البرنامج مع طريقة العمل في عيادتكم." },
      ],
    },
    contact: {
      label: "التواصل المهني", heading: "اطلبوا عرضاً توضيحياً",
      paragraph: "هذا العرض مخصّص لأطباء وطبيبات النساء والتوليد. لحجز موعد طبي، يُرجى التواصل مباشرة مع الطبيب المعالج.",
      callDirect: "اتصلوا بنا", whatsappSub: "راسلونا عبر واتساب", writeUs: "راسلونا عبر البريد الإلكتروني",
      zoneLabel: "الموقع", interest: "القسم المختار", remove: "إلغاء الاختيار",
      fields: { nom: "الاسم", etablissement: "العيادة", telephone: "هاتف العمل", message: "طلبكم" },
      placeholders: { nom: "د. …", etablissement: "اسم العيادة", telephone: "+212 …", message: "ما الذي تودّون اكتشافه في البرنامج؟" },
      submit: "إرسال الطلب", submitting: "جارٍ الإرسال…",
      privacy: "استخدموا بيانات التواصل المهنية فقط. يُرجى عدم ذكر أسماء المريضات أو أي معلومات طبية.",
      validationError: "تحقّقوا من الاسم ورقم هاتف العمل (من 7 إلى 15 رقماً).",
      success: "تم إرسال طلبكم. سنتواصل معكم لتحديد موعد العرض.",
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
