import { createContext, useContext, useEffect, useState } from "react";

export const translations = {
  fr: {
    title: "INFONEXUS | Conseil et solutions numériques en santé au Maroc",
    nav: { accueil: "L’entreprise", expertises: "Nos expertises", specialites: "Spécialités", contact: "Contact" },
    common: { contact: "Parler de mon projet", zone: "Marrakech, Maroc", menu: "Menu", close: "Fermer le menu" },
    hero: {
      badge: "INFONEXUS · Marrakech, Maroc",
      lines: [
        [{ t: "Le numérique " }],
        [{ t: "au service de " }],
        [{ t: "votre cabinet.", accent: true }],
      ],
      subtitle: "INFONEXUS aide les professionnels de santé au Maroc à choisir leurs outils et à organiser leurs dossiers. Nous développons aussi des logiciels métier.",
      discover: "Nos expertises",
      sectors: "Voir les spécialités",
      imageAlt: "Bureau de consultation et table d’examen dans un cabinet médical.",
      hospitalAlt: "Couloir d’hôpital éclairé par de grandes fenêtres.",
    },
    expertise: {
      label: "Nos expertises",
      heading: "De quoi votre cabinet a-t-il besoin ?",
      areas: [
        {
          title: "Conseil et accompagnement",
          alt: "Ordinateur portable et stéthoscope sur un bureau.",
          text: "Votre équipe saisit deux fois les mêmes informations ? Nous repérons les tâches répétitives et vous aidons à choisir les outils à conserver ou à adapter.",
        },
        {
          title: "Documents et stockage",
          alt: "Trieur ouvert avec des documents répartis par catégorie.",
          text: "Pour retrouver facilement une radio ou un compte rendu, nous définissons avec vous le classement des fichiers, les accès et l’espace nécessaire. Le cloud personnalisé est à l’étude.",
        },
        {
          title: "Logiciels métier",
          alt: "Ordinateur affichant une maquette de l’agenda du cabinet avec deux rendez-vous fictifs.",
          text: "INFONEXUS MEDICAL est en développement. L’application reliera les rendez-vous, le dossier patient et les ordonnances. La première maquette illustre le suivi en gynécologie.",
        },
      ],
      agenda: { heading: "Agenda du cabinet", sample: "Exemple", visits: ["Consultation", "Suivi"] },
    },
    specialties: {
      label: "Spécialités",
      heading: "À chaque cabinet ses priorités",
      dental: {
        title: "Médecine dentaire",
        status: "Étude des besoins documentaires",
        text: "Comment retrouver les radios, les photos et les devis liés à un plan de traitement ? Nous étudions avec vous le classement des dossiers et vos besoins de stockage.",
        action: "Parler du stockage de mes fichiers",
        alt: "Fauteuil de soins et écran sur bras articulé dans un cabinet dentaire.",
      },
      gyn: {
        title: "Gynécologie et obstétrique",
        status: "Application en développement",
        text: "D’une visite à l’autre, comment garder le fil du suivi de grossesse ? Explorez un dossier fictif dans la maquette d’INFONEXUS MEDICAL.",
        action: "Explorer la maquette",
        hide: "Masquer la maquette",
        alt: "Échographe avec son écran de contrôle et ses sondes en salle d’examen.",
      },
      other: {
        title: "Vous exercez une autre spécialité ?",
        text: "Décrivez une difficulté de votre quotidien, comme le partage des comptes rendus ou le suivi entre deux séances. Nous étudierons votre besoin avec vous.",
        action: "Décrire mon besoin",
      },
    },
    application: {
      label: "INFONEXUS MEDICAL · En développement",
      heading: "Du rendez-vous à l’ordonnance",
      before: "Depuis l’agenda du cabinet, ouvrez le dossier de la patiente. Avant la consultation, vous pouvez relire vos notes et consulter les résultats des examens précédents.",
      during: "Consignez vos observations, préparez l’ordonnance et fixez le prochain contrôle. L’ordonnance reste associée à la visite.",
      presentation: "Demander une présentation guidée",
      explanation: "Nous vous rappelons pour convenir d’une présentation d’INFONEXUS MEDICAL sur un dossier fictif.",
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
      label: "Contact professionnel", heading: "Parlons de votre projet",
      paragraph: "Vous souhaitez réorganiser vos outils, anticiper vos besoins de stockage ou découvrir INFONEXUS MEDICAL ? Indiquez-nous vos priorités pour préparer notre échange.",
      callDirect: "Appelez-nous", whatsappSub: "Écrivez-nous sur WhatsApp", writeUs: "Envoyez-nous un e-mail",
      zoneLabel: "Localisation", request: "Demander un rappel", audience: "Pour un rendez-vous médical, contactez directement votre praticien.",
      fields: { nom: "Votre nom", etablissement: "Cabinet ou établissement", telephone: "Téléphone professionnel", specialite: "Votre spécialité", sujet: "Objet de la demande", message: "Message (facultatif)" },
      options: {
        specialite: { "": "À préciser", dentaire: "Médecine dentaire", gynecologie: "Gynécologie-obstétrique", autre: "Autre spécialité" },
        sujet: { "": "Choisir un sujet", accompagnement: "Conseil et accompagnement", stockage: "Documents et stockage", logiciel: "Logiciel métier", presentation: "Présentation guidée", autre: "Autre demande" },
      },
      placeholders: { nom: "Nom et prénom", etablissement: "Nom de la structure", telephone: "+212 …", message: "Votre besoin et vos disponibilités" },
      submit: "Envoyer ma demande", submitting: "Envoi en cours…",
      privacy: "Indiquez uniquement vos coordonnées professionnelles. Ne partagez aucun nom de patient ni aucune donnée médicale.",
      validationError: "Vérifiez votre nom et votre numéro de téléphone professionnel (7 à 15 chiffres).",
      success: "Votre demande a été envoyée. Nous vous rappellerons pour en discuter.",
      error: "Envoi non confirmé. Votre saisie est conservée. Réessayez ou contactez-nous par téléphone.",
      preview: "Aperçu hors ligne. L’envoi du formulaire est désactivé.",
    },
    footer: {
      tagline: "Conseil, organisation documentaire et logiciels métier pour les professionnels de santé au Maroc.",
      navTitle: "Navigation", contactTitle: "Contact", social: "Suivez-nous", rights: "Tous droits réservés.",
      baseline: "Marrakech, Maroc",
    },
  },
  ar: {
    title: "إنفونكسوس | استشارات وحلول رقمية لقطاع الصحة بالمغرب",
    nav: { accueil: "من نحن", expertises: "مجالات خبرتنا", specialites: "التخصصات", contact: "تواصل معنا" },
    common: { contact: "لنتحدث عن مشروعكم", zone: "مراكش، المغرب", menu: "القائمة", close: "إغلاق القائمة" },
    hero: {
      badge: "إنفونكسوس · مراكش، المغرب",
      lines: [[{ t: "حلول رقمية " }], [{ t: "في خدمة " }], [{ t: "عيادتكم.", accent: true }]],
      subtitle: "تساعد إنفونكسوس مهنيي الصحة في المغرب على اختيار أدوات العمل وتنظيم الملفات. ونطوّر أيضاً برامج تناسب طبيعة عملكم.",
      discover: "مجالات خبرتنا",
      sectors: "استكشفوا التخصصات",
      imageAlt: "مكتب وطاولة فحص داخل عيادة طبية.",
      hospitalAlt: "ممرّ في مستشفى تضيئه نوافذ كبيرة.",
    },
    expertise: {
      label: "مجالات خبرتنا",
      heading: "ما الذي تحتاج إليه عيادتكم؟",
      areas: [
        {
          title: "الاستشارة والمواكبة",
          alt: "حاسوب محمول وسماعة طبية على مكتب.",
          text: "هل يُدخل فريقكم المعلومات نفسها مرتين؟ نحدّد المهام المتكرّرة ونساعدكم على اختيار الأدوات التي تستحقّ الإبقاء عليها أو تعديلها.",
        },
        {
          title: "تنظيم الوثائق وتخزينها",
          alt: "حافظة مفتوحة تضمّ وثائق مرتّبة حسب الفئة.",
          text: "لتسهيل العثور على صور الأشعة والتقارير، نحدّد معكم طريقة تصنيف الملفات وصلاحيات الوصول وسعة التخزين المطلوبة. وندرس حالياً خيار التخزين السحابي المخصّص.",
        },
        {
          title: "برامج لإدارة العيادات",
          alt: "حاسوب يعرض نموذجاً لجدول العيادة يضمّ موعدين افتراضيين.",
          text: "تطبيق إنفونكسوس ميديكال قيد التطوير. سيربط المواعيد بملف المريض والوصفات الطبية. يوضّح النموذج الأول طريقة المتابعة في عيادة طب النساء والتوليد.",
        },
      ],
      agenda: { heading: "مواعيد العيادة", sample: "مثال", visits: ["استشارة", "متابعة"] },
    },
    specialties: {
      label: "التخصصات",
      heading: "لكل عيادة أولوياتها",
      dental: {
        title: "طب الأسنان",
        status: "دراسة احتياجات إدارة الوثائق",
        text: "كيف تجدون صور الأشعة والصور الفوتوغرافية وتقديرات التكلفة المرتبطة بكل خطة علاج؟ ندرس معكم طريقة تصنيف الملفات وسعة التخزين المطلوبة.",
        action: "مناقشة احتياجات التخزين",
        alt: "كرسي علاج وشاشة مثبّتة على ذراع متحرّكة في عيادة طب الأسنان.",
      },
      gyn: {
        title: "طب النساء والتوليد",
        status: "التطبيق قيد التطوير",
        text: "كيف تتابعون الحمل من زيارة إلى أخرى؟ استكشفوا ملف مريضة افتراضياً في النموذج التفاعلي لتطبيق إنفونكسوس ميديكال.",
        action: "استكشاف النموذج",
        hide: "إخفاء النموذج",
        alt: "جهاز تصوير بالموجات فوق الصوتية مع شاشة ومجسّات في غرفة الفحص.",
      },
      other: {
        title: "هل تعملون في تخصص آخر؟",
        text: "حدّثونا عن صعوبة تواجهونها يومياً، مثل مشاركة التقارير أو متابعة المرضى بين الجلسات. سندرس معكم ما تحتاجونه.",
        action: "شرح احتياجات العيادة",
      },
    },
    application: {
      label: "إنفونكسوس ميديكال · قيد التطوير",
      heading: "من حجز الموعد إلى إعداد الوصفة",
      before: "افتحوا ملف المريضة من جدول مواعيد العيادة. قبل استقبالها، راجعوا ملاحظات الزيارة السابقة ونتائج الفحوصات.",
      during: "دوّنوا ملاحظاتكم وأعدّوا الوصفة الطبية وحدّدوا الموعد المقبل. تُحفظ الوصفة ضمن سجل الزيارة.",
      presentation: "طلب عرض للتطبيق",
      explanation: "نتّصل بكم لتحديد موعد لعرض تطبيق إنفونكسوس ميديكال باستخدام ملف افتراضي.",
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
      label: "تواصل مهني", heading: "لنتحدث عن مشروعكم",
      paragraph: "هل ترغبون في تنظيم أدوات العمل أو تقدير سعة التخزين المطلوبة أو التعرّف على إنفونكسوس ميديكال؟ شاركونا أولوياتكم لنستعدّ للمكالمة.",
      callDirect: "اتصلوا بنا", whatsappSub: "راسلونا عبر واتساب", writeUs: "راسلونا عبر البريد الإلكتروني",
      zoneLabel: "الموقع", request: "طلب اتصال هاتفي", audience: "لحجز موعد طبي، يُرجى التواصل مباشرة مع الطبيب المعالج.",
      fields: { nom: "الاسم الكامل", etablissement: "العيادة أو المؤسسة", telephone: "هاتف العمل", specialite: "تخصصكم", sujet: "موضوع الطلب", message: "رسالة (اختيارية)" },
      options: {
        specialite: { "": "تحديد التخصص", dentaire: "طب الأسنان", gynecologie: "طب النساء والتوليد", autre: "تخصص آخر" },
        sujet: { "": "اختيار موضوع", accompagnement: "الاستشارة والمواكبة", stockage: "الوثائق والتخزين", logiciel: "برنامج لإدارة العيادة", presentation: "عرض إنفونكسوس ميديكال", autre: "طلب آخر" },
      },
      placeholders: { nom: "الاسم العائلي والشخصي", etablissement: "اسم المؤسسة", telephone: "+212 …", message: "احتياجاتكم والأوقات المناسبة للاتصال بكم" },
      submit: "إرسال الطلب", submitting: "جارٍ الإرسال…",
      privacy: "استخدموا بيانات التواصل المهنية فقط. يُرجى عدم ذكر أسماء المرضى أو أي معلومات طبية.",
      validationError: "تحقّقوا من الاسم ورقم هاتف العمل (من 7 إلى 15 رقماً).",
      success: "تم إرسال طلبكم. سنتّصل بكم لمناقشة احتياجاتكم.",
      error: "تعذّر تأكيد الإرسال. ما أدخلتموه لا يزال ظاهراً. حاولوا مجدداً أو اتصلوا بنا هاتفياً.",
      preview: "هذه معاينة دون اتصال بالإنترنت. إرسال الطلبات معطّل.",
    },
    footer: {
      tagline: "استشارات وتنظيم للوثائق وبرامج متخصّصة لمهنيي الصحة في المغرب.",
      navTitle: "تصفّح الموقع", contactTitle: "التواصل", social: "تابعونا", rights: "جميع الحقوق محفوظة.",
      baseline: "مراكش، المغرب",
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
