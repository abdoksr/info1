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
      appointment: "Demander mon diagnostic IT gratuit",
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
        "Une informatique fiable pour les cliniques, cabinets médicaux, laboratoires, centres médicaux et PME à Marrakech : une infrastructure solide, la continuité de votre activité et la protection de vos données — sans jargon, sans stress.",
      ctaPrimary: "Demander mon diagnostic IT gratuit",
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
    audit: {
      label: "Diagnostic IT",
      title: "Diagnostic IT initial — Gratuit",
      desc:
        "Un premier échange pour comprendre votre situation et identifier ce qui compte vraiment pour votre établissement. Selon vos besoins, on peut ensuite vous accompagner en mise à niveau (SETUP), en suivi (CARE), en sécurisation (SECURE) — ou une combinaison des trois.",
      cta: "Demander mon diagnostic IT gratuit",
      chips: ["Spécialisation santé", "Méthode structurée", "Confidentialité", "Accompagnement local"],
    },
    solutions: {
      label: "Nos services",
      heading: "Nos solutions informatiques.",
      paragraph:
        "Du diagnostic à la sécurisation, on adapte l'accompagnement à votre situation réelle.",
      duration: "Suivi dans la durée",
      cta: "Demander un devis",
      packs: [
        { name: "SETUP — Mise à niveau informatique", tagline: "Corriger, installer ou moderniser les éléments nécessaires pour obtenir une base informatique fiable.", note: "Mission ponctuelle, définie sur devis selon le besoin réel.", highlighted: false, benefits: ["On corrige et fiabilise les postes, le réseau et les sauvegardes.", "On installe ou modernise les éléments essentiels manquants.", "Une base informatique saine, prête pour la suite.", "Un point clair de ce qui a été fait, en mots simples."] },
        { name: "CARE — Suivi & maintenance", tagline: "Suivre, maintenir et assister l'environnement informatique dans la durée.", highlighted: true, benefits: ["Un suivi régulier de votre environnement informatique.", "Des sauvegardes vérifiées et un environnement maintenu à jour.", "Une assistance quand vous en avez besoin, sans stress.", "Un point périodique clair sur l'état de vos systèmes."] },
        { name: "SECURE — Sécurisation", tagline: "Renforcer la protection des accès, données, réseau et équipements selon les risques.", highlighted: false, benefits: ["On renforce la protection des accès et des données patients.", "On sécurise le réseau et les équipements selon vos risques.", "Vos équipes sensibilisées aux arnaques les plus courantes.", "Une sécurité adaptée à votre établissement, sans jargon."] },
      ],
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
      baseline: "INFORMATIQUE • CONTINUITÉ • SÉCURITÉ",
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
      appointment: "اطلب تشخيصاً معلوماتياً مجانياً",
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
        "معلوماتية موثوقة للعيادات والمكاتب الطبية والمختبرات والمراكز الطبية والشركات الصغيرة والمتوسطة في مراكش: بنية تحتية متينة، واستمرارية نشاطكم، وحماية بياناتكم — دون مصطلحات تقنية ودون قلق.",
      ctaPrimary: "اطلب تشخيصاً معلوماتياً مجانياً",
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
    audit: {
      label: "تشخيص معلوماتي",
      title: "تشخيص معلوماتي أوّلي — مجاني",
      desc:
        "تواصلٌ أوّل لفهم وضعكم وتحديد ما يهمّ فعلاً مؤسستكم. وحسب احتياجاتكم، يمكننا بعد ذلك مرافقتكم في التحديث (SETUP)، والمتابعة (CARE)، والتأمين (SECURE) — أو الثلاثة معاً.",
      cta: "اطلب تشخيصاً معلوماتياً مجانياً",
      chips: ["تخصّص في قطاع الصحة", "منهجية منظّمة", "سرّية تامة", "مرافقة محلية"],
    },
    solutions: {
      label: "خدماتنا",
      heading: "حلولنا المعلوماتية.",
      paragraph:
        "من التشخيص إلى التأمين، نكيّف المرافقة حسب وضعكم الحقيقي.",
      duration: "متابعة على المدى الطويل",
      cta: "اطلب عرض سعر",
      packs: [
        { name: "SETUP — تحديث المعدات المعلوماتية", tagline: "إصلاح أو تركيب أو تحديث ما يلزم للحصول على أساس معلوماتي موثوق.", note: "مهمة ظرفية، تُحدَّد بعرض سعر حسب الحاجة الفعلية.", highlighted: false, benefits: ["نصلح ونعزّز موثوقية الأجهزة والشبكة والنسخ الاحتياطية.", "نركّب أو نحدّث العناصر الأساسية الناقصة.", "أساس معلوماتي سليم وجاهز لما بعده.", "بيان واضح لما تمّ إنجازه، بكلمات بسيطة."] },
        { name: "CARE — المتابعة والصيانة", tagline: "متابعة وصيانة ومساندة البيئة المعلوماتية على المدى الطويل.", highlighted: true, benefits: ["متابعة منتظمة لبيئتكم المعلوماتية.", "نسخ احتياطية مُتحقَّق منها وبيئة محدّثة باستمرار.", "مساندة عند الحاجة، دون قلق.", "تقرير دوري واضح عن حالة أنظمتكم."] },
        { name: "SECURE — التأمين", tagline: "تعزيز حماية الولوج والبيانات والشبكة والمعدات وفق المخاطر.", highlighted: false, benefits: ["نعزّز حماية الولوج وبيانات المرضى.", "نؤمّن الشبكة والمعدات حسب مخاطركم.", "توعية فرقكم بأكثر عمليات الاحتيال شيوعاً.", "أمن ملائم لمؤسستكم، دون مصطلحات معقّدة."] },
      ],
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
      baseline: "معلوماتية • استمرارية • أمن",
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
