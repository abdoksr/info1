// Proposition commerciale INFONEXUS MEDICAL, Marrakech, décembre 2026.
// Les montants ne concernent que le projet de licence locale de gynécologie.
export const rates = Object.freeze({
  standard: 5900, custom: 7500, workstation: 1000, model: 300, session: 500, support: 1200
});

export function estimate({ plan, seats, model, session, support }) {
  if (!["standard", "custom"].includes(plan)) return null;
  const count = Number(seats);
  if (!Number.isInteger(count) || count < 1 || count > 5) return null;
  // Une personnalisation en formule sur mesure est à décrire sur le devis.
  // Pas de double facturation d'un modèle que la formule pourrait déjà inclure.
  const extras = Math.max(0, count - 2) * rates.workstation;
  const template = plan === "standard" && model ? rates.model : 0;
  const training = session ? rates.session : 0;
  return { base: rates[plan], extras, template, training, initial: rates[plan] + extras + template + training,
    annual: support ? rates.support : 0 };
}
