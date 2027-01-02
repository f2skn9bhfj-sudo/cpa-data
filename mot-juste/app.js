/* Mot juste — tout le site tient dans ce fichier, style.css et data.json (généré par outils/build.py). */
(() => {
'use strict';

const racine = document.documentElement;
const vue = document.getElementById('vue');
const cote = document.getElementById('cote');
const barre = document.getElementById('barre');

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pluriel = (n, un, des) => `${nombre(n)} ${n > 1 ? des : un}`;
const nombre = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
const melanger = l => {
  l = l.slice();
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  return l;
};
const jour = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };

/* ------------------------------------------------------------ ce qui reste sur l'appareil */

const CLE = 'motjuste';
// m : marques {id: 1 à apprendre, 2 su} · r : {id: [bonnes réponses de suite, jour où il revient]}
const NEUF = { theme: 'auto', voix: 'en-GB', sens: 'fr', m: {}, r: {}, der: null, jour: null, sansInstall: false };
const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } };
let S = { ...NEUF, ...lire() };
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { /* navigation privée */ } };

/* ------------------------------------------------------------ dessins */

const svg = (d, c = '') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="${d}"/></svg>`;
const DESSIN = {
  cercle: svg('M13.500 4.200C8.200 3.300 4 7 4.200 12.300 4.400 17 8 20.300 12.600 20c4.700-.300 7.700-4 7.300-8.500C19.500 7 16 4 11.500 4.600', 'cercle'),
  coche: svg('M4 13.500c1.800 1.400 3.200 3.200 4.300 5.300C10.900 12.600 14.700 7.700 20.500 4', 'coche'),
  son: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="plein" d="M4.200 9.600v4.800h3.200l4.400 3.900V5.700L7.400 9.600z"/><path d="M15.300 9.200a4 4 0 0 1 0 5.600M17.900 6.700a7.500 7.500 0 0 1 0 10.600"/></svg>',
  loupe: svg('M10.800 4.200a6.600 6.600 0 1 0 .1 13.200 6.600 6.600 0 0 0-.1-13.200M15.700 15.700l4.600 4.600'),
  gauche: svg('M14.500 5.500 8 12l6.500 6.500'),
  droite: svg('M9.500 5.500 16 12l-6.500 6.500'),
  croix: svg('M6 6l12 12M18 6 6 18'),
  reglages: svg('M4 7.500h9M17.500 7.500H20M4 16.500h2.500M11 16.500h9M15.200 5.200a2.300 2.300 0 1 0 .1 4.600 2.300 2.300 0 0 0-.1-4.600M8.700 14.200a2.300 2.300 0 1 0 .1 4.600 2.300 2.300 0 0 0-.1-4.600'),
  partager: svg('M12 15V3.500M8 7l4-3.800L16 7M8.500 10.500H6v10h12v-10h-2.500'),
};
const MARQUE = ['', DESSIN.cercle, DESSIN.coche];

/* ------------------------------------------------------------ texte enrichi
   *…*   en français : de l'anglais ; dans un exemple : le mot étudié
   {…}   dans une structure : un trou ; dans un exemple : la partie remplie
   [a>b] a est barré, b le remplace */

const API = /\/[a-zˈˌːəɪʊɔɒʌæθðʃʒŋɜɑɡ]{2,}\//g; // une transcription dans une note : /ˈlevi/
const frH = s => esc(s).replace(API, '<span class="api">$&</span>').replace(/\*([^*]+)\*/g, '<i lang="en">$1</i>');
const exH = s => esc(s).replace(/\*([^*]+)\*/g, '<b>$1</b>').replace(/\{([^}]*)\}/g, '<b>$1</b>');
const stH = s => esc(s).replace(/\{([^}]*)\}/g, (_, t) => `<span class="trou${t.length > 30 ? ' long' : ''}" lang="fr">${t}</span>`);
const del = t => (t.length > 20 ? t.split(' ') : [t]).map(x => `<del>${esc(x)}</del>`).join(' ');
const corrH = s => s.split(/(\[[^\]>]*>[^\]]*\])/).map(p => {
  const m = /^\[([^\]>]*)>([^\]]*)\]$/.exec(p);
  return m ? [m[1] && del(m[1]), m[2] && `<ins>${esc(m[2])}</ins>`].filter(Boolean).join(' ') : frH(p);
}).join('');
const faux = s => s.replace(/\[([^\]>]*)>([^\]]*)\]/g, '$1').replace(/\s+/g, ' ').replace(/ ([.,?!])/g, '$1').trim();
const juste = s => s.replace(/\[([^\]>]*)>([^\]]*)\]/g, '$2').replace(/\s+/g, ' ').replace(/ ([.,?!])/g, '$1').trim();
const brut = s => s.replace(/[*{}]/g, '');

const exemples = l => l.filter(Boolean).map(x => `<p class="ex ce" lang="en">${exH(x)}</p>`).join('');
const note = o => o ? `<p class="note cf">${frH(o)}</p>` : '';
const mots = l => l.map(([m, g]) => `<span class="mot"><span class="ce" lang="en">${esc(m)}</span>${g ? ` <span class="glose cf">${esc(g)}</span>` : ''}</span>`).join(' ');
const NATURE = { adj: 'adj.', adv: 'adv.', n: 'nom', v: 'verbe', plur: 'plur.' };

/* ------------------------------------------------------------ un type de fiche = comment la montrer, la lire, l'interroger */

const TYPES = {
  mots: {
    un: 'mot', des: 'mots', outils: ['en', 'fr', 'ex'],
    tete: it => `<span class="en ce" lang="en">${stH(it.en)}</span>${it.n ? ` <span class="nat">${it.n.split(', ').map(n => NATURE[n]).join(' ou ')}</span>` : ''}${it.p ? ` <span class="api">${esc(it.p)}</span>` : ''}<span class="fr cf">${frH(it.fr)}</span>`,
    detail: it => exemples([it.x]) + note(it.o),
    dire: it => it.en,
    carte: (it, sens) => sens === 'en'
      ? { c: 'En français ?', q: gEn(stH(it.en)), r: gFr(it.fr) + exemples([it.x]) + note(it.o) }
      : { c: 'En anglais ?', q: gFr(it.fr), r: gEn(stH(it.en)) + exemples([it.x]) + note(it.o) },
  },
  remplacer: {
    un: 'mot passe-partout', des: 'mots passe-partout', outils: ['ex'],
    tete: it => `<span class="en corr" lang="en"><del>${esc(it.en)}</del></span><span class="choix">${mots(it.a)}</span>`,
    detail: it => exemples([it.x]),
    dire: it => it.a.map(a => a[0]).join(', '),
    carte: it => ({ c: 'Trouve plus précis', q: gEn(esc(it.en)), r: `<div class="choix">${mots(it.a)}</div>` + exemples([it.x]) }),
  },
  sigles: {
    un: 'sigle', des: 'sigles', outils: ['en', 'fr'],
    tete: it => `<span class="en" lang="en">${esc(it.en)}</span><span class="dev ce" lang="en">${esc(it.f)}</span><span class="fr cf">${frH(it.fr)}</span>${note(it.o)}`,
    dire: it => it.f,
    carte: it => ({ c: 'Que veut dire ce sigle ?', q: gEn(esc(it.en)), r: gEn(esc(it.f)) + `<p class="fr">${frH(it.fr)}</p>` + note(it.o) }),
  },
  phrases: {
    un: 'construction', des: 'constructions', outils: ['en', 'fr'],
    tete: it => `<span class="en st ce" lang="en">${stH(it.en)}</span><span class="fr cf">${frH(it.fr)}${it.r ? ` <span class="nat">à l’${it.r}</span>` : ''}</span>`,
    suite: it => exemples(it.x) + note(it.o),
    dire: it => brut(it.x[0]),
    carte: (it, sens) => sens === 'en'
      ? { c: 'En français ?', q: gEn(stH(it.en)), r: gFr(it.fr) + exemples(it.x) + note(it.o) }
      : { c: 'Comment le dire en anglais ?', q: gFr(it.fr), r: gEn(stH(it.en)) + exemples(it.x) + note(it.o) },
  },
  collocations: {
    un: 'mot pivot', des: 'mots pivots', outils: [],
    tete: it => `<span class="en" lang="en">${esc(it.en)}</span><span class="fr">${frH(it.fr)}</span>`,
    suite: it => cadres(it) + exemples(it.x) + note(it.o),
    dire: it => brut(it.x[0]),
    carte: it => ({ c: 'Quels mots vont avec ?', q: gEn(esc(it.en)) + `<p class="cadre" lang="en">${it.c.map(([f]) => cadreH(f)).join('<br>')}</p>`, r: cadres(it) + exemples(it.x) + note(it.o) }),
  },
  'faux-amis': {
    un: 'faux ami', des: 'faux amis', outils: ['ex'],
    tete: it => `<span class="en" lang="en">${esc(it.en)}</span>${it.p ? ` <span class="api">${esc(it.p)}</span>` : ''}<span class="fr">${frH(it.fr)}</span><span class="vrai"><span class="fr">« ${frH(it.m)} » :</span> <ins lang="en">${esc(it.j)}</ins></span>`,
    detail: it => exemples([it.x]) + note(it.o),
    dire: it => it.en,
    carte: (it, sens) => sens === 'en'
      ? { c: 'Que veut dire ce mot ?', q: gEn(esc(it.en)), r: gFr(it.fr) + `<p class="vrai">« ${frH(it.m)} » : <ins lang="en">${esc(it.j)}</ins></p>` + exemples([it.x]) + note(it.o) }
      : { c: 'En anglais ? Attention au faux ami.', q: gFr(it.m), r: `<p class="grand en corr" lang="en"><del>${esc(it.en)}</del> <ins>${esc(it.j)}</ins></p><p class="fr"><i lang="en">${esc(it.en)}</i> veut dire : ${frH(it.fr)}.</p>` + exemples([it.x]) + note(it.o) },
  },
  prepositions: {
    un: 'expression', des: 'expressions', outils: ['prep', 'ex'],
    tete: it => `<span class="en corr" lang="en">${prepH(it)}</span><span class="fr">${frH(it.fr)}</span>`,
    detail: it => exemples([it.x]) + note(it.o),
    dire: it => brut(it.x),
    carte: it => ({ c: 'Quelle préposition ?', q: gEn(esc(it.en).replace(/\{([^}]*)\}/g, '<span class="trou blanc">?</span>')) + `<p class="fr">${frH(it.fr)}</p>`, r: `<p class="grand en corr" lang="en">${prepH(it)}</p>` + exemples([it.x]) + note(it.o) }),
  },
  fautes: {
    un: 'faute', des: 'fautes', outils: [],
    tete: it => `<span class="en corr" lang="en">${corrH(it.d)}</span><span class="fr">${frH(it.o)}</span>`,
    dire: it => juste(it.d),
    carte: it => ({ c: 'Qu’est-ce qui ne va pas ?', q: gEn(esc(faux(it.d))), r: `<p class="grand en corr" lang="en">${corrH(it.d)}</p><p class="fr">${frH(it.o)}</p>` }),
  },
  paires: {
    un: 'paire', des: 'paires', outils: [],
    tete: it => `<span class="en" lang="en">${esc(it.en)}</span>`,
    suite: it => sens(it) + note(it.o),
    dire: it => it.l.map(l => l[0]).join('. '),
    carte: it => ({ c: 'Quelle est la différence ?', q: gEn(esc(it.en)), r: sens(it) + note(it.o) }),
  },
  prononciation: {
    un: 'mot', des: 'mots', outils: [],
    tete: it => `<span class="en" lang="en">${esc(it.en)}</span> <span class="api">${esc(it.p)}</span><span class="fr">${frH(it.o)}</span>`,
    dire: it => it.t || it.en,
    carte: it => ({ c: 'Comment ça se prononce ?', q: gEn(esc(it.en)), r: `<p class="grand api">${esc(it.p)}</p><p class="fr">${frH(it.o)}</p>` }),
  },
  'uk-us': {
    un: 'différence', des: 'différences', outils: [],
    tete: it => `<span class="ukus"><span class="en" lang="en-GB">${esc(it.en)}</span><span class="en" lang="en-US">${esc(it.u)}</span></span><span class="fr">${frH(it.fr)}</span>${note(it.o)}`,
    dire: it => it.en,
    carte: it => ({ c: 'Et en américain ?', q: gEn(esc(it.en)) + `<p class="fr">${frH(it.fr)}</p>`, r: gEn(esc(it.u)) + note(it.o) }),
  },
};
TYPES.corrections = { ...TYPES.fautes, un: 'phrase', des: 'phrases' };
TYPES.bases = { ...TYPES.mots, detail: null, carte: TYPES.mots.carte };

function gEn(h) { return `<p class="grand en" lang="en">${h}</p>`; }
function gFr(s) { return `<p class="grand fr">${frH(s)}</p>`; }
function prepH(it) {
  const w = it.w && it.w !== 'ø' ? `<del>${esc(it.w)}</del> ` : '';
  let n = 0;
  return esc(it.en).replace(/\{([^}]*)\} ?/g, (_, p) => (n++ ? '' : w) + (p === 'ø' ? '' : `<ins class="prep">${p}</ins> `)).trim();
}
function cadreH(f) { return esc(f).replace('{}', '<span class="trou blanc"></span>'); }
function cadres(it) {
  return it.c.map(([f, l]) => `<div class="cadre"><p lang="en">${cadreH(f)}</p><p class="choix">${mots(l)}</p></div>`).join('');
}
function sens(it) {
  return `<dl class="sens">${it.l.map(([m, s, x, n]) => `<div><dt class="en" lang="en">${esc(m)}</dt>${n ? ` <span class="nat">${NATURE[n]}</span>` : ''} <dd class="fr">${frH(s)}</dd><dd class="ex" lang="en">${exH(x)}</dd></div>`).join('')}</dl>`;
}

/* ------------------------------------------------------------ données */

const CH = {}, IT = {}, ORDRE = [];
let D;

function preparer(d) {
  D = d;
  for (const s of d.s) for (const g of s.g) for (const id of g.c) {
    const c = d.c[id];
    c.id = id;
    c.g = g.t || s.t;
    CH[id] = c;
    ORDRE.push(id);
    c.ids = [];
    for (const it of c.l) if (it.i) { IT[it.i] = { it, c, y: c.y }; c.ids.push(it.i); }
    c.bases = [];
    for (const it of c.b || []) if (it.i) { IT[it.i] = { it, c, y: 'bases' }; c.bases.push(it.i); }
  }
  // Une marque posée sur une fiche disparue depuis n'a plus de sens.
  for (const k of ['m', 'r']) for (const id in S[k]) if (!IT[id]) delete S[k][id];
}
const sec = id => D.s.find(s => s.i === id);
/** Les fiches d’un chapitre, rangées sous leurs sous-titres. */
function grouper(l) {
  const g = [];
  for (const it of l) {
    if (it.h || !g.length) g.push({ h: it.h, ids: [] });
    if (it.i) g[g.length - 1].ids.push(it.i);
  }
  return g;
}
const compte = ids => { const n = [0, 0, 0]; for (const i of ids) n[S.m[i] || 0]++; return n; };
const aRevoir = () => Object.keys(S.m).filter(i => S.m[i] === 1 && (S.r[i] ? S.r[i][1] : 0) <= jour());
const nomDe = id => { const { it } = IT[id]; return brut(it.en || juste(it.d)); };

/* ------------------------------------------------------------ une ligne du lexique */

const libelle = (id, m) => `${nomDe(id)} : ${['non marqué', 'à apprendre', 'su'][m]}. Changer.`;

function rang(id, ou) {
  const { it, c, y } = IT[id], t = TYPES[y], m = S.m[id] || 0, d = t.detail ? t.detail(it) : '';
  return `<li class="r y-${y}" data-i="${id}" data-m="${m}">
<button class="mk" type="button" aria-label="${esc(libelle(id, m))}">${MARQUE[m]}</button>
<div class="tx">${d ? `<button class="hd" type="button" aria-expanded="false">${t.tete(it)}</button><div class="dt">${d}<p class="act"><button type="button" data-a="ex">Écouter l’exemple</button><button type="button" data-a="copier">Copier</button></p></div>`
    : `<div class="hd">${t.tete(it)}</div>${t.suite ? `<div class="su">${t.suite(it)}</div>` : ''}`}${ou ? `<a class="ou" href="#${id}">${esc(c.t)}</a>` : ''}</div>
<button class="sp" type="button" aria-label="Écouter">${DESSIN.son}</button>
</li>`;
}
const liste = (ids, ou, cls = '') => `<ol class="liste ${cls}" role="list">${ids.map(i => rang(i, ou)).join('')}</ol>`;

function marquer(id, m, li) {
  if (m) S.m[id] = m; else delete S.m[id];
  delete S.r[id];
  garder();
  if (li) {
    li.dataset.m = m;
    const b = $('.mk', li);
    b.innerHTML = MARQUE[m];
    b.classList.add('neuf');
    b.setAttribute('aria-label', libelle(id, m));
  }
  majComptes();
  const a = $('.aide', vue);
  if (a) a.remove();
}

/* ------------------------------------------------------------ voix */

let voix = [], dernier = '', lent = false;
const PREFEREES = {
  'en-GB': ['Serena', 'Daniel', 'Kate', 'Google UK English Female', 'Sonia', 'Ryan', 'Libby', 'Arthur', 'Martha'],
  'en-US': ['Samantha', 'Ava', 'Allison', 'Google US English', 'Aria', 'Jenny', 'Guy', 'Nicky', 'Aaron'],
};
const chargerVoix = () => { voix = window.speechSynthesis ? speechSynthesis.getVoices() : []; };
function choisirVoix(l) {
  const v = voix.filter(x => x.lang.replace('_', '-') === l);
  return v.find(x => /premium|enhanced|natural/i.test(x.name + x.voiceURI))
    || PREFEREES[l].map(n => v.find(x => x.name.includes(n))).find(Boolean) || v[0] || null;
}
const oral = s => s.replace(/\{[^}]*\}/g, ' ').replace(/\([^)]*\)/g, ' ').replace(/[*[\]…]/g, ' ')
  .replace(/\bsb\b/g, 'somebody').replace(/\bsth\b/g, 'something')
  .replace(/CHF\s([\d.,]*\d)m\b/g, '$1 million Swiss francs').replace(/CHF\s([\d.,]*\d)/g, '$1 Swiss francs').replace(/CHF/g, 'Swiss francs').replace(/(\d)m\b/g, '$1 million')
  .replace(/ ?\/ ?/g, ', ').replace(/\s+/g, ' ').trim();

function parler(textes, bouton) {
  if (!window.speechSynthesis) { avis('La lecture à voix haute n’existe pas sur ce navigateur.'); return; }
  if (!voix.length) chargerVoix();
  const cle = JSON.stringify(textes);
  lent = cle === dernier ? !lent : false; // deuxième touche sur le même mot : plus lentement
  dernier = cle;
  speechSynthesis.cancel();
  $$('.parle').forEach(b => b.classList.remove('parle'));
  textes.forEach(([t, l], k) => {
    const u = new SpeechSynthesisUtterance(oral(t)), v = choisirVoix(l);
    u.lang = l;
    if (v) u.voice = v;
    u.rate = lent ? .6 : .95;
    if (bouton) {
      if (!k) { bouton.classList.add('parle'); }
      if (k === textes.length - 1) u.onend = u.onerror = () => bouton.classList.remove('parle');
    }
    speechSynthesis.speak(u);
  });
}
function direFiche(id, bouton) {
  const { it, y } = IT[id];
  parler(y === 'uk-us' ? [[it.en, 'en-GB'], [it.u, 'en-US']] : [[TYPES[y].dire(it), S.voix]], bouton);
}

/* ------------------------------------------------------------ petit message en bas d'écran */

let minuterie;
function avis(texte, action, suite) {
  const z = $('#avis');
  clearTimeout(minuterie);
  z.innerHTML = `<p>${esc(texte)}</p>${action ? `<button type="button">${esc(action)}</button>` : ''}`;
  z.classList.add('la');
  if (action) $('button', z).onclick = () => { z.classList.remove('la'); suite(); };
  else minuterie = setTimeout(() => z.classList.remove('la'), 2200);
}

/* ------------------------------------------------------------ écrans */

const marque = '<a class="marque" href="#accueil">Mot juste</a>';
const roue = `<a class="ico" href="#reglages" aria-label="Réglages">${DESSIN.reglages}</a>`;
let decalage = 0;

function phraseDuJour() {
  const l = CH.corrections.l, it = l[(((jour() * 7 + decalage) % l.length) + l.length) % l.length];
  return it;
}
function heros(it) {
  return `<p class="phrase en corr" lang="en">${corrH(it.d)}</p><p class="pourquoi">${frH(it.o)}</p>`;
}

function choixDuJour() {
  const j = jour();
  if (S.jour && S.jour.j === j && S.jour.l.every(i => IT[i])) return S.jour.l;
  const un = chs => {
    const l = chs.flatMap(c => CH[c].ids).filter(i => S.m[i] !== 2);
    return l[Math.floor(Math.random() * l.length)];
  };
  const M = sec('mots').g.flatMap(g => g.c).filter(c => CH[c].y === 'mots');
  const l = [un(M), un(sec('phrases').g.flatMap(g => g.c).filter(c => CH[c].y === 'phrases')), un(['faux-amis', 'prepositions', 'fautes', 'paires'])].filter(Boolean);
  S.jour = { j, l };
  garder();
  return l;
}

const installe = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const tactile = matchMedia('(hover: none)').matches;
let invite = null;
const pourInstaller = () => ios
  ? `Dans Safari, touche ${DESSIN.partager} <b>Partager</b>, puis <b>Sur l’écran d’accueil</b>. Si tu ne vois pas Partager, il est derrière le bouton <b>···</b>.`
  : 'Dans le menu de ton navigateur, choisis <b>Installer l’application</b> ou <b>Ajouter à l’écran d’accueil</b>.';

function vueAccueil() {
  const n = aRevoir().length, der = S.der && CH[S.der];
  const inst = !installe() && !S.sansInstall && (tactile || invite);
  vue.innerHTML = `<div class="accueil">
<header class="tete">${marque}${roue}</header>
<section class="heros" aria-label="La phrase du jour"><div id="heros">${heros(phraseDuJour())}</div>
<button class="lien" type="button" data-a="autre">Une autre phrase</button></section>
<a class="champ" href="#chercher">${DESSIN.loupe}<span>Cherche en français ou en anglais</span></a>
<section class="bloc"><h2>Pour aujourd’hui</h2>${liste(choixDuJour(), true)}</section>
${n || der ? `<section class="bloc"><h2>Reprendre</h2><ul class="som">
${n ? `<li><a href="#reviser"><span class="t">${pluriel(n, 'mot à revoir', 'mots à revoir')}</span><span class="e">Dans Réviser</span>${DESSIN.droite}</a></li>` : ''}
${der ? ligneChapitre(der.id) : ''}</ul></section>` : ''}
${inst ? `<aside class="install"><p>${invite ? 'Installe Mot juste sur ton téléphone : il s’ouvre comme une app, même sans réseau.' : pourInstaller()}</p>
<p>${invite ? '<button class="bouton" type="button" data-a="installer">Installer</button>' : ''}<button class="lien" type="button" data-a="sansInstall">Ne plus afficher</button></p></aside>` : ''}
</div>`;
}

function ligneChapitre(id) {
  const c = CH[id], n = compte(c.ids), total = c.ids.length, fini = n[2] === total;
  return `<li><a href="#${id}" data-c="${id}"${racine.dataset.page === id ? ' aria-current="page"' : ''}><span class="t">${esc(c.t)}</span><span class="e" lang="en">${c.a ? (c.a.includes('[') ? corrH(c.a) : esc(c.a).replace(/\/[^/]+\//g, x => `<span class="api">${x}</span>`)) : esc(c.e)}</span>
<span class="n">${fini ? DESSIN.coche : n[2] ? `${n[2]}/${total}` : total}</span><i class="jauge" style="--p:${n[2] / total}"></i></a></li>`;
}

function vueSection(s) {
  const ids = s.g.flatMap(g => g.c), total = ids.reduce((n, i) => n + CH[i].ids.length + CH[i].bases.length, 0);
  const quoi = { mots: 'mots et expressions', phrases: 'constructions et liaisons', pieges: 'fautes à éviter et nuances à connaître' }[s.i];
  vue.innerHTML = `<header class="bande b-${s.i}"><div class="haut">${marque}${roue}</div><h1>${esc(s.t)}</h1><p class="sous">${nombre(total)} ${quoi}</p></header>
${s.g.map(g => `<section class="bloc">${g.t ? `<h2>${esc(g.t)}</h2>` : ''}<ul class="som grand">${g.c.map(ligneChapitre).join('')}</ul></section>`).join('')}`;
}

const OUTIL = { en: 'l’anglais', fr: 'le français', prep: 'les prépositions' };
const caches = { en: false, fr: false, prep: false, ex: false };
const classesCaches = t => Object.keys(caches).filter(k => caches[k] && t.outils.includes(k)).map(k => k === 'ex' ? 'avec-ex' : 'sans-' + k).join(' ');

function texteCompte(c) {
  const n = compte(c.ids), t = TYPES[c.y];
  return n[1] + n[2] ? `${n[2]} ${n[2] > 1 ? 'sus' : 'su'}, ${n[1]} à apprendre, sur ${c.ids.length}` : pluriel(c.ids.length, t.un, t.des);
}

function vueChapitre(c, cible) {
  const t = TYPES[c.y], s = sec(c.s), k = ORDRE.indexOf(c.id), suiv = CH[ORDRE[k + 1]];
  const groupes = grouper(c.l), sous = groupes.filter(g => g.h);
  const cacher = t.outils.filter(o => o !== 'ex');
  vue.innerHTML = `<header class="bande b-${c.s}"><div class="haut"><a class="retour" href="#${c.s}">${DESSIN.gauche}${esc(s.t)}</a></div>
<h1>${esc(c.t)}</h1><p class="sous en" lang="en">${esc(c.e)}</p>
<div class="bas"><p class="compte">${texteCompte(c)}</p><button class="bouton" type="button" data-a="reviser-chapitre">Réviser</button></div></header>
${t.outils.length ? `<div class="outils${cacher.length ? '' : ' seul'}"><div class="dedans">${cacher.length ? `<span>Cacher</span>${cacher.map(o => `<button type="button" data-o="${o}" aria-pressed="${caches[o]}">${OUTIL[o]}</button>`).join('')}` : ''}${t.outils.includes('ex') ? `<button class="exs" type="button" data-o="ex" aria-pressed="${caches.ex}">Exemples</button>` : ''}</div></div>` : ''}
<div id="corps" class="${classesCaches(t)}">
${sous.length > 2 && c.ids.length > 30 ? `<p class="sauts">${sous.map((g, i) => `<button type="button" data-saut="${i}">${esc(g.h)}</button>`).join('')}</p>` : ''}
${!Object.keys(S.m).length ? '<p class="aide">Touche la marge pour entourer ce que tu veux apprendre. Touche encore quand tu le sais.</p>' : ''}
${groupes.map(g => `<section class="groupe">${g.h ? `<h2>${esc(g.h)}</h2>` : ''}${c.y === 'uk-us' ? '<p class="colonnes" aria-hidden="true"><span>Britannique</span><span>Américain</span></p>' : ''}${liste(g.ids)}</section>`).join('')}
${c.bases.length ? `<details class="bases"><summary>Les bases du sujet, ${pluriel(c.bases.length, 'mot', 'mots')}</summary>${grouper(c.b).map(g => (g.h ? `<h3>${esc(g.h)}</h3>` : '') + liste(g.ids)).join('')}</details>` : ''}
</div>
${suiv ? `<a class="suivant" href="#${suiv.id}"><span>Chapitre suivant</span><b>${esc(suiv.t)}</b></a>` : ''}`;
  S.der = c.id;
  garder();
  if (cible) {
    const li = $(`[data-i="${cible}"]`, vue);
    if (li) {
      const b = li.closest('details');
      if (b) b.open = true;
      ouvrir(li, true);
      li.classList.add('cible');
      requestAnimationFrame(() => li.scrollIntoView({ block: 'center' }));
    }
  }
}

function majComptes() {
  const c = CH[racine.dataset.page], p = $('.compte', vue);
  if (c && p) p.textContent = texteCompte(c);
  majCote();
}

function ouvrir(li, oui) {
  const b = $('.hd', li);
  li.classList.toggle('ouvert', oui);
  if (b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', li.classList.contains('ouvert'));
}

/* ------------------------------------------------------------ recherche */

const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’‘]/g, "'").replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[-\u00a0\u202f]/g, ' ');
const sansArticleEn = s => s.replace(/^(to|a|an|the) /, '');
const sansArticleFr = s => s.replace(/^(le|la|les|un|une|des|du|de la|se|etre) |^(l|s|d)'/, '');
const singulier = s => s.replace(/eaux\b/g, 'eau').replace(/aux\b/g, 'al').replace(/ies?\b/g, 'y').replace(/([a-z]{2})[sx]\b/g, '$1');
let INDEX = null, requete = '';

function indexer() {
  INDEX = Object.keys(IT).map(id => {
    const { it, c, y } = IT[id];
    const en = [], fr = [], par = [], autre = [];
    const nu = s => brut(s.replace(/\{[^}]*\}/g, ' '));
    // Ce qui est entre parenthèses précise le sens : ça compte, mais moins.
    const decoupe = s => brut(s).replace(/\(([^)]*)\)/g, (_, x) => { par.push(...x.split(/[,;/]/)); return ' '; }).split(/[,;/]/);
    if (it.d) { autre.push(juste(it.d), faux(it.d), it.o); }
    else en.push(...(y === 'prepositions' ? [brut(it.en)] : [nu(it.en), ...nu(it.en).split(' / ')]));
    if (y === 'paires') { en.length = 0; for (const l of it.l) { en.push(l[0]); fr.push(...l[1].split(/[,;]/)); autre.push(l[2]); } }
    if (it.fr) fr.push(...decoupe(it.fr));
    if (it.k) fr.push(...it.k.split(/[,;]/));
    if (it.a) for (const a of it.a) { en.push(a[0]); if (a[1]) autre.push(a[1]); }
    if (it.f) en.push(it.f, ...it.f.split(' / '));
    if (it.u) en.push(it.u);
    if (it.j) en.push(...decoupe(it.j));
    if (it.m) fr.push(...decoupe(it.m));
    if (it.c) for (const [f, l] of it.c) for (const a of l) { autre.push(f.replace('{}', a[0])); if (a[1]) autre.push(a[1]); }
    if (it.x) autre.push(...[].concat(it.x).map(brut));
    if (it.o && !it.d) autre.push(brut(it.o));
    const net = (l, art) => [...new Set(l.map(s => art(norm(s).replace(/\s+/g, ' ').trim())).filter(Boolean))];
    const paire = s => [s, singulier(s)]; // la forme écrite, puis au singulier
    return { id, y, en: net(en, sansArticleEn).map(paire), fr: net(fr, sansArticleFr).map(paire), par: net(par, sansArticleFr).map(paire), autre: net(autre, x => x).join(' \n '), pos: ORDRE.indexOf(c.id) };
  });
}
const BONUS = { mots: 4, bases: 4, 'faux-amis': 3, phrases: 2, remplacer: 1, prepositions: 1, sigles: 2, paires: 1, collocations: 0, 'uk-us': 0, prononciation: -6, fautes: -2, corrections: -2 };
const debutMot = (s, q) => { let i = -1; while ((i = s.indexOf(q, i + 1)) >= 0) if (!i || !/[a-z0-9]/.test(s[i - 1])) return i; return -1; };

function note1(e, q) {
  let n = 0;
  const qs = singulier(q);
  for (const [l, b] of [[e.en, 0], [e.fr, -1], [e.par, -16]]) for (const [s, t] of l) {
    let p = 0;
    if (s === q) p = 100;
    else if (t === qs) p = 97;
    else if (s.startsWith(q + ' ')) p = 84;
    else if (s.startsWith(q)) p = 76 - Math.min(10, s.length - q.length) / 2;
    else {
      const i = debutMot(s, q);
      if (i > 0) p = /[a-z0-9]/.test(s[i + q.length] || ' ') ? 54 : 62;
      else if (q.length > 3 && s.includes(q)) p = 30;
    }
    if (p) n = Math.max(n, p + b - Math.min(8, s.length / 8));
  }
  if (!n && q.length > 2 && debutMot(e.autre, q) >= 0) n = 16;
  return n;
}
function chercher(texte) {
  if (!INDEX) indexer();
  const t = norm(texte).replace(/\s+/g, ' ').trim();
  const q = sansArticleFr(sansArticleEn(t)) || t;
  if (!q) return [];
  const termes = q.split(' ').filter(x => x.length > 1);
  const trouver = racines => INDEX.map(e => {
    let n = note1(e, racines ? racines.join(' ') : q);
    const ts = racines || termes;
    if (!n && ts.length > 1) {
      const l = ts.map(x => note1(e, x));
      if (l.every(Boolean)) n = l.reduce((a, b) => a + b, 0) / l.length - 25;
    }
    return n > 0 ? { id: e.id, n: n + BONUS[e.y], pos: e.pos } : null;
  }).filter(Boolean).sort((a, b) => b.n - a.n || a.pos - b.pos).map(x => x.id);
  let l = trouver();
  // Rien ? On essaie sans les terminaisons courantes (pluriels, accords, -ing, -ed…).
  if (!l.length) {
    const r = termes.map(x => x.length > 4 ? x.replace(/(ations?|ements?|issons|issent|ing|ies|ed|es|er|ees?|ent|ons|ez|s|e|y)$/, '') : x).filter(x => x.length > 2);
    if (r.length) l = trouver(r);
  }
  return l;
}
/** Aucune fiche ne contient tous les mots : celles qui en contiennent le plus. */
const VIDES = new Set('the and for with from that this les des une dans sur par pour avec qui que est pas aux'.split(' '));
function approcher(texte) {
  const ts = norm(texte).split(/[^a-z0-9]+/).filter(x => x.length > 2 && !VIDES.has(x));
  if (ts.length < 2) return [];
  const l = INDEX.map(e => {
    const n = ts.map(x => note1({ ...e, autre: '' }, x)).filter(x => x > 50);
    return { id: e.id, k: n.length, n: n.reduce((a, b) => a + b, 0) + BONUS[e.y], pos: e.pos };
  }).filter(x => x.k);
  const k = Math.max(0, ...l.map(x => x.k));
  return l.filter(x => x.k === k).sort((a, b) => b.n - a.n || a.pos - b.pos).slice(0, 12).map(x => x.id);
}
function distance(a, b) { // Levenshtein, arrêt au-delà de 2
  if (Math.abs(a.length - b.length) > 2) return 9;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
}
function proches(texte) {
  const q = sansArticleEn(norm(texte).trim()), vus = new Map();
  if (q.length < 4) return [];
  for (const e of INDEX) for (const [s] of [...e.en, ...e.fr]) for (const m of s.split(' ').length > 1 ? [s, ...s.split(' ')] : [s]) {
    if (m.length < 4) continue;
    const d = distance(q, m);
    if (d <= (q.length > 6 ? 2 : 1) && (vus.get(m) ?? 9) > d) vus.set(m, d);
  }
  return [...vus].sort((a, b) => a[1] - b[1]).slice(0, 4).map(x => x[0]);
}

const IDEES = ['écart', 'relancer', 'seuil', 'éventuellement', 'to flag', 'hypothèse'];
function vueChercher() {
  vue.innerHTML = `<div class="recherche"><form class="champ" role="search">${DESSIN.loupe}<input type="search" name="q" aria-label="Chercher un mot" placeholder="Un mot, en français ou en anglais" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search"><button type="button" data-a="vider" aria-label="Effacer" hidden>${DESSIN.croix}</button></form></div><div id="resultats" aria-live="polite"></div>`;
  const i = $('input', vue);
  i.value = requete;
  i.focus({ preventScroll: true });
  majResultats();
}
function majResultats() {
  const z = $('#resultats'), q = requete.trim();
  $('[data-a=vider]', vue).hidden = !requete;
  if (!q) {
    z.innerHTML = `<p class="idees">Par exemple ${IDEES.map(x => `<button type="button" data-q="${x}">${x}</button>`).join(' ')}</p>`;
    return;
  }
  const l = chercher(q);
  if (l.length) {
    z.innerHTML = liste(l.slice(0, 60), true) + (l.length > 60 ? '<p class="fin">Affine ta recherche pour voir la suite.</p>' : '');
    return;
  }
  const p = proches(q), v = p.length ? [] : approcher(q);
  z.innerHTML = `<div class="rien"><p>Rien ${v.length ? 'd’exact ' : ''}pour « ${esc(q)} ».</p>
${p.length ? `<p class="idees">Tu cherchais ${p.map(x => `<button type="button" data-q="${esc(x)}">${esc(x)}</button>`).join(' ')}</p>` : ''}
<p><a href="https://www.linguee.fr/francais-anglais/search?query=${encodeURIComponent(q)}" target="_blank" rel="noopener noreferrer">Chercher sur Linguee</a></p></div>${v.length ? `<h2 class="voisins">Le plus proche</h2>${liste(v, true)}` : ''}`;
}

/* ------------------------------------------------------------ révision */

const DELAI = [1, 2, 5]; // jours avant de revoir une fiche, après 0, 1 ou 2 bonnes réponses de suite
let seance = null;

function repondre(id, ok) {
  const m = S.m[id], n = S.r[id] ? S.r[id][0] : 0;
  if (!ok) { S.m[id] = 1; S.r[id] = [0, jour() + DELAI[0]]; }
  else if (m !== 1 || n >= 2) { S.m[id] = 2; delete S.r[id]; } // su d'entrée, ou trois fois de suite
  else S.r[id] = [n + 1, jour() + DELAI[n + 1]];
  garder();
}
function tirer(ids, n = 10) {
  const dus = melanger(ids.filter(i => S.m[i] === 1 && (S.r[i] ? S.r[i][1] : 0) <= jour()));
  const neufs = melanger(ids.filter(i => !S.m[i]));
  const l = dus.slice(0, n / 2);
  for (const reste of [neufs, dus.slice(n / 2), melanger(ids.filter(i => S.m[i] && !dus.includes(i)))]) l.push(...reste.slice(0, n - l.length));
  return melanger(l);
}
function lancer(ids, titre, relance) {
  if (!ids.length) return;
  seance = { file: ids.slice(), ids, titre, relance, res: {}, essais: {}, montre: false };
  if (location.hash === '#seance') { vueSeance(); scrollTo(0, 0); } else aller('seance');
}
const PORTEES = () => [
  ...sec('mots').g.map(g => [g.t, g.c]),
  ['Constructions de phrases', sec('phrases').g.flatMap(g => g.c)],
  ['Faux amis', ['faux-amis']], ['Prépositions', ['prepositions']],
  ['Phrases à corriger', ['fautes', 'corrections']], ['Paires à distinguer', ['paires']],
  ['Prononciation, britannique ou américain', ['prononciation', 'uk-us']],
];

function vueReviser() {
  const [, app, su] = compte(Object.keys(S.m)), dus = aRevoir().length;
  vue.innerHTML = `<header class="duo"><div class="haut">${marque}${roue}</div>
<h1 class="invisible">Réviser</h1>
<a class="rouge" href="#a-apprendre"><b>${nombre(app)}</b><span>à apprendre</span></a><a class="bleu" href="#sus"><b>${nombre(su)}</b><span>${su > 1 ? 'sus' : 'su'}</span></a></header>
<section class="bloc aurevoir">${dus ? `<button class="bouton large" type="button" data-a="revoir">Revoir mes mots <span>${dus} aujourd’hui</span></button>`
    : app ? `<p>Rien à revoir aujourd’hui. Tes ${app > 1 ? `${app} mots reviennent` : 'mots reviennent'} dans les prochains jours.</p><p><button class="lien" type="button" data-a="revoir-tout">Les revoir maintenant</button></p>`
      : '<p>Entoure un mot en touchant la marge : il t’attend ici. Trois bonnes réponses, sur plusieurs jours, et il est coché.</p>'}</section>
<section class="bloc"><h2>Dix cartes</h2>
<div class="segments" role="group" aria-label="Sens des cartes"><button type="button" data-sens="fr" aria-pressed="${S.sens === 'fr'}">Français vers anglais</button><button type="button" data-sens="en" aria-pressed="${S.sens === 'en'}">Anglais vers français</button></div>
<ul class="som portees"><li><button type="button" data-p="-1"><span class="t">Un peu de tout</span>${DESSIN.droite}</button></li>${PORTEES().map(([t], i) => `<li><button type="button" data-p="${i}"><span class="t">${esc(t)}</span>${DESSIN.droite}</button></li>`).join('')}</ul></section>`;
}
function lancerPortee(i) {
  const P = PORTEES();
  const f = () => {
    if (i >= 0) return tirer(P[i][1].flatMap(c => CH[c].ids));
    // Un peu de tout : chaque famille compte autant, quelle que soit sa taille.
    return melanger([...P, ...P.slice(0, 4)].map(p => tirer(p[1].flatMap(c => CH[c].ids), 1)[0]).filter((x, k, l) => x && l.indexOf(x) === k)).slice(0, 10);
  };
  lancer(f(), i >= 0 ? P[i][0] : 'Un peu de tout', () => lancerPortee(i));
}

function vueSeance() {
  const s = seance;
  if (!s) { location.replace('#reviser'); return; }
  if (!s.file.length) { finSeance(); return; }
  const id = s.file[0], { it, c, y } = IT[id], k = TYPES[y].carte(it, S.sens), deja = id in s.res;
  s.montre = false;
  const faits = s.ids.filter(i => i in s.res).length;
  vue.innerHTML = `<div class="seance"><header><a class="ico" href="#reviser" aria-label="Quitter">${DESSIN.croix}</a>
<ol class="suivi" aria-label="${faits} sur ${s.ids.length}">${s.ids.map(i => `<li${i === id ? ' class="la"' : ''}>${i in s.res ? MARQUE[s.res[i] ? 2 : 1] : ''}</li>`).join('')}</ol></header>
<div class="carte y-${y}" tabindex="-1"><p class="consigne">${deja ? 'Encore une fois. ' : ''}${esc(k.c)}</p>
<div class="question">${k.q}</div>
<div class="reponse" hidden>${k.r}<p class="act"><button type="button" data-a="dire">Écouter</button></p><p class="ou">${esc(c.t)}</p></div></div>
<footer><button class="bouton large" type="button" data-a="montrer">Voir la réponse</button>
<div class="verdict" hidden><button class="bouton rate" type="button" data-a="rate">${DESSIN.cercle}À revoir</button><button class="bouton sais" type="button" data-a="su">${DESSIN.coche}Je savais</button></div></footer></div>`;
  $('.carte', vue).focus({ preventScroll: true });
}
function montrer() {
  if (!seance || seance.montre) return;
  seance.montre = true;
  $('.reponse', vue).hidden = false;
  $('[data-a=montrer]', vue).hidden = true;
  $('.verdict', vue).hidden = false;
  $('.carte', vue).classList.add('montree');
}
function juger(ok) {
  const s = seance, id = s.file.shift();
  if (!(id in s.res)) { s.res[id] = ok; repondre(id, ok); }
  s.essais[id] = (s.essais[id] || 0) + 1;
  if (!ok && s.essais[id] < 3) s.file.push(id);
  vueSeance();
  scrollTo(0, 0);
}
function finSeance() {
  const s = seance, bons = s.ids.filter(i => s.res[i]).length, rates = s.ids.filter(i => !s.res[i]);
  vue.innerHTML = `<div class="bilan"><header class="tete">${marque}<a class="ico" href="#reviser" aria-label="Fermer">${DESSIN.croix}</a></header>
<h1>${bons === s.ids.length ? 'Sans faute' : `${bons} sur ${s.ids.length}`}</h1>
<p>${bons === s.ids.length ? `${s.ids.length} bonnes réponses du premier coup.` : `${bons > 1 ? 'bonnes réponses' : 'bonne réponse'} du premier coup. ${rates.length > 1 ? 'Les autres reviennent' : 'L’autre revient'} demain.`}</p>
<p class="suite">${s.relance ? '<button class="bouton" type="button" data-a="encore">Encore dix</button>' : ''}<a class="lien" href="#reviser">Terminer</a></p>
${rates.length ? `<section class="bloc"><h2>À retenir</h2>${liste(rates, false, 'avec-ex')}</section>` : ''}</div>`;
}

function vueListe(m) {
  const ids = Object.keys(S.m).filter(i => S.m[i] === m).sort((a, b) => ORDRE.indexOf(IT[a].c.id) - ORDRE.indexOf(IT[b].c.id));
  vue.innerHTML = `<header class="bande ${m === 1 ? 'b-pieges' : 'b-mots'}"><div class="haut"><a class="retour" href="#reviser">${DESSIN.gauche}Réviser</a></div>
<h1>${m === 1 ? 'À apprendre' : 'Ce que tu sais'}</h1><p class="sous">${ids.length ? pluriel(ids.length, 'entrée', 'entrées') : 'Encore rien ici.'}</p></header>
${ids.length ? liste(ids.slice(0, 400), true) : `<p class="vide">Dans un chapitre, touche la marge à gauche d’un mot : une fois pour l’entourer, deux fois pour le cocher.</p>`}`;
}

/* ------------------------------------------------------------ réglages */

const segments = (cle, l) => `<div class="segments" role="group">${l.map(([v, t]) => `<button type="button" data-r="${cle}" data-v="${v}" aria-pressed="${S[cle] === v}">${t}</button>`).join('')}</div>`;
function vueReglages() {
  const [, app, su] = compte(Object.keys(S.m));
  vue.innerHTML = `<div class="reglages"><header class="tete"><a class="retour" href="#accueil">${DESSIN.gauche}Accueil</a></header><h1>Réglages</h1>
<section><h2>Affichage</h2>${segments('theme', [['auto', 'Automatique'], ['clair', 'Clair'], ['sombre', 'Sombre']])}</section>
<section><h2>Accent de la voix</h2>${segments('voix', [['en-GB', 'Britannique'], ['en-US', 'Américain']])}
<p>Touche deux fois un haut-parleur pour entendre le mot plus lentement. Si tu n’entends rien, vérifie que le téléphone n’est pas en mode silencieux.</p></section>
<section><h2>Ta progression</h2><p>${su || app ? `${su} ${su > 1 ? 'sus' : 'su'}, ${app} à apprendre. ` : ''}Elle reste sur cet appareil. Sauvegarde-la pour la retrouver ailleurs.</p>
<p class="suite"><button class="lien" type="button" data-a="sauver">Sauvegarder</button><label class="lien">Restaurer<input type="file" accept="application/json,.json" class="invisible" data-a="restaurer"></label><button class="lien danger" type="button" data-a="effacer">Tout effacer</button></p></section>
${installe() ? '' : `<section><h2>Sur ton écran d’accueil</h2><p>${pourInstaller()}</p></section>`}
<section><h2>À propos</h2><p>Mot juste marche sans réseau, sans compte et sans publicité. Rien de ce que tu fais ici ne quitte ton appareil.</p></section></div>`;
}
function sauver() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
  a.download = `mot-juste-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function restaurer(f) {
  try {
    const o = JSON.parse(await f.text());
    if (!o || typeof o.m !== 'object' || typeof o.r !== 'object') throw 0;
    S = { ...NEUF, ...o };
    for (const k of ['m', 'r']) for (const id in S[k]) if (!IT[id]) delete S[k][id];
    garder();
    appliquerTheme();
    route(true);
    avis('Progression restaurée.');
  } catch (e) { avis('Ce fichier n’est pas une sauvegarde de Mot juste.'); }
}
function appliquerTheme() {
  racine.dataset.theme = S.theme !== 'auto' ? S.theme : matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair';
  requestAnimationFrame(couleurBarre);
}
// La barre du téléphone prend la couleur du haut de la page.
function couleurBarre() {
  const h = $('.bande, .duo .rouge', vue);
  const c = getComputedStyle(h || document.body).backgroundColor;
  $('meta[name=theme-color]').content = c;
  racine.style.setProperty('--haut', c);
}

/* ------------------------------------------------------------ sommaire à gauche, sur grand écran */

function vueCote() {
  cote.innerHTML = `<div class="tete">${marque}${roue}</div><a class="champ" href="#chercher">${DESSIN.loupe}<span>Chercher</span><kbd>/</kbd></a>
<nav aria-label="Chapitres"><a class="rub" href="#reviser">Réviser</a>
${D.s.map(s => `<a class="rub" href="#${s.i}">${esc(s.t)}</a>${s.g.map(g => `${g.t ? `<p>${esc(g.t)}</p>` : ''}<ul>${g.c.map(i => `<li><a href="#${i}" data-c="${i}">${esc(CH[i].t)}<i class="jauge"></i></a></li>`).join('')}</ul>`).join('')}`).join('')}</nav>`;
}
function majCote() {
  for (const a of $$('[data-c]', cote)) {
    const c = CH[a.dataset.c];
    a.querySelector('.jauge').style.setProperty('--p', compte(c.ids)[2] / c.ids.length);
  }
}

/* ------------------------------------------------------------ navigation */

const PAGES = { accueil: 'Mot juste', chercher: 'Chercher', reviser: 'Réviser', seance: 'Réviser', reglages: 'Réglages', 'a-apprendre': 'À apprendre', sus: 'Ce que tu sais' };
const hauteurs = {};
let ici = null, parLien = false;

function aller(h) { parLien = true; if (location.hash === '#' + h) route(); else location.hash = h; }

function route(surPlace) {
  let h = 'accueil';
  try { h = decodeURIComponent(location.hash.slice(1)) || 'accueil'; } catch (e) { /* adresse abîmée */ }
  const fiche = IT[h], c = fiche ? fiche.c : CH[h], s = D.s.find(x => x.i === h);
  if (!fiche && !c && !s && !PAGES[h]) h = 'accueil';
  const memeEcran = ici === h, retour = !parLien;
  parLien = false;
  ici = h;
  const page = c ? c.id : h, rub = c ? c.s : s ? s.i : { seance: 'reviser', 'a-apprendre': 'reviser', sus: 'reviser', reglages: 'accueil' }[h] || h;
  racine.dataset.page = page;
  racine.dataset.rub = rub;
  if (c) vueChapitre(c, fiche ? h : null);
  else if (s) vueSection(s);
  else ({ accueil: vueAccueil, chercher: vueChercher, reviser: vueReviser, seance: vueSeance, reglages: vueReglages, 'a-apprendre': () => vueListe(1), sus: () => vueListe(2) })[h]();
  document.title = h === 'accueil' ? 'Mot juste' : `${c ? c.t : s ? s.t : PAGES[h]} · Mot juste`;
  for (const a of $$('a', barre)) a.toggleAttribute('aria-current', a.hash.slice(1) === rub);
  for (const a of $$('nav a', cote)) a.toggleAttribute('aria-current', a.hash.slice(1) === page);
  majCote();
  couleurBarre();
  if (!fiche && !surPlace) scrollTo(0, retour && !memeEcran ? hauteurs[h] || 0 : 0);
  if (h !== 'chercher' && h !== 'seance' && !surPlace) vue.focus({ preventScroll: true });
}

/* ------------------------------------------------------------ gestes */

document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a) {
    parLien = true;
    const h = a.hash.slice(1);
    if (h === 'chercher') {
      // Dans le même geste, pour que le téléphone ouvre le clavier.
      e.preventDefault();
      if (ici === 'chercher') { scrollTo(0, 0); $('input', vue).focus(); parLien = false; return; }
      hauteurs[ici] = scrollY;
      if (!a.closest('#vue') || ici === 'accueil') requete = '';
      history.pushState(null, '', '#chercher');
      route();
    } else if (h === ici) { e.preventDefault(); parLien = false; scrollTo({ top: 0, behavior: 'smooth' }); }
    return;
  }
  const b = e.target.closest('button, label.lien');
  const li = e.target.closest('.r');

  if (li && li.dataset.i) {
    const id = li.dataset.i;
    if (b && b.classList.contains('mk')) return marquer(id, ((S.m[id] || 0) + 1) % 3, li);
    if (b && b.classList.contains('sp')) return direFiche(id, b);
    if (b && b.dataset.a === 'ex') return parler([[brut([].concat(IT[id].it.x)[0]), S.voix]], b);
    if (b && b.dataset.a === 'copier') return copier(nomDe(id));
    if (e.target.closest('.tx')) {
      if (String(getSelection())) return undefined;
      const corps = li.closest('#corps');
      if (corps && /sans-/.test(corps.className) && !li.classList.contains('vu')) return li.classList.add('vu');
      if ($('.dt', li)) ouvrir(li, !li.classList.contains('ouvert'));
      else if (corps && li.classList.contains('vu')) li.classList.remove('vu');
    }
    return undefined;
  }
  if (!b) { if (e.target.closest('.carte')) montrer(); return undefined; }

  const d = b.dataset;
  if (d.o) {
    caches[d.o] = !caches[d.o];
    // Cacher les deux langues n'a pas de sens : l'une remplace l'autre.
    if (caches[d.o] && (d.o === 'en' || d.o === 'fr')) caches[d.o === 'en' ? 'fr' : 'en'] = false;
    const t = TYPES[CH[racine.dataset.page].y];
    $('#corps').className = classesCaches(t);
    $$('.r.vu, .r.ouvert', vue).forEach(x => { x.classList.remove('vu'); ouvrir(x, false); });
    $$('[data-o]', vue).forEach(x => x.setAttribute('aria-pressed', caches[x.dataset.o]));
  } else if (d.saut) {
    $$('.groupe h2', vue)[d.saut].scrollIntoView({ behavior: 'smooth' });
  } else if (d.q) {
    requete = d.q;
    $('input', vue).value = requete;
    majResultats();
  } else if (d.p) {
    lancerPortee(+d.p);
  } else if (d.sens) {
    S.sens = d.sens;
    garder();
    $$('[data-sens]', vue).forEach(x => x.setAttribute('aria-pressed', x.dataset.sens === S.sens));
  } else if (d.r) {
    S[d.r] = d.v;
    garder();
    $$(`[data-r=${d.r}]`, vue).forEach(x => x.setAttribute('aria-pressed', x.dataset.v === d.v));
    if (d.r === 'theme') appliquerTheme();
    if (d.r === 'voix') parler([[d.v === 'en-GB' ? 'The schedule is attached to the working paper.' : 'The schedule is attached to the workpaper.', d.v]]);
  } else if (ACTIONS[d.a]) ACTIONS[d.a](b);
  return undefined;
});

const ACTIONS = {
  autre() {
    const z = $('#heros');
    z.style.minHeight = z.offsetHeight + 'px'; // le champ de recherche ne remonte pas sous le doigt
    decalage++;
    z.innerHTML = heros(phraseDuJour());
  },
  'reviser-chapitre'() { const c = CH[racine.dataset.page], f = () => lancer(tirer(c.ids), c.t, f); f(); },
  revoir() { lancer(melanger(aRevoir()).slice(0, 15), 'Mes mots'); },
  'revoir-tout'() { lancer(melanger(Object.keys(S.m).filter(i => S.m[i] === 1)).slice(0, 15), 'Mes mots'); },
  montrer,
  rate() { juger(false); },
  su() { juger(true); },
  dire(b) { direFiche(seance.file[0], b); },
  encore() { seance.relance(); },
  vider() { requete = ''; const i = $('input', vue); i.value = ''; i.focus(); majResultats(); },
  sauver,
  effacer(b) {
    if (!b.dataset.sur) { b.dataset.sur = 1; b.textContent = 'Toucher encore pour tout effacer'; return; }
    S = { ...NEUF, theme: S.theme, voix: S.voix, m: {}, r: {} };
    garder();
    route(true);
    avis('Progression effacée.');
  },
  sansInstall(b) { S.sansInstall = true; garder(); b.closest('aside').remove(); },
  installer() { if (invite) { invite.prompt(); invite = null; $('.install', vue)?.remove(); } },
};
async function copier(t) {
  try { await navigator.clipboard.writeText(t); avis('Copié.'); } catch (e) { avis('La copie est bloquée par le navigateur.'); }
}

document.addEventListener('input', e => {
  if (e.target.name === 'q') { requete = e.target.value; majResultats(); }
});
document.addEventListener('change', e => { if (e.target.dataset.a === 'restaurer' && e.target.files[0]) restaurer(e.target.files[0]); });
document.addEventListener('submit', e => { e.preventDefault(); document.activeElement.blur(); });
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const champ = e.target.matches('input');
  if (e.key === '/' && !champ) { e.preventDefault(); if (ici === 'chercher') $('input', vue).focus(); else { parLien = true; location.hash = 'chercher'; } }
  if (ici === 'seance' && seance && seance.file.length && !champ) {
    if (!seance.montre && (e.key === ' ' || e.key === 'Enter') && !e.target.closest('a')) { e.preventDefault(); montrer(); }
    else if (seance.montre && (e.key === 'ArrowLeft' || e.key === '1')) juger(false);
    else if (seance.montre && (e.key === 'ArrowRight' || e.key === '2')) juger(true);
  }
});
addEventListener('scroll', () => { if (ici) hauteurs[ici] = scrollY; }, { passive: true });
addEventListener('hashchange', () => { if (D) route(); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', appliquerTheme);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; if (ici === 'accueil') route(true); });
addEventListener('appinstalled', () => { invite = null; $('.install', vue)?.remove(); });
if (window.speechSynthesis) { chargerVoix(); speechSynthesis.addEventListener?.('voiceschanged', chargerVoix); }
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

/* ------------------------------------------------------------ démarrage */

fetch('data.json?v=' + racine.dataset.v).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => {
  preparer(d);
  vueCote();
  parLien = true;
  route();
}).catch(() => {
  vue.innerHTML = '<p class="vide">Le contenu n’a pas pu se charger. Vérifie ta connexion, puis <a href="">réessaie</a>.</p>';
});

if ('serviceWorker' in navigator && window.isSecureContext && /^https?:/.test(location.protocol)) {
  const dejaLa = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(reg => {
    const proposer = () => {
      if (reg.waiting && navigator.serviceWorker.controller) avis('Une nouvelle version est prête.', 'Actualiser', () => reg.waiting && reg.waiting.postMessage('maintenant'));
    };
    proposer();
    reg.addEventListener('updatefound', () => { const w = reg.installing; if (w) w.addEventListener('statechange', () => { if (w.state === 'installed') proposer(); }); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => { /* le site marche aussi sans */ });
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (dejaLa) location.reload(); });
}
})();
