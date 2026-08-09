// Vercel Serverless Function — remplace l'endpoint FastAPI /api/contact.
// Reçoit le formulaire de contact et envoie un email en SMTP direct.
//
// Variables d'environnement requises (à définir sur Vercel) :
//   SMTP_HOST   - serveur SMTP, ex: mail.tondomaine.com ou smtp.gmail.com
//   SMTP_PORT   - 465 (SSL) ou 587 (STARTTLS)
//   SMTP_USER   - adresse email complète utilisée pour l'authentification
//   SMTP_PASS   - mot de passe (ou mot de passe d'application) de cette adresse
//   EMAIL_TO    - adresse qui reçoit les demandes de contact

const nodemailer = require("nodemailer");

const MAX_LENGTHS = {
  nom: 120,
  etablissement: 160,
  telephone: 40,
  message: 3000,
  pack: 120,
};

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clean(value, maxLength) {
  const str = typeof value === "string" ? value.trim() : "";
  return maxLength ? str.slice(0, maxLength) : str;
}

function buildContactEmailHtml({ nom, etablissement, telephone, message, pack }) {
  const safeNom = escapeHtml(nom);
  const safeEtablissement = escapeHtml(etablissement || "—");
  const safeTelephone = escapeHtml(telephone);
  const safeMessage = escapeHtml(message || "—").replace(/\n/g, "<br/>");

  const packRow = pack
    ? `
            <tr>
              <td style="padding:8px 0;color:#475569;font-size:14px;width:150px;">Pack concerné</td>
              <td style="padding:8px 0;color:#0F172A;font-size:14px;font-weight:600;">${escapeHtml(pack)}</td>
            </tr>`
    : "";

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F7FB;padding:32px 0;font-family:Arial,Helvetica,sans-serif;">
      <tr><td align="center">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;">
          <tr><td style="background:#0B3D8F;padding:24px 32px;">
            <div style="color:#FFFFFF;font-size:18px;font-weight:700;letter-spacing:-0.5px;">INFONEXUS CONSULTING</div>
            <div style="color:#BFDBFE;font-size:13px;margin-top:4px;">Nouvelle demande de contact</div>
          </td></tr>
          <tr><td style="padding:28px 32px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding:8px 0;color:#475569;font-size:14px;width:150px;">Nom</td>
                <td style="padding:8px 0;color:#0F172A;font-size:14px;font-weight:600;">${safeNom}</td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#475569;font-size:14px;">Établissement</td>
                <td style="padding:8px 0;color:#0F172A;font-size:14px;font-weight:600;">${safeEtablissement}</td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#475569;font-size:14px;">Téléphone</td>
                <td style="padding:8px 0;color:#0F172A;font-size:14px;font-weight:600;"><a href="tel:${safeTelephone}" style="color:#1E88E5;text-decoration:none;">${safeTelephone}</a></td>
              </tr>${packRow}
            </table>
            <div style="margin-top:20px;padding-top:20px;border-top:1px solid #E2E8F0;">
              <div style="color:#475569;font-size:14px;margin-bottom:8px;">Message</div>
              <div style="color:#0F172A;font-size:14px;line-height:1.6;">${safeMessage}</div>
            </div>
          </td></tr>
          <tr><td style="background:#F8FAFC;padding:16px 32px;color:#94A3B8;font-size:12px;">
            Envoyé automatiquement depuis le site Infonexus Consulting.
          </td></tr>
        </table>
      </td></tr>
    </table>
  `;
}

let cachedTransporter = null;
function getTransporter() {
  if (cachedTransporter) return cachedTransporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  const port = Number(SMTP_PORT) || 465;
  cachedTransporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // true pour le port 465 (SSL), false pour 587 (STARTTLS)
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return cachedTransporter;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ detail: "Méthode non autorisée." });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !EMAIL_TO) {
    console.error("Missing SMTP env vars (SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASS/EMAIL_TO)");
    return res.status(500).json({ detail: "Configuration serveur incomplète." });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};

  const nom = clean(body.nom, MAX_LENGTHS.nom);
  const etablissement = clean(body.etablissement, MAX_LENGTHS.etablissement);
  const telephone = clean(body.telephone, MAX_LENGTHS.telephone);
  const message = clean(body.message, MAX_LENGTHS.message);
  const pack = clean(body.pack, MAX_LENGTHS.pack);

  if (!nom || !telephone) {
    return res.status(400).json({ detail: "Merci d'indiquer au moins votre nom et votre téléphone." });
  }

  let subject = `Nouvelle demande — ${nom}`;
  if (etablissement) subject += ` (${etablissement})`;

  try {
    const transporter = getTransporter();
    await transporter.sendMail({
      from: `"Infonexus Consulting" <${SMTP_USER}>`,
      to: EMAIL_TO,
      subject,
      html: buildContactEmailHtml({ nom, etablissement, telephone, message, pack }),
    });
  } catch (err) {
    console.error("SMTP send failed:", err);
    return res.status(502).json({ detail: "Impossible d'envoyer votre demande pour le moment." });
  }

  return res.status(200).json({
    status: "success",
    message: "Votre demande a bien été envoyée. Nous vous recontactons rapidement.",
  });
};
