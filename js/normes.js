// ══════════════════════════════════════════════════════════════
// 🗂️ NA-CH & MSA — se repérer dans les Normes suisses d'audit des états
// financiers (NA-CH, édition 09-2026) et le Manuel suisse d'audit
// (contrôle ordinaire, édition 2024).
//
// Données publiques : data/normes_audit.json — structure, numéros de
// paragraphes, pages, résumés RÉDIGÉS pour l'app. Aucun texte des normes.
// Les PDF eux-mêmes ne sont JAMAIS publiés : l'utilisateur les charge
// (« Mes PDF »), ils restent dans l'IndexedDB de son navigateur
// (base swisscpa_pdfs) et s'ouvrent dans le lecteur intégré (vendor/pdfjs).
// ══════════════════════════════════════════════════════════════
const NA_VER = (() => {
    try { const m = (document.currentScript && document.currentScript.src || '').match(/[?&]v=(\d+)/); return m ? m[1] : ''; }
    catch (e) { return ''; }
})();
const NA_DOCS = {
    nach: { label: 'NA-CH', ic: '📘', pages: 1102, long: 'Normes suisses d’audit (NA-CH 09-2026)' },
    msa: { label: 'MSA', ic: '📗', pages: 677, long: 'Manuel suisse d’audit — contrôle ordinaire (2024)' },
};
const NA_VIEWS = [
    ['chercher', '🔎', 'Recherche d’audit'], ['reperes', '📍', 'Repères papier'], ['analyse', '🔍', 'Analyses'], ['atelier', '📊', 'Tableaux & outils'], ['livres', '📕', 'Livres résumés'], ['complements', '📚', 'Approfondissements'], ['cours', '📖', 'Cours'], ['qcm', '❓', 'QCM'], ['carte', '🧭', 'Carte NA-CH'], ['msa', '📗', 'MSA'],
    ['train', '🎯', "S'entraîner"], ['coeur', '🃏', 'Par cœur'], ['onglets', '📑', 'Onglets'], ['pdf', '📂', 'Mes PDF'],
];
const NA = {
    data: null, view: 'reperes', norm: null, msaSub: 'chap', msaQ: '', idxLetter: '', glQ: '',
    q: '', files: {}, pdf: {}, _pdfP: {}, lib: null, text: {}, textN: {}, indexing: null,
    train: null, trainCfg: { n: 10, bloc: '' }, deck: null, pending: null, v: null, searchIdx: null,
};
let _naLoading = null;

function _naPrefs() { try { return JSON.parse(localStorage.getItem('swisscpa_na_prefs') || '{}') || {}; } catch (e) { return {}; } }
function _naSavePrefs() {
    try { localStorage.setItem('swisscpa_na_prefs', JSON.stringify({ view: NA.view, n: NA.trainCfg.n, bloc: NA.trainCfg.bloc })); } catch (e) {}
}

async function _naLoad() {
    if (NA.data) return NA.data;
    if (!_naLoading) _naLoading = (async () => {
        const r = await fetch('data/normes_audit.json' + (NA_VER ? '?v=' + NA_VER : ''));
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const d = await r.json();
        d.byId = {}; d.byCode = {};
        d.norms.forEach((n, i) => {
            n.i = i; d.byId[n.id] = n; d.byCode[n.code] = n; n.pm = {};
            n.par.forEach(p => { if (!n.pm[p[0]]) n.pm[p[0]] = p; });
        });
        d.secBy = {};
        d.msa.sec.forEach(s => { if (s[0]) d.secBy[s[0]] = s; });
        // Le titre suivant commence parfois sur la même page que le tableau.
        const tableSections = { 5:'I.2.5.1', 7:'II.2.3.4', 9:'II.2.3.5', 13:'II.3.1.2',
            14:'II.3.2.3', 17:'III.3.2', 26:'III.3.6.5', 27:'III.3.8', 36:'III.3.11.9.5',
            46:'III.4.5.2.1', 58:'III.5.5.2', 80:'IV.1.1' };
        d.msa.tab.forEach(t => { if (tableSections[t[0]]) t[3] = tableSections[t[0]]; });
        d.chapters = d.msa.sec.filter(s => s[1] === 2 && s[0]);
        d.msaWhere = d.msa.sec.filter(s => s[0] && s[1] <= 3).map(s => [s[3], s[0] + ' ' + s[2]]);
        d.swissN = d.norms.reduce((a, n) => a + n.sw.length, 0);
        NA.data = d;
        return d;
    })();
    try { return await _naLoading; } catch (e) { _naLoading = null; throw e; }
}

// ── Utilitaires ──────────────────────────────────────────────────────
function _naEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function _naMd(s) { return _naEsc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
function _naJs(s) { return "'" + String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"; }
function _naOn(fn, ...args) { return _naEsc(fn + '(' + args.map(a => typeof a === 'number' ? a : _naJs(a)).join(',') + ')'); }
function _naN(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’ʼ`]/g, "'"); }
function _naShuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function _naShort(n) { return n.num ? n.code : (n.id === 'pp' ? 'Publications professionnelles' : 'Cadre conceptuel'); }
function _naTag(n) {
    if (n.id === 'pp') return 'PP';
    if (n.id === 'cadre') return 'Cadre';
    if (n.code.startsWith('ISQM')) return 'ISQM ' + n.num;
    if (n.ch) return 'NAS ' + n.num;
    return n.num;
}
function _naColor(n) { return NA.data.blocs[n.b].c; }
function _naOff() { return NA.data.meta.msa.offset; }
function _naPP(p) { const o = _naOff(); return p > o ? p - o : null; }
function _naPageTxt(doc, p) {
    if (doc === 'msa') { const pp = _naPP(p); return pp ? 'p. ' + pp : 'PDF p. ' + p; }
    return 'p. ' + p;
}
function _naSize(doc, p) {
    const runs = NA.data.meta[doc].sizes || [];
    for (const r of runs) if (p >= r[0] && p <= r[1]) return [r[2], r[3]];
    return doc === 'msa' ? [430.9, 623.6] : [595.3, 841.9];
}
function _naNormOfPage(p) {
    let hit = null;
    for (const n of NA.data.norms) if (p >= n.p && p <= n.e) hit = n;
    return hit;
}
function _naWhere(doc, p) {
    if (doc === 'nach') {
        const n = _naNormOfPage(p);
        if (n) return _naShort(n);
        if (p >= 1077 && p <= 1099) return 'Glossaire';
        if (p >= 1100) return 'Tableau de correspondance';
        return 'Pages liminaires';
    }
    let lab = '';
    for (const w of NA.data.msaWhere) { if (w[0] <= p) lab = w[1]; else break; }
    return lab || 'Pages liminaires';
}
// Paragraphe → [page, y]. Accepte « 10 », « 12–13 », « A1-2 », « 13(n)(i) », « Ann1.4 ».
function _naParLoc(n, par) {
    if (!n) return [1, 0];
    if (!par) return [n.bp || n.p, 0];
    const first = String(par).split(/–|,|;| à /)[0].trim().replace(/\(.*$/, '').replace(/^par\.?\s*/i, '');
    // NAS-CH 890 place les chapitres théoriques en chiffres romains avant le § 1.
    if (/^[IVX]+$/.test(first)) {
        const h = n.h.find(item=>item[1].startsWith(first + '. '));
        if (h) return [h[2],h[3]];
    }
    const hit = n.pm[first];
    return hit ? [hit[1], hit[2]] : [n.bp || n.p, 0];
}
function _naSecChap(num) {
    const parts = String(num || '').split('.');
    return parts.length >= 2 ? parts[0] + '.' + parts[1] : parts[0];
}
function _naNormChip(code) {
    const n = NA.data.byCode[code];
    if (!n) return '';
    return `<button class="na-chip" style="--c:${_naColor(n)}" onclick="${_naOn('naShowNorm', n.id)}">${_naEsc(_naTag(n) === n.num ? n.code : _naTag(n))}</button>`;
}
function _naToast(msg) {
    let t = document.getElementById('naToast');
    if (!t) { t = document.createElement('div'); t.id = 'naToast'; t.className = 'na-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600);
}

// ── Page ─────────────────────────────────────────────────────────────
async function renderNormes(container) {
    _naInjectStyles();
    const pr = _naPrefs();
    if (pr.view && NA_VIEWS.some(v => v[0] === pr.view)) NA.view = pr.view;
    if (pr.n) NA.trainCfg.n = pr.n;
    if (pr.bloc != null) NA.trainCfg.bloc = pr.bloc;
    container.innerHTML = '<div class="na"><div class="na-loading">Chargement des normes…</div></div>';
    try { await _naLoad(); }
    catch (e) {
        if (typeof currentTab !== 'undefined' && currentTab !== 'normes') return;
        container.innerHTML = '<div class="na"><div class="na-loading">Impossible de charger les normes (' + _naEsc(e.message) + ').</div></div>';
        return;
    }
    if (typeof currentTab !== 'undefined' && currentTab !== 'normes') { NA.pending=null; return; }
    if (NA.pending) {
        const p = NA.pending; NA.pending = null;
        if (p.norm) { NA.view = 'carte'; NA.norm = p.norm; }
        if (p.view) NA.view = p.view;
        if (p.q != null) NA.q = p.q;
    }
    const d = NA.data;
    container.innerHTML = `
    <div class="na" id="naRoot">
      <header class="na-hero">
        <div class="na-kicker">🇨🇭 Audit · examen d'expert-comptable</div>
        <h1 class="na-title">NA-CH &amp; Manuel suisse d'audit</h1>
        <p class="na-sub">NA-CH · ${_naEsc(d.meta.nach.edition)} · ${d.norms.length} fiches · ${d.swissN} ajouts suisses &nbsp; / &nbsp; MSA · ${_naEsc(d.meta.msa.edition)} · ${d.chapters.length} chapitres · ${d.msa.tab.length} tableaux</p>
        <div class="na-pdfstate" id="naPdfState"></div>
        <button class="na-btn sm" onclick="Carte.open()" style="margin-top:8px">🗺️ Carte des connaissances · toutes les matières</button>
      </header>
      <button type="button" class="na-views-toggle" aria-controls="naTabs" aria-expanded="false"
              onclick="this.setAttribute('aria-expanded', this.getAttribute('aria-expanded') !== 'true')">
        ${Design.icon('ressources',18)}<strong id="naCurrent"></strong>
        <span>${NA_VIEWS.length} vues</span>${Design.icon('down',16)}
      </button>
      <nav class="na-tabs" id="naTabs" role="tablist" aria-label="Vues NA-CH et MSA">
        ${NA_VIEWS.map(([v, ic, l]) => `<button role="tab" id="naTab_${v}" aria-selected="${NA.view === v}" class="na-tab${NA.view === v ? ' on' : ''}" onclick="naSetView('${v}')">${Design.icon(({chercher:'recherche',reperes:'bookmark',analyse:'audit',atelier:'table',livres:'cours',complements:'modules',cours:'cours',train:'entrainement',coeur:'fcdb',onglets:'bookmark'})[v]||v,16)} ${l}</button>`).join('')}
      </nav>
      <div id="naBody" class="na-body"></div>
    </div>`;
    _naRenderStatus();
    _naAlignTab();
    _naRenderBody();
    _naRefreshFiles().then(() => { _naRenderStatus(); if (NA.view === 'pdf') _naRenderBody(); }).catch(() => {});
}

function naSetView(v) {
    if (NA.train && NA.train.timer) { clearInterval(NA.train.timer); NA.train.timer = null; }
    if (v !== 'carte' || NA.view === 'carte') NA.norm = null;
    if (typeof NAC !== 'undefined') {
        if (v === 'cours' && NA.view === 'cours') { NAC.cur = null; NAC.sec = null; }
        if (v !== 'livres') NAC.returnTo = null;
        if (v !== 'atelier' && v !== 'cours') NAC.restore = null;
    }
    if (v === 'livres' && NA.view === 'livres' && typeof NAL !== 'undefined') NAL.cur = null;
    if (v !== 'livres' && typeof NAMoteur !== 'undefined') NAMoteur.forget();
    if (v !== 'complements' && v !== 'livres') NALire.forget();
    NA.view = v;
    _naSavePrefs();
    document.querySelectorAll('#naRoot .na-tab').forEach(b => {
        const on = b.id === 'naTab_' + v;
        b.classList.toggle('on', on); b.setAttribute('aria-selected', on);
    });
    _naAlignTab();
    _naRenderBody();
    _naScrollTop();
}
function _naAlignTab() {
    const current=document.getElementById('naCurrent');
    if(current) {
        current.textContent=NA_VIEWS.find(([id])=>id===NA.view)?.[2] || 'Choisir une vue';
        const picker=current.parentElement;
        if(picker.getAttribute('aria-expanded')==='true'){
            picker.setAttribute('aria-expanded','false');
            if(picker.offsetWidth)picker.focus({preventScroll:true});
        }
    }
    const tab = document.getElementById('naTab_' + NA.view);
    if (tab) {
        const bar = tab.parentElement;
        const gap = tab.getBoundingClientRect().left - bar.getBoundingClientRect().left;
        if (gap < 0 || gap + tab.offsetWidth > bar.clientWidth) bar.scrollLeft += gap - 6;
    }
}
function _naScrollTop() {
    const button=document.querySelector('#naRoot .na-views-toggle');
    const r = button?.offsetWidth ? button : document.querySelector('#naRoot .na-tabs') || document.getElementById('naRoot');
    if (!r) return;
    const bar = document.getElementById('pageNav');
    const off = (bar ? bar.getBoundingClientRect().bottom : 70) + 6;
    const top = r.getBoundingClientRect().top + window.scrollY - off;
    if (window.scrollY > top) window.scrollTo(0, Math.max(0, top));
}
function _naRenderBody() {
    const b = document.getElementById('naBody');
    if (!b) return;
    switch (NA.view) {
        case 'reperes': NARep.render(b); break;
        case 'analyse': NAAnalyse.render(b); break;
        case 'atelier': NAAtelier.render(b); break;
        case 'qcm': if (typeof naQcmRender === 'function') naQcmRender(b); else b.innerHTML = '<div class="na-loading">QCM indisponibles.</div>'; break;
        case 'cours': if (typeof naCoursRender === 'function') naCoursRender(b); else b.innerHTML = '<div class="na-loading">Cours indisponibles.</div>'; break;
        case 'complements': NALire.render(b); break;
        case 'livres': if (typeof naLivresRender === 'function') naLivresRender(b); else b.innerHTML = '<div class="na-loading">Résumés indisponibles.</div>'; break;
        case 'msa': b.innerHTML = _naMsaHtml(); break;
        case 'chercher': {
            b.innerHTML = NAMoteur.layout(); NAMoteur.run();
            const qi = document.getElementById('naQ');
            try { if (qi && window.matchMedia('(pointer:fine)').matches) qi.focus({ preventScroll: true }); } catch (e) {}
            break;
        }
        case 'train': b.innerHTML = _naTrainHtml(); break;
        case 'coeur': b.innerHTML = _naDeckHtml(); break;
        case 'onglets': b.innerHTML = _naTabsHtml(); break;
        case 'pdf': b.innerHTML = _naPdfViewHtml(); break;
        default: b.innerHTML = _naCarteHtml();
    }
}
function _naRenderStatus() {
    const el = document.getElementById('naPdfState');
    if (!el) return;
    const f = NA.files;
    const pill = (doc) => `<span class="na-pill${f[doc] ? ' ok' : ''}">${NA_DOCS[doc].ic} ${NA_DOCS[doc].label} ${f[doc] ? '✓' : '—'}</span>`;
    const missing = !f.nach || !f.msa;
    el.innerHTML = `<span class="na-pdfstate-l">Tes PDF sur cet appareil :</span> ${pill('nach')} ${pill('msa')}
        ${missing ? `<button class="na-btn sm primary" onclick="naSetView('pdf')">📂 Charger mes PDF</button>` : `<button class="na-btn sm" onclick="naOpenPdf('nach',1,0)">📘 Ouvrir la NA-CH</button><button class="na-btn sm" onclick="naOpenPdf('msa',1,0)">📗 Ouvrir le MSA</button>`}`;
}

// ══ 🧭 CARTE NA-CH ═══════════════════════════════════════════════════
function naShowNorm(id) {
    if (!NA.data || !document.getElementById('naRoot')) { NA.pending = { norm: id }; navigate('normes'); return; }
    if (NA.view !== 'carte') {
        NA.view = 'carte';
        document.querySelectorAll('#naRoot .na-tab').forEach(b => { const on = b.id === 'naTab_carte'; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    }
    NA.norm = id;
    _naAlignTab();
    _naRenderBody();
    _naScrollTop();
}
function naBackToMap() { NA.norm = null; _naRenderBody(); _naScrollTop(); }

function _naCarteHtml() {
    const d = NA.data;
    if (NA.norm === '__gl') return _naGlossHtml(false);
    if (NA.norm === '__corr') return _naGlossHtml(true);
    if (NA.norm && d.byId[NA.norm]) return _naNormHtml(d.byId[NA.norm]);
    const srs = _naSrs();
    return `
    <div class="na-tip">💡 Touche une norme pour sa fiche : l'essentiel, les paragraphes à connaître, son plan, ses ajouts suisses 🇨🇭 et où le MSA en parle. La <b>couleur</b> de chaque bloc est celle conseillée pour tes onglets.</div>
    ${d.blocs.map((b, i) => `
    <section class="na-bloc" style="--c:${b.c}">
      <div class="na-bloc-h">
        <span class="na-bloc-dot" aria-hidden="true"></span>
        <div class="na-bloc-txt"><h2>${_naEsc(b.t)}</h2><p>${_naEsc(b.d)}</p></div>
        <button class="na-pg" onclick="naOpenPdf('nach',${b.p},0)" title="Ouvrir le PDF à cette page">p. ${b.p}</button>
      </div>
      <div class="na-grid">
        ${b.n.map(id => _naNormCard(d.byId[id], srs)).join('')}
        ${i === d.blocs.length - 1 ? `
          <button class="na-card" style="--c:${b.c}" onclick="naShowNorm('__gl')"><span class="na-card-tag">A–Z</span><span class="na-card-t">Glossaire : ${d.gl.length} termes en français, anglais et allemand, avec leur norme</span><span class="na-card-m">p. 1077–1099</span></button>
          <button class="na-card" style="--c:${b.c}" onclick="naShowNorm('__corr')"><span class="na-card-tag">FR·EN·DE</span><span class="na-card-t">Tableau de correspondance : ${d.corr.length} termes du droit et de l'audit</span><span class="na-card-m">p. 1100–1102</span></button>` : ''}
      </div>
    </section>`).join('')}`;
}
function _naNormCard(n, srs) {
    const r = srs && srs['c:' + n.id];
    const lvl = r ? (r.b >= 3 ? 'ok' : r.b >= 1 ? 'mid' : 'ko') : '';
    return `<button class="na-card" style="--c:${_naColor(n)}" onclick="${_naOn('naShowNorm', n.id)}">
      <span class="na-card-tag">${_naEsc(_naTag(n))}${lvl ? `<i class="na-dot ${lvl}" title="Par cœur"></i>` : ''}</span>
      <span class="na-card-t">${_naEsc(n.t)}</span>
      <span class="na-card-m">p. ${n.p}–${n.e}${n.sw.length ? ` · 🇨🇭 ${n.sw.length}` : ''}${n.ch ? ' · <b>propre à la Suisse</b>' : ''}${n.rev ? ' · révisée' : ''}</span>
    </button>`;
}

function _naNormHtml(n) {
    const d = NA.data;
    const c = _naColor(n);
    const bloc = d.blocs[n.b];
    const idx = d.norms.indexOf(n);
    const prev = d.norms[idx - 1], next = d.norms[idx + 1];
    const keys = n.keys.map(([par, lab]) => {
        const [p] = _naParLoc(n, par);
        return `<li><button class="na-ref" onclick="${_naOn('naOpenPar', n.id, par)}" title="Ouvrir le PDF à ce paragraphe"><b>${_naEsc(par)}</b><span>p. ${p}</span></button><span class="na-ref-l">${_naMd(lab)}</span></li>`;
    }).join('');
    const sw = n.sw.map(([pid, lab, laws]) => {
        const [p] = _naParLoc(n, pid);
        return `<li><button class="na-ref ch" onclick="${_naOn('naOpenPar', n.id, pid)}"><b>${_naEsc(pid)}</b><span>p. ${p}</span></button><span class="na-ref-l">${_naMd(lab)}${laws ? `<small class="na-law">${_naEsc(laws)}</small>` : ''}</span></li>`;
    }).join('');
    // Plan (sommaire de la norme, avec renvois)
    const som = n.som.map(([lvl, h, ref]) => {
        const [p] = ref ? _naParLoc(n, ref) : [null];
        return `<li class="l${lvl}">${ref ? `<button class="na-somref" onclick="${_naOn('naOpenPar', n.id, ref)}">${_naEsc(h)} <em>par. ${_naEsc(ref)} · p. ${p}</em></button>` : `<span>${_naEsc(h)}</span>`}</li>`;
    }).join('');
    const heads = n.h.map(([lvl, h, p, y]) => `<li class="l${lvl}"><button class="na-somref" onclick="naOpenPdf('nach',${p},${y})">${_naEsc(h)} <em>p. ${p}</em></button></li>`).join('');
    // Définitions : celles de la norme + glossaire
    const defN = new Set(n.def.map(x => _naN(x[0])));
    const gl = d.gl.filter(g => g[3].includes(n.code));
    const glExtra = gl.filter(g => !defN.has(_naN(g[0])));
    const glMap = {}; gl.forEach(g => { glMap[_naN(g[0])] = g; });
    const defs = n.def.map(([t, par]) => {
        const g = glMap[_naN(t)];
        return `<li><button class="na-ref" onclick="${_naOn('naOpenPar', n.id, par)}"><b>${_naEsc(par)}</b></button><span class="na-ref-l">${_naEsc(t)}${g ? `<small class="na-law">🇬🇧 ${_naEsc(g[1])} · 🇩🇪 ${_naEsc(g[2])}</small>` : ''}</span></li>`;
    }).join('') + glExtra.map(g => `<li><button class="na-ref gl" onclick="naOpenPdf('nach',${g[4]},0)"><b>Gloss.</b><span>p. ${g[4]}</span></button><span class="na-ref-l">${_naEsc(g[0])}<small class="na-law">🇬🇧 ${_naEsc(g[1])} · 🇩🇪 ${_naEsc(g[2])}</small></span></li>`).join('');
    const ann = n.ann.map(([k, t, p, y]) => `<li><button class="na-ref" onclick="naOpenPdf('nach',${p},${y})"><b>Annexe ${k}</b><span>p. ${p}</span></button><span class="na-ref-l">${_naEsc(t)}</span></li>`).join('');
    const msa = n.num ? d.msa.sec.filter(s => s[7].includes(n.code)) : [];
    const msaHtml = msa.slice(0, 18).map(s => `<li><button class="na-ref msa" onclick="${_naOn('naOpenSec', s[0])}"><b>${_naEsc(s[0])}</b><span>${_naPageTxt('msa', s[3])}</span></button><span class="na-ref-l">${_naEsc(s[2])}</span></li>`).join('');
    const scen = d.scen.map((s, i) => [s, i]).filter(([s]) => s[1] === n.id);
    const course = `<button class="na-btn primary" onclick="${_naOn('naCoursOpenNorm', n.id)}">📖 Cours complet</button><button class="na-btn" onclick="${_naOn('naLivresOpen', 'nach', n.id)}">📕 Résumé du livre</button>`;
    return `
    <div class="na-norm" style="--c:${c}">
      <button class="na-back" onclick="naBackToMap()">← Toutes les normes</button>
      <header class="na-norm-h">
        <div class="na-norm-tag">${_naEsc(_naTag(n))}</div>
        <div class="na-norm-ht">
          <div class="na-norm-bloc">${_naEsc(bloc.t)}</div>
          <h2>${_naEsc(_naShort(n))}${n.rev ? ' <small>(révisée)</small>' : ''}</h2>
          <p>${_naEsc(n.t)}</p>
          <div class="na-norm-meta">PDF de la NA-CH : <b>p. ${n.p} à ${n.e}</b> · ${n.par.length} paragraphes${n.sw.length ? ` · <b>${n.sw.length} ajouts suisses</b>` : ''}${n.ch ? ' · norme <b>propre à la Suisse</b> (pas d’équivalent ISA)' : ''}</div>
        </div>
      </header>
      <div class="na-actions">
        <button class="na-btn" onclick="naOpenPdf('nach',${n.p},0)">📍 Ouvrir dans le PDF</button>
        ${course}
        <button class="na-btn" onclick="${_naOn('naTrainNorm', n.id)}">🎯 Où trouves-tu… ? (cette norme)</button>
        <button class="na-btn" onclick="${_naOn('naQcm', n.id)}">❓ QCM d'examen sur cette norme</button>
      </div>
      ${n.ess ? `<section class="na-sec-card"><h3>L'essentiel</h3><p class="na-ess">${_naMd(n.ess)}</p>${n.mn ? `<div class="na-mn">🧠 <b>Pour retenir :</b> ${_naMd(n.mn)}</div>` : ''}</section>` : ''}
      ${keys ? `<section class="na-sec-card"><h3>Paragraphes à connaître</h3><ul class="na-refs">${keys}</ul></section>` : ''}
      ${sw ? `<section class="na-sec-card ch"><h3>🇨🇭 Ajouts suisses (${n.sw.length})</h3><p class="na-hint">Paragraphes numérotés « -1, -2… » sur fond gris dans la norme : ce qui est propre au droit suisse.</p><ul class="na-refs">${sw}</ul></section>` : ''}
      <section class="na-sec-card"><h3>Plan de la norme</h3>
        ${som ? `<ul class="na-som">${som}</ul>` : ''}
        ${heads ? `<details class="na-more"><summary>Plan détaillé : les ${n.h.length} titres de la norme, avec leur page</summary><ul class="na-som">${heads}</ul></details>` : ''}
      </section>
      ${defs ? `<section class="na-sec-card"><h3>Définitions</h3><ul class="na-refs">${defs}</ul></section>` : ''}
      ${ann ? `<section class="na-sec-card"><h3>Annexes</h3><ul class="na-refs">${ann}</ul></section>` : ''}
      ${msaHtml ? `<section class="na-sec-card msa"><h3>📗 Où le MSA en parle</h3><ul class="na-refs">${msaHtml}</ul>${msa.length > 18 ? `<p class="na-hint">… et ${msa.length - 18} autres sections.</p>` : ''}</section>` : ''}
      ${scen.length ? `<section class="na-sec-card"><h3>🧭 Situations d'examen liées (${scen.length})</h3><ul class="na-scen">${scen.map(([s]) => `<li><span>${_naEsc(s[0])}</span> <button class="na-ref sm" onclick="${_naOn('naOpenPar', n.id, s[2])}"><b>par. ${_naEsc(s[2] || '—')}</b></button></li>`).join('')}</ul></section>` : ''}
      <nav class="na-prevnext">
        ${prev ? `<button class="na-btn" onclick="${_naOn('naShowNorm', prev.id)}">← ${_naEsc(_naShort(prev))}</button>` : '<span></span>'}
        ${next ? `<button class="na-btn" onclick="${_naOn('naShowNorm', next.id)}">${_naEsc(_naShort(next))} →</button>` : ''}
      </nav>
    </div>`;
}

// Glossaire / tableau de correspondance
function _naGlossHtml(corr) {
    const d = NA.data;
    return `
    <div class="na-norm">
      <button class="na-back" onclick="naBackToMap()">← Toutes les normes</button>
      <header class="na-gl-h"><h2>${corr ? 'Tableau de correspondance FR · EN · DE' : 'Glossaire FR · EN · DE'}</h2>
      <p>${corr ? 'Termes du droit et de l’audit (sans définition) — p. 1100 à 1102 de la NA-CH.' : 'Chaque terme défini dans les normes, avec sa traduction et la norme qui le définit — p. 1077 à 1099 de la NA-CH.'}</p>
      <label class="na-search sm"><span aria-hidden="true">🔎</span><input type="search" placeholder="Filtrer (français, anglais ou allemand)…" value="${_naEsc(NA.glQ)}" oninput="naGlFilter(this.value,${corr ? 1 : 0})" autocomplete="off"></label></header>
      <div id="naGlList">${_naGlRows(corr)}</div>
    </div>`;
}
function naGlFilter(v, corr) { NA.glQ = v; const el = document.getElementById('naGlList'); if (el) el.innerHTML = _naGlRows(!!corr); }
function _naGlRows(corr) {
    const d = NA.data;
    const q = _naN(NA.glQ).trim();
    const rows = (corr ? d.corr : d.gl).filter(g => !q || _naN(g[0] + ' ' + g[1] + ' ' + g[2]).includes(q));
    if (!rows.length) return '<div class="na-empty">Aucun terme.</div>';
    return `<div class="na-gl">${rows.map(g => `
      <div class="na-gl-row">
        <div class="na-gl-fr"><b>${_naEsc(g[0])}</b>${corr ? '' : `<span class="na-gl-n">${g[3].map(_naNormChip).join('')}</span>`}</div>
        <div class="na-gl-tr"><span>🇬🇧 ${_naEsc(g[1])}</span><span>🇩🇪 ${_naEsc(g[2])}</span></div>
        <button class="na-pg" onclick="naOpenPdf('nach',${corr ? g[3] : g[4]},0)">p. ${corr ? g[3] : g[4]}</button>
      </div>`).join('')}</div>`;
}

// Cours de la sous-app Audit
function naOpenCourse(c) {
    try { sessionStorage.setItem('swisscpa_audit_open', 'course:' + c); } catch (e) {}
    navigate('audit');
}

// ══ 📗 MSA ═══════════════════════════════════════════════════════════
function naMsaSub(s) {
    if (s === 'tab') return NAAtelier.go('tableaux');
    NA.msaSub = s; _naRenderBody();
}
function _naMsaHtml() {
    const d = NA.data;
    const subs = [['chap', '📚 Chapitres'], ['tab', `📊 Tableaux (${d.msa.tab.length})`], ['idx', '🔤 Index A–Z']];
    const body = NA.msaSub === 'idx' ? _naMsaIdxHtml() : _naMsaChapHtml();
    return `
    <div class="na-tip">📗 Le MSA a deux numérotations : les <b>pages imprimées</b> (celles du livre, utilisées par l'index) et les <b>Nm</b> (numéros en marge, qui repartent à 1 dans chaque partie). Ici, « p. » = page imprimée ; tout s'ouvre au bon endroit dans ton PDF.</div>
    <div class="na-seg">${subs.map(([k, l]) => `<button class="${NA.msaSub === k ? 'on' : ''}" onclick="naMsaSub('${k}')">${l}</button>`).join('')}</div>
    ${body}`;
}
function _naMsaRow(s, tog) {
    const [num, lvl, t, p, y, nm, nme, cites] = s;
    return `<div class="na-msec l${Math.min(lvl, 5)}">${tog ? '<span class="na-mtog" aria-hidden="true">▸</span>' : ''}
      <button class="na-msec-main" onclick="${_naOn('naOpenSec', num)}"><span class="na-msec-num">${_naEsc(num)}</span><span class="na-msec-t">${_naEsc(t)}</span></button>
      <span class="na-msec-meta">${_naPageTxt('msa', p)}${nm != null ? ` · Nm ${nm}${nme && nme !== nm ? '–' + nme : ''}` : ''}</span>
      ${cites.length ? `<span class="na-msec-chips">${cites.slice(0, 4).map(_naNormChip).join('')}</span>` : ''}
    </div>`;
}
function _naMsaChapHtml() {
    const d = NA.data;
    const q = _naN(NA.msaQ).trim();
    const search = `<label class="na-search sm"><span aria-hidden="true">🔎</span><input type="search" placeholder="Filtrer les ${d.msa.sec.length} sections (ex. « dividende », « opting », « III.3.5 »)…" value="${_naEsc(NA.msaQ)}" oninput="naMsaFilter(this.value)" autocomplete="off"></label>`;
    if (q) {
        const toks = q.split(/\s+/);
        const hits = d.msa.sec.filter(s => s[0] && toks.every(t => _naN(s[0] + ' ' + s[2]).includes(t)));
        return search + `<div id="naMsaList" class="na-mlist">${hits.length ? hits.slice(0, 120).map(_naMsaRow).join('') : '<div class="na-empty">Aucune section.</div>'}</div>`;
    }
    // arbre : parties → chapitres → sections
    const kids = {};
    d.msa.sec.forEach(s => {
        if (!s[0] || s[1] < 3) return;
        const par = s[0].split('.').slice(0, -1).join('.');
        (kids[par] = kids[par] || []).push(s);
    });
    const tree = (num) => (kids[num] || []).map(s => kids[s[0]]
        ? `<details class="na-mdet"><summary>${_naMsaRow(s, true)}</summary><div class="na-msub">${tree(s[0])}</div></details>`
        : _naMsaRow(s)).join('');
    const front = d.msa.sec.filter(s => !s[0] && s[1] === 1);
    return search + d.msa.parts.map(pt => `
      <section class="na-part">
        <div class="na-part-h"><span class="na-part-n">${_naEsc(pt.n)}</span>
          <div><h2>${_naEsc(pt.t)}</h2><p>${_naEsc(pt.d)}</p></div>
          <button class="na-pg" onclick="${_naOn('naOpenSec', pt.n)}">${_naPageTxt('msa', pt.p)}</button></div>
        ${d.chapters.filter(s => s[0].split('.')[0] === pt.n).map(ch => `
          <details class="na-chap">
            <summary><span class="na-chap-num">${_naEsc(ch[0])}</span><span class="na-chap-t"><b>${_naEsc(ch[2])}</b>${d.msa.chap[ch[0]] ? `<small>${_naEsc(d.msa.chap[ch[0]])}</small>` : ''}</span><span class="na-chap-p">${_naPageTxt('msa', ch[3])}${ch[5] != null ? ` · Nm ${ch[5]}` : ''}</span></summary>
            <div class="na-chap-b"><div class="na-actions"><button class="na-btn sm primary" onclick="${_naOn('naCoursOpenMsa', ch[0])}">📖 Cours de ce chapitre</button><button class="na-btn sm" onclick="${_naOn('naLivresOpen', 'msa', ch[0])}">📕 Résumé du livre</button><button class="na-btn sm" onclick="${_naOn('naOpenSec', ch[0])}">📍 Ouvrir dans le PDF</button></div>${tree(ch[0])}</div>
          </details>`).join('')}
      </section>`).join('') + `
      <section class="na-part"><div class="na-part-h"><span class="na-part-n">+</span><div><h2>Autres parties du manuel</h2><p>Avant-propos, abréviations, liste des tableaux, bibliographie, index.</p></div></div>
        <div class="na-mlist">${front.map(s => `<div class="na-msec l3"><button class="na-msec-main" onclick="naOpenPdf('msa',${s[3]},${s[4] || 0})"><span class="na-msec-t">${_naEsc(s[2])}</span></button><span class="na-msec-meta">${_naPageTxt('msa', s[3])}</span></div>`).join('')}</div>
      </section>`;
}
function naMsaFilter(v) {
    NA.msaQ = v;
    const b = document.getElementById('naBody');
    if (!b) return;
    const pos = v.length;
    b.innerHTML = _naMsaHtml();
    const inp = b.querySelector('.na-search input');
    if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (e) {} }
}
function _naMsaIdxHtml() {
    const d = NA.data;
    const letters = [...new Set(d.msa.idx.map(e => _naN(e[0])[0].toUpperCase()))].filter(l => /[A-Z]/.test(l));
    const L = NA.idxLetter;
    const q = _naN(NA.msaQ).trim();
    const rows = d.msa.idx.filter(e => (!L || _naN(e[0])[0].toUpperCase() === L) && (!q || _naN(e[0] + ' ' + e[2].map(s => s[0]).join(' ')).includes(q)));
    const pages = (arr) => arr.map(pp => `<button class="na-pp" onclick="naOpenPdf('msa',${pp + _naOff()},0)">${pp}</button>`).join('');
    return `<label class="na-search sm"><span aria-hidden="true">🔎</span><input type="search" placeholder="Chercher un mot de l'index…" value="${_naEsc(NA.msaQ)}" oninput="naIdxFilter(this.value)" autocomplete="off"></label>
    <div class="na-letters"><button class="${!L ? 'on' : ''}" onclick="naIdxLetter('')">Tout</button>${letters.map(l => `<button class="${L === l ? 'on' : ''}" onclick="naIdxLetter('${l}')">${l}</button>`).join('')}</div>
    <div class="na-idx" id="naIdxList">${rows.length ? rows.slice(0, L || q ? 500 : 80).map(e => `
      <div class="na-idx-e"><b>${_naEsc(e[0])}</b> ${pages(e[1])}
        ${e[2].length ? `<div class="na-idx-sub">${e[2].map(s => `<div>– ${_naEsc(s[0])} ${pages(s[1])}</div>`).join('')}</div>` : ''}</div>`).join('') : '<div class="na-empty">Aucune entrée.</div>'}
      ${!L && !q && rows.length > 80 ? `<p class="na-hint">Choisis une lettre ou tape un mot pour voir les ${rows.length} entrées.</p>` : ''}</div>`;
}
function naIdxLetter(l) { NA.idxLetter = l; _naRenderBody(); }
function naIdxFilter(v) {
    NA.msaQ = v; NA.idxLetter = '';
    const b = document.getElementById('naBody'); if (!b) return;
    b.innerHTML = _naMsaHtml();
    const inp = b.querySelector('.na-search input');
    if (inp) { inp.focus(); try { inp.setSelectionRange(v.length, v.length); } catch (e) {} }
}

// ══ 🔎 CHERCHER ══════════════════════════════════════════════════════
let _naSearchT = null;
function naSearch(v) { NA.q = v; clearTimeout(_naSearchT); _naSearchT = setTimeout(NAMoteur.run, 135); }

function _naBuildIdx() {
    if (NA.searchIdx) return NA.searchIdx;
    const d = NA.data, out = [];
    const add = (g, t, sub, hay, act, extra) => out.push({ g, t, sub, x: _naN(t + ' ' + (sub || '') + ' ' + (hay || '')), act, extra });
    d.norms.forEach(n => {
        add('norm', _naShort(n), n.t, n.code + ' ' + n.ess + ' ' + n.keys.map(k => k[1]).join(' '), _naOn('naShowNorm', n.id));
        n.keys.forEach(([par, lab]) => add('par', _naShort(n) + ' par. ' + par, lab, '', _naOn('naOpenPar', n.id, par)));
        n.h.forEach(([lvl, h, p, y]) => { if (lvl >= 2) add('head', h, _naShort(n) + ' · p. ' + p, '', 'naOpenPdf(\'nach\',' + p + ',' + y + ')'); });
        n.def.forEach(([t, par]) => add('def', t, _naShort(n) + ' par. ' + par, 'definition', _naOn('naOpenPar', n.id, par)));
        n.sw.forEach(([pid, lab, laws]) => add('sw', lab, _naShort(n) + ' par. ' + pid + (laws ? ' · ' + laws : ''), 'suisse', _naOn('naOpenPar', n.id, pid)));
    });
    d.gl.forEach(g => add('gl', g[0], '🇬🇧 ' + g[1] + ' · 🇩🇪 ' + g[2] + (g[3].length ? ' · ' + g[3].join(', ') : ''), '', 'naOpenPdf(\'nach\',' + g[4] + ',0)', g[3]));
    d.corr.forEach(g => add('gl', g[0], '🇬🇧 ' + g[1] + ' · 🇩🇪 ' + g[2] + ' · correspondance', '', 'naOpenPdf(\'nach\',' + g[3] + ',0)'));
    d.msa.sec.forEach(s => { if (s[0]) add('msa', s[0] + ' ' + s[2], 'MSA · ' + _naPageTxt('msa', s[3]) + (s[5] != null ? ' · Nm ' + s[5] : ''), (d.msa.chap[s[0]] || ''), _naOn('naOpenSec', s[0])); });
    d.msa.tab.forEach(([n, t, pp, sec]) => add('msa', 'Tableau ' + n + ' — ' + t, 'MSA · p. ' + pp + (sec ? ' · ' + sec : ''), 'tableau', _naOn('NAAtelier.openTable', n)));
    d.msa.idx.forEach(e => {
        add('idx', e[0], 'Index du MSA · p. ' + e[1].join(', '), e[2].map(s => s[0]).join(' '), e[1].length ? 'naOpenPdf(\'msa\',' + (e[1][0] + _naOff()) + ',0)' : '', { pages: e[1] });
        e[2].forEach(s => add('idx', e[0] + ' › ' + s[0], 'Index du MSA · p. ' + s[1].join(', '), '', s[1].length ? 'naOpenPdf(\'msa\',' + (s[1][0] + _naOff()) + ',0)' : '', { pages: s[1] }));
    });
    NA.searchIdx = out;
    return out;
}
const NA_GROUPS = { direct: '⚡ Accès direct', norm: '📘 Normes', par: '📌 Paragraphes à connaître', sw: '🇨🇭 Ajouts suisses', def: '📖 Définitions', gl: '🌍 Glossaire FR · EN · DE', head: '🧱 Titres dans les normes', msa: '📗 MSA — sections et tableaux', idx: '🔤 Index du MSA', text: '📄 Dans le texte de tes PDF' };

// Accès direct : numéros de norme / paragraphe, Nm, page
function _naDirect(qRaw) {
    const d = NA.data, out = [];
    const q = qRaw.trim().toLowerCase().replace(/§/g, ' ');
    let m = q.match(/^(isa|nas|isqm|ps|na)?(?:-?ch)?\s*(\d{1,3})(?:\s*(?:[.\/:,]|par\.?)?\s*((?:ann\d+\.)?a?\d+(?:-\d+)?))?$/i);
    if (m) {
        const pre = (m[1] || '').toLowerCase(), num = m[2], par = (m[3] || '').toUpperCase().replace(/^ANN/, 'Ann');
        let cands = [];
        if (pre === 'isqm' || ((num === '1' || num === '2') && !pre)) cands = [d.byId['isqm' + num]];
        else if (pre === 'nas' || pre === 'ps') cands = [d.byId['nas' + num]];
        else if (pre === 'isa') cands = [d.byId['isa' + num]];
        else cands = [d.byId['isa' + num], d.byId['nas' + num]];
        cands.filter(Boolean).forEach(n => {
            if (par) {
                const hit = n.pm[par] || n.pm[par.replace(/^A/, 'A')];
                if (hit) out.push({ t: _naShort(n) + ' par. ' + par, sub: 'NA-CH · PDF p. ' + hit[1] + ' — ouvrir au paragraphe', act: _naOn('naOpenPar', n.id, par) });
                else out.push({ t: _naShort(n) + ' : paragraphe ' + par + ' introuvable', sub: 'La norme compte ' + n.par.length + ' paragraphes (p. ' + n.p + '–' + n.e + ')', act: _naOn('naShowNorm', n.id) });
            } else {
                out.push({ t: _naShort(n) + ' — ' + n.t, sub: 'Fiche de la norme · NA-CH p. ' + n.p + '–' + n.e, act: _naOn('naShowNorm', n.id) });
                out.push({ t: 'Ouvrir ' + _naShort(n) + ' dans le PDF', sub: 'p. ' + n.p, act: 'naOpenPdf(\'nach\',' + n.p + ',0)' });
            }
        });
    }
    m = q.match(/^(?:nm\s*)?(i{1,3}|iv|v)?\s*(?:nm)?\s*(\d{1,4})$/i);
    if (m && (/nm/.test(q) || m[1])) {
        const part = m[1] ? m[1].toUpperCase() : null, nm = +m[2];
        Object.keys(d.msa.nm).forEach(pt => {
            if (part && pt !== part) return;
            const hit = d.msa.nm[pt].find(x => x[0] === nm);
            if (hit) out.push({ t: 'MSA partie ' + pt + ', Nm ' + nm, sub: _naPageTxt('msa', hit[1]) + ' · ' + _naWhere('msa', hit[1]), act: 'naOpenPdf(\'msa\',' + hit[1] + ',' + hit[2] + ')' });
        });
    }
    m = q.match(/^(?:p\.?|page)\s*(\d{1,4})$/);
    if (m) {
        const p = +m[1];
        if (p >= 1 && p <= d.meta.nach.pages) out.push({ t: 'NA-CH · PDF p. ' + p, sub: _naWhere('nach', p), act: 'naOpenPdf(\'nach\',' + p + ',0)' });
        const pdfP = p + _naOff();
        if (p > 0 && pdfP <= d.meta.msa.pages) out.push({ t: 'MSA page imprimée ' + p, sub: 'PDF p. ' + pdfP + ' · ' + _naWhere('msa', pdfP), act: 'naOpenPdf(\'msa\',' + pdfP + ',0)' });
    }
    return out;
}

async function _naLiteralSearch() {
    const el = document.getElementById('naRes');
    if (!el) return;
    const raw = NA.q || '';
    const q = _naN(raw).trim();
    if (q.length < 2 && !/^\d$/.test(q)) {
        el.innerHTML = _naSearchHelp();
        return;
    }
    const groups = {};
    const direct = _naDirect(raw);
    if (direct.length) groups.direct = direct;
    const toks = q.split(/\s+/).filter(Boolean);
    for (const e of _naBuildIdx()) {
        if (!toks.every(t => e.x.includes(t))) continue;
        const tn = _naN(e.t);
        const score = (tn.startsWith(q) ? 3 : 0) + (tn.includes(q) ? 2 : 0) + (toks.every(t => tn.includes(t)) ? 1 : 0);
        (groups[e.g] = groups[e.g] || []).push(Object.assign({ score }, e));
    }
    Object.keys(groups).forEach(g => { if (g !== 'direct') groups[g].sort((a, b) => b.score - a.score); });
    // texte intégral (PDF indexés)
    const textHits = await _naTextSearch(toks);
    if (textHits.length) groups.text = textHits;
    if (NA.q !== raw) return; // une frappe plus récente a eu lieu
    const order = ['direct', 'norm', 'par', 'sw', 'def', 'gl', 'msa', 'idx', 'head', 'text'];
    const html = order.filter(g => groups[g] && groups[g].length).map(g => {
        const all = groups[g], lim = g === 'text' ? 30 : 8;
        const row = (e) => `<button class="na-hit" onclick="${e.act || ''}"><span class="na-hit-t">${_naEsc(e.t)}</span><span class="na-hit-s">${e.snip ? e.snip : _naEsc(e.sub || '')}</span></button>`;
        return `<section class="na-hits"><h3>${NA_GROUPS[g]} <small>${all.length}</small></h3>${all.slice(0, lim).map(row).join('')}
          ${all.length > lim ? `<details class="na-more"><summary>Voir les ${all.length - lim} autres</summary>${all.slice(lim, 120).map(row).join('')}</details>` : ''}</section>`;
    }).join('');
    el.innerHTML = html || '<div class="na-empty">Rien trouvé. Essaie un autre mot, un numéro de norme (« 505 ») ou un terme anglais.</div>';
}
function _naSearchHelp() {
    const ex = [['320 A8', 'seuil : bases de calcul'], ['240.27', 'présomption de fraude'], ['nas 700 45-1', 'ajout suisse du rapport'], ['nm 1195', 'Nm du MSA'], ['surendettement', 'mot'], ['key audit matters', 'anglais'], ['p 507', 'une page']];
    return `<div class="na-examples">${ex.map(([q, l]) => `<button class="na-ex" onclick="${_naOn('naSearchSet', q)}"><b>${_naEsc(q)}</b><span>${_naEsc(l)}</span></button>`).join('')}</div>`;
}
function naSearchSet(q) { return NAMoteur.ask(q); }

async function _naTextSearch(toks) {
    const out = [];
    for (const doc of ['nach', 'msa']) {
        if (!NA.files[doc] || !NA.files[doc].indexed) continue;
        if (!NA.text[doc]) { try { NA.text[doc] = await _naGet('text', doc); } catch (e) { NA.text[doc] = null; } }
        const pages = NA.text[doc];
        if (!pages) continue;
        if (!NA.textN[doc]) NA.textN[doc] = pages.map(_naN);
        const N = NA.textN[doc];
        for (let i = 0; i < N.length && out.length < 150; i++) {
            const s = N[i];
            if (!toks.every(t => s.includes(t))) continue;
            const at = s.indexOf(toks[0]);
            const raw = pages[i];
            const a = Math.max(0, at - 70), b = Math.min(raw.length, at + toks[0].length + 90);
            const snip = (a > 0 ? '…' : '') + _naEsc(raw.slice(a, at)) + '<mark>' + _naEsc(raw.slice(at, at + toks[0].length)) + '</mark>' + _naEsc(raw.slice(at + toks[0].length, b)) + (b < raw.length ? '…' : '');
            out.push({ t: NA_DOCS[doc].label + ' ' + _naPageTxt(doc, i + 1) + ' · ' + _naWhere(doc, i + 1), snip: snip.replace(/\n/g, ' '), act: 'naOpenPdf(\'' + doc + '\',' + (i + 1) + ',0)' });
        }
    }
    return out;
}

// ══ 🎯 S'ENTRAÎNER ═══════════════════════════════════════════════════
function _naSrs() { try { return JSON.parse(localStorage.getItem('swisscpa_na_srs') || '{}') || {}; } catch (e) { return {}; } }
function _naSrsSave(s) { try { localStorage.setItem('swisscpa_na_srs', JSON.stringify(s)); } catch (e) {} }
function _naToday() { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
const NA_IV = [0, 1, 3, 7, 16, 35, 70];
function _naSrsRate(key, ok, kind) {
    const s = _naSrs();
    const r = s[key] || { b: 0, d: 0, ok: 0, ko: 0 };
    if (ok) { r.b = Math.min(r.b + 1, NA_IV.length - 1); r.ok++; } else { r.b = 0; r.ko++; }
    r.d = _naToday() + (ok ? NA_IV[r.b] : 0);
    s[key] = r;
    _naSrsSave(s);
    try { if (window.swisscpaDaily) window.swisscpaDaily.log(kind || 'q', 1); } catch (e) {}
}
const NA_MIX = ['scen', 'scen', 'par', 'sw', 'def', 'msa', 'num', 'tit'];
const NA_MODES = [
    { id: 'mix', ic: '🎯', t: 'Mix examen', d: 'Un peu de tout : situations, paragraphes, ajouts suisses, définitions, MSA, numéros.', kinds: NA_MIX },
    { id: 'scen', ic: '🧭', t: 'Où trouves-tu… ?', d: 'Une situation d’audit → la bonne norme ; une fois trouvée, le bon paragraphe.', kinds: ['scen', 'par'] },
    { id: 'nums', ic: '🔢', t: 'Numéros ↔ titres', d: 'Le numéro de chaque norme, son titre, et où elle commence dans le PDF.', kinds: ['num', 'tit', 'page'] },
    { id: 'sw', ic: '🇨🇭', t: 'Ajouts suisses', d: 'Les paragraphes « -1, -2… » propres au droit suisse : dans quelle norme ?', kinds: ['sw'] },
    { id: 'def', ic: '📖', t: 'Définitions', d: 'Quelle norme définit ce terme ?', kinds: ['def'] },
    { id: 'msa', ic: '📗', t: 'Chapitres du MSA', d: 'Dans quel chapitre du Manuel suisse d’audit trouver la réponse ?', kinds: ['msa'] },
    { id: 'lang', ic: '🌍', t: 'Vocabulaire anglais', d: 'Les termes du glossaire en anglais (avec l’allemand en prime).', kinds: ['lang'] },
    { id: 'chrono', ic: '⏱️', t: 'Chrono examen', d: '20 questions mélangées, 40 secondes chacune, correction à la fin.', kinds: NA_MIX, chrono: true, n: 20 },
];
function _naItemNorm(x) {
    const d = NA.data;
    switch (x.kind) {
        case 'scen': case 'par': case 'msa': return d.scen[x.i][1] || '';
        case 'num': case 'tit': case 'page': return x.id;
        case 'sw': return x.id;
        case 'def': return (d.byCode[d.gl[x.i][3][0]] || {}).id || '';
        default: return '';
    }
}
function _naPool(kind) {
    const d = NA.data;
    const srs = _naSrs();
    const out = [];
    switch (kind) {
        case 'scen': d.scen.forEach((s, i) => out.push({ k: 's:' + i, kind, i })); break;
        case 'par': d.scen.forEach((s, i) => {
            if (!s[1] || !s[2]) return;
            const n = d.byId[s[1]];
            const first = s[2].split(/–|,/)[0].trim();
            if (!n.pm[first]) return;
            const r = srs['s:' + i];
            if (r && r.b >= 1) out.push({ k: 'sp:' + i, kind, i });
        }); break;
        case 'num': case 'tit': d.norms.forEach(n => { if (n.num) out.push({ k: kind[0] + ':' + n.id, kind, id: n.id }); }); break;
        case 'page': d.norms.forEach(n => out.push({ k: 'p:' + n.id, kind, id: n.id })); break;
        case 'sw': d.norms.forEach(n => n.sw.forEach(w => out.push({ k: 'w:' + n.id + ':' + w[0], kind, id: n.id, pid: w[0] }))); break;
        case 'def': d.gl.forEach((g, i) => { if (g[3].length && g[3].every(c => d.byCode[c])) out.push({ k: 'g:' + _naN(g[0]) + ':' + g[3][0], kind, i }); }); break;
        case 'msa': d.scen.forEach((s, i) => { if (s[3] && d.secBy[s[3]]) out.push({ k: 'm:' + i, kind, i }); }); break;
        case 'lang': d.gl.forEach((g, i) => out.push({ k: 'e:' + _naN(g[0]), kind, i })); break;
    }
    return out;
}
function _naModeStats(mode) {
    const srs = _naSrs(), today = _naToday();
    let tot = 0, known = 0, due = 0;
    const seen = new Set();
    for (const k of new Set(mode.kinds)) for (const x of _naPool(k)) {
        if (seen.has(x.k)) continue;
        seen.add(x.k); tot++;
        const r = srs[x.k];
        if (r && r.b >= 2) known++;
        if (r && r.d <= today) due++;
    }
    return { tot, known, due };
}
function _naTrainHtml() {
    const T = NA.train;
    if (T && T.done) return _naTrainSummaryHtml();
    if (T) return _naQuestionHtml();
    const d = NA.data;
    const cfg = NA.trainCfg;
    return `
    <div class="na-tip">🎯 Le but : <b>savoir où chercher</b> le jour de l'examen. Chaque bonne réponse espace la question (1, 3, 7, 16 jours…) ; une erreur la fait revenir. Après chaque réponse, un bouton ouvre le PDF au bon paragraphe.</div>
    <div class="na-cfg">
      <label>Nombre de questions <select onchange="naCfg('n',this.value)">${[10, 20, 40].map(n => `<option ${+cfg.n === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label>Bloc <select onchange="naCfg('bloc',this.value)"><option value="">Tous les blocs</option>${d.blocs.slice(0, 9).map((b, i) => `<option value="${i}" ${String(cfg.bloc) === String(i) ? 'selected' : ''}>${_naEsc(b.t)}</option>`).join('')}</select></label>
    </div>
    <button class="na-qcm-cta" onclick="naQcm()"><span class="na-mode-ic">🎓</span><span><b>QCM d'examen NA-CH &amp; MSA</b><br><span class="na-mode-d">Près de 300 questions de fond (seuils, rapport du contrôle ordinaire, art. 725 ss, SCI, emploi du bénéfice…), chacune avec le renvoi au paragraphe et le bouton 📍 vers ton PDF. Tout se joue dans l'onglet ❓ QCM de cette page ; ta progression est commune avec l'onglet QCM.</span></span><span class="na-qcm-go">▶ 20 questions</span></button>
    <div class="na-modes">${NA_MODES.map(m => {
        const st = _naModeStats(m);
        const pct = st.tot ? Math.round(st.known * 100 / st.tot) : 0;
        return `<button class="na-mode" onclick="${_naOn('naTrainStart', m.id)}">
          <span class="na-mode-ic">${m.ic}</span>
          <span class="na-mode-t">${_naEsc(m.t)}</span>
          <span class="na-mode-d">${_naEsc(m.d)}</span>
          <span class="na-mode-bar"><i style="width:${pct}%"></i></span>
          <span class="na-mode-s">${st.known}/${st.tot} acquises${st.due ? ` · <b>${st.due} à revoir</b>` : ''}</span>
        </button>`;
    }).join('')}</div>`;
}
function naCfg(k, v) { NA.trainCfg[k] = k === 'n' ? +v : v; _naSavePrefs(); }
// QCM d'examen (data/qcm_normes.json, intégrés au catalogue de l'onglet QCM) : une norme, ou toute
// la banque NA-CH & MSA (20 questions : à revoir → ratées → nouvelles, 3 par norme au plus).
function naQcm(id) {
    if (typeof naqStartFor === 'function') { naqStartFor(id || null); return; }
    if (typeof qcmFocusStart !== 'function') return;
    if (id) qcmFocusStart({ lessonId: 'na_' + id, n: 20 });
    else qcmFocusStart({ prefix: 'na_', n: 20 });
}
function naTrainNorm(id) {
    NA.view = 'train';
    document.querySelectorAll('#naRoot .na-tab').forEach(b => { const on = b.id === 'naTab_train'; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    _naAlignTab();
    naTrainStart('mix', { norm: id });
}
function naTrainStart(modeId, opts) {
    const d = NA.data;
    const mode = NA_MODES.find(m => m.id === modeId) || NA_MODES[0];
    const n = mode.n || NA.trainCfg.n || 10;
    const bloc = NA.trainCfg.bloc;
    const onlyNorm = opts && opts.norm;
    let pool = [];
    const seen = new Set();
    for (const k of new Set(mode.kinds.concat(onlyNorm ? ['num', 'tit', 'sw', 'def', 'scen', 'par'] : []))) for (const x of _naPool(k)) if (!seen.has(x.k)) { seen.add(x.k); pool.push(x); }
    if (onlyNorm) pool = pool.filter(x => _naItemNorm(x) === onlyNorm);
    else if (bloc !== '' && bloc != null) pool = pool.filter(x => { const id = _naItemNorm(x); return !id || (d.byId[id] && d.byId[id].b === +bloc); });
    if (opts && opts.keys) pool = opts.keys.slice();
    const srs = _naSrs(), today = _naToday();
    const due = [], fresh = [], rest = [];
    for (const x of _naShuffle(pool)) { const r = srs[x.k]; if (!r) fresh.push(x); else if (r.d <= today) due.push(x); else rest.push(x); }
    due.sort((a, b) => srs[a.k].d - srs[b.k].d);
    // Mélange des types : on garde l'ordre de priorité mais on alterne les types
    let ordered = due.concat(fresh, rest);
    if (mode.kinds.length > 1 && !(opts && opts.keys)) {
        const byK = {};
        ordered.forEach(x => (byK[x.kind] = byK[x.kind] || []).push(x));
        const seq = [];
        const ks = mode.kinds.slice();
        let guard = 0;
        while (seq.length < n && guard++ < n * 20) {
            const k = ks[guard % ks.length];
            if (byK[k] && byK[k].length) seq.push(byK[k].shift());
            if (!Object.values(byK).some(a => a.length)) break;
        }
        ordered = seq;
    }
    const qs = ordered.slice(0, n).map(x => { try { return _naMakeQ(x); } catch (e) { return null; } }).filter(Boolean);
    if (!qs.length) { _naToast('Pas encore de questions ici : réponds d’abord à quelques « Où trouves-tu… ? ».'); return; }
    if (NA.train && NA.train.timer) clearInterval(NA.train.timer);
    NA.train = { mode, qs, i: 0, chrono: !!mode.chrono, norm: onlyNorm || null };
    _naRenderBody();
    _naScrollTop();
    _naStartTimer();
}
function _naNormDistractors(n, k, pool) {
    const all = (pool || NA.data.norms).filter(m => m.id !== n.id);
    const same = _naShuffle(all.filter(m => m.b === n.b)), other = _naShuffle(all.filter(m => m.b !== n.b));
    const out = same.slice(0, 2);
    for (const m of other) { if (out.length >= k) break; out.push(m); }
    for (const m of same.slice(2)) { if (out.length >= k) break; out.push(m); }
    return out.slice(0, k);
}
function _naNormOpt(m, ok) { return { t: _naShort(m), sub: m.t, ok, id: m.id }; }
function _naAnsAct(t, js) { return { t, js }; }
function _naParAct(n, par) { const [p] = _naParLoc(n, par); return _naAnsAct('📘 ' + _naShort(n) + (par ? ' par. ' + par : '') + ' · p. ' + p, _naOn('naOpenPar', n.id, par)); }
function _naSecAct(num) { const s = NA.data.secBy[num]; return s ? _naAnsAct('📗 MSA ' + num + ' · ' + _naPageTxt('msa', s[3]), _naOn('naOpenSec', num)) : null; }
function _naChapOpts(num) {
    const d = NA.data;
    const right = _naSecChap(num);
    const rc = d.chapters.find(c => c[0] === right);
    if (!rc) return null;
    const others = _naShuffle(d.chapters.filter(c => c[0] !== right));
    const sameP = others.filter(c => c[0].split('.')[0] === right.split('.')[0]).slice(0, 2);
    const opts = sameP.concat(others.filter(c => !sameP.includes(c))).slice(0, 3).map(c => ({ t: c[0] + ' — ' + c[2], ok: false }));
    opts.push({ t: rc[0] + ' — ' + rc[2], ok: true });
    return _naShuffle(opts);
}
function _naMakeQ(x) {
    const d = NA.data;
    const base = { k: x.k, x };
    switch (x.kind) {
        case 'scen': {
            const s = d.scen[x.i];
            if (!s[1]) {
                const opts = _naChapOpts(s[3]);
                if (!opts) return null;
                const sec = d.secBy[s[3]];
                return Object.assign(base, { badge: '🧭 Où trouves-tu… ? (MSA)', q: s[0], ask: 'Dans quel chapitre du MSA ?', opts, ans: { html: `<b>MSA ${_naEsc(s[3])}</b> — ${_naEsc(sec[2])}<br>${_naMd(s[4])}`, acts: [_naSecAct(s[3])].filter(Boolean) } });
            }
            const n = d.byId[s[1]];
            const opts = _naNormDistractors(n, 3).map(m => _naNormOpt(m, false));
            opts.push(_naNormOpt(n, true));
            const acts = [_naParAct(n, s[2])];
            if (s[3]) { const a = _naSecAct(s[3]); if (a) acts.push(a); }
            return Object.assign(base, { badge: '🧭 Où trouves-tu… ?', q: s[0], ask: 'Quelle norme ?', opts: _naShuffle(opts), ans: { html: `<b>${_naEsc(_naShort(n))}${s[2] ? ' par. ' + _naEsc(s[2]) : ''}</b> — ${_naEsc(n.t)}<br>${_naMd(s[4])}`, acts } });
        }
        case 'par': {
            const s = d.scen[x.i];
            const n = d.byId[s[1]];
            const right = s[2].split(/–|,/)[0].trim();
            const ids = n.par.map(p => p[0]);
            const pos = ids.indexOf(right);
            const cand = new Set();
            n.keys.forEach(k => { const f = k[0].split(/–|,/)[0].trim(); if (n.pm[f]) cand.add(f); });
            d.scen.forEach(o => { if (o[1] === n.id && o[2]) { const f = o[2].split(/–|,/)[0].trim(); if (n.pm[f]) cand.add(f); } });
            for (let k = -6; k <= 6; k++) if (ids[pos + k]) cand.add(ids[pos + k]);
            cand.delete(right);
            const opts = _naShuffle([...cand]).slice(0, 3).map(p => ({ t: 'par. ' + p, ok: false }));
            opts.push({ t: 'par. ' + right, ok: true });
            return Object.assign(base, { badge: '📌 Le bon paragraphe', q: s[0], ask: `Dans ${_naShort(n)}, quel paragraphe ?`, opts: _naShuffle(opts), ans: { html: `<b>${_naEsc(_naShort(n))} par. ${_naEsc(s[2])}</b><br>${_naMd(s[4])}`, acts: [_naParAct(n, s[2])] } });
        }
        case 'num': {
            const n = d.byId[x.id];
            const opts = _naNormDistractors(n, 3, d.norms.filter(m => m.num)).map(m => ({ t: m.t, ok: false }));
            opts.push({ t: n.t, ok: true });
            return Object.assign(base, { badge: '🔢 Numéro → titre', q: `De quoi traite ${_naShort(n)} ?`, ask: '', opts: _naShuffle(opts), ans: { html: `<b>${_naEsc(_naShort(n))}</b> — ${_naEsc(n.t)}${n.ess ? '<br>' + _naMd(n.ess) : ''}`, acts: [_naAnsAct('📘 Fiche de la norme', _naOn('naShowNorm', n.id))] } });
        }
        case 'tit': {
            const n = d.byId[x.id];
            const opts = _naNormDistractors(n, 3, d.norms.filter(m => m.num)).map(m => _naNormOpt(m, false));
            opts.push(_naNormOpt(n, true));
            opts.forEach(o => { o.sub = ''; });
            return Object.assign(base, { badge: '🔢 Titre → numéro', q: `Quelle norme s’intitule « ${n.t} » ?`, ask: '', opts: _naShuffle(opts), ans: { html: `<b>${_naEsc(_naShort(n))}</b>${n.mn ? '<br>🧠 ' + _naMd(n.mn) : ''}`, acts: [_naAnsAct('📘 Fiche de la norme', _naOn('naShowNorm', n.id))] } });
        }
        case 'page': {
            const n = d.byId[x.id];
            const i = d.norms.indexOf(n);
            const near = _naShuffle(d.norms.filter((m, j) => j !== i && Math.abs(j - i) <= 6)).slice(0, 3);
            const opts = near.map(m => ({ t: 'p. ' + m.p, ok: false })).concat([{ t: 'p. ' + n.p, ok: true }]);
            opts.sort((a, b) => parseInt(a.t.slice(3)) - parseInt(b.t.slice(3)));
            const prev = d.norms[i - 1];
            return Object.assign(base, { badge: '📄 Se repérer dans le classeur', q: `${_naShort(n)} commence vers quelle page du PDF de la NA-CH ?`, ask: '', opts, ans: { html: `<b>p. ${n.p} à ${n.e}</b>${prev ? ' — juste après ' + _naEsc(_naShort(prev)) : ''}. Bloc : ${_naEsc(d.blocs[n.b].t)}.`, acts: [_naAnsAct('📖 Ouvrir à la p. ' + n.p, 'naOpenPdf(\'nach\',' + n.p + ',0)')] } });
        }
        case 'sw': {
            const n = d.byId[x.id];
            const w = n.sw.find(s => s[0] === x.pid);
            const withSw = d.norms.filter(m => m.sw.length);
            const opts = _naNormDistractors(n, 3, withSw).map(m => _naNormOpt(m, false));
            opts.push(_naNormOpt(n, true));
            return Object.assign(base, { badge: '🇨🇭 Ajout suisse', q: `« ${w[1]} »${w[2] ? ' (' + w[2] + ')' : ''}`, ask: 'Dans quelle norme se trouve cet ajout suisse ?', opts: _naShuffle(opts), ans: { html: `<b>${_naEsc(_naShort(n))} par. ${_naEsc(w[0])}</b> — ${_naEsc(n.t)}`, acts: [_naParAct(n, w[0])] } });
        }
        case 'def': {
            const g = d.gl[x.i];
            const codes = g[3];
            const n = d.byCode[codes[0]];
            const pool = d.norms.filter(m => m.num && !codes.includes(m.code));
            const opts = _naNormDistractors(n, 3, pool).map(m => _naNormOpt(m, false));
            opts.push(_naNormOpt(n, true));
            opts.forEach(o => { o.sub = ''; });
            const def = n.def.find(x2 => _naN(x2[0]) === _naN(g[0]));
            const acts = [def ? _naParAct(n, def[1]) : _naAnsAct('📖 Glossaire p. ' + g[4], 'naOpenPdf(\'nach\',' + g[4] + ',0)')];
            return Object.assign(base, { badge: '📖 Définition', q: `Quelle norme définit « ${g[0]} » ?`, ask: `🇬🇧 ${g[1]}`, opts: _naShuffle(opts), ans: { html: `<b>${codes.map(_naEsc).join(', ')}</b>${def ? ' — par. ' + _naEsc(def[1]) : ''}<br>🇬🇧 ${_naEsc(g[1])} · 🇩🇪 ${_naEsc(g[2])}`, acts } });
        }
        case 'msa': {
            const s = d.scen[x.i];
            const opts = _naChapOpts(s[3]);
            if (!opts) return null;
            const sec = d.secBy[s[3]];
            return Object.assign(base, { badge: '📗 MSA', q: s[0], ask: 'Dans quel chapitre du MSA ?', opts, ans: { html: `<b>MSA ${_naEsc(s[3])}</b> — ${_naEsc(sec[2])} (${_naPageTxt('msa', sec[3])})<br>${_naMd(s[4])}`, acts: [_naSecAct(s[3])].filter(Boolean) } });
        }
        case 'lang': {
            const g = d.gl[x.i];
            const others = _naShuffle(d.gl.filter(o => o[1] !== g[1])).slice(0, 3);
            const opts = others.map(o => ({ t: o[1], ok: false })).concat([{ t: g[1], ok: true }]);
            return Object.assign(base, { badge: '🌍 Anglais', q: `« ${g[0]} » en anglais ?`, ask: '', opts: _naShuffle(opts), ans: { html: `🇬🇧 <b>${_naEsc(g[1])}</b> · 🇩🇪 ${_naEsc(g[2])}${g[3].length ? '<br>Défini dans ' + g[3].map(_naEsc).join(', ') : ''}`, acts: [] } });
        }
    }
    return null;
}
function _naQuestionHtml() {
    const T = NA.train;
    const q = T.qs[T.i];
    const answered = q.pick != null;
    return `
    <div class="na-q">
      <div class="na-qtop"><button class="na-back" onclick="naTrainQuit()">✕ Arrêter</button><span>${T.i + 1} / ${T.qs.length}</span><span class="na-qbadge">${_naEsc(q.badge)}</span>${T.chrono ? `<span class="na-timer" id="naTimer">${T.left != null ? T.left : 40} s</span>` : ''}</div>
      <div class="na-qprog"><i style="width:${Math.round(T.i * 100 / T.qs.length)}%"></i></div>
      <p class="na-qtext">${_naMd(q.q)}</p>
      ${q.ask ? `<p class="na-qask">${_naEsc(q.ask)}</p>` : ''}
      <div class="na-opts">${q.opts.map((o, i) => {
        let cls = '';
        if (answered) { if (o.ok) cls = ' ok'; else if (i === q.pick) cls = ' ko'; else cls = ' dim'; }
        return `<button class="na-opt${cls}" ${answered ? 'disabled' : ''} onclick="naAnswer(${i})"><span class="na-opt-k">${i + 1}</span><span class="na-opt-t"><b>${_naEsc(o.t)}</b>${o.sub ? `<small>${_naEsc(o.sub)}</small>` : ''}</span></button>`;
      }).join('')}</div>
      <div id="naFb">${answered ? _naFeedbackHtml(q) : ''}</div>
    </div>`;
}
function _naFeedbackHtml(q) {
    return `<div class="na-fb ${q.res ? 'ok' : 'ko'}">
      <div class="na-fb-h">${q.res ? '✅ Exact' : (q.pick === -1 ? '⏱️ Temps écoulé' : '❌ Pas tout à fait')}</div>
      <div class="na-fb-b">${q.ans.html}</div>
      <div class="na-fb-a">${q.ans.acts.map(a => `<button class="na-btn sm" onclick="${a.js}">${_naEsc(a.t)}</button>`).join('')}
        <button class="na-btn primary" id="naNext" onclick="naNext()">${NA.train.i + 1 < NA.train.qs.length ? 'Suivant →' : 'Voir le bilan'}</button></div>
    </div>`;
}
function naAnswer(i) {
    const T = NA.train;
    if (!T) return;
    const q = T.qs[T.i];
    if (q.pick != null) return;
    q.pick = i;
    q.res = i >= 0 && !!q.opts[i].ok;
    _naSrsRate(q.k, q.res);
    if (T.chrono) { _naNextQ(); return; }
    const b = document.getElementById('naBody');
    if (b) b.innerHTML = _naQuestionHtml();
    const nx = document.getElementById('naNext');
    if (nx) { try { nx.focus({ preventScroll: true }); } catch (e) {} const fb = document.getElementById('naFb'); if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
}
function naNext() { _naNextQ(); }
function _naNextQ() {
    const T = NA.train;
    if (!T) return;
    T.i++;
    T.left = 40;
    if (T.i >= T.qs.length) { T.done = true; if (T.timer) { clearInterval(T.timer); T.timer = null; } }
    _naRenderBody();
    _naScrollTop();
    if (!T.done) _naStartTimer();
}
function _naStartTimer() {
    const T = NA.train;
    if (!T || !T.chrono || T.done) return;
    if (T.timer) clearInterval(T.timer);
    T.left = 40;
    T.timer = setInterval(() => {
        if (NA.train !== T || !document.getElementById('naTimer')) { clearInterval(T.timer); T.timer = null; return; }
        T.left--;
        const el = document.getElementById('naTimer');
        if (el) { el.textContent = T.left + ' s'; el.classList.toggle('hot', T.left <= 10); }
        if (T.left <= 0) { clearInterval(T.timer); T.timer = null; naAnswer(-1); }
    }, 1000);
}
function naTrainQuit() { if (NA.train && NA.train.timer) clearInterval(NA.train.timer); NA.train = null; _naRenderBody(); }
function _naTrainSummaryHtml() {
    const T = NA.train;
    const ok = T.qs.filter(q => q.res).length;
    const pct = Math.round(ok * 100 / T.qs.length);
    const wrong = T.qs.filter(q => !q.res);
    const msg = pct >= 90 ? 'Excellent — tu sais où chercher !' : pct >= 70 ? 'Bien : encore quelques repères à fixer.' : pct >= 50 ? 'Ça vient : refais les ratées.' : 'Normal au début : refais les ratées, puis reviens demain.';
    return `
    <div class="na-sum">
      <div class="na-sum-score"><b>${ok}/${T.qs.length}</b><span>${pct} %</span></div>
      <p class="na-sum-msg">${msg}</p>
      <div class="na-actions">
        ${wrong.length ? '<button class="na-btn primary" onclick="naTrainRetry()">🔁 Refaire les ratées</button>' : ''}
        <button class="na-btn" onclick="${_naOn('naTrainStart', T.mode.id)}">▶ Nouvelle série</button>
        <button class="na-btn" onclick="naTrainQuit()">← Tous les entraînements</button>
      </div>
      <div class="na-sum-list">${T.qs.map(q => `
        <div class="na-sum-row ${q.res ? 'ok' : 'ko'}">
          <div class="na-sum-q">${q.res ? '✅' : '❌'} ${_naMd(q.q.length > 180 ? q.q.slice(0, 177) + '…' : q.q)}</div>
          ${!q.res && q.pick >= 0 ? `<div class="na-sum-y">Ta réponse : ${_naEsc(q.opts[q.pick].t)}</div>` : ''}
          <div class="na-sum-a">${q.ans.html}</div>
          ${q.ans.acts.length ? `<div class="na-fb-a">${q.ans.acts.map(a => `<button class="na-btn sm" onclick="${a.js}">${_naEsc(a.t)}</button>`).join('')}</div>` : ''}
        </div>`).join('')}</div>
    </div>`;
}
function naTrainRetry() {
    const T = NA.train;
    const keys = T.qs.filter(q => !q.res).map(q => q.x);
    naTrainStart(T.mode.chrono ? 'mix' : T.mode.id, { keys });
}
document.addEventListener('keydown', (e) => {
    if (NA.v && NA.v.open) {
        if (e.key === 'Escape') { naCloseViewer(); e.preventDefault(); }
        return;
    }
    if (NA.view !== 'train' || !NA.train || NA.train.done || !document.getElementById('naRoot')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    const q = NA.train.qs[NA.train.i];
    if (q.pick == null && /^[1-4]$/.test(e.key) && q.opts[+e.key - 1]) { naAnswer(+e.key - 1); e.preventDefault(); }
    else if (q.pick != null && e.key === 'Enter' && !NA.train.chrono) { naNext(); e.preventDefault(); }
});

// ══ 🃏 PAR CŒUR ══════════════════════════════════════════════════════
const NA_DECKS = [
    { id: 'norms', ic: '📘', t: 'Numéro → contenu', d: 'Tu vois « ISA-CH 570 » : titre, idée clé, paragraphes à connaître ?' },
    { id: 'titles', ic: '🔁', t: 'Titre → numéro', d: 'Tu vois le titre : quel numéro ?' },
    { id: 'swiss', ic: '🇨🇭', t: 'Ajouts suisses', d: 'Un ajout suisse : quelle norme, quel paragraphe ?' },
    { id: 'mnemo', ic: '🧠', t: 'Moyens mnémotechniques', d: 'Les formules et listes à savoir réciter.' },
];
function _naDeckCards(kind) {
    const d = NA.data;
    const bloc = NA.trainCfg.bloc;
    const inB = (n) => bloc === '' || bloc == null || n.b === +bloc;
    const keyList = (n) => n.keys.length ? `<ul class="na-dk-keys">${n.keys.map(k => `<li><b>${_naEsc(k[0])}</b> ${_naMd(k[1])}</li>`).join('')}</ul>` : '';
    switch (kind) {
        case 'titles': return d.norms.filter(n => n.num && inB(n)).map(n => ({ k: 'ct:' + n.id, n, front: `<div class="na-dk-q">${_naEsc(n.t)}</div><div class="na-dk-hint">Quel numéro ?</div>`, back: `<div class="na-dk-big">${_naEsc(_naShort(n))}</div><p>${_naMd(n.ess)}</p>` }));
        case 'swiss': return d.norms.filter(inB).flatMap(n => n.sw.map(w => ({ k: 'cw:' + n.id + ':' + w[0], n, front: `<div class="na-dk-q">🇨🇭 ${_naMd(w[1])}</div>${w[2] ? `<div class="na-dk-hint">${_naEsc(w[2])}</div>` : ''}<div class="na-dk-hint">Quelle norme ? Quel paragraphe ?</div>`, back: `<div class="na-dk-big">${_naEsc(_naShort(n))} · par. ${_naEsc(w[0])}</div><p>${_naEsc(n.t)}</p>`, par: w[0] })));
        case 'mnemo': return d.norms.filter(n => n.mn && inB(n)).map(n => ({ k: 'cm:' + n.id, n, front: `<div class="na-dk-big">${_naEsc(_naShort(n))}</div><div class="na-dk-hint">${_naEsc(n.t)}<br>Ce qu'il faut savoir réciter ?</div>`, back: `<div class="na-mn">🧠 ${_naMd(n.mn)}</div>` }));
        default: return d.norms.filter(inB).map(n => ({ k: 'c:' + n.id, n, front: `<div class="na-dk-big">${_naEsc(_naShort(n))}</div><div class="na-dk-hint">Titre ? Idée clé ? Paragraphes à connaître ?</div>`, back: `<p class="na-dk-t"><b>${_naEsc(n.t)}</b></p><p>${_naMd(n.ess)}</p>${keyList(n)}${n.mn ? `<div class="na-mn">🧠 ${_naMd(n.mn)}</div>` : ''}` }));
    }
}
function naDeckStart(kind) {
    const srs = _naSrs(), today = _naToday();
    const cards = _naDeckCards(kind);
    const due = [], fresh = [], rest = [];
    for (const c of _naShuffle(cards)) { const r = srs[c.k]; if (!r) fresh.push(c); else if (r.d <= today) due.push(c); else rest.push(c); }
    const list = due.concat(fresh, rest).slice(0, 15);
    if (!list.length) { _naToast('Aucune carte pour ce choix.'); return; }
    NA.deck = { kind, cards: list, i: 0, flip: false, ok: 0, ko: 0 };
    _naRenderBody();
    _naScrollTop();
}
function _naDeckHtml() {
    const D = NA.deck;
    if (!D) {
        const srs = _naSrs(), today = _naToday();
        return `<div class="na-tip">🃏 Des cartes pour <b>apprendre par cœur</b> les normes : retourne la carte, puis dis honnêtement si tu savais. Les cartes sues reviennent de plus en plus tard. Le filtre « Bloc » de l'onglet S'entraîner s'applique ici aussi.</div>
        <div class="na-modes">${NA_DECKS.map(k => {
            const cards = _naDeckCards(k.id);
            const known = cards.filter(c => srs[c.k] && srs[c.k].b >= 2).length;
            const due = cards.filter(c => srs[c.k] && srs[c.k].d <= today).length;
            return `<button class="na-mode" onclick="${_naOn('naDeckStart', k.id)}"><span class="na-mode-ic">${k.ic}</span><span class="na-mode-t">${_naEsc(k.t)}</span><span class="na-mode-d">${_naEsc(k.d)}</span><span class="na-mode-bar"><i style="width:${cards.length ? Math.round(known * 100 / cards.length) : 0}%"></i></span><span class="na-mode-s">${known}/${cards.length} sues${due ? ` · <b>${due} à revoir</b>` : ''}</span></button>`;
        }).join('')}</div>`;
    }
    if (D.i >= D.cards.length) {
        return `<div class="na-sum"><div class="na-sum-score"><b>${D.ok}/${D.cards.length}</b><span>sues</span></div>
          <div class="na-actions"><button class="na-btn primary" onclick="${_naOn('naDeckStart', D.kind)}">▶ Encore 15 cartes</button><button class="na-btn" onclick="naDeckQuit()">← Tous les paquets</button></div></div>`;
    }
    const c = D.cards[D.i];
    const col = _naColor(c.n);
    return `
    <div class="na-dk-top"><button class="na-back" onclick="naDeckQuit()">✕ Arrêter</button><span>${D.i + 1} / ${D.cards.length}</span><span>✅ ${D.ok} · 🔁 ${D.ko}</span></div>
    <div class="na-dk ${D.flip ? 'flip' : ''}" style="--c:${col}" onclick="naDeckFlip()" role="button" tabindex="0" aria-label="Retourner la carte">
      <div class="na-dk-face">${D.flip ? c.back : c.front}</div>
      ${D.flip ? '' : '<div class="na-dk-tap">Touche pour retourner</div>'}
    </div>
    ${D.flip ? `<div class="na-dk-rate">
        <button class="na-btn ko" onclick="naDeckRate(false)">😕 À revoir</button>
        <button class="na-btn okb" onclick="naDeckRate(true)">🙂 Je savais</button>
      </div>
      <div class="na-fb-a center"><button class="na-btn sm" onclick="${_naOn('naOpenPar', c.n.id, c.par || '')}">📖 Voir dans le PDF</button><button class="na-btn sm" onclick="${_naOn('naShowNorm', c.n.id)}">📘 Fiche</button></div>` : ''}`;
}
function naDeckFlip() { if (!NA.deck) return; NA.deck.flip = !NA.deck.flip; _naRenderBody(); }
function naDeckRate(ok) {
    const D = NA.deck;
    if (!D) return;
    _naSrsRate(D.cards[D.i].k, ok, 'fc');
    if (ok) D.ok++; else D.ko++;
    D.i++; D.flip = false;
    _naRenderBody();
}
function naDeckQuit() { NA.deck = null; _naRenderBody(); }

// ══ 📑 ONGLETS ═══════════════════════════════════════════════════════
function _naTabsDone() { try { return JSON.parse(localStorage.getItem('swisscpa_na_tabs') || '{}') || {}; } catch (e) { return {}; } }
function naTabToggle(k) {
    const s = _naTabsDone();
    if (s[k]) delete s[k]; else s[k] = 1;
    try { localStorage.setItem('swisscpa_na_tabs', JSON.stringify(s)); } catch (e) {}
    const el = document.querySelector('[data-tabk="' + k + '"]');
    if (el) el.classList.toggle('done', !!s[k]);
    const cnt = document.getElementById('naTabsCount');
    if (cnt) cnt.textContent = Object.keys(s).length;
}
function _naTabsHtml() {
    const d = NA.data, T = d.tabs, done = _naTabsDone();
    const tot = T.nach.length + T.flags.length + T.msa.length;
    const row = (k, sw, lab, what, page, act) => `
      <div class="na-trow${done[k] ? ' done' : ''}" data-tabk="${_naEsc(k)}">
        <button class="na-tcheck" onclick="${_naOn('naTabToggle', k)}" aria-label="Onglet posé">✓</button>
        <span class="na-tsw" style="--c:${sw}">${_naEsc(lab)}</span>
        <span class="na-twhat">${what}</span>
        <button class="na-pg" onclick="${act}">${page}</button>
      </div>`;
    return `
    <div class="na-tip">📑 Un plan pour poser des <b>onglets</b> dans tes deux classeurs (ou des signets dans le PDF). Coche au fur et à mesure : <b><span id="naTabsCount">${Object.keys(done).length}</span>/${tot}</b> posés. ⚠️ Vérifie dans les directives d'examen ce qui est autorisé (onglets, surlignage, annotations).</div>
    <div class="na-actions"><button class="na-btn primary" onclick="naTabsPdf()">📄 PDF du plan d'onglets (à imprimer)</button></div>
    <section class="na-sec-card"><h3>1 · NA-CH : un onglet latéral par norme</h3>
      <p class="na-hint">Une <b>couleur par bloc</b> (celle de la carte). Dans chaque bloc, décale les onglets de haut en bas (position 1 à 6) pour qu'ils restent tous lisibles. Écris le numéro en grand.</p>
      <div class="na-tlist">${T.nach.map(t => {
        const n = d.byId[t.n];
        const c = d.blocs[t.b].c;
        return row('n:' + (t.n || 'gl'), c, t.l, `${n ? _naEsc(n.t) : 'Glossaire FR · EN · DE et tableau de correspondance'} <small>position ${t.pos}</small>`, 'p. ' + t.p, 'naOpenPdf(\'nach\',' + t.p + ',0)');
      }).join('')}</div>
    </section>
    <section class="na-sec-card"><h3>2 · NA-CH : petits drapeaux à l'intérieur des normes</h3>
      <p class="na-hint">Des marque-pages fins (sans couleur de bloc) sur les annexes et les paragraphes qu'on cherche le plus souvent.</p>
      <div class="na-tlist">${T.flags.map(f => {
        const n = d.byId[f.n];
        const k = 'f:' + f.n + ':' + (f.par || f.p);
        return row(k, '#94a3b8', _naTag(n), `${f.par ? '<b>par. ' + _naEsc(f.par) + '</b> — ' : ''}${_naEsc(f.what)}`, 'p. ' + f.p, f.par ? _naOn('naOpenPar', n.id, f.par) : 'naOpenPdf(\'nach\',' + f.p + ',0)');
      }).join('')}</div>
    </section>
    <section class="na-sec-card msa"><h3>3 · MSA : parties et chapitres clés</h3>
      <p class="na-hint">Les cinq parties en grand, puis les chapitres où l'on cherche le plus. Pages imprimées du livre.</p>
      <div class="na-tlist">${T.msa.map(t => row('m:' + (t.s || t.l), '#16a34a', t.l, `${t.s ? '<b>' + _naEsc(t.s) + '</b> — ' : ''}${_naEsc(t.why)}`, t.pp ? 'p. ' + t.pp : 'PDF p. ' + t.p, 'naOpenPdf(\'msa\',' + t.p + ',0)')).join('')}</div>
    </section>`;
}
async function naTabsPdf() {
    const d = NA.data, T = d.tabs;
    const tr = (cells) => '<tr>' + cells.map(c => '<td>' + c + '</td>').join('') + '</tr>';
    const html = `<h1>Plan d'onglets — NA-CH (09-2026) et MSA (2024)</h1>
    <p>Une couleur par bloc de normes ; positions 1 à 6 du haut vers le bas dans chaque bloc. Coche chaque onglet posé. Vérifie les directives d'examen (onglets, annotations autorisés).</p>
    <h2>1. NA-CH — un onglet par norme</h2>
    <table><thead><tr><th>✓</th><th>Couleur (bloc)</th><th>Inscription</th><th>Norme</th><th>Page PDF</th><th>Position</th></tr></thead><tbody>
    ${T.nach.map(t => { const n = d.byId[t.n]; const b = d.blocs[t.b]; return tr(['☐', `<span style="color:${b.c}">■</span> ${_naEsc(b.t)}`, '<b>' + _naEsc(t.l) + '</b>', n ? _naEsc(n.t) : 'Glossaire et correspondance', String(t.p), String(t.pos)]); }).join('')}
    </tbody></table>
    <h2>2. NA-CH — drapeaux internes</h2>
    <table><thead><tr><th>✓</th><th>Norme</th><th>Repère</th><th>Page PDF</th></tr></thead><tbody>
    ${T.flags.map(f => tr(['☐', _naEsc(_naShort(d.byId[f.n])), (f.par ? 'par. ' + _naEsc(f.par) + ' — ' : '') + _naEsc(f.what), String(f.p)])).join('')}
    </tbody></table>
    <h2>3. MSA — parties et chapitres</h2>
    <table><thead><tr><th>✓</th><th>Inscription</th><th>Section</th><th>Contenu</th><th>Page imprimée</th></tr></thead><tbody>
    ${T.msa.map(t => tr(['☐', '<b>' + _naEsc(t.l) + '</b>', _naEsc(t.s || '—'), _naEsc(t.why), t.pp ? String(t.pp) : 'PDF ' + t.p])).join('')}
    </tbody></table>`;
    if (window.swisscpaPdf && window.swisscpaPdf.make) {
        try { await window.swisscpaPdf.make({ title: "Plan d'onglets NA-CH et MSA", html, filename: 'plan-onglets-na-ch-msa' }); return; }
        catch (e) { _naToast('Export PDF impossible : ' + e.message); }
    }
    const w = window.open('', '_blank');
    if (w) { w.document.write('<meta charset="utf-8"><title>Plan d\'onglets</title><style>body{font-family:system-ui;padding:20px}table{border-collapse:collapse;width:100%;margin-bottom:18px}td,th{border:1px solid #ccc;padding:4px 6px;font-size:12px;text-align:left}</style>' + html); w.document.close(); w.print(); }
}

// ══ 📂 MES PDF (IndexedDB) ═══════════════════════════════════════════
function _naDb() {
    if (NA._db) return NA._db;
    NA._db = new Promise((res, rej) => {
        if (!window.indexedDB) { rej(new Error('stockage du navigateur indisponible')); return; }
        let r;
        try { r = indexedDB.open('swisscpa_pdfs', 1); } catch (e) { rej(e); return; }
        r.onupgradeneeded = () => { const db = r.result; ['files', 'text'].forEach(s => { if (!db.objectStoreNames.contains(s)) db.createObjectStore(s); }); };
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error || new Error('IndexedDB'));
        r.onblocked = () => rej(new Error('base bloquée (ferme les autres onglets de l’app)'));
    });
    NA._db.catch(() => { NA._db = null; });
    return NA._db;
}
async function _naIdb(store, mode, fn) {
    const db = await _naDb();
    return new Promise((res, rej) => {
        let tx, rq;
        try { tx = db.transaction(store, mode); rq = fn(tx.objectStore(store)); } catch (e) { rej(e); return; }
        tx.oncomplete = () => res(rq ? rq.result : undefined);
        tx.onerror = () => rej(tx.error || new Error('IndexedDB'));
        tx.onabort = () => rej(tx.error || new Error('écriture annulée (espace insuffisant ?)'));
    });
}
function _naGet(store, k) { return _naIdb(store, 'readonly', st => st.get(k)); }
function _naPut(store, k, v) { return _naIdb(store, 'readwrite', st => st.put(v, k)); }
function _naDel(store, k) { return _naIdb(store, 'readwrite', st => st.delete(k)); }
async function _naRefreshFiles() {
    for (const doc of ['nach', 'msa']) {
        try {
            const rec = await _naGet('files', doc);
            NA.files[doc] = rec && rec.blob ? { name: rec.name, size: rec.size, pages: rec.pages, added: rec.added, indexed: !!rec.indexed } : null;
        } catch (e) { NA.files[doc] = null; }
    }
    return NA.files;
}
function _naFmtSize(b) { return b > 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' Mo' : Math.round(b / 1024) + ' Ko'; }
function _naPdfViewHtml() {
    const f = NA.files;
    const card = (doc) => {
        const m = NA_DOCS[doc], x = f[doc];
        const ix = NA.indexing && NA.indexing.doc === doc ? NA.indexing : null;
        return `<div class="na-file${x ? ' ok' : ''}">
          <div class="na-file-ic">${m.ic}</div>
          <div class="na-file-b"><b>${_naEsc(m.long)}</b>
            ${x ? `<span>✓ Sur cet appareil : « ${_naEsc(x.name)} » · ${x.pages} pages · ${_naFmtSize(x.size)}${x.pages !== m.pages ? ` <b class="na-warn">⚠️ ${m.pages} pages attendues : les renvois peuvent être décalés</b>` : ''}</span>
                 <span>${x.indexed ? '🔎 Texte indexé : la recherche fouille tout le document.' : 'Texte non indexé (facultatif) : indexe-le pour chercher n’importe quel mot dedans.'}</span>`
               : `<span>Pas encore chargé. Attendu : ${m.pages} pages.</span>`}
            ${ix ? `<div class="na-prog"><i style="width:${Math.round(ix.i * 100 / ix.n)}%"></i></div><span>Indexation… ${ix.i}/${ix.n} pages</span>` : ''}
          </div>
          <div class="na-file-a">${x ? `<button class="na-btn primary sm" onclick="naOpenPdf('${doc}',1,0)">📖 Ouvrir</button>
              ${!x.indexed && !ix ? `<button class="na-btn sm" onclick="naIndexText('${doc}')">🔎 Indexer le texte</button>` : ''}
              <button class="na-btn sm" onclick="naRemovePdf('${doc}')">🗑️ Retirer</button>` : ''}</div>
        </div>`;
    };
    return `
    <div class="na-pdfbox">
      <h3>📂 Tes PDF, dans ton navigateur uniquement</h3>
      <p>Choisis tes deux fichiers <b>une seule fois</b> sur cet appareil (iPhone : « Choisir des fichiers » → Fichiers / iCloud Drive). Ils sont enregistrés dans le <b>stockage privé de ton navigateur</b> : rien n'est envoyé sur Internet ni publié sur le site. Ensuite, chaque renvoi de l'app (« ISA-CH 320 par. 10 ») ouvre le PDF à la bonne page, paragraphe surligné.</p>
      <label class="na-btn primary na-pick">📂 Choisir mes PDF (NA-CH et/ou MSA)<input type="file" accept="application/pdf,.pdf" multiple onchange="naPickFiles(this)"></label>
      <div id="naPdfMsg" class="na-pdfmsg" aria-live="polite"></div>
      ${card('nach')}${card('msa')}
      <p class="na-hint">💡 iPhone : ajoute l'app à l'écran d'accueil (Partager → « Sur l'écran d'accueil ») pour que Safari conserve les PDF durablement. Sur un autre appareil ou un autre navigateur, il faut les charger à nouveau.</p>
    </div>`;
}
function _naMsg(t) { const el = document.getElementById('naPdfMsg'); if (el) el.innerHTML = t; }
function _naDocOpts(buf) {
    return { data: buf, standardFontDataUrl: NA.libBase + 'standard_fonts/', isEvalSupported: false, useSystemFonts: true };
}
async function _naLib() {
    if (NA.lib) return NA.lib;
    const base = new URL('vendor/pdfjs/', document.baseURI).href;
    const lib = await import(base + 'pdf.min.mjs' + (NA_VER ? '?v=' + NA_VER : ''));
    lib.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.mjs' + (NA_VER ? '?v=' + NA_VER : '');
    NA.libBase = base;
    NA.lib = lib;
    return lib;
}
async function naPickFiles(input) {
    const files = Array.from((input && input.files) || []);
    if (input) input.value = '';
    if (!files.length) return;
    let lib;
    try { lib = await _naLib(); } catch (e) { _naMsg('❌ Le lecteur PDF n’a pas pu se charger (' + _naEsc(e.message) + ').'); return; }
    const done = [];
    for (const f of files) {
        _naMsg('⏳ Analyse de « ' + _naEsc(f.name) + ' »…');
        try {
            const buf = await f.arrayBuffer();
            const pdf = await lib.getDocument(_naDocOpts(buf)).promise;
            const n = pdf.numPages;
            let doc = n === NA_DOCS.nach.pages ? 'nach' : n === NA_DOCS.msa.pages ? 'msa' : null;
            if (!doc) {
                const guess = Math.abs(n - NA_DOCS.nach.pages) < Math.abs(n - NA_DOCS.msa.pages) ? 'nach' : 'msa';
                if (!window.confirm('« ' + f.name + ' » a ' + n + ' pages. La NA-CH 09-2026 en compte ' + NA_DOCS.nach.pages + ' et le MSA 2024 ' + NA_DOCS.msa.pages + ' : avec une autre édition, les renvois de page seront décalés.\n\nL’enregistrer quand même comme ' + NA_DOCS[guess].label + ' ?')) { try { pdf.destroy(); } catch (e) {} continue; }
                doc = guess;
            }
            _naMsg('⏳ Enregistrement de « ' + _naEsc(f.name) + ' » sur cet appareil…');
            const rec = { name: f.name, size: f.size, pages: n, added: Date.now(), indexed: false, blob: f };
            try { await _naPut('files', doc, rec); }
            catch (e1) { rec.blob = new Blob([await f.arrayBuffer()], { type: 'application/pdf' }); await _naPut('files', doc, rec); }
            try { await _naDel('text', doc); } catch (e) {}
            NA.text[doc] = null; NA.textN[doc] = null;
            if (NA.pdf[doc] && NA.pdf[doc] !== pdf) { try { NA.pdf[doc].destroy(); } catch (e) {} }
            NA.pdf[doc] = pdf; NA._pdfP[doc] = Promise.resolve(pdf);
            if (NA.v && NA.v.doc === doc) _naViewerDispose();
            NA.files[doc] = { name: f.name, size: f.size, pages: n, added: rec.added, indexed: false };
            done.push(NA_DOCS[doc].label);
        } catch (e) {
            _naMsg('❌ « ' + _naEsc(f.name) + ' » : ' + _naEsc(e && e.message || e));
            return;
        }
    }
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
    _naRenderStatus();
    if (NA.view === 'pdf') _naRenderBody();
    _naMsg(done.length ? '✅ ' + done.join(' et ') + ' enregistré' + (done.length > 1 ? 's' : '') + ' sur cet appareil. Tous les renvois s’ouvrent maintenant dans le lecteur.' : '');
}
async function naRemovePdf(doc) {
    if (!window.confirm('Retirer le PDF ' + NA_DOCS[doc].label + ' de cet appareil ?')) return;
    try { await _naDel('files', doc); await _naDel('text', doc); } catch (e) {}
    if (NA.v && NA.v.doc === doc) _naViewerDispose();
    if (NA.pdf[doc]) { try { NA.pdf[doc].destroy(); } catch (e) {} }
    NA.pdf[doc] = null; NA._pdfP[doc] = null; NA.files[doc] = null; NA.text[doc] = null; NA.textN[doc] = null;
    _naRenderStatus();
    _naRenderBody();
}
function _naPdf(doc) {
    if (NA._pdfP[doc]) return NA._pdfP[doc];
    NA._pdfP[doc] = (async () => {
        const rec = await _naGet('files', doc);
        if (!rec || !rec.blob) return null;
        const lib = await _naLib();
        const buf = rec.blob instanceof Blob ? await rec.blob.arrayBuffer() : rec.blob.slice(0);
        const pdf = await lib.getDocument(_naDocOpts(buf)).promise;
        NA.pdf[doc] = pdf;
        return pdf;
    })();
    NA._pdfP[doc].catch(() => { NA._pdfP[doc] = null; });
    return NA._pdfP[doc];
}
async function naIndexText(doc) {
    if (NA.indexing) return;
    let pdf;
    try { pdf = await _naPdf(doc); } catch (e) { _naToast('PDF illisible : ' + e.message); return; }
    if (!pdf) return;
    NA.indexing = { doc, i: 0, n: pdf.numPages };
    if (NA.view === 'pdf') _naRenderBody();
    const pages = [];
    try {
        for (let i = 1; i <= pdf.numPages; i++) {
            const pg = await pdf.getPage(i);
            const tc = await pg.getTextContent();
            let s = '';
            for (const it of tc.items) { s += it.str; s += it.hasEOL ? '\n' : ''; }
            pages.push(s.replace(/(\p{L})-\n(\p{Ll})/gu, '$1$2').replace(/[ \t]+/g, ' ').normalize('NFC'));
            pg.cleanup();
            if (i % 10 === 0 || i === pdf.numPages) {
                NA.indexing.i = i;
                const bar = document.querySelector('.na-prog i');
                if (bar) { bar.style.width = Math.round(i * 100 / pdf.numPages) + '%'; const sp = bar.parentElement.nextElementSibling; if (sp) sp.textContent = 'Indexation… ' + i + '/' + pdf.numPages + ' pages'; }
                await new Promise(r => setTimeout(r, 0));
            }
        }
        await _naPut('text', doc, pages);
        const rec = await _naGet('files', doc);
        if (rec) { rec.indexed = true; await _naPut('files', doc, rec); }
        NA.text[doc] = pages; NA.textN[doc] = null;
        if (NA.files[doc]) NA.files[doc].indexed = true;
        _naToast('🔎 ' + NA_DOCS[doc].label + ' indexé : la recherche fouille maintenant tout le texte.');
    } catch (e) {
        _naToast('Indexation interrompue : ' + (e && e.message || e));
    }
    NA.indexing = null;
    if (NA.view === 'pdf' || NA.view === 'chercher') _naRenderBody();
}

// ══ 📖 LECTEUR PDF INTÉGRÉ ═══════════════════════════════════════════
async function naOpenPar(id, par) {
    try { await _naLoad(); } catch (e) { return; }
    const n = NA.data.byId[id];
    if (!n) return;
    const [p, y] = _naParLoc(n, par);
    naOpenPdf('nach', p, y, _naShort(n) + (par ? ' par. ' + par : ''));
}
async function naOpenSec(num) {
    try { await _naLoad(); } catch (e) { return; }
    const s = NA.data.secBy[num];
    if (!s) return;
    naOpenPdf('msa', s[3], s[4], 'MSA ' + num);
}
function _naModal(html) {
    _naInjectStyles();
    let m = document.getElementById('naModal');
    if (!m) { m = document.createElement('div'); m.id = 'naModal'; m.className = 'na-modal'; document.body.appendChild(m); }
    m.innerHTML = `<div class="na-modal-c" role="dialog" aria-modal="true">${html}</div>`;
    m.onclick = (e) => { if (e.target === m) naCloseModal(); };
    m.classList.add('on');
}
function naCloseModal() { const m = document.getElementById('naModal'); if (m) m.classList.remove('on'); }
function naGoLoadPdfs() {
    naCloseModal();
    naCloseViewer();
    if (document.getElementById('naRoot')) naSetView('pdf');
    else { NA.pending = { view: 'pdf' }; navigate('normes'); }
}
async function naOpenPdf(doc, page, y, label) {
    try { await _naLoad(); } catch (e) { return; }
    if (NA.files[doc] === undefined) { try { await _naRefreshFiles(); } catch (e) {} }
    if (!NA.files[doc]) {
        const where = doc === 'nach' ? 'p. ' + page + ' · ' + _naWhere('nach', page) : _naPageTxt('msa', page) + ' (PDF p. ' + page + ') · ' + _naWhere('msa', page);
        _naModal(`<div class="na-modal-ic">${NA_DOCS[doc].ic}</div>
          <h3>Le PDF ${NA_DOCS[doc].label} n'est pas encore sur cet appareil</h3>
          <p>${label ? '<b>' + _naEsc(label) + '</b><br>' : ''}${_naEsc(where)}</p>
          <p class="na-hint">Charge-le une seule fois : il reste dans ton navigateur (rien n'est publié) et chaque renvoi s'ouvrira directement ici.</p>
          <button class="na-btn primary" onclick="naGoLoadPdfs()">📂 Charger mes PDF</button>
          <button class="na-btn" onclick="naCloseModal()">OK</button>`);
        return;
    }
    if (NA.v && NA.v.doc !== doc) _naViewerDispose();
    if (!NA.v) {
        const ok = await _naViewerCreate(doc);
        if (!ok) return;
    }
    _naViewerShow();
    if (NA.v && NA.v.scroll && NA.v.n && NA.v.scroll.clientWidth !== NA.v.lw) _naVLayout();
    _naViewerGo(page, y || 0, !!(y || label));
}
async function _naViewerCreate(doc) {
    _naInjectStyles();
    const el = document.createElement('div');
    el.id = 'naViewer';
    el.className = 'na-vw';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Lecteur PDF ' + NA_DOCS[doc].label);
    const d = NA.data;
    const opts = doc === 'nach'
        ? d.norms.map(n => `<option value="${n.p}">${_naEsc(_naShort(n))} — p. ${n.p}</option>`).join('') + '<option value="1077">Glossaire — p. 1077</option><option value="1100">Correspondance — p. 1100</option>'
        : d.msa.sec.filter(s => s[1] <= 2).map(s => `<option value="${s[3]}">${_naEsc(((s[0] ? s[0] + ' ' : '') + s[2]).slice(0, 70))} — ${_naPageTxt('msa', s[3])}</option>`).join('');
    el.innerHTML = `
      <div class="na-vbar">
        <button class="na-vbtn" onclick="naCloseViewer()" aria-label="Fermer le lecteur">✕</button>
        <div class="na-vinfo"><b>${NA_DOCS[doc].ic} ${NA_DOCS[doc].label}</b><span id="naVwhere">…</span></div>
        <div class="na-vnav">
          <button class="na-vbtn" onclick="naVStep(-1)" aria-label="Page précédente">‹</button>
          <label class="na-vpage"><span>${doc === 'msa' ? 'p.' : 'p.'}</span><input id="naVpage" inputmode="numeric" enterkeyhint="go" aria-label="${doc === 'msa' ? 'Page imprimée' : 'Page'}" onchange="naVPageInput(this.value)" onkeydown="if(event.key==='Enter'){this.blur();}"></label>
          <button class="na-vbtn" onclick="naVStep(1)" aria-label="Page suivante">›</button>
        </div>
        <select class="na-vgoto" onchange="naVGoto(this)" aria-label="Aller à"><option value="">Aller à…</option>${opts}</select>
        <div class="na-vzoom"><button class="na-vbtn" onclick="naVZoom(-1)" aria-label="Zoom arrière">−</button><button class="na-vbtn" onclick="naVZoom(1)" aria-label="Zoom avant">+</button></div>
      </div>
      <div class="na-vsub" id="naVsub"></div>
      <div class="na-vscroll" id="naVscroll"><div class="na-vpages" id="naVpages"><div class="na-vload">Ouverture du PDF…</div></div></div>`;
    document.body.appendChild(el);
    NA.v = { doc, el, open: true, zoom: 1, pages: new Map(), tops: [], hs: [], ws: [], n: 0, cur: 1, hl: null };
    _naViewerShow();
    let pdf = null;
    try { pdf = await _naPdf(doc); } catch (e) { el.querySelector('.na-vload').textContent = 'Impossible d’ouvrir le PDF : ' + (e && e.message || e); return false; }
    if (!pdf) { _naViewerDispose(); NA.files[doc] = null; naOpenPdf(doc, 1, 0); return false; }
    if (!NA.v || NA.v.el !== el) return false;
    NA.v.pdf = pdf;
    NA.v.n = pdf.numPages;
    const sc = el.querySelector('#naVscroll');
    NA.v.scroll = sc;
    NA.v.box = el.querySelector('#naVpages');
    sc.addEventListener('scroll', () => { if (!NA.v || NA.v.raf) return; NA.v.raf = requestAnimationFrame(() => { if (NA.v) { NA.v.raf = 0; _naVTick(); } }); }, { passive: true });
    _naVLayout();
    return true;
}
function _naViewerShow() {
    const v = NA.v;
    if (!v) return;
    v.el.classList.add('on');
    v.open = true;
    document.documentElement.classList.add('na-noscroll');
}
function naCloseViewer() {
    const v = NA.v;
    if (!v) return;
    v.el.classList.remove('on');
    v.open = false;
    document.documentElement.classList.remove('na-noscroll');
    // libère la mémoire des pages rendues (iPhone)
    v.pages.forEach((pe) => _naVDrop(pe));
    v.pages.clear();
    if (v.box) v.box.querySelectorAll('.na-vpg').forEach(e => e.remove());
}
function _naViewerDispose() {
    const v = NA.v;
    if (!v) return;
    naCloseViewer();
    v.el.remove();
    NA.v = null;
}
function _naVLayout() {
    const v = NA.v;
    if (!v || !v.scroll) return;
    const cw = v.scroll.clientWidth || window.innerWidth;
    v.lw = v.scroll.clientWidth;
    const baseW = Math.max(240, Math.min(cw - 12, 920)) * v.zoom;
    v.tops = []; v.hs = []; v.ws = [];
    let top = 8;
    for (let i = 1; i <= v.n; i++) {
        const [w, h] = _naSize(v.doc, i);
        const cssW = Math.round(baseW), cssH = Math.round(baseW * h / w);
        v.tops.push(top); v.hs.push(cssH); v.ws.push(cssW);
        top += cssH + 10;
    }
    v.box.style.height = top + 'px';
    v.box.style.width = Math.round(baseW) + 'px';
    const ld = v.box.querySelector('.na-vload');
    if (ld) ld.remove();
    v.pages.forEach(pe => _naVDrop(pe));
    v.pages.clear();
    v.box.querySelectorAll('.na-vpg').forEach(e => e.remove());
}
function _naVPageAt(y) {
    const t = NA.v.tops;
    let lo = 0, hi = t.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (t[mid] <= y) lo = mid; else hi = mid - 1; }
    return lo + 1;
}
function _naVTick() {
    const v = NA.v;
    if (!v || !v.open || !v.n) return;
    const st = v.scroll.scrollTop, H = v.scroll.clientHeight || 600;
    const a = Math.max(1, _naVPageAt(st - H * 0.6)), b = Math.min(v.n, _naVPageAt(st + H * 1.6));
    for (let p = a; p <= b; p++) if (!v.pages.has(p)) _naVMake(p);
    v.pages.forEach((pe, p) => { if (p < a - 1 || p > b + 1) { _naVDrop(pe); pe.el.remove(); v.pages.delete(p); } });
    const cur = _naVPageAt(st + Math.min(H * 0.35, 260));
    if (cur !== v.cur || !v.labelled) {
        v.cur = cur; v.labelled = true;
        const inp = document.getElementById('naVpage');
        if (inp && document.activeElement !== inp) inp.value = v.doc === 'msa' ? (_naPP(cur) || '') : cur;
        const w = document.getElementById('naVwhere');
        if (w) w.textContent = _naWhere(v.doc, cur);
        const sub = document.getElementById('naVsub');
        if (sub) sub.textContent = v.doc === 'msa' ? 'Page imprimée ' + (_naPP(cur) || '—') + ' · PDF ' + cur + ' / ' + v.n : 'Page ' + cur + ' / ' + v.n;
    }
}
function _naVMake(p) {
    const v = NA.v;
    const el = document.createElement('div');
    el.className = 'na-vpg';
    el.style.top = v.tops[p - 1] + 'px';
    el.style.height = v.hs[p - 1] + 'px';
    el.style.width = v.ws[p - 1] + 'px';
    el.innerHTML = `<span class="na-vpgn">${p}</span>`;
    v.box.appendChild(el);
    const pe = { el, p, task: null, canvas: null };
    v.pages.set(p, pe);
    if (v.hl && v.hl.p === p) _naVHighlight(pe);
    _naVRender(pe);
}
async function _naVRender(pe) {
    const v = NA.v;
    if (!v || !v.pdf) return;
    try {
        const page = await v.pdf.getPage(pe.p);
        if (!v.pages.has(pe.p) || v.pages.get(pe.p) !== pe) return;
        const vp1 = page.getViewport({ scale: 1 });
        const cssW = v.ws[pe.p - 1], cssH = v.hs[pe.p - 1];
        let ratio = Math.min(window.devicePixelRatio || 1, 2.5);
        const maxPx = 4.2e6;
        if (cssW * cssH * ratio * ratio > maxPx) ratio = Math.sqrt(maxPx / (cssW * cssH));
        const vp = page.getViewport({ scale: (cssW / vp1.width) * ratio });
        const c = document.createElement('canvas');
        c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
        c.className = 'na-vcanvas';
        pe.task = page.render({ canvasContext: c.getContext('2d', { alpha: false }), viewport: vp });
        await pe.task.promise;
        pe.task = null;
        if (!v.pages.has(pe.p) || v.pages.get(pe.p) !== pe) { c.width = c.height = 0; return; }
        pe.canvas = c;
        pe.el.insertBefore(c, pe.el.firstChild);
        pe.el.classList.add('done');
    } catch (e) {
        if (e && e.name === 'RenderingCancelledException') return;
        pe.el.classList.add('err');
    }
}
function _naVDrop(pe) {
    if (pe.task) { try { pe.task.cancel(); } catch (e) {} pe.task = null; }
    if (pe.canvas) { pe.canvas.width = 0; pe.canvas.height = 0; pe.canvas = null; }
}
function _naVHighlight(pe) {
    const v = NA.v;
    if (!v.hl) return;
    const [, h] = _naSize(v.doc, pe.p);
    const k = v.hs[pe.p - 1] / h;
    const hl = document.createElement('div');
    hl.className = 'na-vhl';
    hl.style.top = Math.max(0, (v.hl.y - 5) * k) + 'px';
    hl.style.height = Math.max(18, 30 * k) + 'px';
    pe.el.appendChild(hl);
}
function _naViewerGo(p, y, hl) {
    const v = NA.v;
    if (!v || !v.n) return;
    p = Math.max(1, Math.min(v.n, p | 0));
    v.pages.forEach(pe => { const o = pe.el.querySelector('.na-vhl'); if (o) o.remove(); });
    v.hl = hl && y ? { p, y } : null;
    const [, h] = _naSize(v.doc, p);
    const k = v.hs[p - 1] / h;
    const target = v.tops[p - 1] + (y ? Math.max(0, y * k - 70) : -4);
    v.scroll.scrollTop = Math.max(0, target);
    if (v.hl && v.pages.has(p)) _naVHighlight(v.pages.get(p));
    v.labelled = false;
    _naVTick();
}
function naVStep(dir) { const v = NA.v; if (v) _naViewerGo(v.cur + dir, 0, false); }
function naVPageInput(val) {
    const v = NA.v;
    if (!v) return;
    const n = parseInt(String(val).replace(/\D/g, ''), 10);
    if (!n) return;
    _naViewerGo(v.doc === 'msa' ? n + _naOff() : n, 0, false);
}
function naVGoto(sel) { const p = +sel.value; sel.value = ''; if (p) _naViewerGo(p, 0, false); }
function naVZoom(dir) {
    const v = NA.v;
    if (!v) return;
    const z = Math.max(0.6, Math.min(3, v.zoom * (dir > 0 ? 1.25 : 0.8)));
    if (z === v.zoom) return;
    const p = v.cur, off = (v.scroll.scrollTop - v.tops[p - 1]) / (v.hs[p - 1] || 1);
    const xr = v.scroll.scrollWidth > v.scroll.clientWidth ? (v.scroll.scrollLeft + v.scroll.clientWidth / 2) / v.scroll.scrollWidth : 0.5;
    v.zoom = z;
    _naVLayout();
    v.scroll.scrollTop = v.tops[p - 1] + off * v.hs[p - 1];
    v.scroll.scrollLeft = Math.max(0, xr * v.scroll.scrollWidth - v.scroll.clientWidth / 2);
    v.labelled = false;
    _naVTick();
}
window.addEventListener('resize', () => {
    const v = NA.v;
    if (!v || !v.open || !v.n) return;
    clearTimeout(v.rz);
    v.rz = setTimeout(() => {
        if (!NA.v) return;
        const p = v.cur, off = (v.scroll.scrollTop - v.tops[p - 1]) / (v.hs[p - 1] || 1);
        _naVLayout();
        v.scroll.scrollTop = v.tops[p - 1] + off * v.hs[p - 1];
        _naVTick();
    }, 180);
});

// ── Ouvertures depuis les autres pages ──────────────────────────────
function normesOpen(id) { NA.pending = { norm: id }; navigate('normes'); }
function normesOpenView(view, q) { NA.pending = { view, q }; navigate('normes'); }

// ══ Styles ═══════════════════════════════════════════════════════════
function _naInjectStyles() {
    if (document.getElementById('naStyles')) return;
    const s = document.createElement('style');
    s.id = 'naStyles';
    s.textContent = `
.na, .na-vw, .na-modal { --na-card:#1e293b; --na-card2:#162033; --na-bd:#334155; --na-tx:#e2e8f0; --na-mut:#94a3b8; --na-soft:#cbd5e1; --na-acc:#818cf8; --na-ok:#22c55e; --na-ko:#f87171; --na-ch:#f87171; --na-msa:#4ade80; }
body.light-mode .na, body.light-mode .na-vw, body.light-mode .na-modal { --na-card:#ffffff; --na-card2:#f8fafc; --na-bd:#e2e8f0; --na-tx:#0f172a; --na-mut:#64748b; --na-soft:#334155; --na-acc:#4f46e5; --na-ok:#16a34a; --na-ko:#dc2626; --na-ch:#dc2626; --na-msa:#15803d; }
.na { max-width:1180px; margin:0 auto; padding:4px 2px 70px; color:var(--na-tx); }
.na-loading,.na-empty { padding:40px 10px; text-align:center; color:var(--na-mut); }
.na-hero { position:relative; overflow:hidden; border-radius:22px; padding:24px 24px 18px; margin:6px 0 12px; border:1px solid var(--na-bd);
  background:radial-gradient(900px 260px at 0% 0%, rgba(79,70,229,.25), transparent 60%), radial-gradient(700px 240px at 100% 100%, rgba(220,38,38,.18), transparent 60%), var(--na-card); }
.na-kicker { font-size:12px; font-weight:800; letter-spacing:.06em; text-transform:uppercase; color:var(--na-acc); margin-bottom:4px; }
.na-title { font-size:28px; font-weight:850; letter-spacing:-.02em; margin:0 0 6px; color:var(--na-tx); }
.na-sub { margin:0 0 12px; color:var(--na-soft); font-size:14.5px; line-height:1.55; max-width:860px; }
.na-pdfstate { display:flex; flex-wrap:wrap; gap:6px; align-items:center; font-size:13px; color:var(--na-mut); }
.na-pill { padding:3px 9px; border-radius:999px; border:1px solid var(--na-bd); background:var(--na-card2); font-weight:700; color:var(--na-mut); }
.na-pill.ok { color:var(--na-ok); border-color:color-mix(in srgb, var(--na-ok) 45%, transparent); }
.na-tabs { display:flex; gap:6px; overflow-x:auto; padding:2px 2px 10px; scrollbar-width:none; }
.na-tabs::-webkit-scrollbar { display:none; }
.na-tab { flex:0 0 auto; padding:9px 14px; border-radius:12px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-soft); font-weight:700; font-size:14px; cursor:pointer; white-space:nowrap; }
.na-tab.on { background:var(--na-acc); border-color:var(--na-acc); color:#fff; }
.na-body { min-height:300px; }
.na-tip { padding:12px 14px; border-radius:14px; background:color-mix(in srgb, var(--na-acc) 10%, var(--na-card)); border:1px solid color-mix(in srgb, var(--na-acc) 30%, var(--na-bd)); color:var(--na-soft); font-size:13.5px; line-height:1.5; margin-bottom:12px; }
.na-hint { color:var(--na-mut); font-size:12.5px; line-height:1.5; margin:6px 0; }
.na-btn { display:inline-flex; align-items:center; gap:6px; padding:9px 14px; border-radius:11px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-tx); font-weight:700; font-size:14px; cursor:pointer; text-decoration:none; }
.na-btn:hover { border-color:var(--na-acc); }
.na-btn.primary { background:linear-gradient(135deg,#4f46e5,#7c3aed); border-color:transparent; color:#fff; }
.na-btn.sm { padding:6px 10px; font-size:12.5px; border-radius:9px; }
.na-btn.ko { border-color:color-mix(in srgb, var(--na-ko) 50%, transparent); color:var(--na-ko); }
.na-btn.okb { border-color:color-mix(in srgb, var(--na-ok) 50%, transparent); color:var(--na-ok); }
.na-actions { display:flex; flex-wrap:wrap; gap:8px; margin:10px 0 14px; }
.na-pg { flex:0 0 auto; padding:4px 9px; border-radius:8px; border:1px solid var(--na-bd); background:var(--na-card2); color:var(--na-soft); font-size:12px; font-weight:700; cursor:pointer; white-space:nowrap; }
.na-pg:hover { border-color:var(--na-acc); color:var(--na-acc); }
.na-chip { display:inline-block; margin:2px 4px 2px 0; padding:2px 8px; border-radius:999px; font-size:11.5px; font-weight:800; cursor:pointer; border:1px solid color-mix(in srgb, var(--c) 45%, transparent); background:color-mix(in srgb, var(--c) 14%, transparent); color:color-mix(in srgb, var(--c) 75%, var(--na-tx)); }
/* carte */
.na-bloc { margin:0 0 18px; }
.na-bloc-h { display:flex; align-items:flex-start; gap:10px; margin:0 0 8px; }
.na-bloc-dot { flex:0 0 12px; height:36px; border-radius:6px; background:var(--c); margin-top:2px; }
.na-bloc-txt { flex:1; min-width:0; }
.na-bloc-txt h2 { margin:0; font-size:16px; font-weight:800; color:var(--na-tx); }
.na-bloc-txt p { margin:2px 0 0; font-size:12.5px; color:var(--na-mut); line-height:1.45; }
.na-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(190px, 1fr)); gap:8px; }
.na-card { position:relative; display:flex; flex-direction:column; gap:4px; text-align:left; padding:10px 12px 10px 14px; border-radius:14px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-tx); cursor:pointer; overflow:hidden; transition:transform .12s, border-color .12s; }
.na-card::before { content:''; position:absolute; left:0; top:0; bottom:0; width:5px; background:var(--c); }
.na-card:hover { transform:translateY(-1px); border-color:var(--c); }
.na-card-tag { font-size:20px; font-weight:900; letter-spacing:-.01em; color:color-mix(in srgb, var(--c) 80%, var(--na-tx)); display:flex; align-items:center; gap:6px; }
.na-card-t { font-size:12.5px; line-height:1.35; color:var(--na-soft); display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
.na-card-m { font-size:11.5px; color:var(--na-mut); }
.na-dot { width:8px; height:8px; border-radius:50%; display:inline-block; }
.na-dot.ok { background:var(--na-ok); } .na-dot.mid { background:#f59e0b; } .na-dot.ko { background:var(--na-ko); }
/* fiche */
.na-norm { --c:#4f46e5; }
.na-back { background:none; border:0; color:var(--na-acc); font-weight:700; font-size:13.5px; cursor:pointer; padding:6px 0; }
.na-norm-h { display:flex; gap:14px; align-items:flex-start; padding:16px; border-radius:18px; border:1px solid color-mix(in srgb, var(--c) 40%, var(--na-bd)); background:linear-gradient(135deg, color-mix(in srgb, var(--c) 16%, var(--na-card)), var(--na-card)); }
.na-norm-tag { flex:0 0 auto; min-width:64px; padding:10px 12px; border-radius:14px; background:var(--c); color:#fff; font-size:22px; font-weight:900; text-align:center; }
.na-norm-ht { min-width:0; }
.na-norm-bloc { font-size:11.5px; font-weight:800; text-transform:uppercase; letter-spacing:.05em; color:color-mix(in srgb, var(--c) 75%, var(--na-tx)); }
.na-norm-ht h2 { margin:2px 0; font-size:21px; font-weight:850; color:var(--na-tx); }
.na-norm-ht h2 small { font-size:13px; color:var(--na-mut); font-weight:700; }
.na-norm-ht p { margin:0 0 6px; color:var(--na-soft); font-size:14px; line-height:1.45; }
.na-norm-meta { font-size:12.5px; color:var(--na-mut); }
.na-sec-card { margin:0 0 12px; padding:14px 16px; border-radius:16px; border:1px solid var(--na-bd); background:var(--na-card); }
.na-sec-card h3 { margin:0 0 8px; font-size:15px; font-weight:800; color:var(--na-tx); }
.na-sec-card.ch { border-color:color-mix(in srgb, var(--na-ch) 35%, var(--na-bd)); }
.na-sec-card.msa { border-color:color-mix(in srgb, var(--na-msa) 35%, var(--na-bd)); }
.na-ess { margin:0; font-size:14.5px; line-height:1.6; color:var(--na-soft); }
.na-mn { margin-top:10px; padding:10px 12px; border-radius:12px; background:color-mix(in srgb, #f59e0b 12%, transparent); border:1px solid color-mix(in srgb, #f59e0b 35%, transparent); font-size:13.5px; line-height:1.5; color:var(--na-tx); }
.na-refs { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:6px; }
.na-refs li { display:flex; gap:10px; align-items:flex-start; }
.na-ref { flex:0 0 auto; min-width:78px; display:flex; flex-direction:column; align-items:center; padding:5px 8px; border-radius:10px; border:1px solid color-mix(in srgb, var(--c) 40%, var(--na-bd)); background:color-mix(in srgb, var(--c) 9%, var(--na-card2)); color:var(--na-tx); cursor:pointer; }
.na-ref b { font-size:13.5px; } .na-ref span { font-size:10.5px; color:var(--na-mut); }
.na-ref.ch { border-color:color-mix(in srgb, var(--na-ch) 45%, var(--na-bd)); }
.na-ref.msa { border-color:color-mix(in srgb, var(--na-msa) 45%, var(--na-bd)); min-width:92px; }
.na-ref.gl { border-style:dashed; }
.na-ref.sm { display:inline-flex; min-width:0; padding:2px 7px; vertical-align:middle; }
.na-ref:hover { border-color:var(--na-acc); }
.na-ref-l { font-size:13.5px; line-height:1.45; color:var(--na-soft); padding-top:4px; }
.na-law { display:block; font-size:11.5px; color:var(--na-mut); margin-top:2px; }
.na-som { list-style:none; margin:0; padding:0; }
.na-som li { margin:1px 0; }
.na-som li.l1 { margin-top:8px; font-weight:800; }
.na-som li.l2 { padding-left:12px; } .na-som li.l3 { padding-left:26px; font-size:13px; } .na-som li.l4 { padding-left:40px; font-size:12.5px; font-style:italic; }
.na-som li span { color:var(--na-tx); font-size:13.5px; }
.na-somref { background:none; border:0; padding:3px 0; text-align:left; color:var(--na-soft); font-size:13.5px; cursor:pointer; line-height:1.4; font-weight:inherit; }
.na-somref em { font-style:normal; font-size:11.5px; color:var(--na-acc); font-weight:700; white-space:nowrap; }
.na-somref:hover { color:var(--na-acc); }
.na-more { margin-top:8px; }
.na-more summary { cursor:pointer; color:var(--na-acc); font-weight:700; font-size:13px; }
.na-scen { margin:0; padding-left:18px; color:var(--na-soft); font-size:13.5px; line-height:1.5; }
.na-scen li { margin:4px 0; }
.na-prevnext { display:flex; justify-content:space-between; gap:8px; margin-top:12px; }
/* glossaire */
.na-gl-h h2 { margin:6px 0 2px; font-size:20px; color:var(--na-tx); }
.na-gl-h p { margin:0 0 10px; color:var(--na-mut); font-size:13px; }
.na-gl { display:flex; flex-direction:column; gap:6px; }
.na-gl-row { display:grid; grid-template-columns:minmax(0,1.1fr) minmax(0,1.3fr) auto; gap:10px; align-items:center; padding:9px 12px; border-radius:12px; border:1px solid var(--na-bd); background:var(--na-card); }
.na-gl-fr b { color:var(--na-tx); font-size:13.5px; display:block; }
.na-gl-tr { display:flex; flex-direction:column; gap:2px; font-size:12.5px; color:var(--na-soft); }
/* recherche */
.na-search { display:flex; align-items:center; gap:8px; padding:10px 14px; border-radius:14px; border:1px solid var(--na-bd); background:var(--na-card); margin:0 0 8px; }
.na-search input { flex:1; min-width:0; border:0; outline:0; background:transparent; color:var(--na-tx); font-size:16px; }
.na-search.big { padding:13px 16px; } .na-search.sm { padding:8px 12px; }
.na-search:focus-within { border-color:var(--na-acc); }
.na-examples { display:grid; grid-template-columns:repeat(auto-fill, minmax(160px,1fr)); gap:8px; margin-top:8px; }
.na-ex { text-align:left; padding:10px 12px; border-radius:12px; border:1px dashed var(--na-bd); background:var(--na-card2); color:var(--na-tx); cursor:pointer; display:flex; flex-direction:column; gap:2px; }
.na-ex span { font-size:12px; color:var(--na-mut); }
.na-res { margin-top:10px; }
.na-hits { margin:0 0 14px; }
.na-hits h3 { margin:0 0 6px; font-size:13px; font-weight:800; color:var(--na-mut); text-transform:uppercase; letter-spacing:.04em; }
.na-hits h3 small { font-weight:700; color:var(--na-acc); }
.na-hit { display:flex; flex-direction:column; gap:2px; width:100%; text-align:left; padding:9px 12px; margin:0 0 5px; border-radius:11px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-tx); cursor:pointer; }
.na-hit:hover { border-color:var(--na-acc); }
.na-hit-t { font-weight:700; font-size:13.5px; }
.na-hit-s { font-size:12px; color:var(--na-mut); line-height:1.45; }
.na-hit-s mark { background:color-mix(in srgb, #f59e0b 40%, transparent); color:inherit; border-radius:3px; padding:0 1px; }
/* MSA */
.na-seg { display:flex; gap:6px; flex-wrap:wrap; margin:0 0 10px; }
.na-seg button { padding:7px 12px; border-radius:10px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-soft); font-weight:700; font-size:13px; cursor:pointer; }
.na-seg button.on { border-color:var(--na-msa); color:var(--na-msa); background:color-mix(in srgb, var(--na-msa) 10%, var(--na-card)); }
.na-part { margin:0 0 14px; padding:12px; border-radius:18px; border:1px solid var(--na-bd); background:var(--na-card); }
.na-part-h { display:flex; gap:12px; align-items:flex-start; margin-bottom:8px; }
.na-part-h h2 { margin:0; font-size:16px; color:var(--na-tx); }
.na-part-h p { margin:2px 0 0; font-size:12.5px; color:var(--na-mut); line-height:1.45; }
.na-part-h > div { flex:1; min-width:0; }
.na-part-n { flex:0 0 auto; min-width:42px; padding:8px; border-radius:12px; background:#16a34a; color:#fff; font-weight:900; text-align:center; }
.na-chap { border-top:1px solid var(--na-bd); }
.na-chap summary { display:flex; gap:10px; align-items:flex-start; padding:9px 2px; cursor:pointer; list-style:none; }
.na-chap summary::-webkit-details-marker, .na-mdet summary::-webkit-details-marker { display:none; }
.na-chap summary::before { content:'▸'; color:var(--na-msa); font-weight:900; margin-top:1px; }
.na-chap[open] summary::before { content:'▾'; }
.na-chap-num { flex:0 0 54px; font-weight:800; color:var(--na-msa); font-size:13px; }
.na-chap-t { flex:1; min-width:0; display:flex; flex-direction:column; font-size:13.5px; color:var(--na-tx); }
.na-chap-t small { color:var(--na-mut); font-size:12px; line-height:1.4; margin-top:2px; }
.na-chap-p { flex:0 0 auto; font-size:11.5px; color:var(--na-mut); white-space:nowrap; }
.na-chap-b { padding:0 0 10px 18px; }
.na-mlist { display:flex; flex-direction:column; }
.na-msec { display:flex; flex-wrap:wrap; align-items:center; gap:4px 8px; padding:5px 0; border-bottom:1px dashed color-mix(in srgb, var(--na-bd) 70%, transparent); }
.na-msec.l4 { padding-left:14px; } .na-msec.l5 { padding-left:28px; font-size:12.5px; }
.na-msec-main { flex:1 1 260px; min-width:0; display:flex; gap:8px; background:none; border:0; padding:2px 0; text-align:left; color:var(--na-tx); cursor:pointer; font-size:13.5px; line-height:1.4; }
.na-msec-main:hover .na-msec-t { color:var(--na-acc); text-decoration:underline; }
.na-msec-num { flex:0 0 auto; font-weight:800; color:var(--na-msa); font-size:12.5px; min-width:64px; }
.na-msec-meta { font-size:11.5px; color:var(--na-mut); white-space:nowrap; }
.na-mdet > summary { list-style:none; cursor:pointer; }
.na-mtog { flex:0 0 auto; width:22px; height:22px; display:inline-flex; align-items:center; justify-content:center; border-radius:6px; border:1px solid var(--na-bd); color:var(--na-msa); font-size:12px; transition:transform .15s; }
.na-mdet[open] > summary .na-mtog { transform:rotate(90deg); }
.na-msub { padding-left:10px; border-left:2px solid color-mix(in srgb, var(--na-msa) 30%, transparent); }
.na-letters { display:flex; flex-wrap:wrap; gap:4px; margin:4px 0 10px; }
.na-letters button { min-width:32px; padding:6px 8px; border-radius:8px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-soft); font-weight:800; cursor:pointer; }
.na-letters button.on { background:var(--na-msa); border-color:var(--na-msa); color:#fff; }
.na-idx { display:flex; flex-direction:column; gap:4px; }
.na-idx-e { padding:7px 10px; border-radius:10px; border:1px solid var(--na-bd); background:var(--na-card); font-size:13.5px; color:var(--na-tx); }
.na-idx-sub { margin-top:3px; padding-left:10px; font-size:12.5px; color:var(--na-soft); display:flex; flex-direction:column; gap:2px; }
.na-pp { margin:0 2px; padding:1px 7px; border-radius:7px; border:1px solid color-mix(in srgb, var(--na-msa) 45%, var(--na-bd)); background:color-mix(in srgb, var(--na-msa) 9%, transparent); color:var(--na-msa); font-weight:800; font-size:11.5px; cursor:pointer; }
/* entraînement */
.na-cfg { display:flex; flex-wrap:wrap; gap:10px 16px; margin:0 0 12px; font-size:13px; color:var(--na-mut); }
.na-cfg label { display:flex; align-items:center; gap:6px; }
.na-cfg select { padding:6px 8px; border-radius:9px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-tx); max-width:62vw; font-size:13px; }
.na-modes { display:grid; grid-template-columns:repeat(auto-fill, minmax(230px,1fr)); gap:10px; }
.na-mode { display:flex; flex-direction:column; gap:4px; text-align:left; padding:14px; border-radius:16px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-tx); cursor:pointer; }
.na-mode:hover { border-color:var(--na-acc); transform:translateY(-1px); }
.na-mode-ic { font-size:24px; }
.na-mode-t { font-weight:800; font-size:15px; }
.na-mode-d { font-size:12.5px; color:var(--na-mut); line-height:1.45; flex:1; }
.na-mode-bar { height:6px; border-radius:6px; background:var(--na-card2); border:1px solid var(--na-bd); overflow:hidden; margin-top:6px; }
.na-mode-bar i { display:block; height:100%; background:linear-gradient(90deg,#4f46e5,#22c55e); }
.na-mode-s { font-size:11.5px; color:var(--na-mut); }
.na-q { max-width:760px; margin:0 auto; }
.na-qtop { display:flex; align-items:center; gap:10px; flex-wrap:wrap; font-size:13px; color:var(--na-mut); }
.na-qbadge { padding:3px 9px; border-radius:999px; background:color-mix(in srgb, var(--na-acc) 14%, transparent); color:var(--na-acc); font-weight:800; font-size:12px; }
.na-timer { margin-left:auto; font-weight:900; font-size:15px; color:var(--na-tx); }
.na-timer.hot { color:var(--na-ko); }
.na-qprog { height:5px; border-radius:5px; background:var(--na-card2); margin:8px 0 12px; overflow:hidden; }
.na-qprog i { display:block; height:100%; background:var(--na-acc); }
.na-qtext { font-size:17px; line-height:1.55; font-weight:600; margin:0 0 6px; color:var(--na-tx); }
.na-qask { font-size:13.5px; color:var(--na-mut); margin:0 0 10px; font-weight:700; }
.na-opts { display:flex; flex-direction:column; gap:8px; }
.na-opt { display:flex; gap:10px; align-items:flex-start; text-align:left; padding:11px 12px; border-radius:13px; border:1.5px solid var(--na-bd); background:var(--na-card); color:var(--na-tx); cursor:pointer; font-size:14.5px; }
.na-opt:hover:not([disabled]) { border-color:var(--na-acc); }
.na-opt-k { flex:0 0 24px; height:24px; border-radius:7px; background:var(--na-card2); border:1px solid var(--na-bd); display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:800; color:var(--na-mut); }
.na-opt-t { display:flex; flex-direction:column; gap:2px; min-width:0; }
.na-opt-t small { font-size:12px; color:var(--na-mut); line-height:1.35; }
.na-opt.ok { border-color:var(--na-ok); background:color-mix(in srgb, var(--na-ok) 12%, var(--na-card)); }
.na-opt.ko { border-color:var(--na-ko); background:color-mix(in srgb, var(--na-ko) 12%, var(--na-card)); }
.na-opt.dim { opacity:.55; }
.na-opt[disabled] { cursor:default; }
.na-fb { margin-top:12px; padding:14px; border-radius:14px; border:1px solid var(--na-bd); background:var(--na-card); }
.na-fb.ok { border-color:color-mix(in srgb, var(--na-ok) 50%, var(--na-bd)); } .na-fb.ko { border-color:color-mix(in srgb, var(--na-ko) 50%, var(--na-bd)); }
.na-fb-h { font-weight:900; font-size:15px; margin-bottom:6px; }
.na-fb-b { font-size:14px; line-height:1.55; color:var(--na-soft); }
.na-fb-a { display:flex; flex-wrap:wrap; gap:6px; margin-top:10px; }
.na-fb-a.center { justify-content:center; }
.na-sum { max-width:780px; margin:0 auto; text-align:center; }
.na-sum-score { display:inline-flex; flex-direction:column; align-items:center; padding:18px 30px; border-radius:20px; background:var(--na-card); border:1px solid var(--na-bd); margin:10px 0; }
.na-sum-score b { font-size:36px; font-weight:900; color:var(--na-tx); } .na-sum-score span { color:var(--na-mut); font-weight:700; }
.na-sum-msg { color:var(--na-soft); font-size:15px; }
.na-sum .na-actions { justify-content:center; }
.na-sum-list { text-align:left; display:flex; flex-direction:column; gap:8px; margin-top:10px; }
.na-sum-row { padding:12px; border-radius:13px; border:1px solid var(--na-bd); background:var(--na-card); }
.na-sum-row.ko { border-color:color-mix(in srgb, var(--na-ko) 40%, var(--na-bd)); }
.na-sum-q { font-size:13.5px; color:var(--na-tx); line-height:1.5; }
.na-sum-y { font-size:12.5px; color:var(--na-ko); margin-top:4px; }
.na-sum-a { font-size:13px; color:var(--na-soft); margin-top:4px; line-height:1.5; }
/* par cœur */
.na-dk-top { display:flex; align-items:center; justify-content:space-between; gap:10px; font-size:13px; color:var(--na-mut); max-width:640px; margin:0 auto; }
.na-dk { max-width:640px; min-height:260px; margin:10px auto; padding:22px; border-radius:22px; border:2px solid color-mix(in srgb, var(--c) 50%, var(--na-bd)); background:linear-gradient(160deg, color-mix(in srgb, var(--c) 14%, var(--na-card)), var(--na-card)); cursor:pointer; display:flex; flex-direction:column; justify-content:center; text-align:center; color:var(--na-tx); }
.na-dk.flip { text-align:left; justify-content:flex-start; }
.na-dk-big { font-size:30px; font-weight:900; color:color-mix(in srgb, var(--c) 80%, var(--na-tx)); margin-bottom:8px; }
.na-dk.flip .na-dk-big { font-size:22px; }
.na-dk-q { font-size:19px; font-weight:700; line-height:1.45; }
.na-dk-hint { margin-top:10px; color:var(--na-mut); font-size:13px; }
.na-dk-tap { margin-top:16px; font-size:12px; color:var(--na-mut); }
.na-dk-face p { font-size:14.5px; line-height:1.55; color:var(--na-soft); margin:6px 0; }
.na-dk-keys { margin:8px 0 0; padding-left:18px; font-size:13.5px; line-height:1.5; color:var(--na-soft); }
.na-dk-rate { display:flex; justify-content:center; gap:10px; margin:10px 0; }
.na-dk-rate .na-btn { flex:1; max-width:220px; justify-content:center; padding:13px; font-size:15px; }
/* onglets */
.na-tlist { display:flex; flex-direction:column; gap:5px; }
.na-trow { display:flex; align-items:center; gap:10px; padding:7px 9px; border-radius:11px; border:1px solid var(--na-bd); background:var(--na-card2); }
.na-trow.done { opacity:.6; }
.na-trow.done .na-tcheck { background:var(--na-ok); border-color:var(--na-ok); color:#fff; }
.na-tcheck { flex:0 0 28px; height:28px; border-radius:8px; border:1.5px solid var(--na-bd); background:var(--na-card); color:transparent; font-weight:900; cursor:pointer; }
.na-tsw { flex:0 0 auto; min-width:62px; padding:5px 8px; border-radius:6px 0 0 6px; background:var(--c); color:#fff; font-weight:900; font-size:13px; text-align:center; }
.na-twhat { flex:1; min-width:0; font-size:13px; color:var(--na-soft); line-height:1.4; }
.na-twhat small { color:var(--na-mut); margin-left:4px; white-space:nowrap; }
/* mes PDF */
.na-pdfbox { max-width:820px; }
.na-pdfbox h3 { margin:0 0 6px; color:var(--na-tx); }
.na-pdfbox > p { color:var(--na-soft); font-size:14px; line-height:1.55; }
.na-pick { position:relative; overflow:hidden; margin:6px 0 10px; }
.na-pick input { position:absolute; inset:0; opacity:0; cursor:pointer; font-size:0; }
.na-pdfmsg { min-height:20px; font-size:13.5px; color:var(--na-soft); margin-bottom:8px; }
.na-file { display:flex; gap:12px; align-items:flex-start; flex-wrap:wrap; padding:14px; border-radius:16px; border:1px solid var(--na-bd); background:var(--na-card); margin:0 0 10px; }
.na-file.ok { border-color:color-mix(in srgb, var(--na-ok) 45%, var(--na-bd)); }
.na-file-ic { font-size:28px; }
.na-file-b { flex:1 1 260px; min-width:0; display:flex; flex-direction:column; gap:3px; font-size:13px; color:var(--na-mut); }
.na-file-b b { color:var(--na-tx); font-size:14.5px; }
.na-warn { color:#f59e0b !important; font-size:12.5px !important; }
.na-file-a { display:flex; flex-wrap:wrap; gap:6px; }
.na-prog { height:6px; border-radius:6px; background:var(--na-card2); overflow:hidden; margin-top:4px; }
.na-prog i { display:block; height:100%; background:var(--na-acc); transition:width .3s; }
.na-qcm-cta { display:flex; align-items:center; gap:12px; width:100%; text-align:left; margin:0 0 12px; padding:14px 16px; border-radius:16px; cursor:pointer; font:inherit; color:var(--na-tx);
  border:1px solid color-mix(in srgb, var(--na-acc) 45%, var(--na-bd)); background:linear-gradient(135deg, color-mix(in srgb, var(--na-acc) 14%, var(--na-card)), var(--na-card)); }
.na-qcm-cta:hover { border-color:var(--na-acc); }
.na-qcm-cta b { font-size:15px; }
.na-qcm-go { margin-left:auto; white-space:nowrap; font-weight:800; color:var(--na-acc); font-size:13px; }
@media (max-width:640px) { .na-qcm-cta { flex-wrap:wrap; } .na-qcm-go { margin-left:0; } }
/* lecteur */
html.na-noscroll, html.na-noscroll body { overflow:hidden; }
.na-vw { position:fixed; inset:0; z-index:4000; display:none; flex-direction:column; background:#525659; color:#e2e8f0; }
body.light-mode .na-vw { background:#d6dae0; }
.na-vw.on { display:flex; }
.na-vbar { display:flex; align-items:center; gap:6px; padding:6px 8px; padding-top:max(6px, env(safe-area-inset-top)); background:var(--na-card); border-bottom:1px solid var(--na-bd); color:var(--na-tx); flex-wrap:wrap; }
.na-vbtn { min-width:36px; height:36px; border-radius:10px; border:1px solid var(--na-bd); background:var(--na-card2); color:var(--na-tx); font-size:18px; font-weight:800; cursor:pointer; }
.na-vinfo { flex:1 1 140px; min-width:0; display:flex; flex-direction:column; line-height:1.2; }
.na-vinfo b { font-size:13.5px; }
.na-vinfo span { font-size:12px; color:var(--na-mut); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.na-vnav { display:flex; align-items:center; gap:4px; }
.na-vpage { display:flex; align-items:center; gap:3px; font-size:12px; color:var(--na-mut); }
.na-vpage input { width:54px; height:34px; border-radius:9px; border:1px solid var(--na-bd); background:var(--na-card2); color:var(--na-tx); text-align:center; font-size:16px; font-weight:700; }
.na-vgoto { max-width:180px; height:36px; border-radius:10px; border:1px solid var(--na-bd); background:var(--na-card2); color:var(--na-tx); font-size:13px; }
.na-vzoom { display:flex; gap:4px; }
.na-vsub { font-size:11.5px; color:var(--na-mut); background:var(--na-card); padding:2px 10px 4px; border-bottom:1px solid var(--na-bd); }
.na-vscroll { flex:1; overflow:auto; -webkit-overflow-scrolling:touch; overscroll-behavior:contain; }
.na-vpages { position:relative; margin:0 auto; }
.na-vload { padding:40px; text-align:center; color:#fff; }
.na-vpg { position:absolute; left:0; background:#fff; box-shadow:0 1px 6px rgba(0,0,0,.35); overflow:hidden; }
.na-vpgn { position:absolute; left:50%; top:40%; transform:translateX(-50%); color:#94a3b8; font-size:22px; font-weight:800; }
.na-vpg.done .na-vpgn { display:none; }
.na-vpg.err::after { content:'Page illisible'; position:absolute; inset:auto 0 50% 0; text-align:center; color:#dc2626; }
.na-vcanvas { position:absolute; inset:0; width:100%; height:100%; }
.na-vhl { position:absolute; left:0; right:0; background:rgba(250,204,21,.28); border-left:6px solid #f59e0b; animation:naPulse 1.6s ease-in-out 3; pointer-events:none; z-index:2; }
@keyframes naPulse { 0%,100% { background:rgba(250,204,21,.18); } 50% { background:rgba(250,204,21,.45); } }
@media (max-width:640px) {
  .na-vbar { gap:5px; padding:5px 6px; padding-top:max(5px, env(safe-area-inset-top)); }
  .na-vinfo { flex:1 1 110px; }
  .na-vnav { order:3; }
  .na-vgoto { order:4; flex:1 1 170px; min-width:0; max-width:none; }
  .na-vzoom { order:5; }
  .na-vbtn { min-width:34px; height:34px; }
}
/* modale + toast */
.na-modal { position:fixed; inset:0; z-index:4500; display:none; align-items:center; justify-content:center; padding:16px; background:rgba(2,6,23,.55); }
.na-modal.on { display:flex; }
.na-modal-c { width:min(420px,100%); border-radius:18px; padding:20px; text-align:center; background:var(--na-card); color:var(--na-tx); border:1px solid var(--na-bd); box-shadow:0 20px 60px rgba(0,0,0,.4); display:flex; flex-direction:column; gap:8px; }
.na-modal-c h3 { margin:0; font-size:17px; }
.na-modal-c p { margin:0; color:var(--na-soft); font-size:14px; line-height:1.5; }
.na-modal-c .na-btn { justify-content:center; }
.na-modal-ic { font-size:34px; }
.na-toast { position:fixed; left:50%; bottom:22px; transform:translate(-50%, 30px); opacity:0; z-index:4600; padding:10px 16px; border-radius:12px; background:#0f172a; color:#fff; font-size:14px; font-weight:600; box-shadow:0 8px 30px rgba(0,0,0,.35); transition:all .25s; pointer-events:none; max-width:90vw; text-align:center; }
.na-toast.on { opacity:1; transform:translate(-50%, 0); }
@media (max-width:768px) {
  .na-hero { padding:14px 14px 10px; border-radius:16px; margin-bottom:10px; }
  .na-kicker { display:none; }
  .na-title { font-size:19px; margin-bottom:6px; }
  .na-sub { display:none; }
  .na-grid { grid-template-columns:repeat(2, minmax(0,1fr)); }
  .na-card-tag { font-size:18px; }
  .na-norm-h { flex-direction:column; gap:8px; padding:14px; }
  .na-norm-ht h2 { font-size:18px; }
  .na-gl-row { grid-template-columns:1fr auto; }
  .na-gl-tr { grid-column:1 / -1; grid-row:2; }
  .na-ref { min-width:64px; }
  .na-qtext { font-size:16px; }
  .na-chap-num { flex-basis:44px; }
  .na-chap-p { display:none; }
  .na-msec-num { min-width:52px; }
}
`;
    document.head.appendChild(s);
}
