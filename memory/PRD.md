# PRD — Infonexus Consulting (Landing Page)

## Original problem statement
One-page French marketing site (with anchor navigation) for **Infonexus Consulting**, an MSSP based in Marrakech, Morocco, serving clinics, medical practices and SMEs. Tone: reassuring, professional, human — NOT fear-based. Angle: peace of mind and trust. Brand: navy #0B3D8F + azure #1E88E5 on a light background. Directive: award-worthy (Awwwards-level) kinetic craft balanced with an institutional, serene medical-B2B feel.

## Architecture
- **Frontend**: React 19 (CRA/craco), Tailwind, framer-motion (scroll reveals, kinetic hero, micro-interactions), lenis (smooth momentum scroll), react-fast-marquee. Fonts: Manrope (display) + Plus Jakarta Sans (body). Single page assembled in `App.js` from `src/components/landing/*`.
- **Backend**: FastAPI, `/api` prefix. `POST /api/contact` stores submissions in MongoDB (`contact_submissions`) and sends an email via Emergent-managed Resend (`from_name` = Infonexus Consulting).
- **Config**: brand data + copy in `src/lib/siteData.js`; lenis helper in `src/lib/lenis.js`.

## User personas
- Clinic / medical practice manager in Marrakech seeking calm, trustworthy IT security help.
- SME owner who wants managed security without becoming a tech expert.

## Core requirements (static)
- French language, mobile-first, click-to-call everywhere the phone appears (+212 705 034 031).
- No hacker/red-alert imagery, no unexplained jargon, no fear-based legal references.
- Sections: Header, Hero, Pourquoi Infonexus, Nos solutions (3 packs), Secteur santé, Comment ça se passe, Contact, Footer.

## Implemented (2026-06)
- Sticky glassmorphism header + mobile menu; anchor nav via Lenis; header phone + "Prendre rendez-vous" CTA.
- Kinetic hero with masked line-by-line reveal, parallax framed clinic image, floating trust card.
- "Pourquoi Infonexus" numbered manifesto (4 trust arguments, sticky intro column).
- "Nos solutions": 3 packs — Protection Essentielle, Sécurité Managée (highlighted), RSSI Externalisé (exact client content); pack CTA pre-fills contact interest.
- "Secteur santé": clipped doctor image + testimonial + slow editorial marquee of medical sectors.
- "Comment ça se passe": 4-step process on navy dotted background.
- Contact: form (nom/établissement/téléphone/message) → `POST /api/contact` → email + DB; success/error toasts; click-to-call + email + zone blocks.
- Footer (navy) with logo, nav, contact, copyright.
- Grain overlay, custom scrollbar, brand tokens.
- Backend hardening: HTML-escaping of all user input in email, whitespace-strip + min/max length validation.

## Verified
- Testing agent iteration_1: all requested functional flows pass (Lenis full-page scroll, anchors, packs, contact E2E with success toast + reset, tel: links, mobile menu). Backend security fixes re-verified via curl (whitespace → 422, injection escaped).

## Update (2026-06) — Bilingual FR/AR + RTL, new logo, LinkedIn
- Added a full i18n layer (`src/lib/i18n.jsx`): FR + Modern Standard Arabic for every section. Header FR/AR switcher, choice persisted in localStorage.
- RTL support: `<html dir>` flips to rtl in AR; nav/columns mirror, CTA arrows flip (`rtl:rotate-180`), Arabic font (Cairo). Phone number kept in Western digits via `dir="ltr"` wrappers. Selected-pack badge stored as index so it re-translates on language switch.
- New brand logo (shield + medical cross + circuit) swapped in header/footer (transparent, cropped); shield-only favicon added (`/favicon-shield.png`).
- LinkedIn icon in footer → https://www.linkedin.com/company/infonexusconsulting (new tab).
- Verified (iteration_3 + retest): FR↔AR toggle, RTL desktop mirroring + arrows, mobile RTL alignment, phone bidi, pack-language sync, LinkedIn, favicon, localized contact submit.

## Update (2026-06) — Optimisation commerciale santé (targeted)
- Palette recalée sur le logo : navy #010D1F + bleu électrique #0F81FD (tokens, ombres, glows, email). Aucun reste de l'ancienne charte.
- Hero : sous-titre cible explicitement cliniques, cabinets médicaux, laboratoires, centres médicaux, PME (titre inchangé).
- 3 packs conservés (noms/nombre) ; bénéfices reformulés en gains concrets, sans jargon.
- Section santé recentrée (cibles nommées + marquee santé).
- Nouveau bloc « Audit Flash » (diagnostic initial, sans engagement) + CTA secondaire « Demander un diagnostic » (badge d'intérêt localisé FR/AR) + 4 puces de confiance factuelles.
- WhatsApp (wa.me, même numéro) dans Contact + Footer ; bouton « Prendre rendez-vous » ajouté au footer.
- Vérifié (iteration_4, 100%) : desktop + mobile 390px sans débordement, FR/AR + RTL, soumission contact localisée, aucune donnée inventée.

## Backlog (P1/P2)
- P2: Replace square logo asset with a cropped/wide wordmark for maximum crispness.
- P2: Social links in footer (none provided yet).
- P2: Real professional contact email (currently displayed placeholder contact@infonexus.ma; owner inbox receives submissions).
- P2: Optional admin view of contact submissions.
