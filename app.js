/* ============================================================================
   PROGRESSION FOOT — version statique, autonome (aucun serveur, aucun build)
   ----------------------------------------------------------------------------
   Données personnelles : localStorage (tâches, vidéos, annotations, suivi).
   Fichiers vidéo personnels : IndexedDB (les octets restent sur l'appareil).
   Bibliothèque d'étude : 15 séquences curées, reprises VERBATIM de
   library.ts (artefact Muse d'origine) : mêmes identifiants YouTube,
   mêmes repères (débuts de chapitres publiés par les chaînes), mêmes notes.
   Aucune donnée personnelle n'est pré-remplie : l'app démarre vide.
   Aucune vidéo n'est téléchargée : lecture via le lecteur officiel YouTube
   (youtube-nocookie) uniquement.
   ========================================================================== */
"use strict";

/* ---------------- Bibliothèque curée (VERBATIM de library.ts) ---------------- */
const CATEGORIES = [
  { id: "pressing", label: "Pressing haut" },
  { id: "scan", label: "Prises d'informations" },
  { id: "passes", label: "Passes" },
  { id: "deplacements", label: "Déplacements" },
  { id: "placement", label: "Placement" },
  { id: "sortie", label: "Sorties de pressing" },
];
const PLAYERS = ["Vitinha", "Pedri", "Bellingham"];

const LIBRARY = [
  {
    id: "vitinha-def", player: "Vitinha", category: "pressing", videoId: "hcGFr2h2UlA", startSec: 611,
    videoTitle: "Vitinha — The Art of a Defensive Midfielder (analyse tactique PSG)",
    sourceUrl: "https://www.youtube.com/watch?v=hcGFr2h2UlA",
    context: "Chapitre « Defensive Involvement » (10:11) de l'analyse : l'implication défensive de Vitinha au PSG, au-delà de son rôle de relayeur.",
    decision: "Il ne défend pas seulement en reculant : il oriente sa course pour fermer la ligne de passe intérieure et protéger l'axe devant sa défense.",
    reproduce: "En perte de balle, sprinte d'abord vers l'axe pour fermer l'intérieur, puis seulement vers le porteur. Observe son orientation du corps dans le chapitre.",
  },
  {
    id: "vitinha-scan", player: "Vitinha", category: "scan", videoId: "hcGFr2h2UlA", startSec: 340,
    videoTitle: "Vitinha — The Art of a Defensive Midfielder (analyse tactique PSG)",
    sourceUrl: "https://www.youtube.com/watch?v=hcGFr2h2UlA",
    context: "Chapitre « Scanning » (5:40) : comment Vitinha prend l'information avant de recevoir, en position de milieu défensif sous pression.",
    decision: "Il scanne avant l'arrivée du ballon pour savoir d'où vient la pression et où se libérera l'espace, puis attire le presseur au lieu de fuir le ballon.",
    reproduce: "Avant chaque réception dos au jeu : deux regards minimum (pression + coéquipier libre). Rejoue la séquence et compte ses regards avant la première touche.",
  },
  {
    id: "vitinha-tempo", player: "Vitinha", category: "passes", videoId: "hcGFr2h2UlA", startSec: 377,
    videoTitle: "Vitinha — The Art of a Defensive Midfielder (analyse tactique PSG)",
    sourceUrl: "https://www.youtube.com/watch?v=hcGFr2h2UlA",
    context: "Chapitre « Controlling Game Tempo » (6:17) : Vitinha comme métronome du PSG, entre conservation et accélération.",
    decision: "Il ralentit par des passes courtes de sécurité pour fixer le bloc, puis casse le rythme par une passe qui franchit une ligne quand l'espace s'ouvre.",
    reproduce: "En jeu de conservation, alterne : 3-4 passes sûres pour attirer, puis une passe verticale dès qu'un adversaire sort de sa zone.",
  },
  {
    id: "vitinha-decisions", player: "Vitinha", category: "sortie", videoId: "hcGFr2h2UlA", startSec: 448,
    videoTitle: "Vitinha — The Art of a Defensive Midfielder (analyse tactique PSG)",
    sourceUrl: "https://www.youtube.com/watch?v=hcGFr2h2UlA",
    context: "Chapitre « Decisions with the Ball » (7:28) : ses choix balle au pied dans la construction basse du PSG.",
    decision: "Sous pressing, il reçoit en position ouverte, protège le ballon avec son corps et ressort du côté opposé à la pression plutôt que de dégager.",
    reproduce: "À la réception, corps de profil, ballon sur le pied éloigné du presseur. Si la sortie directe est fermée, rejoue vers l'arrière pour ressortir de l'autre côté.",
  },
  {
    id: "vitinha-continuity", player: "Vitinha", category: "passes", videoId: "hcGFr2h2UlA", startSec: 264,
    videoTitle: "Vitinha — The Art of a Defensive Midfielder (analyse tactique PSG)",
    sourceUrl: "https://www.youtube.com/watch?v=hcGFr2h2UlA",
    context: "Chapitre « Continuity » (4:24) : son rôle de lien permanent dans la circulation parisienne.",
    decision: "Il se rend disponible en permanence entre les lignes de pressing, en se décalant latéralement dès qu'une ligne de passe se ferme.",
    reproduce: "Après chaque passe, déplace-toi immédiatement de 3-4 mètres pour rouvrir un angle. Ne reste jamais derrière ton adversaire direct.",
  },
  {
    id: "vitinha-positioning", player: "Vitinha", category: "placement", videoId: "Q2E-N1jbJMo", startSec: 427,
    videoTitle: "How to Play Like Vitinha — analyse tactique complète",
    sourceUrl: "https://www.youtube.com/watch?v=Q2E-N1jbJMo",
    context: "Chapitre « Vitinha's positioning » (7:07) : son placement de sentinelle devant la défense du PSG de Luis Enrique.",
    decision: "Il reste dans l'axe, à distance de passe des deux centraux, pour offrir en permanence une solution de ressortie et contrôler le tempo.",
    reproduce: "En construction basse, place-toi dans le couloir central, jamais collé à un partenaire : la distance crée la ligne de passe.",
  },
  {
    id: "vitinha-skills", player: "Vitinha", category: "deplacements", videoId: "Q2E-N1jbJMo", startSec: 150,
    videoTitle: "How to Play Like Vitinha — analyse tactique complète",
    sourceUrl: "https://www.youtube.com/watch?v=Q2E-N1jbJMo",
    context: "Chapitre « Vitinha's skills » (2:30) : les gestes et déplacements qui font de lui l'homme du match de la finale de Ligue des champions selon l'analyse.",
    decision: "Ses déplacements sans ballon créent l'espace avant la réception : il décroche pour attirer, puis se replace dans l'intervalle libéré.",
    reproduce: "Travaille le double déplacement : un pas vers le ballon pour attirer ton marqueur, puis pars dans l'espace qu'il vient de quitter.",
  },
  {
    id: "pedri-scan", player: "Pedri", category: "scan", videoId: "3IzFeJAehKA", startSec: 560,
    videoTitle: "Pedri — le profil complet : la science du scanning",
    sourceUrl: "https://www.youtube.com/watch?v=3IzFeJAehKA",
    context: "Chapitre « Scanning: The Science of Vision » (9:20) : la vidéo documente une fréquence de prises d'informations présentée comme environ le double de la moyenne des pros.",
    decision: "Pedri décide de sa prochaine action avant de recevoir : le scan lui donne la photo du terrain, la première touche exécute la décision déjà prise.",
    reproduce: "Exercice : avant chaque passe reçue à l'entraînement, annonce à voix basse où ira ta prochaine passe. Si tu ne peux pas, c'est que le scan manque.",
  },
  {
    id: "pedri-secrets", player: "Pedri", category: "placement", videoId: "3IzFeJAehKA", startSec: 405,
    videoTitle: "Pedri — le profil complet : les secrets invisibles de son jeu",
    sourceUrl: "https://www.youtube.com/watch?v=3IzFeJAehKA",
    context: "Chapitre « The 4 Invisible Secrets of His Game » (6:45) : la « pausa », la lecture du jeu et l'usage du corps pour compenser un gabarit léger.",
    decision: "Il se place entre les lignes, à distance des deux milieux adverses, pour recevoir sans être marquable, puis temporise (la pausa) pour attirer avant d'accélérer.",
    reproduce: "Cherche la position « entre deux adversaires » plutôt que la plus proche du ballon. À la réception, marque une micro-pause si aucun presseur n'arrive : elle attire et libère un partenaire.",
  },
  {
    id: "pedri-fundamentals", player: "Pedri", category: "sortie", videoId: "C5yKWbOh9LQ", startSec: 0,
    videoTitle: "How to Play as a Midfielder — les fondamentaux avec Pedri",
    sourceUrl: "https://www.youtube.com/watch?v=C5yKWbOh9LQ",
    context: "Analyse construite sur plus de 100 heures de jeu de Pedri selon son auteur : scanning, réception et ouverture d'angles, suivi du pressing, demande du ballon, changements de jeu. Vidéo sans chapitrage publié : départ au début.",
    decision: "Pour sortir du pressing, il reçoit en ouvrant son corps vers le jeu, offre une solution après chaque passe et suit le pressing au lieu de s'arrêter.",
    reproduce: "Après avoir passé, propose immédiatement une nouvelle solution à 45° : c'est ce « suivi » qui transforme une sortie de pressing en contre-attaque.",
  },
  {
    id: "pedri-coachesvoice", player: "Pedri", category: "deplacements", videoId: "bc5Wyb1VBhY", startSec: 0,
    videoTitle: "Pedri — Player Watch (Coaches' Voice)",
    sourceUrl: "https://learning.coachesvoice.com/cv/pedri-barcelona-lionel-messi-xavi/",
    context: "Analyse Coaches' Voice (entraîneurs licenciés UEFA) : Pedri, numéro 8 du Barça, « constamment en mouvement pour trouver l'espace » entre les lignes.",
    decision: "Il repère l'espace, s'y déplace vite et demande le ballon immédiatement ; sa première touche, souvent dans le sens du jeu, lui achète la fraction de seconde pour scanner à nouveau.",
    reproduce: "Ne demande le ballon que lorsque tu es en mouvement vers l'espace, jamais arrêté derrière un adversaire. Première touche dans la direction de ta prochaine action.",
  },
  {
    id: "pedri-passes", player: "Pedri", category: "passes", videoId: "bc5Wyb1VBhY", startSec: 0,
    videoTitle: "Pedri — Player Watch (Coaches' Voice)",
    sourceUrl: "https://learning.coachesvoice.com/cv/pedri-barcelona-lionel-messi-xavi/",
    context: "Même analyse Coaches' Voice, volet passes : poids et précision des passes courtes, passes en profondeur entre le central et le latéral adverse.",
    decision: "Il sert le pied du partenaire qui permet de continuer vers l'avant, et déclenche la passe en profondeur quand l'ailier ou l'attaquant démarre son appel diagonal.",
    reproduce: "Vise le pied « avant » de ton partenaire, celui qui le laisse enchaîner vers le but. Sur les passes en profondeur, pars sur l'appel, pas après.",
  },
  {
    id: "bellingham-evolution", player: "Bellingham", category: "deplacements", videoId: "zwaf7VprcHw", startSec: 0,
    videoTitle: "Jude Bellingham Is Better Than You Think — évolution tactique au Real Madrid",
    sourceUrl: "https://www.youtube.com/watch?v=zwaf7VprcHw",
    context: "Analyse de son évolution : de milieu offensif libre sous Ancelotti (19 buts en Liga lors de sa première saison) à milieu complet et polyvalent. Vidéo sans chapitrage publié : départ au début.",
    decision: "Ses courses tardives dans la surface partent de loin et arrivent au moment du centre : il attaque l'espace plutôt que de l'occuper en permanence.",
    reproduce: "Depuis le milieu, déclenche ta course quand le ballon part sur le côté opposé, vise le point de penalty en arrivant lancé, jamais en marchant dans la surface.",
  },
  {
    id: "bellingham-press", player: "Bellingham", category: "sortie", videoId: "JMhR9LovZLg", startSec: 0,
    videoTitle: "Bellingham face au pressing haut — séquences commentées",
    sourceUrl: "https://sportsorca.com/soccer/uefa/jude-bellingham-press-resistance/",
    context: "Vidéo intégrée à l'analyse « Jude Bellingham Destroys the High Press » : enfermé par trois adversaires, il laisse le pressing se refermer avant de pivoter. Départ au début de la vidéo.",
    decision: "Il reçoit de profil, voit le ballon, son marqueur et la sortie en même temps, protège avec son corps et utilise l'élan du presseur pour pivoter dans le couloir libéré.",
    reproduce: "À la réception sous pression : jamais de face ni complètement de dos — de profil, ballon éloigné, et laisse l'adversaire s'engager avant de pivoter dans son dos.",
  },
  {
    id: "bellingham-between", player: "Bellingham", category: "placement", videoId: "JMhR9LovZLg", startSec: 0,
    videoTitle: "Bellingham entre les lignes — patience et ajustements",
    sourceUrl: "https://www.uefa.com/uefachampionsleague/news/029f-1f1f7f9745be-b4346e769d91-1000--champions-league-performance-insights-finding-space-between/",
    context: "L'UEFA (observateur technique Jan Peder Jalland) relève 17 réceptions entre les lignes contre la Juventus — plus que tout autre joueur du match — et souligne sa patience : il résiste à redescendre chercher le ballon et attend derrière le milieu adverse.",
    decision: "Rester entre les lignes plutôt que décrocher : la réception se fait derrière le milieu adverse, avec le corps prêt à aller des deux côtés selon le pied d'arrivée du ballon.",
    reproduce: "Quand ton équipe construit, retiens-toi de redescendre : garde ta position derrière le milieu adverse et ajuste-toi par petits pas en regardant autour de toi.",
  },
];

/* ---------------- Constantes & helpers ---------------- */
const TASK_CATS = [
  { id: "exercice", label: "Exercice" },
  { id: "repas", label: "Repas" },
  { id: "recuperation", label: "Récupération" },
  { id: "analyse", label: "Analyse vidéo" },
  { id: "autre", label: "Autre" },
];
const catLabel = (c) => (TASK_CATS.find((t) => t.id === c) || { label: c }).label;
const catLabelSeq = (c) => (CATEGORIES.find((t) => t.id === c) || { label: c }).label;

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function shiftDate(iso, days) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function fmtDateFr(iso) {
  return new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(new Date(`${iso}T00:00:00`));
}
function fmtDateShort(iso) {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" }).format(new Date(`${iso}T00:00:00`));
}
function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
function parseClock(v) {
  const parts = String(v).split(":").map((x) => parseInt(x, 10));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 2) return (parts[0] || 0) * 60 + (parts[1] || 0);
  if (parts.length === 3) return (parts[0] || 0) * 3600 + (parts[1] || 0) * 60 + (parts[2] || 0);
  return parts[0] || 0;
}
/** Lien « Ajouter à Google Agenda » (modèle d'événement, sans API ni compte). */
function googleCalendarUrl(task) {
  const start = `${task.date.replaceAll("-", "")}T${(task.time || "09:00").replace(":", "")}00`;
  const endDate = new Date(`${task.date}T${task.time || "09:00"}:00`);
  endDate.setHours(endDate.getHours() + 1);
  const end = `${endDate.getFullYear()}${String(endDate.getMonth() + 1).padStart(2, "0")}${String(endDate.getDate()).padStart(2, "0")}T${String(endDate.getHours()).padStart(2, "0")}${String(endDate.getMinutes()).padStart(2, "0")}00`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: task.title,
    dates: `${start}/${end}`,
    details: [catLabel(task.category), task.notes || ""].filter(Boolean).join(" — "),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
function parseYouTubeId(raw) {
  const m = String(raw).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  return m ? m[1] : (/^[\w-]{6,}$/.test(String(raw).trim()) ? String(raw).trim() : null);
}

/* ---------------- Stockage local (remplace les 14 actions serveur) ----------------
   3 « tables » comme dans schema.ts : tasks, personalVideos, annotations.
   Clés localStorage : pf-tasks, pf-videos, pf-annotations, pf-watched, pf-favs. */
const store = {
  read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  },
  write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* stockage plein : l'état reste en mémoire */ }
  },
};
let tasks = store.read("pf-tasks", []);
let videos = store.read("pf-videos", []);
let annotations = store.read("pf-annotations", []);
let watched = new Set(store.read("pf-watched", []));
let favs = new Set(store.read("pf-favs", []));
function nextId(prefix) {
  const n = (store.read("pf-seq", 0) || 0) + 1;
  store.write("pf-seq", n);
  return `${prefix}-${n}-${Date.now().toString(36)}`;
}
const saveTasks = () => store.write("pf-tasks", tasks);
const saveVideos = () => store.write("pf-videos", videos);
const saveAnnotations = () => store.write("pf-annotations", annotations);
const saveIdSet = (key, set) => store.write(key, [...set]);

/* Tâches — équivalent des actions listTasks / addTask / updateTask / toggleTask / deleteTask / bulkAddTasks */
function addTask(t) {
  const task = { id: nextId("t"), date: t.date, time: t.time || null, title: t.title.trim().slice(0, 200), category: t.category || "exercice", notes: (t.notes || "").trim().slice(0, 1000) || null, done: false, reminder: !!t.reminder };
  tasks.push(task);
  saveTasks();
  return task;
}
function updateTask(id, patch) {
  const t = tasks.find((x) => x.id === id);
  if (!t) return;
  Object.assign(t, patch);
  saveTasks();
}
function deleteTask(id) {
  tasks = tasks.filter((x) => x.id !== id);
  saveTasks();
}
function tasksFor(date) {
  return tasks.filter((t) => t.date === date).sort((a, b) => (a.time || "99") < (b.time || "99") ? -1 : (a.time || "99") > (b.time || "99") ? 1 : 0);
}

/* ---------------- IndexedDB : fichiers vidéo personnels (repris de idb.ts) ----------------
   Les octets vidéo restent sur l'appareil : ils ne sont jamais envoyés nulle part.
   La clé est l'identifiant (chaîne) de la vidéo personnelle. */
const DB_NAME = "progression-foot-videos";
const IDB_STORE = "files";
function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("IndexedDB indisponible"));
  });
}
async function saveVideoBlob(videoId, blob) {
  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, "readwrite");
    tx.objectStore(IDB_STORE).put(blob, videoId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error("Écriture IndexedDB impossible"));
  });
  db.close();
}
async function getVideoBlob(videoId) {
  try {
    const db = await openDb();
    const blob = await new Promise((resolve, reject) => {
      const req = db.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE).get(videoId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error || new Error("Lecture IndexedDB impossible"));
    });
    db.close();
    return blob;
  } catch { return null; }
}
async function deleteVideoBlob(videoId) {
  try {
    const db = await openDb();
    await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(videoId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    db.close();
  } catch { /* suppression best-effort */ }
}

/* ---------------- État de l'interface ---------------- */
const state = {
  tab: "today",
  date: todayStr(),
  // Analyse vidéo
  player: "Tous", cat: "Toutes", query: "", selectedSeq: null,
  favOnly: false, unseenOnly: false,
  openVideoId: null, localUrls: {}, // id vidéo -> objectURL (fichiers IndexedDB)
  pvSeek: {}, // id vidéo YouTube personnelle -> seconde de départ
  // Programme
  drafts: null, importTargetDate: todayStr(), importMsg: "", importErr: "",
  dupDate: shiftDate(todayStr(), 7), dupMsg: "",
  expErr: "", impErr: "", impMsg: "",
};
const app = document.getElementById("app");

/* ---------------- Navigation ---------------- */
const TABS = [
  { id: "today", label: "Aujourd'hui", ico: "📅" },
  { id: "video", label: "Analyse vidéo", ico: "▶️" },
  { id: "programme", label: "Programme", ico: "📋" },
  { id: "progression", label: "Progression", ico: "📈" },
];
function renderTabs() {
  const html = TABS.map((t) =>
    `<button type="button" data-tab="${t.id}" aria-current="${state.tab === t.id ? "page" : "false"}"><span class="tab-ico">${t.ico}</span>${t.label}</button>`
  ).join("");
  document.getElementById("tabs-mobile").innerHTML = html;
  document.getElementById("tabs-desktop").innerHTML = TABS.map((t) =>
    `<button type="button" data-tab="${t.id}" aria-current="${state.tab === t.id ? "page" : "false"}">${t.label}</button>`
  ).join("");
}
function setTab(tab) {
  state.tab = tab;
  if (tab === "video") loadLocalVideoUrls();
  render();
}
function render() {
  renderTabs();
  if (state.tab === "today") app.innerHTML = renderToday();
  else if (state.tab === "video") app.innerHTML = renderVideo();
  else if (state.tab === "programme") app.innerHTML = renderProgramme();
  else app.innerHTML = renderProgression();
  if (state.tab === "progression") drawChart();
  window.scrollTo({ top: 0 });
}

/* ---------------- Onglet Aujourd'hui ---------------- */
function progressRing(done, total) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  const r = 34, c = 2 * Math.PI * r;
  return `<div class="ring" role="img" aria-label="Progression du jour : ${pct} pour cent">
    <svg viewBox="0 0 84 84">
      <circle cx="42" cy="42" r="${r}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="8" />
      <circle cx="42" cy="42" r="${r}" fill="none" stroke="#A3E635" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c - (c * pct) / 100).toFixed(1)}" />
    </svg>
    <div class="ring-label"><span class="ring-pct tnum">${pct}%</span><span class="ring-count tnum">${done}/${total} blocs</span></div>
  </div>`;
}

function taskRowHtml(t, editing) {
  if (editing) {
    return `<li class="task editing">
      <form class="form" data-edit-form="${esc(t.id)}">
        <label class="lbl" for="edit-title-${esc(t.id)}">Modifier le bloc</label>
        <input id="edit-title-${esc(t.id)}" class="input" name="title" value="${esc(t.title)}" maxlength="200">
        <div class="row2">
          <input aria-label="Heure du bloc" type="time" class="input" name="time" value="${esc(t.time || "")}">
          <input aria-label="Date du bloc" type="date" class="input" name="date" value="${esc(t.date)}">
        </div>
        <select aria-label="Catégorie du bloc" class="input" name="category">
          ${TASK_CATS.map((c) => `<option value="${c.id}" ${c.id === t.category ? "selected" : ""}>${c.label}</option>`).join("")}
        </select>
        <input aria-label="Notes du bloc" class="input" name="notes" placeholder="Détails (optionnel)" value="${esc(t.notes || "")}" maxlength="1000">
        <label class="check-line"><input type="checkbox" name="reminder" ${t.reminder ? "checked" : ""}> Marquer comme rappel important</label>
        <div style="display:flex;gap:8px">
          <button type="submit" class="btn">✓ Enregistrer</button>
          <button type="button" class="btn-ghost" data-action="cancel-edit">Annuler</button>
        </div>
      </form>
    </li>`;
  }
  return `<li class="task ${t.done ? "done" : ""}">
    <div class="task-top">
      <button type="button" class="checkbox ${t.done ? "done" : ""}" data-action="toggle-task" data-id="${esc(t.id)}" aria-label="${t.done ? "Décocher" : "Cocher"} ${esc(t.title)}">✓</button>
      <div class="task-body">
        <p class="task-title">${esc(t.title)}</p>
        <p class="task-meta">
          ${t.time ? `<span class="time tnum">${esc(t.time)}</span>` : ""}
          <span>${catLabel(t.category)}</span>
          ${t.reminder ? `<span>🔔 Rappel</span>` : ""}
        </p>
        ${t.notes ? `<p class="task-notes">${esc(t.notes)}</p>` : ""}
        ${t.reminder && !t.done ? `<a class="linklike" style="display:inline-block;margin-top:6px" href="${googleCalendarUrl(t)}" target="_blank" rel="noreferrer">📅 Ajouter à Google Agenda</a>` : ""}
      </div>
      <button type="button" class="icon-btn" data-action="edit-task" data-id="${esc(t.id)}" aria-label="Modifier ${esc(t.title)}">✏️</button>
      <button type="button" class="icon-btn" data-action="delete-task" data-id="${esc(t.id)}" aria-label="Supprimer ${esc(t.title)}">🗑️</button>
    </div>
  </li>`;
}

function renderToday() {
  const date = state.date;
  const dayTasks = tasksFor(date);
  const done = dayTasks.filter((t) => t.done).length;
  const next = dayTasks.find((t) => !t.done);
  const isToday = date === todayStr();
  const overdue = tasks.filter((t) => !t.done && t.date < todayStr() && t.date >= shiftDate(todayStr(), -14));
  const editingId = state.editingTaskId || null;
  const showForm = !!state.showAddForm;

  return `<section>
    <div class="day-nav">
      <button type="button" class="nav-arrow" data-action="shift-day" data-days="-1" aria-label="Jour précédent">‹</button>
      <div class="day-title">
        <h2>${fmtDateFr(date)}</h2>
        <p class="muted tnum">${new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(`${date}T00:00:00`))}</p>
        <input aria-label="Choisir une date" type="date" value="${esc(date)}" data-action-input="pick-date">
      </div>
      <button type="button" class="nav-arrow" data-action="shift-day" data-days="1" aria-label="Jour suivant">›</button>
    </div>

    <div class="hero">
      ${progressRing(done, dayTasks.length)}
      <div style="min-width:0">
        <p class="hero-title">${dayTasks.length === 0 ? "Journée libre" : done === dayTasks.length ? "Journée terminée, bravo" : "Ta journée"}</p>
        <p class="sub2">${dayTasks.length === 0
          ? "Aucun bloc planifié. Ajoute ton premier bloc ou importe ton programme en PDF dans l'onglet Programme."
          : next
            ? `Prochain bloc : <strong>${esc(next.title)}</strong>${next.time ? ` à <span class="tnum">${esc(next.time)}</span>` : ""}.`
            : "Tous les blocs sont cochés."}</p>
        ${!isToday ? `<button type="button" class="linklike" style="color:#A3E635" data-action="go-today">Revenir à aujourd'hui</button>` : ""}
      </div>
    </div>

    ${isToday && overdue.length ? `<div class="card overdue">
      <h3>⏳ En retard — ${overdue.length} bloc${overdue.length > 1 ? "s" : ""} non terminé${overdue.length > 1 ? "s" : ""}</h3>
      <ul style="list-style:none;margin:8px 0 0;padding:0">
        ${overdue.slice(0, 5).map((t) => `<li class="overdue-row"><span><strong>${esc(t.title)}</strong> <span class="muted">· prévu le ${fmtDateShort(t.date)}</span></span>
          <button type="button" class="btn btn-sm" data-action="postpone-task" data-id="${esc(t.id)}">Reporter à aujourd'hui</button></li>`).join("")}
      </ul>
      ${overdue.length > 5 ? `<p class="muted">…et ${overdue.length - 5} autre(s) dans l'onglet Programme.</p>` : ""}
      <div style="margin-top:8px"><button type="button" class="btn btn-sm" data-action="postpone-all">Tout reporter à aujourd'hui (${overdue.length})</button></div>
    </div>` : ""}

    ${dayTasks.length === 0
      ? `<p class="empty">Rien de planifié ce jour-là. Ton planning reste vide tant que tu n'ajoutes rien — aucune journée n'est inventée pour toi.</p>`
      : `<ul class="task-list">${dayTasks.map((t) => taskRowHtml(t, t.id === editingId)).join("")}</ul>`}

    ${showForm ? `<form class="card form" data-add-form>
      <label class="lbl" for="task-title">Nouveau bloc</label>
      <input id="task-title" class="input" name="title" placeholder="Ex. Séance de finition, 30 min" maxlength="200">
      <div class="row2">
        <input aria-label="Heure du bloc" type="time" class="input" name="time">
        <select aria-label="Catégorie du bloc" class="input" name="category">
          ${TASK_CATS.map((c) => `<option value="${c.id}">${c.label}</option>`).join("")}
        </select>
      </div>
      <input aria-label="Notes du bloc" class="input" name="notes" placeholder="Détails (optionnel)" maxlength="1000">
      <label class="check-line"><input type="checkbox" name="reminder"> Marquer comme rappel important</label>
      <button type="submit" class="btn">＋ Ajouter au planning</button>
    </form>` : `<button type="button" class="btn btn-block" data-action="show-add-form">＋ Ajouter un bloc</button>`}
  </section>`;
}

/* ---------------- Onglet Analyse vidéo ---------------- */
function seqPlayerHtml(seq) {
  const ytUrl = `${seq.sourceUrl}${seq.sourceUrl.includes("youtube.com") ? `&t=${seq.startSec}s` : ""}`;
  return `<div class="card player">
    <div class="player-head">
      <div>
        <h3>${esc(seq.player)} — ${catLabelSeq(seq.category)}</h3>
        <p class="muted">Repère : <span class="tnum" style="font-weight:700;color:var(--accent)">${fmtTime(seq.startSec)}</span> dans « ${esc(seq.videoTitle)} »</p>
      </div>
      <button type="button" class="icon-btn" data-action="close-player" aria-label="Fermer le lecteur">✕</button>
    </div>
    <div class="video-frame">
      <iframe title="${esc(seq.videoTitle)}" src="https://www.youtube-nocookie.com/embed/${esc(seq.videoId)}?start=${seq.startSec}&rel=0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    <p class="muted">Le lecteur affiche un écran noir ou une erreur ? Certaines chaînes bloquent la lecture intégrée :
      <a href="${esc(ytUrl)}" target="_blank" rel="noreferrer">regarde la séquence directement sur YouTube</a>, elle démarre au même repère.</p>
    <div style="display:flex;flex-direction:column;gap:8px;font-size:.9rem">
      <p><strong>Contexte.</strong> ${esc(seq.context)}</p>
      <p><strong>Décision tactique.</strong> ${esc(seq.decision)}</p>
      <p class="note-box"><strong>À reproduire.</strong> ${esc(seq.reproduce)}</p>
      <p class="muted">Note d'étude rédigée à partir de l'analyse source — pas une détection automatique.
        <a href="${esc(seq.sourceUrl)}" target="_blank" rel="noreferrer">Ouvrir la source</a></p>
    </div>
  </div>`;
}

function renderVideo() {
  const filtered = LIBRARY.filter((s) =>
    (state.player === "Tous" || s.player === state.player) &&
    (state.cat === "Toutes" || s.category === state.cat) &&
    (!state.favOnly || favs.has(s.id)) &&
    (!state.unseenOnly || !watched.has(s.id)) &&
    (state.query.trim() === "" || `${s.player} ${s.videoTitle} ${s.context}`.toLowerCase().includes(state.query.trim().toLowerCase())));
  const selected = state.selectedSeq ? LIBRARY.find((s) => s.id === state.selectedSeq) : null;

  return `<section>
    <div>
      <h2 class="page-title">Étudier les pros</h2>
      <p class="sub">Séquences réelles hébergées sur YouTube, lues via le lecteur officiel. Les repères sont les débuts de chapitres publiés par les chaînes elles-mêmes.
        <span class="tnum" style="font-weight:700;color:var(--text)">${watched.size}/${LIBRARY.length}</span> séquence(s) déjà ouverte(s).</p>
    </div>
    <div class="search-wrap">
      <span class="search-ico">🔍</span>
      <input aria-label="Rechercher une séquence" class="input" placeholder="Rechercher (ex. scanning, pressing…)" value="${esc(state.query)}" data-action-input="video-query">
    </div>
    <div class="chips" role="group" aria-label="Filtrer par joueur">
      ${["Tous", ...PLAYERS].map((p) => `<button type="button" class="chip ${state.player === p ? "active" : ""}" data-action="filter-player" data-value="${p}">${p}</button>`).join("")}
    </div>
    <div class="chips" role="group" aria-label="Filtrer par type d'action">
      <button type="button" class="chip ${state.cat === "Toutes" ? "active" : ""}" data-action="filter-cat" data-value="Toutes">Toutes les actions</button>
      ${CATEGORIES.map((c) => `<button type="button" class="chip ${state.cat === c.id ? "active" : ""}" data-action="filter-cat" data-value="${c.id}">${c.label}</button>`).join("")}
    </div>
    <div class="chips" role="group" aria-label="Filtrer par mon suivi">
      <button type="button" class="chip ${state.favOnly ? "active" : ""}" data-action="toggle-fav-only" aria-pressed="${state.favOnly}">⭐ Mes favoris</button>
      <button type="button" class="chip ${state.unseenOnly ? "active" : ""}" data-action="toggle-unseen-only" aria-pressed="${state.unseenOnly}">👁️ Pas encore vues</button>
    </div>

    ${selected ? seqPlayerHtml(selected) : ""}

    ${filtered.length === 0 ? `<p class="muted">Aucune séquence ne correspond à ces filtres.</p>` : `
    <ul class="seq-grid">
      ${filtered.map((s) => `<li class="seq-card">
        <button type="button" class="seq-thumb" data-action="open-seq" data-id="${s.id}" aria-label="Regarder ${esc(s.player)}, ${catLabelSeq(s.category)}, à ${fmtTime(s.startSec)}">
          <img src="https://i.ytimg.com/vi/${s.videoId}/hqdefault.jpg" alt="Miniature de la vidéo ${esc(s.videoTitle)}" loading="lazy">
          <span class="play-badge"><span>▶</span></span>
          <span class="time-badge">▶ ${fmtTime(s.startSec)}</span>
          ${watched.has(s.id) ? `<span class="seen-badge">👁️ Vue</span>` : ""}
        </button>
        <div class="seq-info">
          <h3>${esc(s.player)} · ${catLabelSeq(s.category)}</h3>
          <p class="vid-title">${esc(s.videoTitle)}</p>
        </div>
        <div class="seq-foot">
          <span>${watched.has(s.id) ? "Déjà étudiée" : "À étudier"}</span>
          <button type="button" class="fav-btn ${favs.has(s.id) ? "on" : ""}" data-action="toggle-fav" data-id="${s.id}" aria-pressed="${favs.has(s.id)}">⭐ ${favs.has(s.id) ? "Favori" : "Favori ?"}</button>
        </div>
      </li>`).join("")}
    </ul>`}

    ${renderPersonalVideos()}
  </section>`;
}

/* ---------------- Vidéos personnelles & annotations ---------------- */
function loadLocalVideoUrls() {
  videos.filter((v) => v.sourceType === "fichier" && !state.localUrls[v.id]).forEach((v) => {
    getVideoBlob(v.id).then((blob) => {
      if (!blob) return;
      state.localUrls[v.id] = URL.createObjectURL(blob);
      if (state.tab === "video" && state.openVideoId === v.id) render();
    });
  });
}

function renderPersonalVideos() {
  const open = state.openVideoId ? videos.find((v) => v.id === state.openVideoId) : null;
  return `<div style="border-top:1px solid var(--border);padding-top:20px;display:flex;flex-direction:column;gap:12px">
    <h3 style="font-size:1.25rem;font-weight:800">Mes vidéos & annotations</h3>
    <p class="sub" style="margin-top:-8px">Ajoute un de tes matchs (lien YouTube ou fichier). Les fichiers sont conservés sur cet appareil, dans le navigateur : tu peux les relire après avoir fermé l'application, sans les renvoyer. Seul leur nom est sauvegardé, avec tes annotations. Sur un autre appareil, rattache le fichier pour le relire.</p>
    <form class="card form" data-pv-form>
      <input aria-label="Titre de ma vidéo" class="input" name="title" placeholder="Ex. Match dimanche — mes sorties de pressing" maxlength="200">
      <input aria-label="Lien YouTube de ma vidéo" class="input" name="link" placeholder="Lien YouTube (optionnel)">
      <label class="file-label">📁 Choisir un fichier vidéo
        <input aria-label="Fichier vidéo personnel" type="file" accept="video/*" class="sr-only" data-action-input="pv-file">
        <span class="muted" data-pv-filename></span>
      </label>
      <p class="err" data-pv-err style="display:none"></p>
      <button type="submit" class="btn">＋ Ajouter ma vidéo</button>
    </form>
    ${videos.length === 0 ? `<p class="muted">Aucune vidéo personnelle pour le moment.</p>` : ""}
    <ul class="task-list">
      ${videos.map((v) => `<li class="task">
        <div class="task-top">
          <button type="button" class="task-body" style="text-align:left;border:0;background:none;padding:0" data-action="toggle-pv" data-id="${esc(v.id)}" aria-expanded="${open && open.id === v.id}">
            <span class="task-title" style="display:block">${esc(v.title)}</span>
            <span class="muted" style="font-size:.75rem">${v.sourceType === "youtube" ? "YouTube" : `Fichier : ${esc(v.fileName || "")}`}</span>
          </button>
          <button type="button" class="icon-btn" data-action="delete-pv" data-id="${esc(v.id)}" aria-label="Supprimer ${esc(v.title)}">🗑️</button>
        </div>
        ${open && open.id === v.id ? annotatorHtml(v) : ""}
      </li>`).join("")}
    </ul>
  </div>`;
}

function annotatorHtml(v) {
  const list = annotations.filter((a) => a.videoId === v.id).sort((a, b) => a.timestampSec - b.timestampSec);
  const localUrl = state.localUrls[v.id] || null;
  let media = "";
  if (v.sourceType === "youtube" && v.youtubeId) {
    const seek = state.pvSeek[v.id] || 0;
    media = `<div class="video-frame"><iframe title="${esc(v.title)}" src="https://www.youtube-nocookie.com/embed/${esc(v.youtubeId)}?start=${seek}&rel=0" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
  } else if (localUrl) {
    media = `<video src="${localUrl}" controls class="video-frame" style="aspect-ratio:16/9" aria-label="${esc(v.title)}" data-pv-video="${esc(v.id)}"></video>`;
  } else {
    media = `<div class="note-box">
      <p class="muted">Ce fichier n'est pas conservé sur cet appareil (autre appareil, ou navigateur vidé). Rattache-le pour le relire ici — il restera ensuite disponible sur cet appareil. Tes annotations ci-dessous sont conservées.</p>
      <label class="btn btn-sm" style="margin-top:8px;cursor:pointer">📁 Rattacher le fichier vidéo
        <input aria-label="Rattacher le fichier de ${esc(v.title)}" type="file" accept="video/*" class="sr-only" data-action-input="pv-reattach" data-id="${esc(v.id)}">
      </label>
    </div>`;
  }
  return `<div style="margin-top:12px;display:flex;flex-direction:column;gap:12px">
    ${media}
    <ul class="ann-list">
      ${list.map((a) => `<li>
        <button type="button" class="ann-time tnum" data-action="goto-ann" data-id="${esc(v.id)}" data-sec="${a.timestampSec}" aria-label="Aller à ${fmtTime(a.timestampSec)}">${fmtTime(a.timestampSec)}</button>
        <span class="ann-text">${esc(a.text)}</span>
        <button type="button" class="icon-btn" data-action="delete-ann" data-id="${a.id}" aria-label="Supprimer l'annotation">🗑️</button>
      </li>`).join("")}
    </ul>
    ${localUrl ? `<button type="button" class="btn-ghost" data-action="use-current-time" data-id="${esc(v.id)}">Utiliser le temps actuel de la vidéo pour l'annotation</button>` : ""}
    <form class="ann-form" data-ann-form="${esc(v.id)}">
      <input aria-label="Temps de l'annotation (minutes:secondes)" class="input input-time" name="clock" value="0:00" placeholder="1:25">
      <input aria-label="Texte de l'annotation" class="input input-text" name="text" placeholder="Ex. Je ne scanne pas avant de recevoir" maxlength="500">
      <button type="submit" class="btn">Annoter</button>
    </form>
  </div>`;
}

/* ---------------- Onglet Programme ---------------- */
const DAY_IDX = { lundi: 0, mardi: 1, mercredi: 2, jeudi: 3, vendredi: 4, samedi: 5, dimanche: 6 };
function weekDayDate(refIso, idx) {
  const d = new Date(`${refIso}T00:00:00`);
  const monday = shiftDate(refIso, -((d.getDay() + 6) % 7));
  return shiftDate(monday, idx);
}
function guessCategory(line) {
  const l = line.toLowerCase();
  if (/(repas|déjeuner|dejeuner|dîner|diner|petit-déj|petit dej|collation|nutrition|manger)/.test(l)) return "repas";
  if (/(récup|recup|étirement|etirement|sommeil|sieste|bain|massage|mobilité|mobilite|repos)/.test(l)) return "recuperation";
  if (/(vidéo|video|analyse|tactique)/.test(l)) return "analyse";
  return "exercice";
}

/** Découpe le texte brut d'un PDF en lignes de brouillon (date, heure, titre, catégorie).
    Une ligne contenant un jour de semaine (lundi…dimanche) ou une date (12/12, 12.12.2026)
    fait basculer les lignes suivantes sur ce jour-là. */
function parsePdfLines(lines, targetDate) {
  let currentDate = targetDate;
  const parsed = [];
  for (const rawLine of lines.filter((l) => l.length > 2)) {
    let rest = rawLine;
    let hasExplicitDate = false;
    const dm = rawLine.match(/(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?/);
    if (dm && dm[1] && dm[2]) {
      const dd = parseInt(dm[1], 10), mm = parseInt(dm[2], 10);
      const yy = dm[3] ? (dm[3].length === 2 ? 2000 + parseInt(dm[3], 10) : parseInt(dm[3], 10)) : parseInt(currentDate.slice(0, 4), 10);
      if (mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31) {
        currentDate = `${yy}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
        rest = rawLine.replace(dm[0], "").replace(/^[\s\-–—:]+/, "").trim();
        hasExplicitDate = true;
      }
    }
    const wm = rawLine.toLowerCase().match(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b/);
    if (wm && wm[1]) {
      if (!hasExplicitDate) currentDate = weekDayDate(targetDate, DAY_IDX[wm[1]] || 0);
      rest = rest.replace(/^\s*(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b[:\s\-–—]*/i, "").trim();
    }
    if (!rest || rest.length <= 2) continue;
    const m = rest.match(/(\d{1,2})[h:](\d{2})/);
    if (m) {
      const time = `${String(m[1]).padStart(2, "0")}:${m[2]}`;
      const title = rest.replace(m[0], "").replace(/^[\s\-–—:]+/, "").trim() || rest;
      parsed.push({ date: currentDate, time, title, category: guessCategory(rest) });
    } else {
      parsed.push({ date: currentDate, time: "", title: rest, category: guessCategory(rest) });
    }
  }
  return parsed;
}

async function handlePdfFile(file) {
  state.importErr = "";
  state.importMsg = "Lecture du PDF…";
  render();
  try {
    if (typeof pdfjsLib === "undefined") throw new Error("pdf.js n'a pas pu se charger (connexion requise pour le CDN).");
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const buf = await file.arrayBuffer();
    const doc = await pdfjsLib.getDocument({ data: buf }).promise;
    const lines = [];
    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p);
      const content = await page.getTextContent();
      let cur = "";
      for (const item of content.items) {
        if (!("str" in item)) continue;
        cur += item.str + " ";
        if (item.hasEOL) { if (cur.trim()) lines.push(cur.trim()); cur = ""; }
      }
      if (cur.trim()) lines.push(cur.trim());
    }
    const parsed = parsePdfLines(lines, state.importTargetDate);
    if (parsed.length === 0) {
      state.importMsg = "";
      state.importErr = "Aucun texte extractible trouvé dans ce PDF (PDF scanné en image ?). Tu peux saisir ton programme manuellement dans l'onglet Aujourd'hui.";
      render();
      return;
    }
    state.importMsg = "";
    state.drafts = parsed;
    render();
  } catch (e) {
    state.importMsg = "";
    state.importErr = "Impossible de lire ce PDF. Vérifie que le fichier n'est pas protégé, ou saisis le programme manuellement.";
    render();
  }
}

function renderProgramme() {
  const date = state.date;
  const d = new Date(`${date}T00:00:00`);
  const monday = shiftDate(date, -((d.getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, i) => shiftDate(monday, i));
  const counts = new Map();
  for (const t of tasks) {
    const c = counts.get(t.date) || { total: 0, done: 0 };
    c.total++; if (t.done) c.done++;
    counts.set(t.date, c);
  }
  const dayTasks = tasksFor(date);
  const drafts = state.drafts;

  return `<section>
    <div>
      <h2 class="page-title">Mon programme</h2>
      <p class="sub">Semaine du ${fmtDateFr(monday)}. Touchez un jour pour voir et modifier ses blocs.</p>
    </div>
    <div class="week-grid" role="group" aria-label="Semaine">
      ${week.map((dd) => {
        const c = counts.get(dd);
        return `<button type="button" class="week-day ${dd === date ? "sel" : ""}" data-action="pick-day" data-date="${dd}" aria-pressed="${dd === date}">
          <span class="wd-name">${new Intl.DateTimeFormat("fr-FR", { weekday: "short" }).format(new Date(`${dd}T00:00:00`))}</span>
          <span class="wd-num tnum">${dd.slice(8)}</span>
          <span class="wd-count tnum">${c ? `${c.done}/${c.total}` : "—"}</span>
        </button>`;
      }).join("")}
    </div>
    <div class="week-nav">
      <button type="button" class="btn-ghost" data-action="shift-week" data-days="-7">← Semaine précédente</button>
      <button type="button" class="btn-ghost" data-action="shift-week" data-days="7">Semaine suivante →</button>
    </div>

    <div class="card" style="display:flex;flex-direction:column;gap:8px">
      <h3 style="font-size:1.1rem;font-weight:800">📁 Importer mon programme (PDF)</h3>
      <p class="sub" style="margin-top:-4px">Le fichier est lu dans ton navigateur, il n'est envoyé à aucun serveur. Le texte extrait devient un brouillon que tu corriges avant de l'enregistrer — rien n'est ajouté sans ta validation. Si ton PDF couvre plusieurs jours, les mentions « lundi », « mardi »… ou les dates (12/12) répartissent automatiquement les blocs sur les bons jours de la semaine choisie ci-dessous ; chaque ligne garde sa propre date, modifiable.</p>
      <label class="btn" style="cursor:pointer;align-self:flex-start">📁 Choisir un PDF
        <input aria-label="Importer un programme PDF" type="file" accept="application/pdf" class="sr-only" data-action-input="pdf-file">
      </label>
      ${state.importMsg ? `<p class="ok">${esc(state.importMsg)}</p>` : ""}
      ${state.importErr ? `<p class="err" role="alert">${esc(state.importErr)}</p>` : ""}
      ${drafts ? `<div style="display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
          <label style="font-size:.9rem;font-weight:600" for="import-date">Semaine / jour par défaut</label>
          <input id="import-date" type="date" class="input" style="width:auto" value="${esc(state.importTargetDate)}" data-action-input="import-target-date">
          <span class="muted">${drafts.length} ligne(s) extraite(s) — corrige la date, l'heure, le titre ou la catégorie de chaque ligne :</span>
        </div>
        ${drafts.map((dr, i) => `<div class="draft-row">
          <input aria-label="Date ligne ${i + 1}" type="date" class="input input-date" value="${esc(dr.date)}" data-draft="${i}" data-field="date">
          <input aria-label="Heure ligne ${i + 1}" type="time" class="input input-time" value="${esc(dr.time)}" data-draft="${i}" data-field="time">
          <input aria-label="Titre ligne ${i + 1}" class="input input-title" value="${esc(dr.title)}" data-draft="${i}" data-field="title">
          <select aria-label="Catégorie ligne ${i + 1}" class="input" data-draft="${i}" data-field="category">
            ${TASK_CATS.map((c) => `<option value="${c.id}" ${c.id === dr.category ? "selected" : ""}>${c.label}</option>`).join("")}
          </select>
          <button type="button" class="icon-btn" data-action="draft-delete" data-index="${i}" aria-label="Supprimer la ligne ${i + 1}">🗑️</button>
        </div>`).join("")}
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <button type="button" class="btn-ghost" data-action="draft-add-line">＋ Ajouter une ligne</button>
          <button type="button" class="btn" data-action="draft-save" ${drafts.every((x) => !x.title.trim()) ? "disabled" : ""}>Enregistrer dans le planning</button>
          <button type="button" class="btn-ghost" data-action="draft-cancel">Annuler l'import</button>
        </div>
      </div>` : ""}
    </div>

    <div style="display:flex;flex-direction:column;gap:8px">
      <h3 style="font-size:1.1rem;font-weight:800;text-transform:capitalize">${fmtDateFr(date)}</h3>
      ${dayTasks.length === 0
        ? `<p class="muted">Aucun bloc ce jour-là. Ajoute-en depuis l'onglet Aujourd'hui ou via l'import PDF ci-dessus.</p>`
        : `<ul class="task-list">${dayTasks.map((t) => taskRowHtml(t, t.id === state.editingTaskId)).join("")}</ul>`}
    </div>

    ${dayTasks.length > 0 ? `<div class="card" style="display:flex;flex-direction:column;gap:8px">
      <h3 style="font-size:1rem;font-weight:800">Répéter cette journée</h3>
      <p class="muted">Copie tous les blocs de ce jour vers un autre jour (ils arrivent décochés) — pratique pour un programme qui se répète chaque semaine.</p>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
        <label style="font-size:.9rem;font-weight:600" for="dup-date">Copier vers le</label>
        <input id="dup-date" type="date" class="input" style="width:auto" value="${esc(state.dupDate)}" data-action-input="dup-date">
        <button type="button" class="btn" data-action="duplicate-day" ${state.dupDate === date ? "disabled" : ""}>Dupliquer la journée</button>
      </div>
      ${state.dupDate === date ? `<p class="muted">Choisis un autre jour que celui-ci.</p>` : ""}
      ${state.dupMsg ? `<p class="ok">${esc(state.dupMsg)}</p>` : ""}
    </div>` : ""}

    <div style="display:flex;flex-wrap:wrap;gap:8px">
      <button type="button" class="btn-ghost" data-action="export-json">⬇️ Exporter mes données (JSON)</button>
      <label class="btn-ghost" style="cursor:pointer;display:inline-flex;align-items:center;gap:8px">⬆️ Importer une sauvegarde (JSON)
        <input aria-label="Importer une sauvegarde JSON" type="file" accept="application/json,.json" class="sr-only" data-action-input="import-json">
      </label>
    </div>
    ${state.expErr ? `<p class="err" role="alert">${esc(state.expErr)}</p>` : ""}
    ${state.impErr ? `<p class="err" role="alert">${esc(state.impErr)}</p>` : ""}
    ${state.impMsg ? `<p class="ok">${esc(state.impMsg)}</p>` : ""}
    <p class="muted">Tes données sont sauvegardées dans ce navigateur. L'export JSON te donne une copie de secours complète : planning, vidéos et annotations. Les fichiers vidéo eux-mêmes ne sont pas dans l'export : ils restent dans IndexedDB sur cet appareil.</p>
  </section>`;
}

function exportJson() {
  try {
    const data = { exportedAt: new Date().toISOString(), tasks, videos, annotations };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "progression-footballistique-sauvegarde.json"; a.click();
    URL.revokeObjectURL(url);
    state.expErr = "";
  } catch (e) {
    state.expErr = "Échec de l'export.";
  }
  render();
}

async function importJson(file) {
  state.impErr = ""; state.impMsg = "";
  try {
    const data = JSON.parse(await file.text());
    if (!data || typeof data !== "object") throw new Error("bad");
    const cleanTasks = Array.isArray(data.tasks) ? data.tasks.filter((t) => t && typeof t.title === "string" && typeof t.date === "string") : [];
    const cleanVideos = Array.isArray(data.videos) ? data.videos.filter((v) => v && typeof v.title === "string") : [];
    const cleanAnn = Array.isArray(data.annotations) ? data.annotations.filter((a) => a && typeof a.text === "string") : [];
    // Les identifiants importés sont conservés tels quels ; en cas de
    // collision avec des identifiants existants, on les régénère.
    const used = new Set([...tasks.map((t) => t.id), ...videos.map((v) => v.id), ...annotations.map((a) => a.id)]);
    const reid = (list) => list.map((x) => {
      if (used.has(x.id)) x = { ...x, id: nextId("i") };
      used.add(x.id);
      return x;
    });
    tasks = [...tasks, ...reid(cleanTasks.map((t) => ({ ...t, done: !!t.done, reminder: !!t.reminder })))];
    videos = [...videos, ...reid(cleanVideos)];
    annotations = [...annotations, ...reid(cleanAnn)];
    saveTasks(); saveVideos(); saveAnnotations();
    state.impMsg = `Sauvegarde importée : ${cleanTasks.length} bloc(s), ${cleanVideos.length} vidéo(s), ${cleanAnn.length} annotation(s) ajoutés.`;
  } catch {
    state.impErr = "Fichier de sauvegarde invalide. Vérifie qu'il s'agit bien d'un export JSON de Progression Foot.";
  }
  render();
}

/* ---------------- Onglet Progression ----------------
   Calculé UNIQUEMENT à partir des blocs cochés (comme getProgress côté serveur). */
function computeProgress() {
  const map = new Map();
  const catMap = new Map();
  let doneTotal = 0;
  const sorted = [...tasks].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  for (const r of sorted) {
    const d = map.get(r.date) || { total: 0, done: 0 };
    d.total++; if (r.done) { d.done++; doneTotal++; }
    map.set(r.date, d);
    const c = catMap.get(r.category) || { total: 0, done: 0 };
    c.total++; if (r.done) c.done++;
    catMap.set(r.category, c);
  }
  return {
    total: sorted.length, doneTotal,
    days: [...map.entries()].map(([date, v]) => ({ date, total: v.total, done: v.done })).slice(-14),
    byCategory: [...catMap.entries()].map(([category, v]) => ({ category, total: v.total, done: v.done })),
  };
}

function renderProgression() {
  const d = computeProgress();
  const rate = d.total ? Math.round((d.doneTotal / d.total) * 100) : 0;
  if (d.total === 0) {
    return `<section>
      <div><h2 class="page-title">Ma progression</h2>
      <p class="sub">Calculée uniquement à partir des blocs que tu as réellement cochés.</p></div>
      <p class="empty">Aucune donnée pour l'instant : planifie ta première journée dans l'onglet Programme, coche tes blocs, et ta progression apparaîtra ici.</p>
    </section>`;
  }
  let streak = 0;
  for (let i = d.days.length - 1; i >= 0; i--) {
    const day = d.days[i];
    if (day && day.total > 0 && day.done === day.total) streak++;
    else break;
  }
  const last7 = d.days.slice(-7);
  const l7done = last7.reduce((a, x) => a + x.done, 0);
  const l7total = last7.reduce((a, x) => a + x.total, 0);

  return `<section>
    <div><h2 class="page-title">Ma progression</h2>
    <p class="sub">Calculée uniquement à partir des blocs que tu as réellement cochés.</p></div>
    <div class="stat-grid">
      <div class="stat hero-stat"><p class="stat-num tnum">${rate}%</p><p class="stat-lbl">blocs réalisés</p></div>
      <div class="stat"><p class="stat-num tnum">${d.doneTotal}</p><p class="stat-lbl">blocs terminés</p></div>
      <div class="stat"><p class="stat-num tnum">${d.total}</p><p class="stat-lbl">blocs planifiés</p></div>
    </div>
    <div class="stat2-grid">
      <div class="stat" style="display:flex;align-items:center;gap:12px">
        <span style="font-size:1.6rem">🔥</span>
        <div><p class="stat-num tnum" style="font-size:1.5rem;line-height:1">${streak} jour${streak > 1 ? "s" : ""}</p><p class="stat-lbl">de suite terminés à 100 % (jours planifiés récents)</p></div>
      </div>
      <div class="stat"><p class="stat-num tnum" style="font-size:1.5rem;line-height:1">${l7done}/${l7total}</p><p class="stat-lbl">blocs faits sur les 7 derniers jours planifiés</p></div>
    </div>
    <div class="card">
      <h3 style="margin-bottom:8px;font-size:1.1rem;font-weight:800">Par jour (14 derniers jours planifiés)</h3>
      <canvas id="chart-days" class="chart" aria-label="Graphique des blocs faits et planifiés par jour"></canvas>
      <p class="chart-legend"><span><i style="background:#84CC16"></i>Fait</span><span><i style="background:#9DB8A6"></i>Planifié</span></p>
    </div>
    <div class="card">
      <h3 style="margin-bottom:8px;font-size:1.1rem;font-weight:800">Par catégorie</h3>
      ${d.byCategory.map((c) => {
        const p = c.total ? Math.round((c.done / c.total) * 100) : 0;
        return `<div class="cat-row">
          <div class="cat-head"><span style="font-weight:600">${catLabel(c.category)}</span><span class="tnum muted">${c.done}/${c.total} · ${p}%</span></div>
          <div class="cat-bar"><div style="width:${p}%"></div></div>
        </div>`;
      }).join("")}
    </div>
  </section>`;
}

/** Graphique en barres dessiné sur canvas (aucune librairie de graphiques). */
function drawChart() {
  const canvas = document.getElementById("chart-days");
  if (!canvas) return;
  const d = computeProgress();
  const data = d.days.map((x) => ({ label: x.date.slice(5), done: x.done, total: x.total }));
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = 200;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  const max = Math.max(1, ...data.map((x) => x.total));
  const padL = 24, padB = 20, padT = 8;
  const plotH = h - padB - padT;
  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const gridCol = dark ? "#1E4634" : "#C9DCCB";
  const dimCol = dark ? "#9DB8A6" : "#52705E";
  // Grille + axe Y
  ctx.strokeStyle = gridCol; ctx.fillStyle = dimCol; ctx.font = "11px system-ui, sans-serif"; ctx.textAlign = "right";
  for (let v = 0; v <= max; v++) {
    const y = padT + plotH - (plotH * v) / max;
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w, y); ctx.stroke();
    ctx.fillText(String(v), padL - 6, y + 4);
  }
  // Barres : planifié (fond) + fait (lime) par jour
  const slot = (w - padL) / Math.max(1, data.length);
  const barW = Math.min(18, slot * 0.5);
  ctx.textAlign = "center";
  data.forEach((x, i) => {
    const cx = padL + slot * i + slot / 2;
    const totalH = (plotH * x.total) / max;
    const doneH = (plotH * x.done) / max;
    ctx.fillStyle = dark ? "#143829" : "#E9F0E7";
    ctx.beginPath(); ctx.roundRect(cx - barW / 2, padT + plotH - totalH, barW, totalH, 3); ctx.fill();
    if (x.done > 0) {
      ctx.fillStyle = "#84CC16";
      ctx.beginPath(); ctx.roundRect(cx - barW / 2, padT + plotH - doneH, barW, doneH, 3); ctx.fill();
    }
    ctx.fillStyle = dimCol;
    ctx.fillText(x.label, cx, h - 6);
  });
}

/* ---------------- Événements (délégation) ---------------- */
let pvPendingFile = null; // fichier choisi dans le formulaire « Mes vidéos »

document.addEventListener("click", (e) => {
  const tabBtn = e.target.closest("[data-tab]");
  if (tabBtn) { setTab(tabBtn.dataset.tab); return; }
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  const id = el.dataset.id;

  if (action === "shift-day") { state.date = shiftDate(state.date, parseInt(el.dataset.days, 10)); state.editingTaskId = null; state.showAddForm = false; render(); }
  else if (action === "go-today") { state.date = todayStr(); render(); }
  else if (action === "show-add-form") { state.showAddForm = true; render(); const inp = document.getElementById("task-title"); if (inp) inp.focus(); }
  else if (action === "cancel-edit") { state.editingTaskId = null; render(); }
  else if (action === "toggle-task") {
    const t = tasks.find((x) => x.id === id);
    if (t) { t.done = !t.done; saveTasks(); render(); }
  }
  else if (action === "edit-task") { state.editingTaskId = id; state.showAddForm = false; render(); }
  else if (action === "delete-task") {
    const t = tasks.find((x) => x.id === id);
    if (t && confirm(`Supprimer « ${t.title} » ?`)) { deleteTask(id); render(); }
  }
  else if (action === "postpone-task") { updateTask(id, { date: todayStr() }); render(); }
  else if (action === "postpone-all") {
    const overdue = tasks.filter((t) => !t.done && t.date < todayStr() && t.date >= shiftDate(todayStr(), -14));
    overdue.forEach((t) => { t.date = todayStr(); });
    saveTasks(); render();
  }
  else if (action === "filter-player") { state.player = el.dataset.value; state.selectedSeq = null; render(); }
  else if (action === "filter-cat") { state.cat = el.dataset.value; state.selectedSeq = null; render(); }
  else if (action === "toggle-fav-only") { state.favOnly = !state.favOnly; render(); }
  else if (action === "toggle-unseen-only") { state.unseenOnly = !state.unseenOnly; render(); }
  else if (action === "open-seq") {
    state.selectedSeq = id;
    watched.add(id); saveIdSet("pf-watched", watched);
    render();
    const player = document.querySelector(".player");
    if (player) player.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  else if (action === "close-player") { state.selectedSeq = null; render(); }
  else if (action === "toggle-fav") {
    if (favs.has(id)) favs.delete(id); else favs.add(id);
    saveIdSet("pf-favs", favs); render();
  }
  else if (action === "toggle-pv") {
    state.openVideoId = state.openVideoId === id ? null : id;
    if (state.openVideoId) loadLocalVideoUrls();
    render();
  }
  else if (action === "delete-pv") {
    const v = videos.find((x) => x.id === id);
    if (v && confirm(`Supprimer la vidéo « ${v.title} » et ses annotations ?`)) {
      deleteVideoBlob(id);
      videos = videos.filter((x) => x.id !== id);
      annotations = annotations.filter((a) => a.videoId !== id);
      saveVideos(); saveAnnotations();
      if (state.localUrls[id]) { URL.revokeObjectURL(state.localUrls[id]); delete state.localUrls[id]; }
      if (state.openVideoId === id) state.openVideoId = null;
      render();
    }
  }
  else if (action === "goto-ann") {
    const sec = parseInt(el.dataset.sec, 10) || 0;
    const v = videos.find((x) => x.id === id);
    if (!v) return;
    if (v.sourceType === "youtube") {
      state.pvSeek[id] = sec;
      render(); // l'iframe se recharge au nouveau repère
    } else {
      const videoEl = document.querySelector(`[data-pv-video="${CSS.escape(id)}"]`);
      if (videoEl) { videoEl.currentTime = sec; videoEl.play(); }
    }
  }
  else if (action === "use-current-time") {
    const videoEl = document.querySelector(`[data-pv-video="${CSS.escape(id)}"]`);
    if (videoEl) {
      const form = document.querySelector(`[data-ann-form="${CSS.escape(id)}"]`);
      const clock = form && form.querySelector('[name="clock"]');
      if (clock) clock.value = fmtTime(Math.floor(videoEl.currentTime));
    }
  }
  else if (action === "delete-ann") {
    annotations = annotations.filter((a) => a.id !== id);
    saveAnnotations(); render();
  }
  else if (action === "pick-day") { state.date = el.dataset.date; state.editingTaskId = null; render(); }
  else if (action === "shift-week") { state.date = shiftDate(state.date, parseInt(el.dataset.days, 10)); render(); }
  else if (action === "draft-add-line") {
    state.drafts.push({ date: state.importTargetDate, time: "", title: "", category: "exercice" });
    render();
  }
  else if (action === "draft-delete") {
    state.drafts.splice(parseInt(el.dataset.index, 10), 1);
    render();
  }
  else if (action === "draft-cancel") { state.drafts = null; state.importMsg = ""; state.importErr = ""; render(); }
  else if (action === "draft-save") {
    const toAdd = (state.drafts || []).filter((dr) => dr.title.trim());
    toAdd.forEach((dr) => addTask({ date: dr.date || state.importTargetDate, time: dr.time || undefined, title: dr.title, category: dr.category }));
    state.importMsg = `${toAdd.length} bloc(s) ajouté(s) au planning.`;
    state.drafts = null;
    render();
  }
  else if (action === "duplicate-day") {
    const dayTasks = tasksFor(state.date);
    dayTasks.forEach((t) => addTask({ date: state.dupDate, time: t.time || undefined, title: t.title, category: t.category, notes: t.notes || undefined }));
    state.dupMsg = `${dayTasks.length} bloc(s) copié(s) vers le ${fmtDateFr(state.dupDate)} (décochés).`;
    render();
  }
  else if (action === "export-json") { exportJson(); }
});

/* Saisies : formulaires + champs « live » */
document.addEventListener("submit", (e) => {
  const addForm = e.target.closest("[data-add-form]");
  if (addForm) {
    e.preventDefault();
    const title = addForm.title.value.trim();
    if (!title) { alert("Donne un titre au bloc (ex. « Séance de passes »)."); return; }
    addTask({ date: state.date, time: addForm.time.value || undefined, title, category: addForm.category.value, notes: addForm.notes.value, reminder: addForm.reminder.checked });
    state.showAddForm = false;
    render();
    return;
  }
  const editForm = e.target.closest("[data-edit-form]");
  if (editForm) {
    e.preventDefault();
    const id = editForm.dataset.editForm;
    const title = editForm.title.value.trim();
    if (!title) { alert("Le titre ne peut pas être vide."); return; }
    updateTask(id, {
      title, time: editForm.time.value || null, date: editForm.date.value || state.date,
      category: editForm.category.value, notes: editForm.notes.value.trim() || null,
      reminder: editForm.reminder.checked,
    });
    state.editingTaskId = null;
    render();
    return;
  }
  const pvForm = e.target.closest("[data-pv-form]");
  if (pvForm) {
    e.preventDefault();
    const errEl = pvForm.querySelector("[data-pv-err]");
    const showErr = (msg) => { errEl.textContent = msg; errEl.style.display = "block"; };
    const title = pvForm.title.value.trim();
    if (!title) { showErr("Donne un titre à ta vidéo."); return; }
    const link = pvForm.link.value.trim();
    const yt = link ? parseYouTubeId(link) : null;
    if (link && !yt) { showErr("Lien YouTube non reconnu."); return; }
    if (!link && !pvPendingFile) { showErr("Colle un lien YouTube ou choisis un fichier vidéo."); return; }
    const video = {
      id: nextId("v"),
      title,
      sourceType: yt ? "youtube" : "fichier",
      youtubeId: yt || null,
      fileName: pvPendingFile ? pvPendingFile.name : null,
    };
    videos.unshift(video);
    saveVideos();
    if (pvPendingFile) {
      const file = pvPendingFile;
      saveVideoBlob(video.id, file).then(() => {
        state.localUrls[video.id] = URL.createObjectURL(file);
      });
    }
    pvPendingFile = null;
    state.openVideoId = video.id;
    render();
    loadLocalVideoUrls();
    return;
  }
  const annForm = e.target.closest("[data-ann-form]");
  if (annForm) {
    e.preventDefault();
    const videoId = annForm.dataset.annForm;
    const text = annForm.text.value.trim();
    if (!text) { alert("Écris ton annotation."); return; }
    annotations.push({ id: nextId("a"), videoId, timestampSec: parseClock(annForm.clock.value), text: text.slice(0, 500) });
    saveAnnotations();
    render();
  }
});

document.addEventListener("input", (e) => {
  const el = e.target;
  if (el.matches('[data-action-input="pick-date"]')) {
    if (el.value) { state.date = el.value; state.editingTaskId = null; render(); }
  } else if (el.matches('[data-action-input="video-query"]')) {
    state.query = el.value;
    // Re-rend sans remonter en haut : on ne régénère que la liste.
    renderVideoListOnly();
  } else if (el.matches('[data-action-input="import-target-date"]')) {
    state.importTargetDate = el.value;
  } else if (el.matches('[data-action-input="dup-date"]')) {
    state.dupDate = el.value;
    render();
  } else if (el.matches("[data-draft]")) {
    const i = parseInt(el.dataset.draft, 10);
    if (state.drafts && state.drafts[i]) state.drafts[i][el.dataset.field] = el.value;
  }
});

/* Re-rend la liste des séquences pendant la recherche sans perdre le focus. */
function renderVideoListOnly() {
  // On re-rend tout, puis on remet le focus dans le champ de recherche
  // en conservant la position du curseur.
  const input = document.querySelector('[data-action-input="video-query"]');
  const pos = input ? input.selectionStart : 0;
  render();
  const next = document.querySelector('[data-action-input="video-query"]');
  if (next) { next.focus(); next.setSelectionRange(pos, pos); }
}

document.addEventListener("change", (e) => {
  const el = e.target;
  if (el.matches('[data-action-input="pv-file"]')) {
    const f = el.files && el.files[0];
    if (f) {
      pvPendingFile = f;
      const label = el.closest("form").querySelector("[data-pv-filename]");
      if (label) label.textContent = f.name;
    }
  } else if (el.matches('[data-action-input="pv-reattach"]')) {
    const f = el.files && el.files[0];
    const videoId = el.dataset.id;
    if (f && videoId) {
      saveVideoBlob(videoId, f).then(() => {
        state.localUrls[videoId] = URL.createObjectURL(f);
        render();
      });
    }
    el.value = "";
  } else if (el.matches('[data-action-input="pdf-file"]')) {
    const f = el.files && el.files[0];
    if (f) { state.importTargetDate = state.date; handlePdfFile(f); }
    el.value = "";
  } else if (el.matches('[data-action-input="import-json"]')) {
    const f = el.files && el.files[0];
    if (f) importJson(f);
    el.value = "";
  }
});

/* ---------------- Démarrage ---------------- */
if ("serviceWorker" in navigator && (location.protocol === "http:" || location.protocol === "https:")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => { /* hors ligne sans PWA : l'app marche quand même */ });
  });
}
render();
loadLocalVideoUrls();
