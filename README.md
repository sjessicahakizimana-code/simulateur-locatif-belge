# Simulateur locatif belge

Simulateur d'investissement pour un immeuble de rapport en Belgique : loyer nécessaire, budget, revente et villes cibles. Tout tient dans une seule page, sans installation.

## Utiliser

Télécharge `index.html` et ouvre-le dans un navigateur. Les réglages restent dans ce navigateur.

## Les pages

- **Immeuble** : ville, prix, travaux, apport, taux, durée et loyers visés.
- **Budget** : coût d'achat, coût mensuel, cash à prévoir, comparaison par apport et par ville.
- **Revente** : résultat net selon l'année de revente.
- **Villes cibles** : 25 villes, avec trajets vers Bruxelles, loyers et rendement brut.
- **Hypothèses** : fiscalité, frais, charges, règles et sources.

## Modifier

Les sources sont dans `src/`. Après un changement, lance `python3 build.py` pour recréer `index.html`.

- `page.html` : mise en page et interactions
- `calcul.js` : calculs et réglages de départ
- `villes.json` : données par ville
- `regles.html` : règles et sources affichées

## Limites

- Données relevées en décembre 2026. Les loyers sont des loyers demandés, sur de petits échantillons.
- Même prix d'achat et même hausse de valeur pour toutes les villes.
- 75 % du coût des travaux se retrouve dans la valeur : c'est une hypothèse.
- Outil d'aide à la réflexion, à faire valider par une banque, un notaire ou un fiscaliste.
