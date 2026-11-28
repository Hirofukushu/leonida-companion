# Leonida Cinematic Glass — registre de direction artistique

## Périmètre v0.30.0
Refonte de l'application existante, sans modification du catalogue ni des identifiants de progression. Support de référence : iPad Air 4 (820 × 1180 points, paysage 1180 × 820 ; affichage Retina 1640 × 2360 et 2360 × 1640 pixels). La zone réellement disponible varie avec les barres du navigateur.

## Décisions validées
- Direction Cinematic Glass : illustration éditoriale Rockstar × affiches de voyage américaines, non photoréaliste. Pas de paysage générique, de saturation ou d'effets néon excessifs.
- Six régions distinctes : Leonida Keys, Vice City, Grassrivers, Port Gellhorn, Ambrosia, Mount Kalaga. Première illustration : Leonida Keys, seule région illustrée dans cette étape. Les autres régions utilisent provisoirement leurs palettes, sans image fictive.
- Keys : scène panoramique diurne, lagon turquoise, maisons en bois pastel, porches, volets, pilotis et pontons. Image sans texte ni interface. Deux cadrages : paysage et portrait.
- Mode hybride : suivre la région de jeu renseignée manuellement ou verrouiller une autre ambiance. Pas de géolocalisation automatique du jeu.
- Fond illustré sur l'accueil, fond estompé et assombri sur les écrans secondaires, lecture plus opaque.
- Verre équilibré, curseur 0–70 %, 35 % par défaut, aperçu et sauvegarde des préférences.
- Titres Barlow Condensed, texte et commandes police système. Barlow est chargé via Google Fonts ; fallback local hors connexion.
- Iconographie bicolore régionale, couleurs d'urgence constantes.
- Animations B+ par défaut, modes Réduit/Cinematic/Immersif, prise en compte de prefers-reduced-motion. Aucun délai imposé.
- Navigation : rail compact extensible en paysage, dock flottant en portrait, lecture immersive facultative.
- Accueil asymétrique : étape déclarée, progression, trois repères maximum, vigilance, Jason & Lucia, journal. Pas de météo ou carte.
- Mon aventure : frise, double panneau paysage, liste puis fiche en portrait. Quatre phases de mission, trois niveaux anti-spoiler, pas de défilement imbriqué.
- Jason & Lucia : synthèse et onglets Alignements / Relation / Finances. Portraits illustrés, aucune jauge d'alignement inventée, aucune tendance calculée. Argent disponible et épargne familiale restent les deux soldes.
- Vigilance : briefing classé par priorité puis échéance connue. Aucun système de notifications externes ni lecture fictive.
- Journal : chronologie, catégories Notes / Décisions / Souvenirs, papier doux pour la lecture/rédaction, recherche, édition, association facultative à l'étape. Aucun import de photos ni listes de tâches dans les notes.
- Réglages : région, mode, verre, animations, taille du texte, export/import JSON, version et mises à jour. Pas d'iCloud.

## Ressources graphiques attendues à la racine
- keys-landscape.webp : illustration des Keys validée, adaptée au format paysage 2360 × 1640.
- keys-portrait.webp : recadrage initial de la même illustration, 1640 × 2360 ; composition portrait autonome à affiner ultérieurement si nécessaire.
- duo-portraits.webp : planche de deux portraits recadrés à partir d'une maquette précédente, 400 × 220 ; illustrations non officielles.

Les assets sont facultatifs pour le démarrage du service worker afin qu'un fichier manquant ne bloque pas la mise à jour. Le fond de secours est un dégradé régional.

## Sauvegarde et publication
Clé localStorage historique inchangée : leonida-companion-state-v1. Format JSON v1 conservé ; champ appearance ajouté. Les sauvegardes anciennes restent importables, sans écraser les préférences d'apparence si ce champ est absent. Le catalogue est inchangé ; son exactitude éditoriale n'est pas certifiée par cette refonte.

43 vérifications fonctionnelles et structurelles simulées réussies avant la dernière correction de retour du mode immersif. Le rendu réel, la performance, le contraste et le comportement tactile dans Chrome iPad restent à vérifier après publication. Les cinq autres fonds sont volontairement différés. Ne pas fusionner avant ajout et vérification des trois fichiers graphiques.
