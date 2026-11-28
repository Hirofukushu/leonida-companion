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

## v0.30.1 — finitions validées après les captures réelles Chrome iPad
- Signature graphique originale (soleil/horizon), nom permanent et région dynamique, accès direct aux réglages d'ambiance.
- Accueil compact et asymétrique : étape et progression dans une carte, suggestions immédiatement accessibles, informations techniques repliées mais conservées.
- Modules secondaires cliquables en entier, vigilance sans alerte plus discrète, portraits existants intégrés à Jason & Lucia, journal visible plus haut en paysage.
- Verre plus fin, bordures et reflets sobres, fond moins assombri, dock portrait recentré avec marges et dégagement de fin de page.
- Pas de nouveaux fonds ou portraits ; aucun changement de catalogue, de règles, de sauvegardes ni de protection anti-spoiler. Le rendu réel en portrait et paysage reste à valider.

## v0.30.2 — Vice City
Deux cadrages de l'illustration validée (source 1672 × 941, recadrée et rééchantillonnée, sans nouvelle composition générée) : vice-landscape.webp 2360 × 1640 et vice-portrait.webp 1640 × 2360. Palette rose poudré, turquoise, violet profond. Activation par le sélecteur régional existant, cache hors connexion. Quatre fonds restent à créer. Corrections mineures du contraste des textes secondaires et du doublon de marque sur l'accueil en paysage. Aucun changement de catalogue, navigation ou sauvegarde. Attendre le transfert des deux images avant fusion.

## v0.30.3 — Grassrivers
Illustration validée : marais subtropicaux, cyprès et mousse espagnole, faune, cabane de pêche et hydroglisseur dans la brume matinale. Palette olive, sauge et or pâle. Deux cadrages rééchantillonnés de la source 1672 × 941 : grass-landscape.webp 2360 × 1640 et grass-portrait.webp 1640 × 2360, cadrage portrait privilégiant le cyprès et l'eau. Activation par le sélecteur régional existant, cache hors connexion. Trois fonds restent à créer. Aucun changement de catalogue, navigation ou sauvegarde. Attendre le transfert des deux images avant fusion.

## v0.30.4 — Port Gellhorn
Illustration validée : motel patiné, route côtière, commerces populaires, pickup et installations portuaires, lumière de fin de journée. Palette bleu ardoise, cuivre et ocre patiné. Deux recadrages rééchantillonnés de la source 1672 × 941 : port-landscape.webp 2360 × 1640 et port-portrait.webp 1640 × 2360, portrait privilégiant le motel et la route. Activation par le sélecteur régional existant, cache hors connexion. Deux régions restent à illustrer. Aucun changement de catalogue, navigation ou sauvegarde. Attendre le transfert des deux images avant fusion.

## v0.30.5 — Ambrosia
Illustration validée : champs de canne à sucre, raffinerie rurale, route et lumière chaude d'après-midi. Palette ambre, terre cuite et brun tabac. Deux recadrages rééchantillonnés de la source 1672 × 941 : ambrosia-landscape.webp 2360 × 1640 et ambrosia-portrait.webp 1640 × 2360, portrait privilégiant la raffinerie et la route plutôt que l'enseigne. Activation par le sélecteur régional existant, cache hors connexion. Mount Kalaga reste à illustrer. Aucun changement de catalogue, navigation ou sauvegarde. Attendre le transfert des deux images avant fusion.


## v0.30.6 — Mount Kalaga
Illustration validée : montagne boisée, rivière, cerf, brume et lumière chaude. Palette régionale existante vert sapin et bleu ardoise. Deux recadrages rééchantillonnés de la source 1672 × 941 : kalaga-landscape.webp 2360 × 1640 et kalaga-portrait.webp 1640 × 2360, portrait privilégiant la montagne et la rivière. Activation par le sélecteur régional existant, cache hors connexion. Les six régions sont illustrées après transfert des deux images. Aucun changement de catalogue, navigation ou sauvegarde. Attendre le transfert des deux images avant fusion.

## v0.31.0 — Carnet de route
Sélecteur compact des chapitres, navigation secondaire active, missions futures regroupées sous un volet natif, reprise de l’étape déclarée si déjà visible, en-tête compact, case de mission et état vide des objectifs secondaires. Confirmations anti-spoiler et identifiants historiques conservés. Correction du texte obsolète Mount Kalaga. Validation tactile et régression à effectuer avant validation finale.

## v0.31.1 — Finitions du carnet de route
Libellés singulier/pluriel, état de la case de mission explicite, message vide adapté au filtre, cadenas vectoriels monochromes et espacements ciblés de la fiche. Aucun changement de données, sauvegarde ou protection anti-spoiler. Tests sur iPad à effectuer.

## v0.32.0 — Cinematic Character Journal
Vue d’ensemble uniquement : portraits existants intégrés, objectifs explicites, synthèses relation et finances, navigation harmonisée. Aucun changement de données, historique, progression ou anti-spoiler. Validation visuelle et fonctionnelle sur iPad requise.

## v0.32.1 — Character Artwork
Trois ressources distinctes, ratios conservés, recadrage proportionnel des portraits et illustration commune 16:9. Ressources à ajouter avant fusion. Validation iPad requise.
