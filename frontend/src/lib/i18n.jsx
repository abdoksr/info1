import { createContext, useContext, useEffect, useState } from "react";

export const translations = {
  "fr": {
    "title": "INFONEXUS | Conseil et solutions numériques en santé au Maroc",
    "nav": {
      "accueil": "Accueil",
      "expertises": "Services",
      "specialites": "Spécialités",
      "logiciel": "Logiciel",
      "entreprise": "L’entreprise",
      "contact": "Contact"
    },
    "common": {
      "contact": "Nous contacter",
      "zone": "Marrakech, Maroc",
      "menu": "Menu",
      "close": "Fermer le menu"
    },
    "hero": {
      "badge": "Santé numérique · Marrakech, Maroc",
      "title": "Moins de ressaisies.",
      "accent": "Des dossiers faciles à retrouver.",
      "subtitle": "INFONEXUS accompagne les cabinets médicaux, les dentistes et les cliniques dans le choix de leurs outils, le classement de leurs documents et le développement de logiciels métier.",
      "services": "Découvrir nos services",
      "alt": "Cabinet dentaire lumineux équipé d’un ordinateur et d’un fauteuil de soins."
    },
    "expertise": {
      "label": "Nos services",
      "heading": "Comment simplifier le travail au cabinet ?",
      "available": "Disponible",
      "services": [
        {
          "title": "Conseil et choix des outils",
          "text": "Vous saisissez deux fois les mêmes informations ? Nous repérons les étapes qui se répètent et vous proposons un plan d’action adapté aux outils que vous utilisez déjà.",
          "sample": "Exemple de plan d’action pour l’accueil",
          "rows": [
            "Repérer les champs saisis dans deux logiciels.",
            "Choisir une fiche de référence pour le cabinet.",
            "Tester la nouvelle procédure sur un dossier fictif."
          ],
          "cta": "Faire le point sur mes outils"
        },
        {
          "title": "Classement et capacité de stockage",
          "text": "Nous définissons avec vous où ranger les comptes rendus, les radios et les devis. Vous obtenez un modèle de classement et une estimation de l’espace nécessaire.",
          "sample": "Exemple de classement en cabinet dentaire",
          "rows": [
            "Dossier fictif 042 · Plan de traitement",
            "Imagerie · Radio panoramique du 5 mars",
            "Devis · Version validée du 7 mars"
          ],
          "cta": "Évaluer mes besoins de stockage"
        }
      ],
      "study": "Cloud personnalisé à l’étude.",
      "cloud": "Nous pouvons estimer l’espace nécessaire dès aujourd’hui. Le service d’hébergement de fichiers n’est pas encore disponible."
    },
    "specialties": {
      "label": "Spécialités",
      "heading": "À chaque cabinet ses priorités",
      "dental": {
        "title": "Médecine dentaire",
        "status": "Étude des besoins documentaires",
        "text": "Comment retrouver les radios, les photos et les devis liés à un plan de traitement ? Nous étudions avec vous le classement des dossiers et vos besoins de stockage.",
        "action": "Parler du stockage de mes fichiers",
        "alt": "Fauteuil de soins et écran sur bras articulé dans un cabinet dentaire."
      },
      "gyn": {
        "title": "Gynécologie et obstétrique",
        "status": "Application en développement",
        "text": "Comment suivre une grossesse d’une consultation à l’autre ? Découvrez le prototype d’INFONEXUS MEDICAL et un exemple interactif sur un dossier fictif.",
        "action": "Voir le logiciel en développement",
        "alt": "Échographe avec son écran de contrôle et ses sondes en salle d’examen."
      },
      "other": {
        "title": "Une autre spécialité ou plusieurs services en clinique ?",
        "text": "Par exemple, comment transmettre un compte rendu de l’accueil au bon service ? Décrivez le parcours du document, sans joindre de données de patient.",
        "action": "Décrire mon besoin"
      }
    },
    "application": {
      "label": "INFONEXUS MEDICAL · En développement",
      "heading": "Du rendez-vous à l’ordonnance",
      "before": "Depuis l’agenda du cabinet, ouvrez le dossier de la patiente. Avant la consultation, vous pouvez relire vos notes et consulter les résultats des examens précédents.",
      "during": "Consignez vos observations, préparez l’ordonnance et fixez le prochain contrôle. L’ordonnance reste associée à la visite.",
      "presentation": "Demander une présentation guidée",
      "explanation": "Nous vous rappelons pour convenir d’une présentation d’INFONEXUS MEDICAL sur un dossier fictif.",
      "example": "Suivi de grossesse",
      "fiction": "Dossier fictif",
      "hint": "Sélectionnez une visite pour en voir le détail.",
      "caption": "Maquette interactive avec des données fictives",
      "visits": [
        {
          "date": "5 mars",
          "title": "Première visite prénatale",
          "time": "09 h 30",
          "rows": [
            [
              "Dossier",
              "Antécédents et observations consignés."
            ],
            [
              "Suivi",
              "Prochaine visite fixée au 2 avril."
            ]
          ]
        },
        {
          "date": "2 avril",
          "title": "Consultation de suivi",
          "time": "11 h 00",
          "rows": [
            [
              "Examen",
              "Compte rendu d’échographie ajouté au dossier."
            ],
            [
              "Ordonnance",
              "Ordonnance du jour prête à imprimer."
            ]
          ]
        },
        {
          "date": "30 avril",
          "title": "Prochain rendez-vous",
          "time": "10 h 00",
          "rows": [
            [
              "Agenda",
              "Créneau réservé pour la visite prénatale."
            ],
            [
              "À revoir",
              "Questions de la patiente sur le dernier examen."
            ]
          ]
        }
      ]
    },
    "contact": {
      "label": "Contact professionnel",
      "heading": "Parlons de votre projet",
      "paragraph": "Indiquez ce que vous aimeriez simplifier au cabinet. Lors du premier échange, nous faisons le point sur vos outils et déterminons avec vous la prochaine étape.",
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
        "specialite": "Votre spécialité",
        "sujet": "Objet de la demande",
        "message": "Message (facultatif)"
      },
      "options": {
        "specialite": {
          "": "À préciser",
          "dentaire": "Médecine dentaire",
          "gynecologie": "Gynécologie-obstétrique",
          "autre": "Autre spécialité"
        },
        "sujet": {
          "": "Choisir un sujet",
          "accompagnement": "Conseil et accompagnement",
          "stockage": "Documents et stockage",
          "logiciel": "Logiciel métier",
          "presentation": "Présentation guidée",
          "autre": "Autre demande"
        }
      },
      "placeholders": {
        "nom": "Nom et prénom",
        "etablissement": "Nom de la structure",
        "telephone": "+212 …",
        "message": "Votre besoin et vos disponibilités"
      },
      "submit": "Envoyer ma demande",
      "submitting": "Envoi en cours…",
      "privacy": "INFONEXUS reçoit votre demande par e-mail pour vous recontacter. Utilisez vos coordonnées professionnelles, sans nom de patient ni donnée médicale.",
      "validationError": "Vérifiez votre nom et votre numéro de téléphone professionnel (7 à 15 chiffres).",
      "success": "Votre demande a été envoyée. Nous vous rappellerons pour en discuter.",
      "error": "Envoi non confirmé. Votre saisie est conservée. Réessayez ou contactez-nous par téléphone.",
      "preview": "Aperçu hors ligne. L’envoi du formulaire est désactivé.",
      "optional": "facultatif",
      "faqTitle": "Questions fréquentes",
      "faq": [
        {
          "question": "Quelles informations puis-je partager ?",
          "answer": "Un nom, un numéro professionnel et quelques mots sur votre besoin suffisent. Gardez les dossiers, les images et toute information sur vos patients au cabinet."
        },
        {
          "question": "Comment obtenir un tarif ?",
          "answer": "Précisez le nombre de postes, les outils utilisés et ce que vous souhaitez changer. Ces éléments nous aident à évaluer votre demande avant de parler de tarif."
        },
        {
          "question": "Comment joindre l’équipe ?",
          "answer": "Appelez-nous, écrivez-nous par WhatsApp ou par e-mail. Pour être rappelé, indiquez vos disponibilités dans le formulaire."
        },
        {
          "question": "Le stockage cloud et le logiciel sont-ils disponibles ?",
          "answer": "Le stockage cloud est à l’étude. Le logiciel de gynécologie-obstétrique INFONEXUS MEDICAL est en développement. Vous pouvez demander une présentation guidée sur un dossier fictif."
        }
      ]
    },
    "footer": {
      "tagline": "Conseil, organisation documentaire et logiciels métier pour les professionnels de santé au Maroc.",
      "navTitle": "Navigation",
      "contactTitle": "Contact",
      "social": "Suivez-nous",
      "rights": "Tous droits réservés.",
      "baseline": "Marrakech, Maroc"
    },
    "software": {
      "label": "Logiciel métier · En développement",
      "text": "La première version s’adresse aux cabinets de gynécologie-obstétrique. Elle réunit l’agenda, le dossier de la patiente et les ordonnances dans un même espace.",
      "details": "Depuis le tableau de bord, le praticien repère les arrivées en salle d’attente et les ordonnances à finaliser.",
      "guided": "Lors de la présentation, nous parcourons avec vous une consultation fictive, du rendez-vous à l’ordonnance.",
      "show": "Explorer un exemple de suivi de grossesse",
      "hide": "Masquer l’exemple de suivi",
      "caption": "Tableau de bord du prototype · Données fictives",
      "alt": "Tableau de bord de démonstration avec sept rendez-vous, deux patientes en salle d’attente et un brouillon d’ordonnance.",
      "zoom": "Agrandir l’écran",
      "close": "Fermer l’aperçu"
    },
    "company": {
      "label": "L’entreprise · Marrakech",
      "title": "Une méthode qui part de votre cabinet",
      "intro": "INFONEXUS est une entreprise de technologies de santé basée à Marrakech. Nous travaillons avec les professionnels de santé pour adapter leurs outils numériques aux habitudes de leurs équipes.",
      "experience": "Notre approche s’appuie sur une expérience en ingénierie des systèmes et réseaux, en supervision informatique et en accompagnement des utilisateurs depuis 2019.",
      "action": "Échanger sur mon organisation",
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
          "Proposer un changement concret",
          "Nous vous présentons une procédure, un modèle de classement ou une piste de logiciel, selon votre besoin."
        ],
        [
          "Vérifier avec votre équipe",
          "Vous essayez la proposition sur un cas fictif. Nous décidons ensemble des ajustements utiles."
        ]
      ]
    }
  },
  "ar": {
    "title": "إنفونكسوس | استشارات وحلول رقمية لقطاع الصحة بالمغرب",
    "nav": {
      "accueil": "الرئيسية",
      "expertises": "الخدمات",
      "specialites": "التخصصات",
      "logiciel": "البرنامج",
      "entreprise": "عن الشركة",
      "contact": "التواصل"
    },
    "common": {
      "contact": "تواصلوا معنا",
      "zone": "مراكش، المغرب",
      "menu": "القائمة",
      "close": "إغلاق القائمة"
    },
    "hero": {
      "badge": "الصحة الرقمية · مراكش، المغرب",
      "title": "قلّلوا تكرار إدخال البيانات.",
      "accent": "واعثروا على الملفات بسهولة.",
      "subtitle": "تساعد إنفونكسوس العيادات الطبية وعيادات الأسنان والمصحات على اختيار أدواتها الرقمية وتنظيم وثائقها وتصميم برامج تناسب طريقة عملها.",
      "services": "اكتشفوا خدماتنا",
      "alt": "عيادة أسنان مضاءة بنور النهار ومجهزة بحاسوب وكرسي للعلاج."
    },
    "expertise": {
      "label": "خدماتنا",
      "heading": "كيف نسهّل العمل اليومي داخل العيادة؟",
      "available": "متاح حالياً",
      "services": [
        {
          "title": "الاستشارة واختيار الأدوات",
          "text": "هل تُدخلون المعلومات نفسها أكثر من مرة؟ نحدّد معكم الخطوات المتكرّرة ونقترح خطة عمل تراعي البرامج التي تستخدمونها حالياً.",
          "sample": "مثال على خطة عمل لمكتب الاستقبال",
          "rows": [
            "تحديد البيانات التي تُسجّل في برنامجين.",
            "اعتماد بطاقة واحدة مرجعاً للعيادة.",
            "تجربة الطريقة الجديدة على ملف افتراضي."
          ],
          "cta": "مراجعة الأدوات التي أستخدمها"
        },
        {
          "title": "تنظيم الوثائق وتقدير سعة التخزين",
          "text": "نحدّد معكم أين تحفظون التقارير وصور الأشعة وعروض الأسعار. تحصلون على نموذج لتصنيف الملفات وتقدير لمساحة التخزين المطلوبة.",
          "sample": "مثال على ترتيب الملفات في عيادة أسنان",
          "rows": [
            "ملف افتراضي 042 · خطة العلاج",
            "صور الأشعة · صورة بانورامية بتاريخ 5 مارس",
            "عروض الأسعار · النسخة المعتمدة بتاريخ 7 مارس"
          ],
          "cta": "تقدير احتياجات التخزين"
        }
      ],
      "study": "التخزين السحابي المخصّص قيد الدراسة.",
      "cloud": "يمكنكم الآن طلب تقدير لسعة التخزين المطلوبة. خدمة استضافة الملفات لدى إنفونكسوس غير متاحة بعد."
    },
    "specialties": {
      "label": "التخصصات",
      "heading": "لكل عيادة أولوياتها",
      "dental": {
        "title": "طب الأسنان",
        "status": "دراسة احتياجات إدارة الوثائق",
        "text": "كيف تجدون صور الأشعة والصور الفوتوغرافية وتقديرات التكلفة المرتبطة بكل خطة علاج؟ ندرس معكم طريقة تصنيف الملفات وسعة التخزين المطلوبة.",
        "action": "مناقشة احتياجات التخزين",
        "alt": "كرسي علاج وشاشة مثبّتة على ذراع متحرّكة في عيادة طب الأسنان."
      },
      "gyn": {
        "title": "طب النساء والتوليد",
        "status": "التطبيق قيد التطوير",
        "text": "كيف تتابعون الحمل من زيارة إلى أخرى؟ اطّلعوا على النموذج الأولي لبرنامج إنفونكسوس ميديكال وجرّبوا مثالاً تفاعلياً بملف افتراضي.",
        "action": "الاطّلاع على البرنامج قيد التطوير",
        "alt": "جهاز تصوير بالموجات فوق الصوتية مع شاشة ومجسّات في غرفة الفحص."
      },
      "other": {
        "title": "هل تعملون في تخصص آخر أو في مصحة متعددة الأقسام؟",
        "text": "كيف يصل التقرير من الاستقبال إلى القسم المعني؟ صفوا لنا المسار الذي تتبعه الوثيقة دون إرسال أي بيانات تخص المرضى.",
        "action": "شرح احتياجات العيادة"
      }
    },
    "application": {
      "label": "إنفونكسوس ميديكال · قيد التطوير",
      "heading": "من حجز الموعد إلى إعداد الوصفة",
      "before": "افتحوا ملف المريضة من جدول مواعيد العيادة. قبل استقبالها، راجعوا ملاحظات الزيارة السابقة ونتائج الفحوصات.",
      "during": "دوّنوا ملاحظاتكم وأعدّوا الوصفة الطبية وحدّدوا الموعد المقبل. تُحفظ الوصفة ضمن سجل الزيارة.",
      "presentation": "طلب عرض توضيحي للبرنامج",
      "explanation": "نتّصل بكم لتحديد موعد لعرض تطبيق إنفونكسوس ميديكال باستخدام ملف افتراضي.",
      "example": "متابعة الحمل",
      "fiction": "ملف افتراضي",
      "hint": "اختاروا زيارة للاطّلاع على تفاصيلها.",
      "caption": "نموذج تفاعلي ببيانات افتراضية",
      "visits": [
        {
          "date": "5 مارس",
          "title": "أول زيارة لمتابعة الحمل",
          "time": "09:30",
          "rows": [
            [
              "الملف",
              "تسجيل السوابق الطبية والملاحظات."
            ],
            [
              "المتابعة",
              "تحديد موعد الزيارة المقبلة في 2 أبريل."
            ]
          ]
        },
        {
          "date": "2 أبريل",
          "title": "زيارة متابعة",
          "time": "11:00",
          "rows": [
            [
              "الفحوصات",
              "إضافة تقرير التصوير بالموجات فوق الصوتية إلى الملف."
            ],
            [
              "الوصفة الطبية",
              "وصفة اليوم جاهزة للطباعة."
            ]
          ]
        },
        {
          "date": "30 أبريل",
          "title": "الموعد المقبل",
          "time": "10:00",
          "rows": [
            [
              "المواعيد",
              "حجز موعد لمتابعة الحمل."
            ],
            [
              "للمراجعة",
              "أسئلة المريضة حول الفحص الأخير."
            ]
          ]
        }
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
        "specialite": "تخصصكم",
        "sujet": "موضوع الطلب",
        "message": "رسالة (اختيارية)"
      },
      "options": {
        "specialite": {
          "": "تحديد التخصص",
          "dentaire": "طب الأسنان",
          "gynecologie": "طب النساء والتوليد",
          "autre": "تخصص آخر"
        },
        "sujet": {
          "": "اختيار موضوع",
          "accompagnement": "الاستشارة والمواكبة",
          "stockage": "الوثائق والتخزين",
          "logiciel": "برنامج لإدارة العيادة",
          "presentation": "عرض إنفونكسوس ميديكال",
          "autre": "طلب آخر"
        }
      },
      "placeholders": {
        "nom": "الاسم العائلي والشخصي",
        "etablissement": "اسم المؤسسة",
        "telephone": "+212 …",
        "message": "احتياجاتكم والأوقات المناسبة للاتصال بكم"
      },
      "submit": "إرسال الطلب",
      "submitting": "جارٍ الإرسال…",
      "privacy": "تتلقى إنفونكسوس طلبكم عبر البريد الإلكتروني للتواصل معكم. استخدموا بياناتكم المهنية فقط، دون أسماء المرضى أو أي معلومات طبية.",
      "validationError": "تحقّقوا من الاسم ورقم هاتف العمل (من 7 إلى 15 رقماً).",
      "success": "تم إرسال طلبكم. سنتّصل بكم لمناقشة احتياجاتكم.",
      "error": "تعذّر تأكيد الإرسال. ما أدخلتموه لا يزال ظاهراً. حاولوا مجدداً أو اتصلوا بنا هاتفياً.",
      "preview": "هذه معاينة دون اتصال بالإنترنت. إرسال الطلبات معطّل.",
      "optional": "اختياري",
      "faqTitle": "أسئلة شائعة",
      "faq": [
        {
          "question": "ما المعلومات التي يمكنني مشاركتها؟",
          "answer": "يكفي ذكر اسمكم ورقم هاتف العمل ووصف مختصر لاحتياجاتكم. يُرجى عدم إرسال ملفات المرضى أو صورهم أو أي معلومات تخصّهم."
        },
        {
          "question": "كيف أعرف التكلفة؟",
          "answer": "حدّدوا عدد أجهزة العمل والأدوات المستخدمة وما تودّون تغييره. تساعدنا هذه التفاصيل على تقييم طلبكم قبل مناقشة التكلفة."
        },
        {
          "question": "كيف أتواصل مع الفريق؟",
          "answer": "يمكنكم الاتصال بنا أو مراسلتنا عبر واتساب أو البريد الإلكتروني. وإذا أردتم أن نتصل بكم، اذكروا الأوقات المناسبة في الاستمارة."
        },
        {
          "question": "هل التخزين السحابي والبرنامج متاحان؟",
          "answer": "لا يزال التخزين السحابي قيد الدراسة، وبرنامج إنفونكسوس ميديكال لعيادات طب النساء والتوليد قيد التطوير. يمكنكم طلب عرض توضيحي باستخدام ملف افتراضي."
        }
      ]
    },
    "footer": {
      "tagline": "استشارات وتنظيم للوثائق وبرامج متخصّصة لمهنيي الصحة في المغرب.",
      "navTitle": "تصفّح الموقع",
      "contactTitle": "التواصل",
      "social": "تابعونا",
      "rights": "جميع الحقوق محفوظة.",
      "baseline": "مراكش، المغرب"
    },
    "software": {
      "label": "برنامج للعيادات · قيد التطوير",
      "text": "تستهدف النسخة الأولى عيادات طب النساء والتوليد. وتجمع في مكان واحد جدول المواعيد وملف المريضة والوصفات الطبية.",
      "details": "من لوحة القيادة، يتابع الطبيب وصول المريضات إلى قاعة الانتظار ويطّلع على الوصفات التي تنتظر إتمامها.",
      "guided": "نستعرض معكم خلال العرض استشارة افتراضية، من حجز الموعد إلى إعداد الوصفة الطبية.",
      "show": "استعراض مثال تفاعلي لمتابعة الحمل",
      "hide": "إخفاء مثال المتابعة",
      "caption": "لوحة القيادة التجريبية · بيانات افتراضية",
      "alt": "لوحة القيادة التجريبية وتعرض سبعة مواعيد ومريضتين في قاعة الانتظار ومسودة وصفة طبية.",
      "zoom": "تكبير الشاشة",
      "close": "إغلاق المعاينة"
    },
    "company": {
      "label": "عن الشركة · مراكش",
      "title": "نبدأ من طريقة عمل عيادتكم",
      "intro": "إنفونكسوس شركة متخصصة في تقنيات الصحة مقرها مراكش. نعمل مع مهنيي الصحة على تكييف الأدوات الرقمية مع طريقة عمل فرقهم.",
      "experience": "نستند إلى خبرة منذ عام 2019 في هندسة الأنظمة والشبكات ومراقبة الأنظمة المعلوماتية ومواكبة المستخدمين.",
      "action": "مناقشة تنظيم العمل في عيادتي",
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
          "اقتراح تغيير عملي",
          "نقدّم لكم، حسب الحاجة، طريقة عمل أو نموذجاً لتصنيف الملفات أو تصوّراً لبرنامج."
        ],
        [
          "تجربة المقترح مع فريقكم",
          "تجرّبون المقترح على حالة افتراضية ثم نحدّد معاً التعديلات المناسبة."
        ]
      ]
    }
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
