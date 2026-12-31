# INFONEXUS

La vitrine bilingue s’adresse aux cabinets dentaires, aux cabinets de gynécologie et aux autres professionnels de santé au Maroc. Les textes communs et les liens se trouvent dans `src/lib/i18n.jsx` et `src/lib/siteData.js`. Les textes des parcours interactifs sont définis dans leurs composants respectifs. Le formulaire passe par `api/contact.js`. Le site et l’application métier sont indépendants.

## Tester la vitrine

Depuis ce dossier, avec Node.js 24 et npm, exécutez les commandes suivantes.

```sh
npm ci
npm run check
npm start
```

La commande `check` vérifie les montants du simulateur de budget et le traitement du formulaire avec un serveur de messagerie simulé, puis compile le site dans `build/`. Le serveur React local sert uniquement l’interface. Pour exécuter la fonction de contact en développement, utilisez un environnement Vercel de test avec une boîte dédiée.

Pour les tests de navigation, utilisez Python avec Playwright et Chromium. Après la compilation, lancez les commandes suivantes dans un environnement Python isolé.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/smoke.py
```

La variable facultative `CHROMIUM_PATH` permet de sélectionner un navigateur Chromium déjà installé. Le test bloque les requêtes externes, simule un échec puis un succès et vérifie la navigation française et arabe.

## Configurer le formulaire

La fonction accepte une requête JSON sur `POST /api/contact`. Le nom et le téléphone professionnels sont obligatoires. Les champs facultatifs `specialite` et `sujet` utilisent les valeurs définies dans `src/lib/i18n.jsx` et contrôlées par `api/contact.js`. Le formulaire ne doit recevoir aucune information sur les patients.

Dans l’environnement de test Vercel, configurez côté serveur les variables ci-dessous. Gardez les identifiants hors de Git et du navigateur.

| Variable | Rôle |
| --- | --- |
| `SMTP_HOST` | Serveur de messagerie |
| `SMTP_PORT` | 465 pour TLS direct ou 587 pour STARTTLS |
| `SMTP_USER` | Adresse autorisée à envoyer les demandes |
| `SMTP_PASS` | Secret du compte SMTP |
| `EMAIL_TO` | Boîte professionnelle destinataire |

Vérifiez que le fournisseur autorise le mode d’authentification SMTP retenu. Le formulaire signale une indisponibilité si la configuration manque. L’acceptation par le serveur ne garantit pas l’arrivée en boîte de réception. Aucune copie des demandes n’est conservée en base par cette fonction.

## Vérifier la prévisualisation V10

- Vérifier les valeurs de `src/lib/budget.mjs` avec la grille commerciale pour Marrakech. Les deux premiers postes sont inclus sous réserve de compatibilité. Le service d’accompagnement annuel est une option séparée.
- Changer la spécialité dans le simulateur et vérifier l’absence de licence de gynécologie pour le dentaire. Tester le chemin vers le formulaire ainsi que la suppression du résumé avant envoi.
- Le lien WhatsApp ouvre uniquement un message préparé à partir de la simulation. Les champs libres du formulaire, le nom et le téléphone ne sont pas repris par ce lien.
- Les métadonnées locales décrivent uniquement les deux services disponibles. L’indexation reste désactivée sur la branche de prévisualisation. Avant diffusion, confirmer le domaine, la localisation, les prix et les coordonnées, puis contrôler le référencement sur le domaine de production.
