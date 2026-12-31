// Fonction Node Vercel. Les adresses et identifiants SMTP restent côté serveur.
const nodemailer = require("nodemailer");

const MAX_BYTES = 24 * 1024;
const LIMITS = { nom: 120, telephone: 40, etablissement: 160, specialite: 32, sujet: 32, message: 3000, website: 0 };
const OPTIONS = {
  specialite: {
    "": "",
    dentaire: "Médecine dentaire",
    clinique: "Clinique",
    gynecologie: "Gynécologie et obstétrique",
    autre: "Autre spécialité",
  },
  sujet: {
    "": "",
    accompagnement: "Accompagnement du cabinet",
    stockage: "Stockage des données",
    logiciel: "Logiciel de gestion du cabinet",
    presentation: "Présentation d’INFONEXUS MEDICAL, en développement",
    autre: "Autre demande",
  },
};

function validate(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  if (Object.keys(body).some(key => !Object.hasOwn(LIMITS, key))) return null;

  const form = {};
  for (const [key, limit] of Object.entries(LIMITS)) {
    const value = Object.hasOwn(body, key) ? body[key] : "";
    if (typeof value !== "string" || value.length > limit || value.includes("\0")) return null;
    if (key !== "message" && /[\r\n\u2028\u2029]/u.test(value)) return null;
    if (Object.hasOwn(OPTIONS, key) && !Object.hasOwn(OPTIONS[key], value)) return null;
    form[key] = value.trim();
  }
  // Chiffres arabes et persans, puis suppression des séparateurs de présentation.
  form.telephone = form.telephone
    .replace(/[٠-٩]/gu, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/gu, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\s().-]/gu, "");
  if (!form.nom || !/^\+?\d{7,15}$/.test(form.telephone)) return null;
  return form;
}

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function emailContent(form) {
  const fields = [
    ["Nom", form.nom],
    ["Établissement", form.etablissement],
    ["Spécialité", OPTIONS.specialite[form.specialite]],
    ["Téléphone", form.telephone],
    ["Sujet", OPTIONS.sujet[form.sujet]],
    ["Message", form.message],
  ].filter(([, value]) => value);

  const rows = fields.map(([label, value]) => {
    const text = escapeHtml(value).replace(/\r\n?|\n/g, "<br>");
    const content = label === "Téléphone" ? `<a dir="ltr" href="tel:${text}">${text}</a>` : text;
    return `<tr><th align="left" valign="top" style="padding:10px;color:#475569">${label}</th>
      <td dir="auto" style="padding:10px;overflow-wrap:anywhere">${content}</td></tr>`;
  }).join("");
  const subject = "INFONEXUS — Demande de contact professionnel";
  return {
    subject,
    text: [subject, ...fields.map(([label, value]) => `${label} — ${value}`)].join("\n\n"),
    html: `<table style="font:15px Arial,sans-serif;color:#0f172a;max-width:600px">
      <caption style="background:#010D1F;color:white;padding:20px">${subject}</caption>
      <tbody>${rows}</tbody></table>`,
  };
}

module.exports = async function contact(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ detail: "Méthode non autorisée." });
  }
  const type = req.headers["content-type"] || "";
  if (type.split(";")[0].trim().toLowerCase() !== "application/json") {
    return res.status(415).json({ detail: "Format JSON requis." });
  }

  let form;
  try {
    // Vercel peut fournir le corps déjà décodé ou sous forme de texte brut.
    if (Number(req.headers["content-length"]) > MAX_BYTES) {
      return res.status(413).json({ detail: "Demande trop volumineuse." });
    }
    const body = req.body;
    if (typeof body === "string" && Buffer.byteLength(body) > MAX_BYTES) {
      return res.status(413).json({ detail: "Demande trop volumineuse." });
    }
    form = validate(typeof body === "string" ? JSON.parse(body) : body);
  } catch {
    return res.status(400).json({ detail: "Corps JSON invalide." });
  }
  if (!form) return res.status(400).json({ detail: "Vérifiez les champs du formulaire." });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_TO } = process.env;
  const mailbox = /^[^\s,;<>@]+@[^\s,;<>@]+\.[^\s,;<>@]+$/;
  if (!SMTP_HOST?.trim() || !["465", "587"].includes(SMTP_PORT) || !SMTP_PASS ||
      !mailbox.test(SMTP_USER || "") || !mailbox.test(EMAIL_TO || "")) {
    return res.status(503).json({ detail: "Formulaire momentanément indisponible." });
  }

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: SMTP_PORT === "465",
      requireTLS: SMTP_PORT === "587",
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      dnsTimeout: 4000,
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 10000,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    const result = await transport.sendMail({
      from: { name: "INFONEXUS", address: SMTP_USER },
      to: EMAIL_TO,
      ...emailContent(form),
    });
    if (result.accepted?.length === 1 && !result.rejected?.length) {
      return res.status(200).json({ status: "success" });
    }
  } catch {
    // Une erreur SMTP brute peut exposer les adresses ou le contenu de la demande.
  }
  return res.status(502).json({ detail: "Impossible d'envoyer la demande pour le moment." });
};
