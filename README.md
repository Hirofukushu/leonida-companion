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
