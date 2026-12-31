/**
 * Politique de diffusion de la vitrine. Vérifier séparément les sources et
 * les fichiers réellement servis, même sans lien depuis la page d'accueil.
 * L'empreinte d'un nouveau visuel se valide après relecture de l'image.
 */
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const root = path.resolve(__dirname, "..");
const approved = new Set([
  "3a8b54d75f550befc015be3cf843372f21387d899817ef12edf3da083a4e345c", // Poste de travail
  "65685bf9cbd78e6e689d67781d7dc3822f1e40f2047a2dcc837463ed6305ed99", // Secrétariat
  "fc64045643d389abf943a555ba28af86dd44ac0223695628985659c682bc02b8", // Classement
  "d714c05b9e3cf50f1adc5b63df81813f95cb00d02573beec5a45c3005c42845c", // Marque
  "59ba8fc312102bc7b8508fce30f60b235e078a6407d5acdbc8213fd0826ec9c2", // Icônes
  "b5a0b10ba919ccbf55a0423998298c370a47138ade680f68fe2f10054918948e",
  "c7e201afae9bbdb8a5b30e484a5759c1fb02c163c4c14e455fd48219b21d65b1",
]);

// Le mot prototype seul apparaît dans les bibliothèques JavaScript.
// Le type MIME application/json reste nécessaire au formulaire.
const patterns = {
  "offre chiffrée": /\b(?:prix|tarifs?|tarification|budget|pricing|devis|dirhams?|simulateur|licence locale)\b|\d\s*(?:dhs?\b|mad\b|d\.h\.|درهم|د\.?\s?م\.?|€)|(?:اسعار|السعر|عرض سعر|الاثمنة|الميزانية|التكلفة|التسعير)/iu,
  "produit": /\b(?:infonexus[ _-]+medical|logiciels?|software|notre app|applis?|applications?(?!\s*\/)|demonstration|demo|tableau de bord|modele de licence|notre prototype|le prototype|du prototype|prototype de)\b|انفونكسوس ميديكال|التطبيق|تطبيقنا|البرنامج|البرمجية|عرض توضيحي|لوحة القيادة|النموذج الاولي/iu,
  "ancien parcours": /#(?:application|logiciel|devis|resultats)\b|(?:zoom-prototype|proof-step-|quote-initial|trial-|estimate-software|pilot-download|specialty-software|plan-custom|option-session|devis-cta)|\b(?:fiche|dossier|prototype)(?:-ar)?\.(?:[\da-f]+\.)?webp/iu,
  "fichier embarqué": /sourceMappingURL\s*=|data:(?:(?:image|video)\/|application\/pdf)/i,
};

function normalized(input) {
  return input
    .replace(/\\u([\da-f]{4})|\\x([\da-f]{2})/giu, (_, u, x) => String.fromCharCode(parseInt(u || x, 16)))
    .replace(/(?:%[0-9a-f]{2})+/gi, s => { try { return decodeURIComponent(s); } catch { return s; } })
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/[٠-٩۰-۹]/gu, d => String(d.charCodeAt(0) & 15))
    .normalize("NFKD").replace(/[\p{M}\p{Cf}ـ]/gu, "");
}

function inspect(file, contents) {
  const name = path.basename(file).toLowerCase();
  if (/\.(?:webp|png|ico)$/.test(name)) {
    const hash = crypto.createHash("sha256").update(contents).digest("hex");
    return approved.has(hash) ? [] : ["visuel non validé"];
  }
  if (name.endsWith(".woff2") && contents.subarray(0, 4).toString() === "wOF2") return [];
  if (!/\.(?:css|html|js|jsx|mjs|cjs|txt|json|xml)$/.test(name)) return ["format non public"];
  if (contents.includes(0)) return ["contenu binaire inattendu"];
  const text = normalized(contents.toString());
  return Object.keys(patterns).filter(key => patterns[key].test(text));
}

function scan(directory) {
  const violations = [];
  function visit(folder) {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const file = path.join(folder, entry.name);
      if (entry.isDirectory()) { visit(file); continue; }
      const issues = entry.isFile() ? inspect(file, fs.readFileSync(file)) : ["lien symbolique"];
      if (issues.length) violations.push(path.relative(root, file) + " — " + issues.join(", "));
    }
  }
  visit(path.join(root, directory));
  return violations;
}

if (require.main === module) {
  const problems = scan("build");
  if (!fs.existsSync(path.join(root, "build", "index.html"))) problems.push("Page d’accueil manquante");
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exitCode = 1;
  } else console.log("Contrôle des fichiers compilés réussi.");
}
module.exports = { inspect, scan };
