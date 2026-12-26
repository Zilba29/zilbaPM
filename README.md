# Masse : plan prise de masse

Appli web (installable sur iPhone) de nutrition pour une prise de masse sur 6 mois : quêtes repas du jour avec XP et niveaux, programme muscu Push · Pull · Legs avec suivi des charges et records, feuille de route 62 → 70 kg, plan 7 jours, 16 recettes, liste de courses, comparatif de produits protéinés, pesée hebdomadaire et guide nutrition.

## Installer sur iPhone

1. Ouvre l'adresse GitHub Pages du dépôt dans **Safari**.
2. Bouton **Partager**, puis **Sur l'écran d'accueil**.
3. L'icône « Masse » apparaît : l'appli s'ouvre en plein écran et marche hors connexion.

Les données (repas validés, pesées) sont gardées dans le navigateur de l'appareil, nulle part ailleurs.

## Fichiers

- `index.html` : la page et ses styles
- `data.js` : aliments (valeurs pour 100 g, prix estimés) et plan 7 jours
- `app.js` : logique (XP, niveaux, courses, recettes, suivi)
- `art.js` : illustrations SVG
- `manifest.webmanifest`, `sw.js`, `icon-*.png` : installation et mode hors connexion
