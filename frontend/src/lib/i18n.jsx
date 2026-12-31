import { createContext, useContext, useEffect, useState } from "react";

export const translations = {
  "fr": {
    "title": "INFONEXUS | Conseil numérique pour cabinets médicaux à Marrakech",
    "nav": {
      "accueil": "Accueil",
      "expertises": "Services",
      "specialites": "Spécialités",
      "entreprise": "L’entreprise",
      "contact": "Contact",
      "preparer": "Guide pratique"
    },
    "common": {
      "contact": "Nous contacter",
      "zone": "Marrakech, Maroc",
      "menu": "Menu",
      "close": "Fermer le menu"
    },
    "hero": {
      "badge": "Conseil en santé numérique · Maroc",
      "title": "Le numérique",
      "accent": "au rythme de votre cabinet.",
      "subtitle": "À Marrakech, INFONEXUS accompagne les cabinets médicaux et les cliniques dans le choix de leurs outils, le classement des dossiers et la formation des équipes.",
      "services": "Explorer nos services",
      "alt": "Poste de travail lumineux avec un ordinateur portable et un second écran.",
      "skip": "Aller au contenu",
      "guide": "Préparer mon échange"
    },
    "expertise": {
      "label": "Nos services",
      "heading": "Que voulez-vous simplifier au cabinet ?",
      "benefit": "Ce que vous recevez",
      "services": [
        [
          "Choisir vos outils",
          "L’accueil et le praticien recopient les mêmes informations ? Nous repérons les étapes en double et examinons ce que vos outils actuels permettent déjà.",
          "Un plan d’action par ordre de priorité.",
          "Faire le point sur mes outils"
        ],
        [
          "Organiser vos documents",
          "Une radio sur un poste, un compte rendu sur un autre. Nous définissons avec vous où classer chaque pièce et comment identifier la bonne version.",
          "Un modèle de classement commun à l’équipe.",
          "Revoir mon classement"
        ],
        [
          "Former votre équipe",
          "Comment intégrer une nouvelle assistante sans interrompre les consultations ? Nous préparons avec vous des exercices sur des cas fictifs.",
          "Un guide de prise en main à garder au cabinet.",
          "Préparer une formation"
        ]
      ]
    },
    "specialties": {
      "label": "Vos métiers",
      "heading": "À chaque cabinet ses priorités",
      "dental": {
        "title": "Médecine dentaire",
        "status": "",
        "text": "La radio reçue ce matin est-elle la plus récente ? Nous aidons l’équipe à distinguer les examens et à les retrouver au fauteuil.",
        "action": "Préparer mon échange",
        "alt": "Dossiers papier classés à côté d’un ordinateur portable et d’un carnet."
      },
      "gyn": {
        "title": "Gynécologie et obstétrique",
        "status": "",
        "text": "Un compte rendu arrive entre deux consultations. Nous clarifions avec votre secrétariat qui le reçoit, où le classer et comment signaler sa réception.",
        "action": "Préparer mon échange",
        "alt": "Postes de secrétariat équipés d’ordinateurs portables et de casques avec microphone."
      },
      "other": [
        "Autres spécialités",
        "Vous ouvrez un cabinet ou vous accueillez un nouveau collègue ? Partons de vos habitudes de travail.",
        "Préparer mon projet"
      ],
      "clinic": [
        "Cliniques et centres médicaux",
        "Quand plusieurs services partagent un document, comment savoir qui prend le relais ?",
        "Préparer la coordination"
      ]
    },
    "contact": {
      "label": "Contact professionnel",
      "heading": "Parlons de votre projet",
      "paragraph": "Appelez-nous ou demandez un rappel. Ensemble, nous identifierons la première tâche à simplifier et les personnes à associer à la discussion.",
      "callDirect": "Appelez-nous",
      "whatsappSub": "Écrivez-nous sur WhatsApp",
      "writeUs": "Envoyez-nous un e-mail",
      "zoneLabel": "Localisation",
      "request": "Demander un rappel",
      "audience": "Pour un rendez-vous médical, contactez directement votre praticien.",
      "fields": {
        "nom": "Votre nom",
        "etablissement": "Cabinet ou établissement",
        "telephone": "Téléphone professionnel",
        "specialite": "Votre activité",
        "sujet": "Objet de la demande",
        "message": "Moment préféré",
        "langue": "Langue du rappel"
      },
      "options": {
        "specialite": {
          "": "À préciser",
          "dentaire": "Médecine dentaire",
          "gynecologie": "Gynécologie-obstétrique",
          "clinique": "Clinique",
          "autre": "Autre spécialité"
        },
        "sujet": {
          "": "Choisir un sujet",
          "accompagnement": "Organisation du cabinet",
          "stockage": "Classement des documents",
          "formation": "Formation de l’équipe",
          "autre": "Autre demande"
        }
      },
      "placeholders": {
        "nom": "Nom et prénom",
        "etablissement": "Nom de la structure",
        "telephone": "+212 …"
      },
      "submit": "Envoyer ma demande",
      "submitting": "Envoi en cours…",
      "privacy": "INFONEXUS reçoit votre demande par e-mail pour vous recontacter. Utilisez vos coordonnées professionnelles, sans nom de patient ni donnée médicale.",
      "validationError": "Vérifiez votre nom et votre numéro de téléphone professionnel (7 à 15 chiffres).",
      "success": "Votre demande a été envoyée. Nous vous rappellerons pour en discuter.",
      "error": "Envoi non confirmé. Votre saisie est conservée. Réessayez ou contactez-nous par téléphone.",
      "preview": "Aperçu hors ligne. L’envoi du formulaire est désactivé.",
      "optional": "facultatif",
      "faqTitle": "Questions fréquentes"
    },
    "footer": {
      "tagline": "Conseil numérique, organisation des documents et formation des équipes de santé au Maroc.",
      "navTitle": "Navigation",
      "contactTitle": "Contact",
      "rights": "Tous droits réservés.",
      "baseline": "Marrakech, Maroc"
    },
    "company": {
      "label": "L’entreprise · Marrakech",
      "title": "Qui accompagne votre cabinet ?",
      "intro": "Implantée à Marrakech, INFONEXUS aide les professionnels de santé à organiser le travail entre l’accueil, les salles de consultation et les services administratifs.",
      "experience": "Votre interlocuteur est ingénieur en systèmes et réseaux. Depuis 2019, il accompagne des utilisateurs et supervise des infrastructures informatiques.",
      "action": "Parler de mon organisation",
      "steps": [
        [
          "Décrire une difficulté",
          "Expliquez-nous ce qui prend du temps, à l’accueil ou en consultation. Un exemple fictif suffit."
        ],
        [
          "Comprendre votre fonctionnement",
          "Nous identifions les outils utilisés, les personnes qui interviennent et les étapes qui se répètent."
        ],
        [
          "Définir les priorités",
          "Vous recevez le document convenu, par exemple un modèle de classement ou une liste de changements classés par priorité."
        ],
        [
          "Accompagner la prise en main",
          "Si une formation est prévue, votre équipe teste la procédure sur un cas fictif. Vous notez ensemble les ajustements à prévoir."
        ]
      ],
      "role": "Votre premier échange",
      "scope": "En français ou en arabe, nous examinons avec vous un exemple fictif. Vous identifiez la tâche à simplifier et les personnes à associer au projet.",
      "method": "Comment se déroule une mission ?"
    },
    "description": "À Marrakech, INFONEXUS accompagne cabinets médicaux, dentistes et cliniques dans le choix de leurs outils, le classement des dossiers et la formation des équipes."
  },
  "ar": {
    "title": "إنفونكسوس | استشارات رقمية للعيادات الطبية بمراكش",
    "nav": {
      "accueil": "الرئيسية",
      "expertises": "الخدمات",
      "specialites": "التخصصات",
      "entreprise": "عن الشركة",
      "contact": "التواصل",
      "preparer": "دليل عملي"
    },
    "common": {
      "contact": "تواصلوا معنا",
      "zone": "مراكش، المغرب",
      "menu": "القائمة",
      "close": "إغلاق القائمة"
    },
    "hero": {
      "badge": "استشارات في الصحة الرقمية · المغرب",
      "title": "حلول رقمية",
      "accent": "تناسب إيقاع عيادتكم.",
      "subtitle": "تواكب إنفونكسوس بمراكش العيادات والمصحات في اختيار أدواتها الرقمية وتنظيم ملفاتها وتكوين فرقها.",
      "services": "اكتشفوا خدماتنا",
      "alt": "مكتب مضاء بنور النهار يضمّ حاسوباً محمولاً وشاشة إضافية.",
      "skip": "الانتقال إلى المحتوى",
      "guide": "التحضير للمكالمة"
    },
    "expertise": {
      "label": "خدماتنا",
      "heading": "ما الذي تودّون تبسيطه في العيادة؟",
      "benefit": "ما تحصلون عليه",
      "services": [
        [
          "اختيار الأدوات",
          "هل يعيد الطبيب إدخال المعلومات التي سجّلها موظف الاستقبال؟ نحدّد الخطوات المتكرّرة ونراجع ما تتيحه أدواتكم الحالية.",
          "خطة عمل مرتّبة حسب الأولويات.",
          "مراجعة أدواتنا"
        ],
        [
          "تنظيم الوثائق",
          "صورة أشعة على حاسوب وتقرير على آخر. نتّفق معكم على مكان حفظ كل وثيقة وكيفية التعرّف على النسخة المعتمدة.",
          "نموذج تصنيف موحّد للفريق.",
          "مراجعة تصنيفنا"
        ],
        [
          "تكوين الفريق",
          "كيف تواكبون مساعدة جديدة دون إيقاف الاستشارات؟ نعدّ معكم تمارين مبنية على حالات افتراضية.",
          "دليل عملي يحتفظ به الفريق في العيادة.",
          "التحضير للتكوين"
        ]
      ]
    },
    "specialties": {
      "label": "تخصصاتكم",
      "heading": "لكل عيادة أولوياتها",
      "dental": {
        "title": "طب الأسنان",
        "status": "",
        "text": "هل صورة الأشعة التي وصلت اليوم هي الأحدث؟ نساعد الفريق على تمييز الفحوصات والعثور عليها أثناء العلاج.",
        "action": "التحضير للمكالمة",
        "alt": "ملفات ورقية مرتّبة بجانب حاسوب محمول ودفتر ملاحظات."
      },
      "gyn": {
        "title": "طب النساء والتوليد",
        "status": "",
        "text": "عندما يصل تقرير بين استشارتين، نحدّد مع فريق الاستقبال من يتسلّمه وأين يحفظه وكيف يُشعر الطبيب بوصوله.",
        "action": "التحضير للمكالمة",
        "alt": "مكاتب للسكرتارية مجهّزة بحواسيب محمولة وسمّاعات رأس مع ميكروفون."
      },
      "other": [
        "تخصصات أخرى",
        "هل تفتتحون عيادة أو تستقبلون زميلاً جديداً؟ لننطلق من طريقتكم في العمل.",
        "التحضير لمشروعنا"
      ],
      "clinic": [
        "المصحات والمراكز الطبية",
        "عندما تتشارك عدة مصالح وثيقة، كيف نحدّد من يتولّى الخطوة التالية؟",
        "تنسيق العمل بين المصالح"
      ]
    },
    "contact": {
      "label": "تواصل مهني",
      "heading": "لنتحدث عن مشروعكم",
      "paragraph": "حدّدوا ما ترغبون في تبسيطه داخل العيادة. خلال الاتصال الأول نراجع معكم الأدوات التي تستخدمونها ونحدد الخطوة التالية.",
      "callDirect": "اتصلوا بنا",
      "whatsappSub": "راسلونا عبر واتساب",
      "writeUs": "راسلونا عبر البريد الإلكتروني",
      "zoneLabel": "الموقع",
      "request": "طلب اتصال هاتفي",
      "audience": "لحجز موعد طبي، يُرجى التواصل مباشرة مع الطبيب المعالج.",
      "fields": {
        "nom": "الاسم الكامل",
        "etablissement": "العيادة أو المؤسسة",
        "telephone": "هاتف العمل",
        "specialite": "نشاطكم",
        "sujet": "موضوع الطلب",
        "message": "وقت الاتصال المفضّل",
        "langue": "لغة المكالمة"
      },
      "options": {
        "specialite": {
          "": "تحديد التخصص",
          "dentaire": "طب الأسنان",
          "gynecologie": "طب النساء والتوليد",
          "clinique": "مصحة",
          "autre": "تخصص آخر"
        },
        "sujet": {
          "": "اختيار موضوع",
          "accompagnement": "تنظيم العيادة",
          "stockage": "تصنيف الوثائق",
          "formation": "تكوين الفريق",
          "autre": "طلب آخر"
        }
      },
      "placeholders": {
        "nom": "الاسم العائلي والشخصي",
        "etablissement": "اسم المؤسسة",
        "telephone": "+212 …"
      },
      "submit": "إرسال الطلب",
      "submitting": "جارٍ الإرسال…",
      "privacy": "تتلقى إنفونكسوس طلبكم عبر البريد الإلكتروني للتواصل معكم. استخدموا بياناتكم المهنية فقط، دون أسماء المرضى أو أي معلومات طبية.",
      "validationError": "تحقّقوا من الاسم ورقم هاتف العمل (من 7 إلى 15 رقماً).",
      "success": "تم إرسال طلبكم. سنتّصل بكم لمناقشة احتياجاتكم.",
      "error": "تعذّر تأكيد الإرسال. ما أدخلتموه لا يزال ظاهراً. حاولوا مجدداً أو اتصلوا بنا هاتفياً.",
      "preview": "هذه معاينة دون اتصال بالإنترنت. إرسال الطلبات معطّل.",
      "optional": "اختياري",
      "faqTitle": "أسئلة شائعة"
    },
    "footer": {
      "tagline": "استشارات رقمية وتنظيم الوثائق وتكوين فرق الرعاية الصحية بالمغرب.",
      "navTitle": "تصفّح الموقع",
      "contactTitle": "التواصل",
      "rights": "جميع الحقوق محفوظة.",
      "baseline": "مراكش، المغرب"
    },
    "company": {
      "label": "عن الشركة · مراكش",
      "title": "من يواكب عيادتكم؟",
      "intro": "تساعد إنفونكسوس بمراكش مهنيي الصحة على تنظيم العمل بين الاستقبال وقاعات الاستشارة والمصالح الإدارية.",
      "experience": "يرافقكم في الجوانب التقنية مهندس نظم وشبكات يعمل منذ عام 2019 في مراقبة الأنظمة المعلوماتية ومواكبة المستخدمين.",
      "action": "مناقشة طريقة العمل",
      "steps": [
        [
          "وصف الصعوبة",
          "حدّثونا عمّا يستغرق وقتاً في الاستقبال أو أثناء الاستشارة. يكفي مثال افتراضي."
        ],
        [
          "فهم طريقة العمل",
          "نحدّد معكم الأدوات المستخدمة وأدوار الفريق والخطوات التي تتكرر."
        ],
        [
          "تحديد الأولويات",
          "تتسلّمون الوثيقة المتّفق عليها، مثل نموذج تصنيف أو قائمة تغييرات مرتبة حسب الأولوية."
        ],
        [
          "مواكبة الفريق",
          "إذا شمل العرض تكويناً، يجرّب الفريق الطريقة على حالة افتراضية ونحدّد معاً التعديلات المطلوبة."
        ]
      ],
      "role": "اللقاء الأول",
      "scope": "ندرس معكم مثالاً افتراضياً بالعربية أو الفرنسية ونحدّد المهمة التي ترغبون في تبسيطها والأشخاص المعنيين بها.",
      "method": "كيف تتم المواكبة؟"
    },
    "description": "تواكب إنفونكسوس بمراكش العيادات الطبية وعيادات الأسنان والمصحات في اختيار الأدوات الرقمية وتنظيم الملفات وتكوين الفرق."
  }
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
    const page = translations[lang];
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", page.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", page.description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", lang + "_MA");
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
          lang={l}
          aria-label={l === "ar" ? "AR · العربية" : "FR · Français"}
          onClick={() => {
            if (lang === l) return;
            const section = Array.from(document.querySelectorAll("main > section, footer"))
              .find(el => el.getBoundingClientRect().bottom > 95);
            const top = section?.getBoundingClientRect().top;
            setLang(l);
            if (section) requestAnimationFrame(async () => {
              await document.fonts.ready;
              window.scrollBy(0, section.getBoundingClientRect().top - top);
            });
          }}
          aria-pressed={lang === l}
          className={`px-2.5 py-2 rounded-full transition-colors duration-200 ${
            lang === l ? "bg-navy text-white" : "text-slate-500 hover:text-navy"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
