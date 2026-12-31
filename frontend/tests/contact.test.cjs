const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { compileFunction } = require("node:vm");
const { join } = require("node:path");

// Injecter le seul module et les cinq variables attendus. Aucun compte ni accès réseau.
const source = readFileSync(join(__dirname, "../api/contact.js"), "utf8");
const load = compileFunction(source, ["require", "module", "process"]);
const valid = { nom: "Exemple", telephone: "+212 600 000 000" };
const config = {
  SMTP_HOST: "smtp.example.test", SMTP_PORT: "465",
  SMTP_USER: "site@example.test", SMTP_PASS: "secret-simule", EMAIL_TO: "equipe@example.test",
};

async function request(body, { method = "POST", headers, env, send } = {}) {
  const response = {
    headers: {},
    setHeader(k, v) { this.headers[k] = v; },
    status(code) { this.code = code; return this; },
    json(payload) { this.payload = payload; return this; },
  };
  const state = { response, mails: [] };
  const mailer = {
    createTransport(options) {
      state.options = options;
      return {
        async sendMail(mail) {
          state.mails.push(mail);
          return send ? send() : { accepted: [config.EMAIL_TO], rejected: [] };
        },
      };
    },
  };
  const target = {};
  load(id => { assert.equal(id, "nodemailer"); return mailer; }, target, { env: { ...config, ...env } });
  await target.exports({
    method, body, headers: { "content-type": "application/json; charset=UTF-8", ...headers },
  }, response);
  return state;
}

test("Envoi accepté en TLS avec adresse de destination fixe et contenu échappé", async () => {
  const form = {
    ...valid, nom: " Camille & Léa ", etablissement: "Centre <A>",
    message: "Bonjour\n<image>", website: "",
  };
  const { response, options, mails } = await request(JSON.stringify(form));
  assert.equal(response.code, 200);
  assert.equal(response.headers["Cache-Control"], "no-store");
  assert.deepEqual(response.payload, { status: "success" });
  assert.equal(options.port, 465);
  assert.equal(options.secure, true);
  assert.equal(options.auth.user, config.SMTP_USER);
  assert.ok(options.connectionTimeout > 0 && options.socketTimeout > 0);
  assert.equal(mails.length, 1);
  const [mail] = mails;
  assert.equal(mail.to, config.EMAIL_TO);
  assert.equal(mail.from.address, config.SMTP_USER);
  assert.match(mail.html, /Camille &amp; Léa/);
  assert.match(mail.html, /Centre &lt;A&gt;/);
  assert.match(mail.html, /Bonjour<br>&lt;image&gt;/);
  assert.match(mail.html, /tel:\+212600000000/);
  assert.match(mail.text, /Demande de contact professionnel/);
  assert.match(mail.text, /Message — Bonjour\n<image>/);
  assert.equal(mail.from.name, "INFONEXUS");
  assert.equal(mail.subject, "INFONEXUS — Demande de contact professionnel");
  assert.match(mail.html, /Demande de contact professionnel/);
  assert.doesNotMatch(mail.text + mail.html, /gynécologie|INFONEXUS MEDICAL|Spécialité|Sujet/i);
  assert.doesNotMatch(mail.html, /Consulting|Diagnostic|Pack/i);
  assert.doesNotMatch(mail.subject, /Camille/);
});

test("La spécialité et le sujet sont facultatifs et traduits séparément dans les deux formats", async () => {
  const specialites = {
    "": "", dentaire: "Médecine dentaire", clinique: "Clinique", gynecologie: "Gynécologie et obstétrique", autre: "Autre spécialité",
  };
  const sujets = {
    "": "", accompagnement: "Accompagnement du cabinet", stockage: "Stockage des données",
    logiciel: "Logiciel de gestion du cabinet", presentation: "Présentation d’INFONEXUS MEDICAL, en développement",
    autre: "Autre demande",
  };
  for (const [specialite, domaine] of Object.entries(specialites)) {
    for (const [sujet, motif] of Object.entries(sujets)) {
      const { response, mails } = await request({ ...valid, specialite, sujet });
      assert.equal(response.code, 200);
      const [mail] = mails;
      assert.equal(mail.from.name, "INFONEXUS");
      assert.equal(mail.subject, "INFONEXUS — Demande de contact professionnel");
      for (const contenu of [mail.text, mail.html]) {
        assert.equal(contenu.includes("Spécialité"), !!specialite);
        assert.equal(contenu.includes("Sujet"), !!sujet);
        assert.ok(contenu.includes(domaine) && contenu.includes(motif));
        assert.equal(contenu.includes("INFONEXUS MEDICAL"), sujet === "presentation");
        assert.equal(contenu.includes("en développement"), sujet === "presentation");
        assert.equal(/gynécologie/i.test(contenu), specialite === "gynecologie");
      }
    }
  }
});

test("Seuls les identifiants prévus pour chaque liste sont acceptés", async () => {
  for (const key of ["specialite", "sujet"]) {
    const wrongList = key === "specialite" ? "stockage" : "dentaire";
    for (const value of [wrongList, " autre", "Autre", "__proto__", "constructor", "toString", null, [], 0]) {
      const { response, options, mails } = await request({ ...valid, [key]: value });
      assert.equal(response.code, 400);
      assert.equal(options, undefined);
      assert.equal(mails.length, 0);
    }
  }
});

test("Chiffres arabes et persans, STARTTLS obligatoire sur le port 587", async () => {
  for (const telephone of ["+٢١٢ (٦٠٠) ٠٠-٠٠-٠٠", "+۲۱۲.۶۰۰.۰۰.۰۰.۰۰"]) {
    const { response, options, mails } = await request({ nom: "أحمد", telephone }, { env: { SMTP_PORT: "587" } });
    assert.equal(response.code, 200);
    assert.equal(options.secure, false);
    assert.equal(options.requireTLS, true);
    assert.match(mails[0].text, /أحمد/);
    assert.match(mails[0].html, /tel:\+212600000000/);
  }
});

test("Méthode, type et taille contrôlés avant toute tentative SMTP", async () => {
  const { response, mails } = await request(valid, { method: "GET" });
  assert.equal(response.code, 405);
  assert.equal(response.headers.Allow, "POST");
  assert.equal(mails.length, 0);
  for (const [headers, code] of [[{ "content-type": "text/plain" }, 415], [{ "content-length": "24577" }, 413]]) {
    const attempt = await request(valid, { headers });
    assert.equal(attempt.response.code, code);
    assert.equal(attempt.options, undefined);
  }
  assert.equal((await request("x".repeat(24577))).response.code, 413);
});

test("Corps absent ou malformé, traitements de champs et piège antispam", async () => {
  for (const body of [
    undefined, null, [], "null", "{", {}, { nom: "Test" },
    { ...valid, nom: " " }, { ...valid, nom: "A\r\nB" }, { ...valid, telephone: 123456789 },
    { ...valid, telephone: "abc1234567" }, { ...valid, telephone: "123456" },
    { ...valid, telephone: "1234567890123456" }, { ...valid, message: [] },
    { ...valid, website: "https://example.test" }, { ...valid, to: "autre@example.test" },
  ]) {
    const { response, options } = await request(body);
    assert.equal(response.code, 400);
    assert.equal(options, undefined);
  }
});

test("Le champ retiré pack est refusé avant tout envoi", async () => {
  for (const pack of ["Agenda", ""]) {
    const { response, options, mails } = await request({ ...valid, pack });
    assert.equal(response.code, 400);
    assert.equal(options, undefined);
    assert.equal(mails.length, 0);
  }
});

test("Les limites sont inclusives et les valeurs trop longues ne sont pas tronquées", async () => {
  const lengths = { nom: 120, etablissement: 160, telephone: 40, message: 3000 };
  for (const [key, max] of Object.entries(lengths)) {
    const value = key === "telephone" ? valid.telephone.padEnd(max) : "a".repeat(max);
    assert.equal((await request({ ...valid, [key]: value })).response.code, 200);
    const attempt = await request({ ...valid, [key]: value + " " });
    assert.equal(attempt.response.code, 400);
    assert.equal(attempt.options, undefined);
  }
});

test("Configuration incomplète ou port inadapté", async () => {
  for (const env of [{ SMTP_PASS: "" }, { SMTP_PORT: "25" }, { EMAIL_TO: "invalide" }]) {
    const { response, options } = await request(valid, { env });
    assert.equal(response.code, 503);
    assert.equal(options, undefined);
    assert.doesNotMatch(JSON.stringify(response.payload), /SMTP|secret-simule/);
  }
});

test("Un rejet ou une exception SMTP ne donne ni faux succès ni information sensible", async () => {
  for (const send of [
    () => ({ accepted: [], rejected: [config.EMAIL_TO] }),
    () => { throw new Error(config.SMTP_PASS); },
  ]) {
    const { response, mails } = await request(valid, { send });
    assert.equal(mails.length, 1);
    assert.equal(response.code, 502);
    assert.doesNotMatch(JSON.stringify(response.payload), /success|secret-simule|example\.test/);
  }
});
