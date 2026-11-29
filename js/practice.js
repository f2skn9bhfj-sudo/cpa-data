// ══════════════════════════════════════════════════════════════
// 🧭 Séance sur mesure — page « S'entraîner → Séance sur mesure »
// 1. Sur quoi ? (domaine → module → thèmes précis)  2. Comment ? (QCM, examen
// chronométré, format EXPERTsuisse, vrai/faux, flashcards, cas pratiques)
// 3. Réglages (nombre, nouvelles / ratées / à revoir, difficulté) → lancement
// dans les moteurs existants (qcmFocusStart, sprint de la Révision active) ou
// lecteur de cas intégré. Préférences : localStorage swisscpa_practice.
// ══════════════════════════════════════════════════════════════
const PRACTICE_DOMAINS = [
    { id: 'compta', ic: '📒', t: 'Comptabilité & reporting', mods: ['M1', 'M3', 'M4', 'M11'] },
    { id: 'fisc',   ic: '💰', t: 'Fiscalité & TVA',          mods: ['M7', 'M8'] },
    { id: 'droit',  ic: '⚖️', t: 'Droit',                    mods: ['M6'] },
    { id: 'audit',  ic: '🔍', t: 'Audit & assurance',        mods: ['M2', 'M5', 'AUDIT', 'M10', 'M12', 'M14', 'M15', 'M16'] },
    { id: 'autres', ic: '💡', t: 'IT & pratique professionnelle', mods: ['M9', 'M13'] },
];
const PRACTICE_FORMATS = [
    { id: 'qcm',   ic: '❓', t: 'QCM',                 d: 'Correction et explication après chaque question' },
    { id: 'exam',  ic: '⏱️', t: 'Examen chronométré',  d: '1 min 30 par question, score à la fin' },
    { id: 'es',    ic: '🎓', t: 'Format EXPERTsuisse', d: 'Phrases à compléter, comme le jour J' },
    { id: 'vf',    ic: '✅', t: 'Vrai / Faux express', d: 'Les pièges, en rafale' },
    { id: 'cards', ic: '🃏', t: 'Flashcards',          d: 'Retourne la carte et note-toi' },
    { id: 'cas',   ic: '🧩', t: 'Cas pratiques',       d: 'Énoncé, à toi de jouer, puis la solution' },
];
const PRACTICE_COMPTA_TOPICS = Array.from({ length: 13 }, (_, i) => 'M1|M1-L' + (i + 9));
const PRACTICE_PRESETS = [
    { ic: '🧾', t: 'TVA',                   s: '20 QCM',          cfg: { mods: ['M8'], fmt: 'qcm', n: 20 } },
    { ic: '⚖️', t: 'Droit',                 s: '20 QCM',          cfg: { mods: ['M6'], fmt: 'qcm', n: 20 } },
    { ic: '💰', t: 'Fiscalité directe',     s: '20 QCM',          cfg: { mods: ['M7'], fmt: 'qcm', n: 20 } },
    { ic: '📒', t: 'Comptabilité générale', s: '15 QCM',          cfg: { mods: ['M1'], topics: PRACTICE_COMPTA_TOPICS, fmt: 'qcm', n: 15 } },
    { ic: '🌍', t: 'IFRS',                  s: '20 QCM',          cfg: { mods: ['M4', 'M11'], fmt: 'qcm', n: 20 } },
    { ic: '🧩', t: 'Cas TVA',               s: 'cas pratiques',   cfg: { mods: ['M8'], fmt: 'cas' } },
    { ic: '🧩', t: 'Cas de droit',          s: 'cas pratiques',   cfg: { mods: ['M6'], fmt: 'cas' } },
    { ic: '⏱️', t: 'TVA + droit',           s: 'examen de 30 min', cfg: { mods: ['M6', 'M8'], fmt: 'exam', n: 20 } },
];
const PRACTICE_STATUS = [
    { id: 'all',   t: 'Toutes' },
    { id: 'new',   t: '🆕 Jamais vues' },
    { id: 'wrong', t: '❌ Ratées' },
    { id: 'due',   t: '🔁 À revoir' },
    { id: 'weak',  t: '🎯 Points faibles' },
];
const PRACTICE_SOL = '⁣⁣';

const PR = {
    mods: new Set(), topics: new Set(), fmt: 'qcm', n: 20, status: 'all', diff: 'all', q: '',
    open: new Set(), data: null, cases: null, caseIdx: null, caseList: null,
};

function _prLoadPrefs() {
    try {
        const p = JSON.parse(localStorage.getItem('swisscpa_practice') || '{}') || {};
        if (Array.isArray(p.mods)) PR.mods = new Set(p.mods);
        if (Array.isArray(p.topics)) PR.topics = new Set(p.topics);
        if (p.fmt) PR.fmt = p.fmt;
        if (p.n) PR.n = p.n;
        if (p.status) PR.status = p.status;
        if (p.diff) PR.diff = p.diff;
    } catch (e) { /* préférences facultatives */ }
}
function _prSavePrefs() {
    try {
        localStorage.setItem('swisscpa_practice', JSON.stringify({
            mods: [...PR.mods], topics: [...PR.topics], fmt: PR.fmt, n: PR.n, status: PR.status, diff: PR.diff,
        }));
    } catch (e) {}
}
function _prLast() { try { return JSON.parse(localStorage.getItem('swisscpa_practice_last') || 'null'); } catch (e) { return null; } }
function _prCasesDone() { try { return JSON.parse(localStorage.getItem('swisscpa_practice_cases') || '{}') || {}; } catch (e) { return {}; } }

function _prEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function _prNorm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function _prShuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function _prColor(m) { return (typeof getModuleColor === 'function' ? getModuleColor(m) : '#64748b'); }
function _prIsEs(q) { return /\(Identifiez la (?:réponse|les réponses) correcte/.test((q && q.question) || ''); }

// ── Données ─────────────────────────────────────────────────────────
async function _prLoad() {
    if (PR.data) {
        // Le suivi change à chaque séance : on le relit.
        try { PR.data.tracking = await api('get_qcm_tracking_data') || PR.data.tracking; } catch (e) {}
        try { PR.data.cards = await api('get_flashcards') || PR.data.cards; } catch (e) {}
        return PR.data;
    }
    const [cat, cards, tracking, mods] = await Promise.all([
        api('get_qcm_catalog'), api('get_flashcards'), api('get_qcm_tracking_data'), api('get_modules').catch(() => []),
    ]);
    const qs = (cat && cat.questions) || [];
    const names = {};
    (mods || []).forEach(m => { names[m.code] = m.name; });
    names.AUDIT = names.AUDIT || 'Normes ISA (annuaire)';
    // Thèmes par module (code de norme ou de leçon du catalogue)
    const topics = {}, lessonTopic = {};
    qs.forEach(q => {
        const m = q.module, code = q.norm_code || '—';
        topics[m] = topics[m] || {};
        const t = topics[m][code] = topics[m][code] || { key: m + '|' + code, mod: m, code, titles: {}, n: 0 };
        t.n++;
        const ti = q.norm_title || q.lesson_title || '';
        if (ti) t.titles[ti] = (t.titles[ti] || 0) + 1;
        if (q.lesson_id) lessonTopic[q.lesson_id] = t.key;
    });
    Object.values(topics).forEach(byCode => Object.values(byCode).forEach(t => {
        const best = Object.entries(t.titles).sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)[0];
        t.title = best ? best[0] : t.code;
        delete t.titles;
    }));
    PR.data = { qs, cards: cards || [], tracking: tracking || { stats: {}, due_ids: [] }, names, topics, lessonTopic };
    return PR.data;
}

function _prCaseTitle(t) { return String(t || '').replace(/^\s*\d+\.\s*/, '').replace(/^(🧩|🧮)\s*/, '').trim(); }

// Cas pratiques : sections « 🧩 » des leçons et cas des fiches (marqueur de solution ou titre 🧩/🧮)
async function _prLoadCases() {
    if (PR.cases) return PR.cases;
    const u = await api('get_unified_modules');
    const out = [];
    const lt = (PR.data && PR.data.lessonTopic) || {};
    ((u && u.modules) || []).forEach(m => {
        (m.lessons_ifp || []).forEach(l => (l.content || []).forEach(s => {
            const body = s.body || '';
            if (!body.includes(PRACTICE_SOL) && !/🧩/.test(s.title || '')) return;
            out.push({ key: l.id + '#' + s.section_id, mod: m.code, topic: lt[l.id] || (m.code + '|' + (l.code || '')),
                title: _prCaseTitle(s.title), src: l.title || l.code, text: body, sol: body.includes(PRACTICE_SOL),
                go: { kind: 'lesson', mod: m.code, id: l.id, sid: s.section_id } });
        }));
        (m.norms || []).forEach(n => (n.sections || []).forEach(s => {
            const c = s.content || '';
            if (!c.includes(PRACTICE_SOL) && !/^(🧩|🧮)/.test(s.title || '')) return;
            const callouts = ['key_point', 'warning', 'tip', 'example', 'info'].filter(k => s[k]).map(k => ({ k, v: s[k] }));
            out.push({ key: n.id + '#' + s.section_id, mod: m.code, topic: m.code + '|' + n.code,
                title: _prCaseTitle(s.title), src: n.title || n.code, text: c, sol: c.includes(PRACTICE_SOL), callouts,
                go: { kind: 'norm', code: n.code, sid: s.section_id } });
        }));
    });
    PR.cases = out;
    return out;
}

// Thème d'une flashcard : leçon « M8L4 », norme « IAS 36 – … », leçon de fiscalité « … – L9 »
function _prCardTopic(c) {
    const d = PR.data, mod = c.module_code || '';
    const has = k => { const [m, code] = k.split('|'); return d.topics[m] && d.topics[m][code]; };
    const sub = c.subcategory || c.sub || '';
    let m = sub.match(/\bM(\d{1,2})L(\d{1,2})\b/);
    if (m) { const k = 'M' + m[1] + '|M' + m[1] + '-L' + m[2]; if (has(k)) return k; }
    m = sub.match(/^((?:IAS|IFRS|RPC|ISA) \d+)/);
    if (m) {
        const byCode = d.topics[mod] || {};
        const code = Object.keys(byCode).find(k => k === m[1] || k.startsWith(m[1] + ' '));
        if (code) return mod + '|' + code;
    }
    m = sub.match(/[–-]\s*L(\d{1,2})\s*$/);
    if (m && mod === 'M7') { const k = 'M7|CH 440' + String(m[1]).padStart(2, '0'); if (has(k)) return k; }
    if (/^Tests de dépréciation/.test(sub) && has('M4|Impairment')) return 'M4|Impairment';
    return null;
}

// ── Sélection ───────────────────────────────────────────────────────
function _prTopicsOf(mod) { return [...PR.topics].filter(k => k.startsWith(mod + '|')); }
function _prInScope(mod, topicKey) {
    if (PR.mods.size && !PR.mods.has(mod)) return false;
    const ts = _prTopicsOf(mod);
    if (!ts.length) return true;
    return !!topicKey && ts.includes(topicKey);
}
function _prDiffOf(q) { return q.difficulty || 'medium'; }
function _prCardDiff(c) { const d = (c.difficulty || '').toLowerCase(); return d === 'facile' ? 'easy' : d === 'moyen' ? 'medium' : d ? 'hard' : 'medium'; }

function _prQcmPool(fmt) {
    const d = PR.data, st = d.tracking.stats || {}, due = new Set(d.tracking.due_ids || []);
    return d.qs.filter(q => {
        if (!_prInScope(q.module, q.module + '|' + (q.norm_code || '—'))) return false;
        if (fmt === 'es' && !_prIsEs(q)) return false;
        if (fmt === 'vf' && q.type !== 'vrai_faux') return false;
        if (PR.diff !== 'all' && _prDiffOf(q) !== PR.diff) return false;
        const s = st[q.id];
        if (PR.status === 'new') return !s || !s.attempts;
        if (PR.status === 'wrong') return !!s && s.last_was_correct === false;
        if (PR.status === 'due') return due.has(q.id);
        if (PR.status === 'weak') return !!s && s.attempts >= 2 && (s.accuracy || 0) < 60;
        return true;
    });
}
function _prCardPool() {
    const now = Date.now();
    return PR.data.cards.filter(c => {
        const mod = c.module_code || '';
        if (PR.mods.size && !PR.mods.has(mod)) return false;
        const ts = _prTopicsOf(mod);
        if (ts.length) { if (c._t === undefined) c._t = _prCardTopic(c); if (!ts.includes(c._t)) return false; }
        if (PR.diff !== 'all' && _prCardDiff(c) !== PR.diff) return false;
        const seen = (c.review_count || 0) > 0;
        if (PR.status === 'new') return !seen;
        if (PR.status === 'wrong') return (c.wrong_count || 0) > 0;
        if (PR.status === 'due') return seen && c.next_review && new Date(c.next_review).getTime() <= now;
        if (PR.status === 'weak') return (c.wrong_count || 0) >= 2;
        return true;
    });
}
function _prCasePool() {
    if (!PR.cases) return null;
    return PR.cases.filter(c => _prInScope(c.mod, c.topic));
}
function _prCount(fmt) {
    if (!PR.data) return 0;
    if (fmt === 'cards') return _prCardPool().length;
    if (fmt === 'cas') { const p = _prCasePool(); return p ? p.length : null; }
    return _prQcmPool(fmt).length;
}

// ── Rendu ───────────────────────────────────────────────────────────
async function renderPractice(container) {
    _prInjectStyles();
    _prLoadPrefs();
    PR.caseIdx = null;
    container.innerHTML = '<div class="pr"><div class="pr-loading">Préparation de tes séances…</div></div>';
    try { await _prLoad(); }
    catch (e) { container.innerHTML = '<div class="pr"><div class="pr-loading">Chargement impossible (' + _prEsc(e.message || e) + ').</div></div>'; return; }
    // Thèmes sélectionnés : on ouvre les modules concernés
    PR.mods.forEach(m => PR.open.add(m));
    container.innerHTML = `<div class="pr" id="prRoot">
        <header class="pr-hero">
          <div>
            <div class="pr-kicker">🎯 S'entraîner</div>
            <h1 class="pr-title">Séance sur mesure</h1>
            <p class="pr-sub">Choisis <b>sur quoi</b> tu veux travailler — un domaine, un module ou un thème précis —, puis <b>le format</b> et <b>le nombre</b>. La série se lance avec tes questions à revoir et tes erreurs en priorité.</p>
          </div>
          <div class="pr-hero-actions" id="prHeroActions"></div>
        </header>
        <section class="pr-block">
          <h2 class="pr-h"><span>⚡</span> Raccourcis</h2>
          <div class="pr-presets">${PRACTICE_PRESETS.map((p, i) => `<button class="pr-preset" onclick="prPreset(${i})"><span class="pr-preset-ic">${p.ic}</span><b>${_prEsc(p.t)}</b><small>${_prEsc(p.s)}</small></button>`).join('')}</div>
        </section>
        <section class="pr-block">
          <h2 class="pr-h"><span class="pr-step">1</span> Sur quoi ?</h2>
          <div class="pr-find"><span aria-hidden="true">🔎</span><input id="prFind" type="search" placeholder="Chercher un thème : « bail », « IFRS 16 », « impôt anticipé », « immobilier »…" value="${_prEsc(PR.q)}" oninput="prFind(this.value)" autocomplete="off"></div>
          <div id="prSubject"></div>
        </section>
        <section class="pr-block">
          <h2 class="pr-h"><span class="pr-step">2</span> Comment ?</h2>
          <div class="pr-formats" id="prFormats"></div>
        </section>
        <section class="pr-block" id="prSettingsBlock">
          <h2 class="pr-h"><span class="pr-step">3</span> Réglages</h2>
          <div id="prSettings"></div>
        </section>
        <div class="pr-launch" id="prLaunch"></div>
        <section class="pr-case" id="prCase" hidden></section>
    </div>`;
    _prRenderAll();
    if (PR.fmt === 'cas') _prLoadCases().then(() => _prRenderAll()).catch(() => {});
    else setTimeout(() => _prLoadCases().then(() => { if (document.getElementById('prRoot')) _prRenderFormats(); }).catch(() => {}), 400);
}

function _prRenderAll() { _prRenderHero(); _prRenderSubject(); _prRenderFormats(); _prRenderSettings(); _prRenderLaunch(); }

function _prRenderHero() {
    const el = document.getElementById('prHeroActions');
    if (!el) return;
    const last = _prLast();
    el.innerHTML = last ? `<button class="pr-btn" onclick="prReplay()">↩ Rejouer ma dernière séance<small>${_prEsc(last.label || '')}</small></button>` : '';
}

function _prModCounts(m) {
    const d = PR.data;
    const nq = d.qs.filter(q => q.module === m).length;
    const nc = d.cards.filter(c => c.module_code === m).length;
    const ncas = PR.cases ? PR.cases.filter(c => c.mod === m).length : null;
    return { nq, nc, ncas };
}

function _prRenderSubject() {
    const el = document.getElementById('prSubject');
    if (!el) return;
    const d = PR.data;
    const q = _prNorm(PR.q.trim());
    if (q) {
        // Recherche : thèmes de tous les modules
        const toks = q.split(/\s+/).filter(Boolean);
        const hits = [];
        Object.values(d.topics).forEach(byCode => Object.values(byCode).forEach(t => {
            const hay = _prNorm(t.code + ' ' + t.title + ' ' + t.mod + ' ' + (d.names[t.mod] || ''));
            if (toks.every(k => hay.includes(k))) hits.push(t);
        }));
        hits.sort((a, b) => a.mod.localeCompare(b.mod, 'fr', { numeric: true }) || a.code.localeCompare(b.code, 'fr', { numeric: true }));
        el.innerHTML = hits.length
            ? `<div class="pr-hint">${hits.length} thème${hits.length > 1 ? 's' : ''} trouvé${hits.length > 1 ? 's' : ''} — touche pour l'ajouter à ta séance.</div><div class="pr-topics">${hits.slice(0, 60).map(t => _prTopicChip(t, true)).join('')}</div>`
            : `<div class="pr-empty">Aucun thème ne correspond. Essaie « TVA », « bail », « goodwill », « LP »…</div>`;
        return;
    }
    const sel = PR.mods.size;
    el.innerHTML = `<div class="pr-scope">${sel ? `<b>${sel}</b> module${sel > 1 ? 's' : ''} choisi${sel > 1 ? 's' : ''}${PR.topics.size ? ` · <b>${PR.topics.size}</b> thème${PR.topics.size > 1 ? 's' : ''} précis` : ''} <button class="pr-link" onclick="prClear()">Tout effacer</button>` : `Rien de choisi = <b>tout le programme</b>. Touche un module, puis affine avec ses thèmes.`}</div>
    ${PRACTICE_DOMAINS.map(dm => {
        const allOn = dm.mods.every(m => PR.mods.has(m));
        return `<div class="pr-domain">
          <div class="pr-domain-h"><span>${dm.ic} ${_prEsc(dm.t)}</span><button class="pr-link" onclick="prToggleDomain('${dm.id}')">${allOn ? 'Retirer' : 'Tout le domaine'}</button></div>
          <div class="pr-mods">${dm.mods.filter(m => d.topics[m]).map(m => {
            const on = PR.mods.has(m), k = _prModCounts(m), nt = _prTopicsOf(m).length;
            return `<button class="pr-mod${on ? ' on' : ''}" style="--c:${_prColor(m)}" onclick="prToggleMod('${m}')" aria-pressed="${on}">
                <span class="pr-mod-code">${m === 'AUDIT' ? 'ISA' : m}</span>
                <span class="pr-mod-name">${_prEsc(d.names[m] || m)}</span>
                <span class="pr-mod-meta">${k.nq} QCM · ${k.nc} cartes${k.ncas ? ' · ' + k.ncas + ' cas' : ''}${nt ? ` · <b>${nt} thème${nt > 1 ? 's' : ''}</b>` : ''}</span>
              </button>`;
          }).join('')}</div>
          ${dm.mods.filter(m => PR.mods.has(m) && d.topics[m]).map(m => _prTopicPanel(m)).join('')}
        </div>`;
    }).join('')}`;
}

function _prTopicChip(t, withMod) {
    const on = PR.topics.has(t.key);
    const code = t.code.replace(/^CH 440(\d\d)$/, (_, n) => 'L' + parseInt(n, 10));
    const title = t.title.replace(/^L\d+\s*[—–-]\s*/, '').replace(/^📋\s*/, '');
    return `<button class="pr-topic${on ? ' on' : ''}" style="--c:${_prColor(t.mod)}" onclick="prToggleTopic('${_prEsc(t.key).replace(/'/g, "\\'")}')" aria-pressed="${on}" title="${_prEsc(t.title)}">
        ${withMod ? `<span class="pr-topic-mod">${t.mod === 'AUDIT' ? 'ISA' : t.mod}</span>` : ''}<span class="pr-topic-code">${_prEsc(code)}</span><span class="pr-topic-t">${_prEsc(title)}</span><span class="pr-topic-n">${t.n}</span></button>`;
}

function _prTopicPanel(m) {
    const d = PR.data;
    const list = Object.values(d.topics[m] || {}).sort((a, b) => a.code.localeCompare(b.code, 'fr', { numeric: true }));
    const n = _prTopicsOf(m).length;
    const open = PR.open.has(m) || n > 0;
    return `<div class="pr-tpanel" style="--c:${_prColor(m)}">
        <button class="pr-tpanel-h" onclick="prToggleOpen('${m}')"><span><b>${m === 'AUDIT' ? 'ISA' : m}</b> · ${n ? `${n} thème${n > 1 ? 's' : ''} choisi${n > 1 ? 's' : ''}` : 'tout le module'}</span><span>${open ? 'Masquer les thèmes ▴' : `Affiner par thème (${list.length}) ▾`}</span></button>
        ${open ? `<div class="pr-topics">${n ? `<button class="pr-topic pr-topic-all" onclick="prModAll('${m}')">↺ Tout le module</button>` : ''}${list.map(t => _prTopicChip(t, false)).join('')}</div>` : ''}
    </div>`;
}

function _prRenderFormats() {
    const el = document.getElementById('prFormats');
    if (!el || !PR.data) return;
    el.innerHTML = PRACTICE_FORMATS.map(f => {
        const n = _prCount(f.id);
        const on = PR.fmt === f.id;
        const unit = f.id === 'cards' ? 'carte' : f.id === 'cas' ? 'cas' : 'question';
        const cnt = n === null ? '…' : `${n} ${unit}${n > 1 && unit !== 'cas' ? 's' : ''}`;
        return `<button class="pr-fmt${on ? ' on' : ''}${n === 0 ? ' empty' : ''}" onclick="prSetFmt('${f.id}')" aria-pressed="${on}">
            <span class="pr-fmt-ic">${f.ic}</span><b>${f.t}</b><small>${f.d}</small><span class="pr-fmt-n">${cnt}</span></button>`;
    }).join('');
}

function _prRenderSettings() {
    const el = document.getElementById('prSettings');
    if (!el) return;
    if (PR.fmt === 'cas') {
        el.innerHTML = `<div class="pr-hint">Les cas se font un par un : énoncé, réflexion sur papier, puis solution. Ceux que tu as déjà faits sont marqués ✓ et passent après les autres.</div>`;
        return;
    }
    const counts = PR.fmt === 'exam' ? [10, 20, 30, 40, 60] : [5, 10, 20, 30, 50];
    const row = (lbl, items, cur, fn) => `<div class="pr-set"><div class="pr-set-l">${lbl}</div><div class="pr-seg">${items.map(([v, t]) => `<button class="${String(cur) === String(v) ? 'on' : ''}" onclick="${fn}('${v}')">${t}</button>`).join('')}</div></div>`;
    el.innerHTML =
        row(PR.fmt === 'cards' ? 'Nombre de cartes' : 'Nombre de questions', counts.map(n => [n, PR.fmt === 'exam' ? `${n} · ${Math.round(n * 1.5)} min` : n]), PR.n, 'prSetN') +
        row(PR.fmt === 'cards' ? 'Quelles cartes ?' : 'Quelles questions ?', PRACTICE_STATUS.map(s => [s.id, s.t]), PR.status, 'prSetStatus') +
        row('Difficulté', [['all', 'Toutes'], ['easy', '🟢 Facile'], ['medium', '🟡 Moyen'], ['hard', '🔴 Difficile']], PR.diff, 'prSetDiff');
}

function _prLabel() {
    const d = PR.data;
    const f = PRACTICE_FORMATS.find(x => x.id === PR.fmt) || PRACTICE_FORMATS[0];
    let what = 'tout le programme';
    if (PR.mods.size) {
        what = [...PR.mods].map(m => {
            const ts = _prTopicsOf(m);
            if (!ts.length) return m === 'AUDIT' ? 'ISA' : m;
            return ts.map(k => { const [mm, code] = k.split('|'); const t = d.topics[mm] && d.topics[mm][code]; return t ? t.code.replace(/^CH 440(\d\d)$/, (_, n) => mm + ' L' + parseInt(n, 10)) : code; }).join(', ');
        }).join(' + ');
    }
    return `${f.ic} ${f.t} · ${what}`;
}

function _prRenderLaunch() {
    const el = document.getElementById('prLaunch');
    if (!el || !PR.data) return;
    const n = _prCount(PR.fmt);
    const unit = PR.fmt === 'cards' ? 'cartes' : PR.fmt === 'cas' ? 'cas' : 'questions';
    let msg;
    if (n === null) msg = 'Chargement des cas…';
    else if (!n) msg = `<b>Aucun élément</b> pour ce choix : élargis le sujet ou passe « Quelles questions ? » sur « Toutes ».`;
    else if (PR.fmt === 'cas') msg = `<b>${n}</b> cas pratique${n > 1 ? 's' : ''} disponible${n > 1 ? 's' : ''}`;
    else msg = `<b>${n}</b> ${unit} disponibles → série de <b>${Math.min(n, PR.n)}</b>`;
    el.innerHTML = `<div class="pr-launch-in">
        <div class="pr-launch-t"><div class="pr-launch-l">${_prEsc(_prLabel())}</div><div class="pr-launch-m">${msg}</div></div>
        <button class="pr-go" onclick="prLaunch()" ${!n ? 'disabled' : ''}>${PR.fmt === 'cas' ? '🎲 Tirer un cas' : '▶ Lancer'}</button>
    </div>`;
}

function _prRefresh() { _prSavePrefs(); _prRenderSubject(); _prRenderFormats(); _prRenderSettings(); _prRenderLaunch(); }

// ── Actions ─────────────────────────────────────────────────────────
function prToggleMod(m) {
    if (PR.mods.has(m)) { PR.mods.delete(m); _prTopicsOf(m).forEach(k => PR.topics.delete(k)); PR.open.delete(m); }
    else { PR.mods.add(m); PR.open.add(m); }
    _prRefresh();
}
function prToggleDomain(id) {
    const dm = PRACTICE_DOMAINS.find(x => x.id === id);
    if (!dm) return;
    const mods = dm.mods.filter(m => PR.data.topics[m]);
    const allOn = mods.every(m => PR.mods.has(m));
    mods.forEach(m => { if (allOn) { PR.mods.delete(m); _prTopicsOf(m).forEach(k => PR.topics.delete(k)); } else PR.mods.add(m); });
    _prRefresh();
}
function prToggleTopic(key) {
    const m = key.split('|')[0];
    if (PR.topics.has(key)) PR.topics.delete(key);
    else { PR.topics.add(key); PR.mods.add(m); PR.open.add(m); }
    _prRefresh();
}
function prModAll(m) { _prTopicsOf(m).forEach(k => PR.topics.delete(k)); _prRefresh(); }
function prToggleOpen(m) { if (PR.open.has(m)) PR.open.delete(m); else PR.open.add(m); _prRenderSubject(); }
function prClear() { PR.mods.clear(); PR.topics.clear(); PR.open.clear(); _prRefresh(); }
let _prFindT = null;
function prFind(v) { PR.q = v; clearTimeout(_prFindT); _prFindT = setTimeout(_prRenderSubject, 120); }
function prSetFmt(f) {
    PR.fmt = f;
    if (f === 'exam' && ![10, 20, 30, 40, 60].includes(PR.n)) PR.n = 20;
    if (f !== 'exam' && ![5, 10, 20, 30, 50].includes(PR.n)) PR.n = 20;
    if (f === 'cas' && !PR.cases) _prLoadCases().then(() => { _prRenderFormats(); _prRenderLaunch(); });
    _prRefresh();
}
function prSetN(v) { PR.n = parseInt(v, 10) || 20; _prRefresh(); }
function prSetStatus(v) { PR.status = v; _prRefresh(); }
function prSetDiff(v) { PR.diff = v; _prRefresh(); }
function prPreset(i) {
    const p = PRACTICE_PRESETS[i];
    if (!p) return;
    PR.mods = new Set(p.cfg.mods || []);
    PR.topics = new Set(p.cfg.topics || []);
    PR.fmt = p.cfg.fmt || 'qcm';
    PR.n = p.cfg.n || PR.n;
    PR.status = 'all'; PR.diff = 'all'; PR.q = '';
    const f = document.getElementById('prFind'); if (f) f.value = '';
    PR.open = new Set(p.cfg.topics ? PR.mods : []);
    _prSavePrefs();
    if (PR.fmt === 'cas') _prLoadCases().then(() => { _prRefresh(); prLaunch(); });
    else { _prRefresh(); prLaunch(); }
}
function prReplay() {
    const l = _prLast();
    if (!l || !l.cfg) return;
    PR.mods = new Set(l.cfg.mods || []); PR.topics = new Set(l.cfg.topics || []);
    PR.fmt = l.cfg.fmt || 'qcm'; PR.n = l.cfg.n || 20; PR.status = l.cfg.status || 'all'; PR.diff = l.cfg.diff || 'all';
    _prSavePrefs();
    if (PR.fmt === 'cas') _prLoadCases().then(() => { _prRefresh(); prLaunch(); });
    else { _prRefresh(); prLaunch(); }
}

// Priorité : à revoir → ratées → jamais vues → le reste (au hasard dans chaque groupe)
function _prPickQcm(pool, n) {
    const d = PR.data, st = d.tracking.stats || {}, due = new Set(d.tracking.due_ids || []);
    const rank = q => { const s = st[q.id]; if (due.has(q.id)) return 0; if (s && s.attempts && s.last_was_correct === false) return 1; if (!s || !s.attempts) return 2; return 3; };
    const b = [[], [], [], []];
    _prShuffle(pool).forEach(q => b[rank(q)].push(q));
    return b.flat().slice(0, n);
}
function _prRemember() {
    try {
        localStorage.setItem('swisscpa_practice_last', JSON.stringify({
            label: _prLabel(), at: new Date().toISOString(),
            cfg: { mods: [...PR.mods], topics: [...PR.topics], fmt: PR.fmt, n: PR.n, status: PR.status, diff: PR.diff },
        }));
    } catch (e) {}
}

async function prLaunch() {
    if (!PR.data) return;
    if (PR.fmt === 'cas') { await _prLoadCases(); _prRemember(); _prStartCases(); return; }
    if (PR.fmt === 'cards') {
        const pool = _prCardPool();
        if (!pool.length) return;
        const now = Date.now();
        const rank = c => (c.next_review && (c.review_count || 0) > 0 && new Date(c.next_review).getTime() <= now) ? 0 : (c.wrong_count || 0) > 0 ? 1 : (c.review_count || 0) === 0 ? 2 : 3;
        const b = [[], [], [], []];
        _prShuffle(pool).forEach(c => b[rank(c)].push(c));
        const ids = b.flat().slice(0, PR.n).map(c => c.id);
        _prRemember();
        try { sessionStorage.setItem('fcdbReviewIds', JSON.stringify(ids)); sessionStorage.setItem('fcdbReviewLabel', _prLabel()); } catch (e) {}
        if (typeof trainerState !== 'undefined') trainerState.mode = 'home';
        navigate('trainer');
        return;
    }
    const pool = _prQcmPool(PR.fmt);
    if (!pool.length) return;
    const picked = _prPickQcm(pool, PR.n);
    _prRemember();
    const opts = { ids: picked.map(q => q.id), n: picked.length, special: 'practice' };
    if (PR.fmt === 'exam') { opts.mode = 'exam'; opts.timerSeconds = Math.round(picked.length * 90); }
    qcmFocusStart(opts);
}

// ── Lecteur de cas ──────────────────────────────────────────────────
function _prStartCases() {
    const pool = _prCasePool() || [];
    if (!pool.length) return;
    const done = _prCasesDone();
    PR.caseList = [..._prShuffle(pool.filter(c => !done[c.key])), ..._prShuffle(pool.filter(c => done[c.key]))];
    PR.caseIdx = 0;
    _prRenderCase();
}
function _prRenderCase() {
    const el = document.getElementById('prCase');
    if (!el || !PR.caseList) return;
    const c = PR.caseList[PR.caseIdx];
    if (!c) return;
    const done = _prCasesDone();
    const extra = (c.callouts || []).map(x => `<div class="pr-callout pr-callout-${x.k}">${{ key_point: '🎯', warning: '⚠️', tip: '💡', example: '📌', info: 'ℹ️' }[x.k] || '•'} ${typeof formatAnswer === 'function' ? formatAnswer(x.v) : _prEsc(x.v)}</div>`).join('');
    let body;
    if (typeof _modTextWithSolution === 'function' && c.sol) body = _modTextWithSolution(c.text, 'pr-case-text', extra);
    else body = `<div class="pr-case-text">${typeof formatAnswer === 'function' ? formatAnswer(c.text.replace(PRACTICE_SOL, '\n')) : _prEsc(c.text)}</div>${extra}`;
    el.hidden = false;
    el.innerHTML = `<div class="pr-case-top">
        <span class="pr-case-k" style="--c:${_prColor(c.mod)}">${c.mod} · cas ${PR.caseIdx + 1} / ${PR.caseList.length}</span>
        ${done[c.key] ? '<span class="pr-case-done">✓ déjà fait</span>' : ''}
        <button class="pr-link" onclick="prCaseClose()">✕ Fermer</button>
      </div>
      <h2 class="pr-case-title">🧩 ${_prEsc(c.title)}</h2>
      <div class="pr-case-src">📖 ${_prEsc(c.src)}</div>
      ${c.sol ? '' : '<div class="pr-hint">Cas corrigé : lis l\'énoncé, cache la suite et essaie avant de lire la solution.</div>'}
      <div class="pr-case-body">${body}</div>
      <div class="pr-case-actions">
        <button class="pr-btn" onclick="prCaseOpenSrc()">📖 Ouvrir dans le cours</button>
        <button class="pr-btn" onclick="prCaseDone()">${done[c.key] ? '✓ Fait' : '✅ Marquer comme fait'}</button>
        <button class="pr-go" onclick="prCaseNext()">${PR.caseIdx + 1 < PR.caseList.length ? 'Cas suivant →' : '🔁 Recommencer'}</button>
      </div>`;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function prCaseNext() { if (!PR.caseList) return; PR.caseIdx = (PR.caseIdx + 1) % PR.caseList.length; _prRenderCase(); }
function prCaseDone() {
    const c = PR.caseList && PR.caseList[PR.caseIdx];
    if (!c) return;
    const d = _prCasesDone(); d[c.key] = new Date().toISOString().slice(0, 10);
    try { localStorage.setItem('swisscpa_practice_cases', JSON.stringify(d)); } catch (e) {}
    try { window.swisscpaDaily && window.swisscpaDaily.log('l'); } catch (e) {}
    _prRenderCase();
}
function prCaseClose() { const el = document.getElementById('prCase'); if (el) { el.hidden = true; el.innerHTML = ''; } PR.caseList = null; }
function prCaseOpenSrc() {
    const c = PR.caseList && PR.caseList[PR.caseIdx];
    if (!c) return;
    if (c.go.kind === 'norm' && typeof navigateToNormByCode === 'function') {
        Promise.resolve(navigateToNormByCode(c.go.code)).then(() => setTimeout(() => { try { modGotoSection(c.go.sid); } catch (e) {} }, 500));
    } else if (typeof window.modOpenLessonAt === 'function') {
        window.modOpenLessonAt(c.go.mod, c.go.id, c.go.sid);
    } else navigate('modules');
}

// ── Styles ──────────────────────────────────────────────────────────
function _prInjectStyles() {
    if (document.getElementById('prStyles')) return;
    const s = document.createElement('style');
    s.id = 'prStyles';
    s.textContent = `
.pr { --pr-card:#1e293b; --pr-card2:#162033; --pr-bd:#334155; --pr-tx:#e2e8f0; --pr-soft:#cbd5e1; --pr-mut:#94a3b8; --pr-acc:#6366f1; --pr-acc-tx:#a5b4fc;
  max-width:1100px; margin:0 auto; padding:4px 2px 120px; color:var(--pr-tx); }
body.light-mode .pr { --pr-card:#ffffff; --pr-card2:#f8fafc; --pr-bd:#e2e8f0; --pr-tx:#0f172a; --pr-soft:#334155; --pr-mut:#64748b; --pr-acc:#4f46e5; --pr-acc-tx:#4338ca; }
.pr-loading, .pr-empty { padding:40px 10px; text-align:center; color:var(--pr-mut); }
.pr-hero { display:flex; gap:16px; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; padding:22px 24px; margin:6px 0 16px; border-radius:20px;
  background:radial-gradient(900px 260px at 0% 0%, rgba(99,102,241,.25), transparent 60%), radial-gradient(600px 240px at 100% 100%, rgba(16,185,129,.18), transparent 60%), var(--pr-card); border:1px solid var(--pr-bd); }
.pr-kicker { font-size:12px; font-weight:800; letter-spacing:.06em; text-transform:uppercase; color:var(--pr-acc-tx); }
.pr-title { margin:4px 0 6px; font-size:28px; font-weight:850; letter-spacing:-.02em; color:var(--pr-tx); }
.pr-sub { margin:0; max-width:720px; font-size:14.5px; line-height:1.55; color:var(--pr-soft); }
.pr-btn { border:1px solid var(--pr-bd); background:var(--pr-card2); color:var(--pr-tx); border-radius:12px; padding:9px 14px; font-weight:700; font-size:13.5px; cursor:pointer; display:inline-flex; flex-direction:column; align-items:flex-start; gap:2px; text-align:left; }
.pr-btn small { font-weight:500; font-size:11.5px; color:var(--pr-mut); max-width:320px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.pr-btn:hover { border-color:var(--pr-acc); }
.pr-block { margin-bottom:18px; padding:16px; border-radius:18px; background:var(--pr-card); border:1px solid var(--pr-bd); }
.pr-h { display:flex; align-items:center; gap:10px; margin:0 0 12px; font-size:18px; font-weight:800; color:var(--pr-tx); }
.pr-step { width:28px; height:28px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; background:var(--pr-acc); color:#fff; font-size:15px; }
.pr-presets { display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:8px; }
.pr-preset { display:flex; flex-direction:column; align-items:flex-start; gap:2px; padding:10px 12px; border-radius:14px; cursor:pointer; text-align:left;
  background:var(--pr-card2); border:1px solid var(--pr-bd); color:var(--pr-tx); transition:transform .12s, border-color .12s; }
.pr-preset:hover { transform:translateY(-2px); border-color:var(--pr-acc); }
.pr-preset-ic { font-size:20px; }
.pr-preset b { font-size:14px; }
.pr-preset small { font-size:12px; color:var(--pr-mut); }
.pr-find { display:flex; align-items:center; gap:8px; padding:0 12px; margin-bottom:12px; border-radius:12px; background:var(--pr-card2); border:1px solid var(--pr-bd); }
.pr-find input, body.light-mode .pr-find input { flex:1; min-width:0; border:0 !important; outline:0; background:transparent !important; box-shadow:none !important; color:var(--pr-tx); padding:11px 0; font-size:14.5px; }
.pr-find:focus-within { border-color:var(--pr-acc); box-shadow:0 0 0 3px rgba(99,102,241,.18); }
.pr-scope, .pr-hint { font-size:13.5px; color:var(--pr-soft); margin:0 0 12px; line-height:1.5; }
.pr-link { border:0; background:none; color:var(--pr-acc-tx); font-weight:700; font-size:13px; cursor:pointer; padding:2px 4px; text-decoration:underline; text-underline-offset:2px; }
.pr-domain { margin-top:14px; }
.pr-domain-h { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px; font-size:14.5px; font-weight:800; color:var(--pr-tx); }
.pr-mods { display:grid; grid-template-columns:repeat(auto-fill, minmax(230px, 1fr)); gap:8px; }
.pr-mod { display:flex; flex-direction:column; align-items:flex-start; gap:3px; padding:10px 12px; border-radius:14px; cursor:pointer; text-align:left; color:var(--pr-tx);
  background:var(--pr-card2); border:1.5px solid var(--pr-bd); transition:border-color .12s, background .12s; }
.pr-mod:hover { border-color:color-mix(in srgb, var(--c) 70%, transparent); }
.pr-mod.on { border-color:var(--c); background:color-mix(in srgb, var(--c) 14%, var(--pr-card)); box-shadow:0 0 0 1px var(--c) inset; }
.pr-mod-code { font-size:12px; font-weight:850; padding:2px 8px; border-radius:20px; color:#fff; background:color-mix(in srgb, var(--c) 72%, #000); }
.pr-mod-name { font-size:14px; font-weight:700; line-height:1.3; }
.pr-mod-meta { font-size:12px; color:var(--pr-mut); }
.pr-mod-meta b { color:var(--pr-tx); }
.pr-tpanel { margin-top:8px; border-radius:14px; border:1px dashed color-mix(in srgb, var(--c) 55%, var(--pr-bd)); background:color-mix(in srgb, var(--c) 5%, transparent); }
.pr-tpanel-h { width:100%; display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; padding:9px 12px; border:0; background:none; color:var(--pr-soft); font-size:13px; cursor:pointer; text-align:left; }
.pr-tpanel-h b { color:var(--pr-tx); }
.pr-tpanel .pr-topics { padding:0 10px 10px; }
.pr-topics { display:flex; flex-wrap:wrap; gap:6px; }
.pr-topic { display:inline-flex; align-items:center; gap:6px; max-width:100%; padding:6px 10px; border-radius:20px; cursor:pointer; font-size:13px; color:var(--pr-tx);
  background:var(--pr-card); border:1px solid var(--pr-bd); text-align:left; }
.pr-topic:hover { border-color:var(--c, var(--pr-acc)); }
.pr-topic.on { background:color-mix(in srgb, var(--c, #6366f1) 75%, #000); border-color:var(--c, var(--pr-acc)); color:#fff; }
.pr-topic-mod { font-size:11px; font-weight:800; padding:1px 6px; border-radius:10px; background:color-mix(in srgb, var(--c) 22%, transparent); }
.pr-topic-code { font-weight:800; white-space:nowrap; }
.pr-topic-t { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:320px; }
.pr-topic-n { font-size:11px; font-weight:700; opacity:.75; }
.pr-topic.on .pr-topic-mod { background:rgba(255,255,255,.25); }
.pr-topic-all { font-weight:700; }
.pr-formats { display:grid; grid-template-columns:repeat(auto-fill, minmax(165px, 1fr)); gap:8px; }
.pr-fmt { position:relative; display:flex; flex-direction:column; align-items:flex-start; gap:3px; padding:12px; border-radius:14px; cursor:pointer; text-align:left; color:var(--pr-tx);
  background:var(--pr-card2); border:1.5px solid var(--pr-bd); }
.pr-fmt:hover { border-color:var(--pr-acc); }
.pr-fmt.on { border-color:var(--pr-acc); background:color-mix(in srgb, var(--pr-acc) 13%, var(--pr-card)); box-shadow:0 0 0 1px var(--pr-acc) inset; }
.pr-fmt.empty { opacity:.55; }
.pr-fmt-ic { font-size:22px; }
.pr-fmt b { font-size:14.5px; }
.pr-fmt small { font-size:12px; color:var(--pr-mut); line-height:1.35; }
.pr-fmt-n { margin-top:4px; font-size:12px; font-weight:800; color:var(--pr-acc-tx); }
.pr-set { display:flex; align-items:center; gap:12px; flex-wrap:wrap; padding:8px 0; border-top:1px solid var(--pr-bd); }
.pr-set:first-child { border-top:0; }
.pr-set-l { min-width:170px; font-size:13.5px; font-weight:700; color:var(--pr-soft); }
.pr-seg { display:flex; flex-wrap:wrap; gap:6px; }
.pr-seg button { border:1px solid var(--pr-bd); background:var(--pr-card2); color:var(--pr-tx); border-radius:20px; padding:7px 12px; font-size:13px; font-weight:600; cursor:pointer; }
.pr-seg button:hover { border-color:var(--pr-acc); }
.pr-seg button.on { background:var(--pr-acc); border-color:var(--pr-acc); color:#fff; }
.pr-launch { position:sticky; bottom:12px; z-index:20; margin-top:6px; }
.pr-launch-in { display:flex; align-items:center; gap:14px; justify-content:space-between; padding:12px 14px 12px 18px; border-radius:18px;
  background:color-mix(in srgb, var(--pr-card) 94%, transparent); backdrop-filter:blur(10px); border:1px solid var(--pr-acc); box-shadow:0 12px 32px rgba(15,23,42,.25); }
.pr-launch-t { min-width:0; }
.pr-launch-l { font-weight:800; font-size:14.5px; color:var(--pr-tx); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.pr-launch-m { font-size:13px; color:var(--pr-soft); margin-top:2px; }
.pr-go { flex:none; border:0; border-radius:14px; padding:12px 22px; font-size:15px; font-weight:800; cursor:pointer; color:#fff; background:linear-gradient(135deg, #4f46e5, #7c3aed); box-shadow:0 6px 18px rgba(79,70,229,.35); }
.pr-go:hover:not(:disabled) { filter:brightness(1.08); }
.pr-go:disabled { opacity:.45; cursor:not-allowed; box-shadow:none; }
.pr-case { margin-top:18px; padding:18px; border-radius:18px; background:var(--pr-card); border:2px solid var(--pr-acc); scroll-margin-top:120px; }
.pr-case-top { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.pr-case-top .pr-link { margin-left:auto; }
.pr-case-k { font-size:12px; font-weight:800; padding:3px 10px; border-radius:20px; color:#fff; background:color-mix(in srgb, var(--c) 72%, #000); }
.pr-case-done { font-size:12px; font-weight:700; color:#059669; }
body:not(.light-mode) .pr-case-done { color:#34d399; }
.pr-case-title { margin:10px 0 4px; font-size:20px; font-weight:800; color:var(--pr-tx); }
.pr-case-src { font-size:13px; color:var(--pr-mut); margin-bottom:12px; }
.pr-case-body { font-size:15px; line-height:1.65; color:var(--pr-tx); }
.pr-case-text table { max-width:100%; }
.pr-callout { margin-top:10px; padding:10px 12px; border-radius:12px; font-size:14px; line-height:1.55; background:var(--pr-card2); border:1px solid var(--pr-bd); }
.pr-case-actions { display:flex; flex-wrap:wrap; gap:8px; justify-content:flex-end; margin-top:16px; }
.pr-case-actions .pr-btn { flex-direction:row; align-items:center; }
/* Défi « À toi de jouer » (mêmes styles que dans les Modules, au cas où ils ne sont pas encore chargés) */
.pr-case .mod-try { display:flex; flex-wrap:wrap; align-items:center; gap:12px; justify-content:space-between; margin:14px 0 6px; padding:14px 16px; border-radius:14px; border:2px dashed rgba(245,158,11,.55); background:rgba(245,158,11,.08); }
.pr-case .mod-try-text { flex:1 1 260px; font-size:14px; line-height:1.5; color:#fde68a; }
.pr-case .mod-try-btn { flex:0 0 auto; font-size:14px; font-weight:800; color:#fff; background:linear-gradient(135deg, #d97706, #c2410c); border:0; border-radius:10px; padding:10px 16px; cursor:pointer; box-shadow:0 4px 14px rgba(234,88,12,.3); }
.pr-case .mod-solution { margin-top:12px; padding:14px 16px; border-radius:14px; border:1px solid rgba(34,197,94,.35); background:rgba(34,197,94,.06); }
.pr-case .mod-solution-kicker { font-size:12px; font-weight:800; letter-spacing:.06em; text-transform:uppercase; color:#4ade80; margin-bottom:8px; }
body.light-mode .pr-case .mod-try { background:#fffbeb; border-color:#fbbf24; }
body.light-mode .pr-case .mod-try-text { color:#78350f; }
body.light-mode .pr-case .mod-solution { background:#f0fdf4; border-color:#86efac; }
body.light-mode .pr-case .mod-solution-kicker { color:#15803d; }
@media (max-width: 640px) {
  .pr { padding:0 0 120px; }
  .pr-hero { padding:16px; border-radius:16px; }
  .pr-title { font-size:23px; }
  .pr-block { padding:12px; border-radius:16px; }
  .pr-presets { grid-template-columns:1fr 1fr; gap:6px; }
  .pr-preset { display:grid; grid-template-columns:auto 1fr; column-gap:8px; align-items:center; padding:8px 10px; }
  .pr-preset-ic { grid-row:span 2; font-size:18px; }
  .pr-preset b { font-size:13px; line-height:1.25; }
  .pr-preset small { font-size:11.5px; }
  .pr-sub { font-size:13.5px; }
  .pr-mods { grid-template-columns:1fr; }
  .pr-formats { grid-template-columns:1fr 1fr; }
  .pr-set { flex-direction:column; align-items:flex-start; gap:6px; }
  .pr-set-l { min-width:0; }
  .pr-topic-t { max-width:200px; }
  .pr-launch { bottom:8px; }
  .pr-launch-in { padding:10px 10px 10px 14px; gap:10px; }
  .pr-launch-l { font-size:13px; }
  .pr-launch-m { font-size:12px; }
  .pr-go { padding:11px 16px; font-size:14px; }
  .pr-case { padding:14px; }
}
`;
    document.head.appendChild(s);
}
