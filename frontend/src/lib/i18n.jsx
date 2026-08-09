import { createContext, useContext, useEffect, useState } from "react";

export const translations = {
  fr: {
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
        "La cybersécurité discrète et fiable pour les professionnels de santé et les PME à Marrakech. Sans jargon, sans stress — juste la tranquillité d'esprit.",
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
        { num: "01", title: "Une expertise dédiée à la santé", body: "Nous connaissons le quotidien des cliniques et cabinets médicaux. Vos contraintes deviennent notre point de départ, pas une découverte." },
        { num: "02", title: "La tranquillité d'esprit, avant tout", body: "Notre travail est de rendre la sécurité invisible pour vous. Vous continuez votre activité pendant que nous veillons, en arrière-plan." },
        { num: "03", title: "Un accompagnement de proximité", body: "Basés à Marrakech, nous sommes présents et réactifs. Un interlocuteur qui vous connaît, joignable quand vous en avez besoin." },
        { num: "04", title: "Des échanges clairs, sans jargon", body: "Nous expliquons chaque décision avec des mots simples. Vous comprenez toujours ce qui est fait, et pourquoi." },
      ],
    },
    solutions: {
      label: "Nos solutions",
      heading: "Trois niveaux d'accompagnement, une seule promesse.",
      paragraph:
        "Du suivi essentiel à la gouvernance complète : choisissez le niveau de sérénité qui correspond à votre structure. On s'occupe du reste.",
      popular: "Le plus choisi",
      cta: "Demander un devis",
      packs: [
        { name: "Protection Essentielle", tagline: "Quelqu'un surveille votre informatique à votre place.", highlighted: false, benefits: ["Audit initial et scan mensuel des vulnérabilités", "Vérification régulière des sauvegardes", "Rapport mensuel clair et lisible", "Assistance par email sous 8h ouvrées"] },
        { name: "Sécurité Managée", tagline: "Une équipe cyber dédiée, sans avoir à recruter.", highlighted: true, benefits: ["Tous les services du Pack Essentiel", "Surveillance de sécurité renforcée", "Tableau de bord de sécurité en ligne", "Simulation de phishing trimestrielle et assistance prioritaire"] },
        { name: "RSSI Externalisé", tagline: "Un directeur cybersécurité à la demande.", highlighted: false, benefits: ["Tous les services du Pack Sécurité Managée", "RSSI externalisé dédié à votre structure", "Gouvernance cybersécurité et audits réguliers", "Comité de pilotage et accompagnement conformité"] },
      ],
    },
    health: {
      label: "Secteur santé",
      heading: "Pensé pour le quotidien des cliniques et cabinets.",
      paragraph:
        "Les établissements de santé ont des exigences particulières. Nous les avons faites nôtres, avec une approche calme et attentive, adaptée à la réalité du terrain.",
      points: [
        { title: "Continuité des soins", body: "Vos outils restent disponibles, jour après jour, sans interruption qui perturbe vos consultations." },
        { title: "Confidentialité des dossiers", body: "Les données de vos patients sont protégées avec le plus grand soin, en toute discrétion." },
        { title: "Disponibilité permanente", body: "Une veille continue de vos systèmes pour que rien ne s'arrête au mauvais moment." },
      ],
      commitment:
        "Notre engagement : que vous n'ayez jamais à penser à la sécurité de vos systèmes. On veille, vous vous concentrez sur vos patients.",
      signature: "Infonexus Consulting",
      marquee: ["Cliniques", "Cabinets médicaux", "PME", "Laboratoires", "Centres d'imagerie", "Cabinets dentaires", "Pharmacies"],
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
      writeUs: "Écrivez-nous",
      zoneLabel: "Zone d'intervention",
      interest: "Intérêt :",
      fields: { nom: "Nom", etablissement: "Établissement", telephone: "Téléphone", message: "Message" },
      placeholders: { nom: "Votre nom", etablissement: "Clinique, cabinet, entreprise…", telephone: "+212 …", message: "Parlez-nous de votre activité et de vos besoins…" },
      submit: "Envoyer ma demande",
      submitting: "Envoi en cours…",
      privacy: "Vos informations restent confidentielles et ne servent qu'à vous recontacter.",
      validationError: "Merci d'indiquer au moins votre nom et votre téléphone.",
      success: "Votre demande a bien été envoyée. Nous vous recontactons rapidement.",
      error: "Une erreur est survenue. Réessayez ou appelez-nous.",
    },
    footer: {
      tagline:
        "Votre partenaire cybersécurité de proximité à Marrakech. Vous vous concentrez sur votre activité, on veille sur vos systèmes.",
      navTitle: "Navigation",
      contactTitle: "Contact",
      rights: "Tous droits réservés.",
      baseline: "Cybersécurité sereine · Santé & PME",
    },
  },

  en: {
    nav: {
      accueil: "Home",
      solutions: "Our solutions",
      pourquoi: "Why Infonexus",
      sante: "Healthcare",
      contact: "Contact",
    },
    common: {
      appointment: "Book a call",
      zone: "Marrakesh and surroundings",
    },
    hero: {
      badge: "Local MSSP · Marrakesh",
      lines: [
        [{ t: "You focus on" }],
        [{ t: "your patients." }],
        [{ t: "We handle the " }, { t: "security.", accent: true }],
      ],
      subtitle:
        "Discreet, reliable cybersecurity for healthcare professionals and SMEs in Marrakesh. No jargon, no stress — just peace of mind.",
      ctaPrimary: "Book a call",
      ctaSecondary: "Explore our solutions",
      chipMonitoring: "Continuous monitoring",
      cardLabel: "dedicated to your peace of mind",
    },
    why: {
      label: "Why Infonexus",
      heading: "Trust is built on simple, everyday actions.",
      paragraph:
        "We don't sell fear. We offer a reliable partner who takes care of your systems' security so you can focus on what matters: your work and your patients.",
      items: [
        { num: "01", title: "Expertise dedicated to healthcare", body: "We know the daily reality of clinics and medical practices. Your constraints are our starting point, not a surprise." },
        { num: "02", title: "Peace of mind, above all", body: "Our job is to make security invisible to you. You carry on with your work while we watch over things in the background." },
        { num: "03", title: "Local, hands-on support", body: "Based in Marrakesh, we're present and responsive. A single contact who knows you, reachable whenever you need them." },
        { num: "04", title: "Clear conversations, no jargon", body: "We explain every decision in plain words. You always understand what's being done, and why." },
      ],
    },
    solutions: {
      label: "Our solutions",
      heading: "Three levels of support, one single promise.",
      paragraph:
        "From essential monitoring to full governance: choose the level of peace of mind that fits your organization. We handle the rest.",
      popular: "Most chosen",
      cta: "Request a quote",
      packs: [
        { name: "Essential Protection", tagline: "Someone watches over your IT for you.", highlighted: false, benefits: ["Initial audit and monthly vulnerability scan", "Regular backup verification", "Clear, readable monthly report", "Email support within 8 business hours"] },
        { name: "Managed Security", tagline: "A dedicated cyber team, without hiring one.", highlighted: true, benefits: ["Everything in the Essential pack", "Enhanced security monitoring", "Online security dashboard", "Quarterly phishing simulation and priority support"] },
        { name: "Outsourced CISO", tagline: "A cybersecurity director on demand.", highlighted: false, benefits: ["Everything in the Managed Security pack", "A dedicated outsourced CISO for your organization", "Cybersecurity governance and regular audits", "Steering committee and compliance support"] },
      ],
    },
    health: {
      label: "Healthcare",
      heading: "Designed for the daily life of clinics and practices.",
      paragraph:
        "Healthcare organizations have specific requirements. We've made them our own, with a calm, attentive approach suited to the reality on the ground.",
      points: [
        { title: "Continuity of care", body: "Your tools stay available, day after day, with no disruption to your consultations." },
        { title: "Confidentiality of records", body: "Your patients' data is protected with the utmost care, discreetly." },
        { title: "Constant availability", body: "Continuous monitoring of your systems so nothing stops at the wrong moment." },
      ],
      commitment:
        "Our commitment: that you never have to think about the security of your systems. We watch over it, you focus on your patients.",
      signature: "Infonexus Consulting",
      marquee: ["Clinics", "Medical practices", "SMEs", "Laboratories", "Imaging centers", "Dental practices", "Pharmacies"],
    },
    process: {
      label: "How it works",
      heading: "A simple journey, from first call to ongoing support.",
      steps: [
        { num: "01", title: "First conversation", body: "We take the time to listen and understand your business. No commitment, no technical jargon." },
        { num: "02", title: "Gentle assessment", body: "We evaluate your systems and usage to identify what really matters to you, fully transparently." },
        { num: "03", title: "Discreet setup", body: "We secure your tools without disrupting your daily routine. You keep working as usual." },
        { num: "04", title: "Ongoing support", body: "We monitor continuously and keep you informed simply. You breathe, we keep watch." },
      ],
    },
    contact: {
      label: "Contact",
      heading: "Let's talk about your needs.",
      paragraph:
        "A first, no-commitment conversation to understand your situation. We'll get back to you quickly.",
      callDirect: "Call us directly",
      writeUs: "Write to us",
      zoneLabel: "Service area",
      interest: "Interested in:",
      fields: { nom: "Name", etablissement: "Organization", telephone: "Phone", message: "Message" },
      placeholders: { nom: "Your name", etablissement: "Clinic, practice, company…", telephone: "+212 …", message: "Tell us about your business and your needs…" },
      submit: "Send my request",
      submitting: "Sending…",
      privacy: "Your information stays confidential and is only used to get back to you.",
      validationError: "Please provide at least your name and phone number.",
      success: "Your request has been sent. We'll get back to you shortly.",
      error: "Something went wrong. Please try again or call us.",
    },
    footer: {
      tagline:
        "Your local cybersecurity partner in Marrakesh. You focus on your business, we watch over your systems.",
      navTitle: "Navigation",
      contactTitle: "Contact",
      rights: "All rights reserved.",
      baseline: "Serene cybersecurity · Healthcare & SMEs",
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
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang] }}>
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
      className={`inline-flex items-center rounded-full border border-navy/15 bg-white/60 p-0.5 text-xs font-bold ${className}`}
    >
      {["fr", "en"].map((l) => (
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
