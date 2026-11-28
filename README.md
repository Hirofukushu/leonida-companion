# Leonida Companion

Carnet de progression personnel **GTA VI**, pensé en priorité pour **iPad Air 4 (10,9 pouces)**, mode paysage et portrait.

## Prototype v0.1

- Interface sombre inspirée de la palette Vice City, sans assets propriétaires.
- Sept sections : prologue, chapitres 1 à 5 et épilogue. Groupes repliables, filtre et recherche.
- Cases à cocher, progression globale et par chapitre.
- Sauvegarde locale automatique (`localStorage`) et export/import JSON.
- Manifeste d'installation, service worker basique pour mode hors ligne après première visite HTTPS.
- Aucun compte, aucune télémétrie, aucune synchronisation.

## Important : fiabilité des données

**Le contenu du guide est un brouillon éditorial** issu des échanges précédents ; plusieurs objets, noms de mission, emplacements et prétendues conditions de fin demandent une vérification indépendante. Ils sont marqués **« À confirmer »** dans l'application. Aucun spoiler narratif majeur ni combinaison finale présentée comme certaine.

## Déployer sur GitHub Pages

Une fois les modifications fusionnées sur `main`, ouvrir **Settings → Pages → Build and deployment → Deploy from a branch**, choisir **main** et **/(root)** puis **Save**.

Adresse prévue après publication : https://hirofukushu.github.io/leonida-companion/

Le site et son code seront **publics**, mais les cases cochées restent **sur l'appareil** : elles ne sont pas envoyées à GitHub. Les données ne sont **pas synchronisées** entre appareils. Ne pas considérer GitHub Pages comme un hébergement privé.

## Installer sur l'iPad

Ouvrir l'adresse sur iPad et utiliser l'option du navigateur **Ajouter à l'écran d'accueil** (la disponibilité et le chemin varient selon le navigateur et la version d'iPadOS). Une première visite en ligne est nécessaire pour mettre en cache l'application.

## Maintenance

Aucune dépendance à installer : `index.html`, `styles.css`, `app.js`, `data.js`, `manifest.webmanifest`, `sw.js`, `icon.svg`.

Les identifiants des objectifs dans `data.js` doivent rester stables : ils permettent de conserver les cases cochées lors des mises à jour éditoriales.


## v0.6 — Vue par mission principale

- Dans **Mon aventure > Chapitre 1**, une colonne liste les missions principales dans l'ordre. La fiche de la mission consultée affiche les sous-catégories **Avant**, **Pendant**, **Débloqué après** et **À faire plus tard**.
- La **dernière mission consultée** est mémorisée dans le stockage local et dans les exports JSON (`lastMission`, champ facultatif pour assurer la compatibilité avec les anciens fichiers).
- Les objectifs déjà existants gardent leurs IDs et cases cochées ; ils sont simplement rattachés à une mission, sans duplication.
- Les futures missions du chapitre apparaissent avec un nom masqué tant qu'elles n'ont pas été sélectionnées ; leur ouverture nécessite une confirmation.
- Les indices et sources externes restent repliés à chaque visite, conformément au système de trois niveaux.
- Les chapitres 2 à 5 conservent temporairement la présentation précédente, en attendant leur audit mission par mission.

**Note éditoriale :** les rattachements temporels de certaines activités secondaires restent provisoires ; ils indiquent une étape pratique de consultation, pas nécessairement la seule fenêtre de disponibilité. Ne pas transformer un lien de navigation en affirmation d'événement manquable.

**Test de régression recommandé** : conserver une copie JSON, ouvrir une mission avancée avec confirmation, cocher une activité, revenir à l'accueil et à Mon aventure puis actualiser la page, vérifier le retour à la même mission et les cases conservées ; exporter/importer sur Chrome et tester l'accès hors ligne après chargement complet.
