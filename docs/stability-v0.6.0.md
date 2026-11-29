# v0.6.0 — Stabilisation technique

## Périmètre
Les suites catalogue, progression, sauvegardes et navigateur constituent les portes de validation. Les 48 cas navigateur de v0.5.11 ont réussi. Deux nouveaux scénarios, déclinés sur trois profils, portent le total attendu à 54 : navigation transversale sans erreur ni débordement horizontal et export/import réel de toutes les données personnelles.

## Limites
- WebKit iPhone/iPad et Chromium sont des simulations, pas des appareils physiques.
- Hors ligne WebKit : panne du serveur simulée, pas mode avion physique.
- Le catalogue et les sources historiques ne sont pas certifiés exhaustifs par ces tests.
- Aucune synchronisation entre appareils ; sauvegarde JSON manuelle.
- Les tests utilisent des données fictives isolées.

## Validation manuelle avant usage réel
Sur iPhone et iPad : ouvrir le site, vérifier navigation et lisibilité, exporter une sauvegarde de test, importer et vérifier les données, tester une ouverture hors ligne après chargement complet, vérifier une mise à jour sans perte de données. Ne pas utiliser une sauvegarde réelle pour les essais destructifs.

La réussite de la CI de cette PR est requise avant fusion. Aucun résultat de cette PR n'est présumé acquis.
