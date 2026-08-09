# Infonexus

Site vitrine — application 100% statique déployée sur Vercel. Aucun backend
séparé, aucune base de données : le formulaire de contact est géré par une
Vercel Serverless Function qui envoie un email en SMTP direct via un compte
email du domaine (ex: cPanel) — aucun service tiers.

## Structure

```
frontend/
  api/contact.js   → Vercel Serverless Function (traitement du formulaire de contact)
  src/              → application React (CRA + craco)
```

## Déploiement sur Vercel

1. Importer le repo dans Vercel.
2. **Root Directory** : `frontend`
3. **Build Command** : `craco build` (déjà configuré)
4. **Output Directory** : `build`
5. Ajouter les variables d'environnement suivantes (Project Settings →
   Environment Variables) :

   | Variable | Description |
   |---|---|
   | `SMTP_HOST` | Serveur SMTP, ex. `mail.votredomaine.com` ou `smtp.gmail.com` |
   | `SMTP_PORT` | `465` (SSL) ou `587` (STARTTLS) |
   | `SMTP_USER` | Adresse email utilisée pour l'authentification SMTP |
   | `SMTP_PASS` | Mot de passe (ou mot de passe d'application) de cette adresse |
   | `EMAIL_TO` | Adresse qui reçoit les demandes du formulaire |

6. Déployer. `frontend/api/contact.js` est automatiquement reconnu comme
   fonction serverless par Vercel — aucune configuration `vercel.json`
   supplémentaire n'est nécessaire.

## Développement local

```bash
cd frontend
npm install
npm start
```

Pour tester la fonction `/api/contact` en local, utiliser la CLI Vercel :

```bash
npm i -g vercel
cd frontend
vercel dev
```

## Ce qui a changé (migration vers Vercel-only)

- ❌ Supprimé : `backend/` (FastAPI + MongoDB)
- ✅ Ajouté : `frontend/api/contact.js` (fonction serverless Vercel, envoi SMTP direct via `nodemailer`)
- Le composant `Contact.jsx` appelle désormais `/api/contact` (chemin relatif)
  au lieu de `${REACT_APP_BACKEND_URL}/api`. La variable
  `REACT_APP_BACKEND_URL` n'est plus utilisée.
- Les soumissions du formulaire ne sont plus stockées en base : elles sont
  uniquement envoyées par email. Si l'envoi échoue, la demande n'est pas
  conservée ailleurs.
