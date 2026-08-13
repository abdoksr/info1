import { createContext, useContext, useEffect, useState } from "react";

export const translations = {
  fr: {
    dir: "ltr",
    nav: {
      accueil: "Accueil",
      solutions: "Nos solutions",
      pourquoi: "Pourquoi Infonexus",
      sante: "Secteur santé",
      contact: "Contact",
    },
    common: {
      appointment: "Prendre rendez-vous",
      zone: "Marrakech et environs",
    },
    hero: {
      badge: "MSSP local · Marrakech",
      lines: [
        [{ t: "Vous vous concentrez" }],
        [{ t: "sur vos patients." }],
        [{ t: "On s'occupe de la " }, { t: "sécurité.", accent: true }],
      ],
      subtitle:
        "La cybersécurité discrète et fiable pour les cliniques, cabinets médicaux, laboratoires, centres médicaux et PME à Marrakech. Sans jargon, sans stress — juste la tranquillité d'esprit.",
      ctaPrimary: "Prendre rendez-vous",
      ctaSecondary: "Découvrir nos solutions",
      chipMonitoring: "Surveillance continue",
      cardLabel: "dédié à votre sérénité",
    },
    why: {
      label: "Pourquoi Infonexus",
      heading: "La confiance se construit sur des gestes simples.",
      paragraph:
        "Nous ne vendons pas de la peur. Nous offrons un partenaire fiable qui prend en charge la sécurité de vos systèmes pour que vous puissiez vous consacrer à l'essentiel : votre métier et vos patients.",
      items: [
        { num: "01", title: "Une expertise réseau & cybersécurité au service de la santé", body: "Nous connaissons le quotidien des cliniques et cabinets médicaux. Vos contraintes deviennent notre point de départ, pas une découverte." },
        { num: "02", title: "La tranquillité d'esprit, avant tout", body: "Notre travail est de rendre la sécurité invisible pour vous. Vous continuez votre activité pendant que nous veillons, en arrière-plan." },
        { num: "03", title: "Un accompagnement de proximité", body: "Basés à Marrakech, nous sommes présents et réactifs. Un interlocuteur qui vous connaît, joignable quand vous en avez besoin." },
        { num: "04", title: "Une méthode claire, sans jargon", body: "Nous expliquons chaque décision avec des mots simples. Vous comprenez toujours ce qui est fait, et pourquoi." },
      ],
    },
    solutions: {
      label: "Nos solutions",
      heading: "Trois niveaux d'accompagnement, une seule promesse.",
      paragraph:
        "Du suivi essentiel à la gouvernance complète : choisissez le niveau de sérénité qui correspond à votre établissement. On s'occupe du reste.",
      popular: "Le plus choisi",
      cta: "Demander un devis",
      packs: [
        { name: "Protection Essentielle", tagline: "Quelqu'un surveille votre informatique à votre place.", highlighted: false, benefits: ["Chaque mois, on repère les failles avant qu'elles ne posent problème.", "Vos données patients restent récupérables, même en cas de coup dur.", "Un point mensuel simple et clair sur l'état de votre sécurité.", "Une réponse à vos questions par email sous 8h ouvrées."] },
        { name: "Sécurité Managée", tagline: "Une équipe cyber dédiée, sans avoir à recruter.", highlighted: true, benefits: ["Tout ce qui est inclus dans Protection Essentielle.", "Une surveillance active qui détecte les menaces en continu.", "Un tableau de bord en ligne pour suivre votre sécurité à tout moment.", "Vos équipes entraînées à repérer les arnaques, avec une aide prioritaire."] },
        { name: "RSSI Externalisé", tagline: "Un directeur cybersécurité à la demande.", highlighted: false, benefits: ["Tout ce qui est inclus dans Sécurité Managée.", "Un responsable cybersécurité dédié à votre établissement, sans l'embaucher.", "Une sécurité pilotée dans la durée, avec des audits réguliers.", "Un accompagnement pour rester conforme et prendre les bonnes décisions."] },
      ],
    },
    audit: {
      label: "Audit Flash",
      title: "Un premier diagnostic de votre sécurité, sans engagement.",
      desc:
        "En quelques jours, nous dressons un état des lieux clair de votre établissement : ce qui protège vos données patients, ce qui mérite attention, et par où commencer.",
      cta: "Demander un diagnostic",
      interest: "Audit Flash — Diagnostic",
      chips: ["Spécialisation santé", "Méthode structurée", "Confidentialité", "Accompagnement local"],
    },
    health: {
      label: "Secteur santé",
      heading: "Pensé pour le quotidien des cliniques et cabinets.",
      paragraph:
        "Cliniques privées, cabinets médicaux, laboratoires, centres médicaux : chaque établissement de santé a ses exigences. Nous les avons faites nôtres, avec une approche calme et attentive, adaptée à la réalité du terrain.",
      points: [
        { title: "Continuité des soins", body: "Vos outils restent disponibles, jour après jour, sans interruption qui perturbe vos consultations." },
        { title: "Confidentialité des dossiers", body: "Les données de vos patients sont protégées avec le plus grand soin, en toute discrétion." },
        { title: "Disponibilité permanente", body: "Une veille continue de vos systèmes pour que rien ne s'arrête au mauvais moment." },
      ],
      commitment:
        "Notre engagement : que vous n'ayez jamais à penser à la sécurité de vos systèmes. On veille, vous vous concentrez sur vos patients.",
      signature: "Infonexus Consulting",
      marquee: ["Cliniques privées", "Cabinets médicaux", "Laboratoires", "Centres médicaux", "Centres d'imagerie", "Cabinets dentaires", "Pharmacies"],
    },
    process: {
      label: "Comment ça se passe",
      heading: "Un parcours simple, du premier appel au suivi.",
      steps: [
        { num: "01", title: "Premier échange", body: "On prend le temps de vous écouter et de comprendre votre activité. Sans engagement, sans discours technique." },
        { num: "02", title: "Diagnostic en douceur", body: "On évalue vos systèmes et vos usages pour identifier ce qui compte vraiment pour vous, en toute transparence." },
        { num: "03", title: "Mise en place discrète", body: "On sécurise vos outils sans perturber votre quotidien. Vous continuez à travailler comme d'habitude." },
        { num: "04", title: "Suivi continu", body: "On veille en permanence et on vous tient informé simplement. Vous respirez, on garde l'œil ouvert." },
      ],
    },
    contact: {
      label: "Contact",
      heading: "Discutons de vos besoins.",
      paragraph:
        "Un premier échange sans engagement pour comprendre votre situation. Nous vous recontactons rapidement.",
      callDirect: "Appelez-nous directement",
      whatsapp: "WhatsApp",
      whatsappSub: "Écrivez-nous sur WhatsApp",
      writeUs: "Écrivez-nous",
      zoneLabel: "Zone d'intervention",
      interest: "Intérêt :",
      fields: { nom: "Nom", etablissement: "Établissement", telephone: "Téléphone", message: "Message" },
      placeholders: { nom: "Votre nom", etablissement: "Clinique, cabinet, laboratoire…", telephone: "+212 …", message: "Parlez-nous de votre établissement et de vos besoins…" },
      submit: "Envoyer ma demande",
      submitting: "Envoi en cours…",
      privacy: "Vos informations restent confidentielles et ne servent qu'à vous recontacter.",
      validationError: "Merci d'indiquer au moins votre nom et votre téléphone.",
      success: "Votre demande a bien été envoyée. Nous vous recontactons rapidement.",
      error: "Une erreur est survenue. Réessayez ou appelez-nous.",
    },
    footer: {
      tagline:
        "Votre partenaire cybersécurité de proximité à Marrakech, spécialisé pour les établissements de santé. Vous vous concentrez sur vos patients, on veille sur vos systèmes.",
      navTitle: "Navigation",
      contactTitle: "Contact",
      social: "Suivez-nous",
      rights: "Tous droits réservés.",
      baseline: "Cybersécurité sereine · Santé & PME",
    },
  },

  ar: {
    dir: "rtl",
    nav: {
      accueil: "الرئيسية",
      solutions: "حلولنا",
      pourquoi: "لماذا إنفونيكسوس",
      sante: "قطاع الصحة",
      contact: "اتصل بنا",
    },
    common: {
      appointment: "احجز موعداً",
      zone: "مراكش والنواحي",
    },
    hero: {
      badge: "مزوّد خدمات أمنية محلي · مراكش",
      lines: [
        [{ t: "أنتم تركّزون على" }],
        [{ t: "مرضاكم." }],
        [{ t: "ونحن نتولّى " }, { t: "الأمن.", accent: true }],
      ],
      subtitle:
        "أمن سيبراني موثوق ودون تعقيد للعيادات والمكاتب الطبية والمختبرات والمراكز الطبية والشركات الصغيرة والمتوسطة في مراكش. دون مصطلحات تقنية ودون قلق — فقط راحة البال.",
      ctaPrimary: "احجز موعداً",
      ctaSecondary: "اكتشف حلولنا",
      chipMonitoring: "مراقبة مستمرة",
      cardLabel: "مكرّسون لراحة بالكم",
    },
    why: {
      label: "لماذا إنفونيكسوس",
      heading: "الثقة تُبنى على أفعال بسيطة يومية.",
      paragraph:
        "نحن لا نبيع الخوف. نقدّم لكم شريكاً موثوقاً يتولّى أمن أنظمتكم كي تتفرّغوا لما يهمّ حقاً: عملكم ومرضاكم.",
      items: [
        { num: "01", title: "خبرة في الشبكات والأمن السيبراني في خدمة الصحة", body: "نعرف يوميّات العيادات والمكاتب الطبية. قيودكم هي نقطة انطلاقنا، لا مفاجأة نكتشفها." },
        { num: "02", title: "راحة البال قبل كل شيء", body: "مهمّتنا أن نجعل الأمن غير مرئي بالنسبة لكم. تواصلون عملكم بينما نسهر نحن في الخلفية." },
        { num: "03", title: "مرافقة قريبة منكم", body: "مقرّنا في مراكش، فنحن حاضرون وسريعو الاستجابة. جهة اتصال واحدة تعرفكم، متاحة عند الحاجة." },
        { num: "04", title: "منهجية واضحة دون مصطلحات معقّدة", body: "نشرح كلّ قرار بكلمات بسيطة. تفهمون دائماً ما يُنجَز، ولماذا." },
      ],
    },
    solutions: {
      label: "حلولنا",
      heading: "ثلاثة مستويات من المرافقة، ووعد واحد.",
      paragraph:
        "من المتابعة الأساسية إلى الحوكمة الكاملة: اختاروا مستوى راحة البال المناسب لمؤسستكم. ونحن نتكفّل بالباقي.",
      popular: "الأكثر اختياراً",
      cta: "اطلب عرض سعر",
      packs: [
        { name: "الحماية الأساسية", tagline: "من يراقب نظامكم المعلوماتي نيابةً عنكم.", highlighted: false, benefits: ["كل شهر نكتشف الثغرات قبل أن تسبّب لكم أي مشكلة.", "تبقى بيانات مرضاكم قابلة للاسترجاع حتى عند وقوع عطل.", "تقرير شهري بسيط وواضح عن حالة أمنكم.", "ردّ على أسئلتكم عبر البريد الإلكتروني خلال 8 ساعات عمل."] },
        { name: "الأمن المُدار", tagline: "فريق أمن سيبراني مخصّص، دون الحاجة إلى التوظيف.", highlighted: true, benefits: ["كل ما تتضمّنه باقة الحماية الأساسية.", "مراقبة نشطة تكشف التهديدات باستمرار.", "لوحة تحكّم عبر الإنترنت لمتابعة أمنكم في أي وقت.", "تدريب فرقكم على كشف عمليات الاحتيال، مع دعم ذي أولوية."] },
        { name: "مدير أمن معلومات خارجي", tagline: "مدير أمن سيبراني عند الطلب.", highlighted: false, benefits: ["كل ما تتضمّنه باقة الأمن المُدار.", "مدير أمن سيبراني مخصّص لمؤسستكم، دون الحاجة إلى توظيفه.", "أمن مُدار على المدى الطويل مع تدقيقات منتظمة.", "مرافقة للبقاء متوافقين ولاتخاذ القرارات الصحيحة."] },
      ],
    },
    audit: {
      label: "تشخيص سريع",
      title: "تشخيص أوّلي لأمنكم، دون أي التزام.",
      desc:
        "في بضعة أيام، نضع بين أيديكم صورة واضحة عن وضع مؤسستكم: ما يحمي بيانات مرضاكم، وما يستحقّ الانتباه، ومن أين تبدؤون.",
      cta: "اطلب تشخيصاً",
      interest: "تشخيص سريع",
      chips: ["تخصّص في قطاع الصحة", "منهجية منظّمة", "سرّية تامة", "مرافقة محلية"],
    },
    health: {
      label: "قطاع الصحة",
      heading: "مصمَّم ليواكب يوميّات العيادات والمكاتب الطبية.",
      paragraph:
        "العيادات الخاصة، المكاتب الطبية، المختبرات، المراكز الطبية: لكلّ منشأة صحية متطلّباتها. جعلناها متطلّباتنا، بنهجٍ هادئ ومتنبّه يلائم واقع الميدان.",
      points: [
        { title: "استمرارية الرعاية", body: "تبقى أدواتكم متاحة يوماً بعد يوم، دون انقطاع يعكّر استشاراتكم." },
        { title: "سرّية الملفّات", body: "تُحمى بيانات مرضاكم بأقصى عناية وبكلّ تكتّم." },
        { title: "توفّر دائم", body: "مراقبة مستمرة لأنظمتكم كي لا يتوقّف شيء في اللحظة الخطأ." },
      ],
      commitment:
        "التزامنا: ألّا تضطرّوا يوماً للتفكير في أمن أنظمتكم. نحن نسهر، وأنتم تتفرّغون لمرضاكم.",
      signature: "إنفونيكسوس كونسلتينغ",
      marquee: ["العيادات الخاصة", "المكاتب الطبية", "المختبرات", "المراكز الطبية", "مراكز التصوير", "عيادات الأسنان", "الصيدليات"],
    },
    process: {
      label: "كيف تسير الأمور",
      heading: "مسار بسيط، من أول اتصال إلى المتابعة.",
      steps: [
        { num: "01", title: "أول تواصل", body: "نأخذ وقتنا للاستماع إليكم وفهم نشاطكم. دون التزام ودون خطاب تقني." },
        { num: "02", title: "تشخيص هادئ", body: "نقيّم أنظمتكم واستخداماتكم لتحديد ما يهمّكم فعلاً، بكل شفافية." },
        { num: "03", title: "تفعيل غير ملحوظ", body: "نؤمّن أدواتكم دون إزعاج يوميّاتكم. تواصلون العمل كالمعتاد." },
        { num: "04", title: "متابعة مستمرة", body: "نسهر باستمرار ونُطلعكم بكلّ بساطة. أنتم ترتاحون، ونحن نبقى يقظين." },
      ],
    },
    contact: {
      label: "اتصل بنا",
      heading: "لنتحدّث عن احتياجاتكم.",
      paragraph:
        "تواصلٌ أوّل دون التزام لفهم وضعكم. سنعاود الاتصال بكم بسرعة.",
      callDirect: "اتصلوا بنا مباشرة",
      whatsapp: "واتساب",
      whatsappSub: "راسلونا عبر واتساب",
      writeUs: "راسلونا",
      zoneLabel: "منطقة التدخّل",
      interest: "مهتمّ بـ:",
      fields: { nom: "الاسم", etablissement: "المؤسسة", telephone: "الهاتف", message: "الرسالة" },
      placeholders: { nom: "اسمكم", etablissement: "عيادة، مكتب، مختبر…", telephone: "+212 …", message: "حدّثونا عن مؤسستكم واحتياجاتكم…" },
      submit: "أرسل طلبي",
      submitting: "جارٍ الإرسال…",
      privacy: "تبقى معلوماتكم سرّية ولا تُستخدم إلا لمعاودة الاتصال بكم.",
      validationError: "يرجى إدخال اسمكم ورقم هاتفكم على الأقل.",
      success: "تمّ إرسال طلبكم بنجاح. سنعاود الاتصال بكم قريباً.",
      error: "حدث خطأ. حاولوا مجدّداً أو اتصلوا بنا.",
    },
    footer: {
      tagline:
        "شريككم القريب في الأمن السيبراني بمراكش، المتخصّص في منشآت الصحة. أنتم تركّزون على مرضاكم، ونحن نسهر على أنظمتكم.",
      navTitle: "التنقّل",
      contactTitle: "اتصل بنا",
      social: "تابعونا",
      rights: "جميع الحقوق محفوظة.",
      baseline: "أمن سيبراني هادئ · الصحة والشركات الصغيرة والمتوسطة",
    },
  },
};

const I18nContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("infonexus_lang") || "fr";
    return "fr";
  });

  useEffect(() => {
    localStorage.setItem("infonexus_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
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
