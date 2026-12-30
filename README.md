# INFONEXUS

La vitrine présente l’entreprise et ses activités auprès des professionnels de santé au Maroc. Le conseil, les besoins documentaires et les logiciels métier sont présentés séparément. Le cloud personnalisé est à l’étude. INFONEXUS MEDICAL est une application en développement.

## Version de travail

- Le dossier [frontend](frontend/README.md) contient le site React bilingue et sa fonction de contact pour Vercel.
- Les photographies, les pictogrammes et les polices sont intégrés au site.
- Le parcours dentaire propose un échange sur les besoins de stockage. Le parcours gynécologique mène au tableau de bord du prototype, à un exemple de suivi fictif et à la demande de présentation guidée. Les autres professionnels peuvent décrire leurs besoins.
- Le formulaire permet de modifier les choix proposés ou de laisser la spécialité et le sujet vides. Les messages ne doivent contenir aucune donnée de patient.
- Les dossiers historiques `backend/`, `memory/` et `test_reports/` documentent la version antérieure. Le déploiement de cette branche utilise uniquement `frontend/`. Aucune migration des anciennes demandes de contact n’est réalisée.

## Crédits photographiques

Les photos illustrent des lieux de soins et des outils de travail sans personne visible. Elles ne représentent ni des locaux d’INFONEXUS ni des références clients. Le site utilise des copies locales au format WebP et adapte leur cadrage en CSS.

| Emplacement | Photographie | Crédit | Licence |
| --- | --- | --- | --- |
| Accueil | [Poste informatique en cabinet dentaire](https://www.pexels.com/photo/a-dental-equipment-in-the-clinic-6812453/) | Pavel Danilyuk | [Pexels](https://www.pexels.com/license/) |
| Médecine dentaire | [Cabinet dentaire](https://unsplash.com/photos/modern-dental-office-with-chair-and-equipment-e7MJLM5VGjY) | Benyamin Bohlouli | [Unsplash](https://unsplash.com/license) |
| Gynécologie et obstétrique | [Échographe](https://www.pexels.com/photo/photo-of-an-ultrasound-machine-7108390/) | Pavel Danilyuk | [Pexels](https://www.pexels.com/license/) |

Les deux captures du tableau de bord proviennent du prototype local INFONEXUS MEDICAL 1.4.7 avec son jeu de démonstration fictif. La vue arabe du prototype comporte encore des libellés en français. La maquette de suivi de grossesse et les exemples de livrables sont des illustrations indépendantes du logiciel.

## Vérifications avant diffusion

1. Vérifier dans Vercel le domaine, le dépôt, la branche de production et le déploiement actuellement servi. Conserver son identifiant pour un éventuel retour arrière.
2. Utiliser une prévisualisation avec `frontend` comme racine, Node.js 24, `npm ci` pour installer les dépendances, `npm run check` pour compiler et `build` comme dossier de sortie.
3. Tester en français et en arabe les demandes de rappel avec des données fictives et une boîte de test. Vérifier la réception effective et le comportement en cas d’échec.
4. Vérifier les coordonnées, les fonctionnalités présentées et les mentions de confidentialité. Déterminer si des demandes historiques doivent être conservées avant tout arrêt de l’ancien service.
5. L’indexation est désactivée dans `frontend/public/index.html` pour cette version de travail. Réexaminer cette directive et les paramètres de messagerie avant une publication approuvée.

En cas d’incident après une publication future, restaurer le déploiement de production précédemment identifié et vérifier le domaine, les langues et le formulaire.
