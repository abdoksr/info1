# INFONEXUS MEDICAL

Cette branche prépare la vitrine en français et en arabe pour les cabinets de gynécologie et d’obstétrique au Maroc. Le produit est en développement. Les demandes de présentation portent uniquement sur l’activité professionnelle du cabinet.

## Version de travail

- Le site se trouve dans [frontend](frontend/README.md). Ce dossier contient l’interface React et la fonction de contact pour Vercel.
- Les polices et l’illustration de consultation générée par IA sont intégrées au site. Le suivi de grossesse est une maquette interactive avec trois visites fictives.
- Le bouton « Découvrir l’application » ouvre la section de présentation. Le bouton « Demander une présentation » mène au formulaire de rappel pour une présentation guidée. Le site ne dépend plus de l’ancien calendrier, des scripts de suivi ou du service de messagerie Emergent.
- Les dossiers historiques `backend/`, `memory/` et `test_reports/` documentent la version antérieure. Le déploiement de cette branche utilise uniquement `frontend/`. Aucune migration des anciennes demandes de contact n’est réalisée.

## Vérifications avant diffusion

1. Vérifier dans Vercel le domaine, le dépôt, la branche de production et le déploiement actuellement servi. Conserver son identifiant pour un éventuel retour arrière.
2. Utiliser une prévisualisation avec `frontend` comme racine, Node.js 24, `npm ci` pour installer les dépendances, `npm run check` pour compiler et `build` comme dossier de sortie.
3. Tester en français et en arabe les demandes de rappel avec des données fictives et une boîte de test. Vérifier la réception effective et le comportement en cas d’échec.
4. Vérifier les coordonnées, les fonctionnalités présentées et les mentions de confidentialité. Déterminer si des demandes historiques doivent être conservées avant tout arrêt de l’ancien service.
5. L’indexation est désactivée dans `frontend/public/index.html` pour cette version de travail. Réexaminer cette directive et les paramètres de messagerie avant une publication approuvée.

En cas d’incident après une publication future, restaurer le déploiement de production précédemment identifié et vérifier le domaine, les langues et le formulaire.
