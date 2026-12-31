# INFONEXUS

La vitrine bilingue s’adresse aux cabinets dentaires, aux cabinets de gynécologie et aux autres professionnels de santé au Maroc. Les textes communs et les liens se trouvent dans `src/lib/i18n.jsx` et `src/lib/siteData.js`. Le formulaire passe par `api/contact.js`.

## Tester la vitrine

Depuis ce dossier, avec Node.js 24 et npm, exécutez les commandes suivantes.

```sh
npm ci
npm run check
npm start
```

La commande `check` teste le formulaire avec une messagerie simulée, compile le site et contrôle le contenu des fichiers livrés. Le serveur React local sert uniquement l’interface. Pour exécuter la fonction de contact en développement, utilisez un environnement Vercel de test avec une boîte dédiée.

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

## Prévisualisation

Vérifier le formulaire de bout en bout avec une boîte de test avant toute diffusion. Conserver les directives de non-indexation. La version autonome désactive les envois. L’impression du guide reprend uniquement les choix prédéfinis du visiteur, jamais ses coordonnées.
