# Progression Foot — version statique, prête pour GitHub

Application web 100 % locale pour un footballeur : étudier les pros
(Vitinha, Pedri, Bellingham), gérer son programme et suivre sa progression.
Aucun serveur, aucune base de données, aucune étape de build, budget 0 €.

> Version autonome de l'artefact Muse **progression-footballistique**.
> Même produit, mêmes 15 séquences vidéo, mêmes règles métier — mais
> utilisable sans Muse : il suffit d'ouvrir `index.html`.
> Le dossier de passation complet (spécification, règles, prompt pour l'IA
> qui reprend le projet) est le PDF `elements-saas-football.pdf` fourni
> séparément par Owen.

## Lancer l'app

**Option 1 — double-clic :** ouvre `index.html` dans un navigateur.
Tout fonctionne, sauf le mode hors ligne (service worker inactif en `file://`).

**Option 2 — serveur local (recommandé) :**

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Déployer sur GitHub Pages

1. Crée un dépôt (par exemple `progression-footballistique`).
2. Pousse ce dossier à la racine du dépôt :

```bash
git init
git add .
git commit -m "Progression Foot — version statique"
git branch -M main
git remote add origin https://github.com/<ton-compte>/progression-footballistique.git
git push -u origin main
```

3. Dans le dépôt : **Settings → Pages → Source : Deploy from a branch**,
   branche `main`, dossier `/ (root)`.
4. L'app est en ligne à `https://<ton-compte>.github.io/progression-footballistique/`.

Aucune action GitHub, aucun build : les fichiers sont servis tels quels.

## Structure du projet

| Fichier | Rôle |
|---|---|
| `index.html` | Page unique : charge `app.js`, `styles.css`, pdf.js (CDN) et le manifeste PWA. |
| `app.js` | Toute l'application en JavaScript vanilla (aucun framework, aucune dépendance à installer). Contient la bibliothèque des 15 séquences, le stockage local et les 4 onglets. |
| `styles.css` | Design mobile-first, thème vert foot (sombre par défaut, clair si le système préfère le clair). |
| `manifest.webmanifest` + `sw.js` + `icon.svg` | PWA basique : installable, fichiers locaux mis en cache (cache-first) pour une utilisation hors ligne après une première visite. |
| `README.md` | Ce fichier. |
| `.gitignore` | `node_modules/`, `.DS_Store`. |

## Les 4 onglets

- **Aujourd'hui** — planning du jour avec anneau de progression, ajout /
  modification / suppression de blocs (titre, heure, date, catégorie :
  exercice / repas / récupération / analyse / autre), cases à cocher,
  section « En retard » (blocs non terminés des 14 derniers jours,
  reportables à aujourd'hui un par un ou tous d'un coup), rappel avec lien
  « Ajouter à Google Agenda » (modèle d'événement, sans compte connecté).
- **Analyse vidéo** — les 15 séquences d'étude : miniatures YouTube,
  lecteur officiel `youtube-nocookie` au repère exact, filtres par joueur,
  par type d'action, par favoris / pas encore vues, recherche, suivi
  vu / favori. Notes de contexte, décision tactique et « à reproduire ».
  Si l'intégration est bloquée par la chaîne, un lien ouvre la séquence
  directement sur YouTube au même repère.
  En dessous : **mes vidéos & annotations** — ajoute tes matchs par lien
  YouTube ou par fichier vidéo, avec des annotations horodatées cliquables.
- **Programme** — vue semaine (7 jours, compteurs fait/total), import PDF
  lu **dans le navigateur** via pdf.js (CDN) : le texte devient un brouillon
  éditable (date, heure, titre, catégorie par ligne) avant enregistrement.
  Les mentions « lundi », « mardi »… ou les dates (12/12) répartissent les
  blocs sur les bons jours. Duplication d'une journée entière vers un autre
  jour. Export / import JSON de sauvegarde.
- **Progression** — taux de réalisation, blocs terminés / planifiés, série
  de jours terminés à 100 %, bilan 7 jours, graphique par jour (canvas,
  sans librairie) et barres par catégorie. **Calculé uniquement à partir
  des blocs cochés.**

## Où sont mes données ?

- **Tâches, vidéos personnelles, annotations, suivi vu/favoris** :
  `localStorage` du navigateur (clés `pf-tasks`, `pf-videos`,
  `pf-annotations`, `pf-watched`, `pf-favs`). Rien n'est envoyé à un serveur.
- **Fichiers vidéo personnels** : IndexedDB (base
  `progression-foot-videos`). Les octets restent sur l'appareil ; après
  fermeture et réouverture, les vidéos par fichier sont relisibles. Sur un
  autre appareil, le bouton « Rattacher le fichier vidéo » permet de
  relier le fichier local : les annotations sont conservées.
- **L'app démarre vide** : aucun planning, aucune progression inventée.

## Les 15 séquences — provenance

Reprises **verbatim** de `library.ts` (artefact Muse d'origine) : mêmes
identifiants YouTube, mêmes repères (débuts de chapitres publiés dans la
description des vidéos elles-mêmes, ou 0 quand la vidéo ne publie pas de
chapitrage), mêmes notes d'étude en français. Les notes sont des notes
d'étude rédigées à partir des analyses sources — pas une détection
automatique, pas de données tactiques inventées.

Sources : analyses YouTube « Vitinha — The Art of a Defensive Midfielder »
et « How to Play Like Vitinha », « Pedri — le profil complet »,
« How to Play as a Midfielder », Coaches' Voice (Pedri), analyses
Bellingham (évolution au Real Madrid, résistance au pressing haut,
réceptions entre les lignes — UEFA).

Règles non négociables (dossier de passation) :

- Budget 0 €, aucune API payante obligatoire.
- Vidéos YouTube uniquement via le lecteur officiel intégré, jamais
  téléchargées ni réhébergées.
- Aucune vidéo, analyse tactique ou donnée fictive présentée comme réelle.
- Interface entièrement en français.

## Comment modifier l'app (pour une autre IA ou un développeur)

- **Tout est dans `app.js`** : pas de build, pas de bundler. Modifie le
  fichier, recharge la page.
- La bibliothèque vidéo est le tableau `LIBRARY` en tête de `app.js` :
  pour ajouter une séquence, ajoute un objet `{ id, player, category,
  videoId, startSec, videoTitle, sourceUrl, context, decision,
  reproduce }`. Ne mets que des séquences réelles, vérifiées, avec le
  repère exact.
- Le stockage est la section « Stockage local » de `app.js` : les
  fonctions `addTask` / `updateTask` / `deleteTask` / `tasksFor`
  remplacent les anciennes actions serveur ; les « tables » sont
  `tasks`, `personalVideos`, `annotations` (même modèle que `schema.ts`
  d'origine, avec des identifiants chaînes au lieu d'entiers).
- Les graphiques sont dessinés à la main sur `<canvas>` (`drawChart`) :
  aucune librairie de graphiques n'est chargée.
- L'import PDF utilise pdf.js 3.11.174 via cdnjs (la dernière version
  avec un build global `pdfjsLib`). Le parsing est heuristique
  (`parsePdfLines`) : lignes de texte, heures `9h30` / `9:30`, jours de
  semaine et dates `12/12`. Un PDF scanné (images sans texte) ne peut
  pas être lu — l'app le signale et propose la saisie manuelle.
- Ne casse pas les 4 onglets existants et ne change pas le modèle de
  données sans migration (le `localStorage` des utilisateurs existants
  doit continuer à se lire).

## Limites honnêtes

- **Import PDF** : heuristique. Les PDF aux mises en page exotiques
  (colonnes, tableaux) peuvent produire des lignes à corriger dans le
  brouillon — c'est pour cela que chaque ligne est éditable avant
  l'enregistrement. Les PDF scannés (images) ne contiennent pas de texte
  extractible.
- **PWA / iOS** : l'installation « sur l'écran d'accueil » et le cache
  hors ligne fonctionnent sur Android et sur iOS récent (Safari 16.4+),
  mais iOS limite le stockage du cache et peut le vider : la sauvegarde
  JSON (onglet Programme) reste le filet de sécurité. En `file://`, le
  service worker est désactivé mais tout le reste fonctionne.
- **Vidéos personnelles** : les fichiers sont liés à un seul navigateur /
  appareil (IndexedDB). L'export JSON ne contient pas les octets vidéo.
- **Lecteur YouTube** : certaines chaînes bloquent la lecture intégrée ;
  le lien de secours ouvre YouTube au même repère.
- **Connexion** : l'app elle-même est hors ligne, mais les miniatures et
  les lecteurs YouTube ainsi que pdf.js (CDN) demandent une connexion.
