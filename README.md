# Formation Claude Code · Mg+

Décompresser l’archive, puis déposer le contenu du dossier à la racine du dépôt GitHub. Pour GitHub Pages, sélectionner la branche qui contient index.html et le dossier racine comme source. Le site utilise des chemins relatifs et ne nécessite aucune installation pour afficher les supports.

## Évaluation

Si le lien n’est pas encore configuré, lancer la commande suivante avec Node.js depuis ce dossier. Elle enregistre uniquement le lien chiffré et affiche un mot de passe à remettre oralement aux participants.

```text
node configurer-evaluation.mjs "https://adresse-de-l-examen"
```

Déposer ensuite le nouveau fichier evaluation-config.js avec les autres fichiers du site. Le mot de passe protège la révélation du lien sur le site. Le service qui héberge l’examen garde la responsabilité de son propre contrôle d’accès.

Le dossier contient les documents de formation et le QR code réservé aux participants. Le partager uniquement avec le public prévu pour la session.

