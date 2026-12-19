// ══════════════════════════════════════════════════════════════
// ❓ QCM NA-CH & MSA — vue « QCM » de la page normes (normes.js).
// Uniquement les questions de data/qcm_normes.json (ids na_*, lues dans le
// catalogue général via api('get_qcm_catalog')). La série se joue dans la
// page ; chaque réponse est enregistrée comme dans l'onglet QCM
// (qcm_record_attempt → suivi et répétition espacée communs) et alimente le
// carnet d'erreurs (errbookRecord). Préférences : localStorage swisscpa_naq.
// ══════════════════════════════════════════════════════════════
const NAQ = { qs: null, byGroup: null, loading: null, tr: null, s: null, filter: 'all', n: 20 };
const NAQ_MSA_PARTS = { msa1: 'I', msa2: 'II', msa3: 'III', msa4: 'IV', msa5: 'V' };

function _naqPrefs() { try { return JSON.parse(localStorage.getItem('swisscpa_naq') || '{}') || {}; } catch (e) { return {}; } }
function _naqSavePrefs() { try { localStorage.setItem('swisscpa_naq', JSON.stringify({ filter: NAQ.filter, n: NAQ.n })); } catch (e) {} }

async function _naqLoad() {
    if (!NAQ.loading) NAQ.loading = (async () => {
        const cat = await api('get_qcm_catalog');
        NAQ.qs = (cat.questions || []).filter(q => String(q.id).startsWith('na_'));
        NAQ.byGroup = {};
        NAQ.qs.forEach(q => { const g = (q.lesson_id || '').replace(/^na_/, ''); q._g = g; (NAQ.byGroup[g] = NAQ.byGroup[g] || []).push(q); });
        const p = _naqPrefs(); if (p.filter) NAQ.filter = p.filter; if (p.n) NAQ.n = p.n;
        return NAQ.qs;
    })();
    try { await NAQ.loading; } catch (e) { NAQ.loading = null; throw e; }
    NAQ.tr = await api('get_qcm_tracking_data').catch(() => ({ stats: {} }));
    NAQ.tr.stats = NAQ.tr.stats || {};
}

// ── Statistiques ─────────────────────────────────────────────────────
function _naqSt(id) { return NAQ.tr.stats[id]; }
function _naqMastered(st) { return !!st && st.last_was_correct === true && ((st.streak || 0) >= 2 || (st.attempts >= 2 && st.accuracy >= 80)); }
function _naqDue(st) { return !!st && st.next_review && new Date(st.next_review).getTime() <= Date.now(); }
function _naqStats(qs) {
    let seen = 0, ok = 0, wrong = 0, mast = 0, due = 0;
    qs.forEach(q => {
        const st = _naqSt(q.id);
        if (!st || !st.attempts) return;
        seen++;
        if (st.last_was_correct) ok++; else wrong++;
        if (_naqMastered(st)) mast++;
        if (_naqDue(st)) due++;
    });
    return { n: qs.length, seen, ok, wrong, mast, due, pct: seen ? Math.round(100 * ok / seen) : null };
}
function _naqGroupLabel(g) {
    const d = NA.data;
    if (NAQ_MSA_PARTS[g]) { const p = d.msa.parts.find(x => x.n === NAQ_MSA_PARTS[g]); return ['MSA ' + NAQ_MSA_PARTS[g], p ? p.t : '']; }
    const n = d.byId[g];
    return n ? [_naShort(n), n.t] : [g, ''];
}
function _naqLevel(s) {
    if (!s.seen) return ['new', '⚪ Pas commencé'];
    if (s.seen >= 3 && s.pct < 60) return ['ko', '🔴 À retravailler'];
    if (s.mast >= Math.ceil(0.7 * s.n)) return ['ok', '🟢 Maîtrisé'];
    return ['mid', '🟠 En cours'];
}

// ── Choix des questions : à revoir → ratées → jamais vues → le reste ─
function _naqShuffle(a) { return typeof _naShuffle === 'function' ? _naShuffle(a) : a.slice().sort(() => Math.random() - 0.5); }
function _naqPick(pool, n, perGroup) {
    const due = [], wrong = [], fresh = [], rest = [];
    _naqShuffle(pool).forEach(q => {
        const st = _naqSt(q.id);
        if (!st || !st.attempts) fresh.push(q);
        else if (_naqDue(st)) due.push(q);
        else if (!st.last_was_correct) wrong.push(q);
        else rest.push(q);
    });
    rest.sort((a, b) => String((_naqSt(a.id) || {}).last_attempt || '').localeCompare(String((_naqSt(b.id) || {}).last_attempt || '')));
    const out = [], cnt = {};
    for (const q of [...due, ...wrong, ...fresh, ...rest]) {
        if (out.length >= n) break;
        if (perGroup && (cnt[q._g] || 0) >= perGroup) continue;
        cnt[q._g] = (cnt[q._g] || 0) + 1; out.push(q);
    }
    if (out.length < n && perGroup) for (const q of [...due, ...wrong, ...fresh, ...rest]) { if (out.length >= n) break; if (!out.includes(q)) out.push(q); }
    return out;
}

// ── Rendu de la vue ──────────────────────────────────────────────────
async function naQcmRender(b) {
    b.innerHTML = '<div class="na-loading">Chargement des QCM…</div>';
    try { await _naqLoad(); }
    catch (e) { b.innerHTML = '<div class="na-loading">Impossible de charger les QCM (' + _naEsc(e.message) + ').</div>'; return; }
    if (NA.view !== 'qcm') return;
    b.innerHTML = NAQ.s ? _naqPlayHtml() : _naqHomeHtml();
}
function _naqRerender() { const b = document.getElementById('naBody'); if (b && NA.view === 'qcm') b.innerHTML = NAQ.s ? _naqPlayHtml() : _naqHomeHtml(); }

function _naqBar(s) {
    const w = v => (100 * v / Math.max(1, s.n)).toFixed(1) + '%';
    return `<span class="naq-bar" title="${s.mast} maîtrisées · ${s.ok - s.mast} réussies · ${s.wrong} ratées · ${s.n - s.seen} jamais vues"><i class="m" style="width:${w(s.mast)}"></i><i class="o" style="width:${w(s.ok - s.mast)}"></i><i class="k" style="width:${w(s.wrong)}"></i></span>`;
}
function _naqRow(g, kind) {
    const qs = NAQ.byGroup[g] || [];
    if (!qs.length) return '';
    const s = _naqStats(qs), [lv, lvT] = _naqLevel(s), [code, title] = _naqGroupLabel(g);
    if (NAQ.filter === 'todo' && !(lv === 'ko' || s.due || s.wrong)) return '';
    if (NAQ.filter === 'new' && s.seen) return '';
    return `<div class="naq-row ${lv}">
      <button class="naq-row-main" onclick="${_naOn('naqStartGroup', g)}" title="Lancer une série sur ${_naEsc(code)}">
        <span class="naq-code ${kind}">${_naEsc(code)}</span><span class="naq-t">${_naEsc(title)}</span></button>
      <span class="naq-prog">${_naqBar(s)}<small>${s.seen}/${s.n} vues</small></span>
      <span class="naq-num acc">${s.pct == null ? '<i>—</i>' : s.pct + ' %'}<small>réussite</small></span>
      <span class="naq-num due">${s.due || '<i>0</i>'}<small>à revoir</small></span>
      <span class="naq-lv">${lvT}</span>
      <button class="naq-go" onclick="${_naOn('naqStartGroup', g)}" aria-label="Lancer">▶</button>
    </div>`;
}
function _naqHomeHtml() {
    const d = NA.data, all = NAQ.qs, s = _naqStats(all);
    const es = all.filter(q => _naqIsEs(q)).length, vf = all.filter(q => q.type === 'vrai_faux').length;
    const msaN = all.filter(q => NAQ_MSA_PARTS[q._g]).length;
    const nOpts = [10, 20, 30, 50].map(v => `<button class="${NAQ.n === v ? 'on' : ''}" onclick="naqSetN(${v})">${v}</button>`).join('');
    const filt = [['all', 'Tout'], ['todo', 'À retravailler'], ['new', 'Pas commencées']].map(([k, l]) => `<button class="${NAQ.filter === k ? 'on' : ''}" onclick="${_naOn('naqSetFilter', k)}">${l}</button>`).join('');
    const blocs = d.blocs.map(bl => {
        const rows = bl.n.map(id => _naqRow(id, 'nach')).join('');
        if (!rows) return '';
        const qs = bl.n.flatMap(id => NAQ.byGroup[id] || []), bs = _naqStats(qs);
        return `<section class="naq-bloc" style="--c:${bl.c}"><div class="naq-bloc-h"><span class="naq-dot"></span><h3>${_naEsc(bl.t)}</h3><span class="naq-bloc-m">${bs.seen}/${bs.n} vues${bs.pct != null ? ' · ' + bs.pct + ' %' : ''}</span><button class="na-btn sm" onclick="${_naOn('naqStartBloc', String(d.blocs.indexOf(bl)))}">▶ Bloc</button></div><div class="naq-rows">${rows}</div></section>`;
    }).join('');
    const msaRows = Object.keys(NAQ_MSA_PARTS).map(g => _naqRow(g, 'msa')).join('');
    return `
    <div class="naq-hero">
      <div class="naq-kpis">
        <div><b>${all.length}</b><span>questions</span><small>NA-CH ${all.length - msaN} · MSA ${msaN}</small></div>
        <div><b>${s.seen}</b><span>vues</span><small>${Math.round(100 * s.seen / all.length)} % du total</small></div>
        <div><b>${s.pct == null ? '—' : s.pct + ' %'}</b><span>réussite</span><small>dernière réponse</small></div>
        <div><b>${s.mast}</b><span>maîtrisées</span><small>2 bonnes d'affilée</small></div>
        <div class="${s.due ? 'hot' : ''}"><b>${s.due}</b><span>à revoir</span><small>aujourd'hui</small></div>
      </div>
      ${_naqBar(s)}
    </div>
    <div class="naq-launch">
      <button class="naq-card primary" onclick="naqStartMix()"><span class="naq-ic">▶</span><b>Série du jour</b><small>${NAQ.n} questions : à revoir, puis ratées, puis nouvelles — toutes les normes mélangées</small></button>
      <button class="naq-card" onclick="naqStartKind('wrong')"><span class="naq-ic">❌</span><b>Mes erreurs</b><small>${s.wrong} question${s.wrong > 1 ? 's' : ''} dont la dernière réponse était fausse</small></button>
      <button class="naq-card" onclick="naqStartKind('new')"><span class="naq-ic">🆕</span><b>Jamais vues</b><small>${all.length - s.seen} questions jamais tentées</small></button>
      <button class="naq-card" onclick="naqStartKind('es')"><span class="naq-ic">🎓</span><b>Format EXPERTsuisse</b><small>${es} phrases à compléter, comme à l'examen</small></button>
      <button class="naq-card" onclick="naqStartKind('vf')"><span class="naq-ic">✅</span><b>Vrai ou faux</b><small>${vf} affirmations à trancher</small></button>
      <button class="naq-card" onclick="naqStartExam()"><span class="naq-ic">⏱</span><b>Examen blanc</b><small>30 questions, 90 s par question, correction à la fin</small></button>
    </div>
    <div class="naq-tools"><span>Questions par série :</span><div class="na-seg sm">${nOpts}</div><span>Afficher :</span><div class="na-seg sm">${filt}</div></div>
    <div class="na-tip">📊 <b>Ta maîtrise norme par norme.</b> Touche une ligne (ou ▶) pour une série sur cette norme ou cette partie du MSA. Ta progression est la même que dans l'onglet QCM et ton carnet d'erreurs.</div>
    <h3 class="naq-sh">📗 MSA — contrôle ordinaire</h3>
    <div class="naq-rows">${msaRows || '<div class="na-empty">Rien à afficher avec ce filtre.</div>'}</div>
    <h3 class="naq-sh">📘 NA-CH — par bloc</h3>
    ${blocs || '<div class="na-empty">Rien à afficher avec ce filtre.</div>'}`;
}
function naqSetN(v) { NAQ.n = v; _naqSavePrefs(); _naqRerender(); }
function naqSetFilter(f) { NAQ.filter = f; _naqSavePrefs(); _naqRerender(); }
function _naqIsEs(q) { return /\(Identifiez la (?:réponse|les réponses) correcte/.test(q.question || ''); }

// ── Lancement ────────────────────────────────────────────────────────
async function _naqEnsure() {
    if (!NA.data || !document.getElementById('naRoot')) {
        NA.pending = { view: 'qcm' }; navigate('normes');
        for (let i = 0; i < 50 && !(NA.data && document.getElementById('naRoot')); i++) await new Promise(r => setTimeout(r, 100));
    }
    if (NA.view !== 'qcm') naSetView('qcm');
    await _naqLoad();
}
function _naqBegin(list, title, mode, empty) {
    if (!list.length) { if (typeof _naToast === 'function') _naToast(empty || 'Aucune question dans cette sélection.'); return; }
    NAQ.s = { title, mode: mode || 'train', qs: list, i: 0, ans: [], t0: Date.now(), qt0: Date.now(), timer: null };
    if (mode === 'exam') NAQ.s.end = Date.now() + list.length * 90000;
    _naqRerender(); _naScrollTop(); _naqTick();
}
async function naqStartGroup(g) {
    await _naqEnsure();
    const pool = NAQ.byGroup[g] || [];
    const [code] = _naqGroupLabel(g);
    _naqBegin(_naqPick(pool, Math.min(NAQ.n, pool.length)), code);
}
async function naqStartBloc(i) {
    await _naqEnsure();
    const bl = NA.data.blocs[+i];
    const pool = bl.n.flatMap(id => NAQ.byGroup[id] || []);
    _naqBegin(_naqPick(pool, NAQ.n, 4), bl.t);
}
async function naqStartMix() { await _naqEnsure(); _naqBegin(_naqPick(NAQ.qs, NAQ.n, 3), 'Série du jour'); }
async function naqStartKind(k) {
    await _naqEnsure();
    let pool = NAQ.qs, title = '';
    if (k === 'wrong') { pool = NAQ.qs.filter(q => { const st = _naqSt(q.id); return st && st.attempts && !st.last_was_correct; }); title = 'Mes erreurs'; }
    if (k === 'new') { pool = NAQ.qs.filter(q => { const st = _naqSt(q.id); return !st || !st.attempts; }); title = 'Jamais vues'; }
    if (k === 'es') { pool = NAQ.qs.filter(_naqIsEs); title = 'Format EXPERTsuisse'; }
    if (k === 'vf') { pool = NAQ.qs.filter(q => q.type === 'vrai_faux'); title = 'Vrai ou faux'; }
    _naqBegin(_naqPick(pool, NAQ.n, k === 'wrong' ? 0 : 3), title, null, k === 'wrong' ? 'Aucune erreur à retravailler pour l\'instant 🎉' : k === 'new' ? 'Tu as déjà vu toutes les questions 👏' : null);
}
async function naqStartExam() { await _naqEnsure(); _naqBegin(_naqPick(NAQ.qs, 30, 2), 'Examen blanc NA-CH & MSA', 'exam'); }
// Appelé par naQcm(id) (fiches, cours, entraînement) : série sur la norme / la partie, ou mélange.
function naqStartFor(id) { if (id && NAQ_MSA_PARTS[id] || (id && NA.data && NA.data.byId[id])) naqStartGroup(id); else naqStartMix(); }

// ── Lecteur ──────────────────────────────────────────────────────────
function _naqLeftTxt(s) { const left = Math.max(0, Math.round((s.end - Date.now()) / 1000)); return Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); }
function _naqTick() {
    const s = NAQ.s;
    if (!s || s.mode !== 'exam') return;
    clearInterval(s.timer);
    s.timer = setInterval(() => {
        if (NAQ.s !== s) { clearInterval(s.timer); return; }
        const el = document.getElementById('naqTimer');
        const left = Math.max(0, Math.round((s.end - Date.now()) / 1000));
        if (el) el.textContent = _naqLeftTxt(s);
        if (left <= 0) { clearInterval(s.timer); _naqFinish(); }
    }, 1000);
}
function _naqOptsHtml(q, a, reveal) {
    const opts = q.type === 'vrai_faux' ? [[true, 'Vrai'], [false, 'Faux']] : (q.options || []).map((o, i) => [i, o]);
    return `<div class="naq-opts${q.type === 'vrai_faux' ? ' vf' : ''}">${opts.map(([v, t], k) => {
        let cls = '';
        if (a && reveal) { if (v === q.answer) cls = ' good'; else if (v === a.choice) cls = ' bad'; else cls = ' dim'; }
        else if (a && v === a.choice) cls = ' picked';
        return `<button class="naq-opt${cls}" ${a && reveal ? 'disabled' : ''} onclick="naqAnswer(${JSON.stringify(v)})"><span class="naq-k">${q.type === 'vrai_faux' ? (v ? 'V' : 'F') : 'ABCDEFG'[k]}</span><span>${_naEsc(t)}</span></button>`;
    }).join('')}</div>`;
}
function _naqLinks(q) {
    const na = q.na || [], out = [];
    if (na[0] === 'msa' && na[1]) {
        out.push(`<button class="na-btn sm" onclick="${_naOn('naOpenSec', na[1])}">📍 Ouvrir le MSA (${_naEsc(na[1])})</button>`);
        out.push(`<button class="na-btn sm" onclick="${_naOn('naCoursOpenMsa', na[1])}">📖 Leçon du MSA</button>`);
    } else if (na[0]) {
        out.push(`<button class="na-btn sm" onclick="${_naOn('naOpenPar', na[0], na[1] || '')}">📍 Ouvrir la NA-CH${na[1] ? ' par. ' + _naEsc(na[1]) : ''}</button>`);
        out.push(`<button class="na-btn sm" onclick="${_naOn('naCoursOpenNorm', na[0])}">📖 Cours de la norme</button>`);
    }
    return out.join('');
}
function _naqPlayHtml() {
    const s = NAQ.s;
    if (s.done) return _naqSummaryHtml();
    const q = s.qs[s.i], a = s.ans[s.i], exam = s.mode === 'exam';
    const [code] = _naqGroupLabel(q._g);
    const diff = { easy: 'facile', medium: 'moyen', hard: 'difficile' }[q.difficulty] || '';
    const right = a ? a.ok : null;
    const fb = a && !exam ? `<div class="naq-fb ${right ? 'ok' : 'ko'}"><b>${right ? '✅ Juste !' : '❌ Pas tout à fait.'}</b>${right ? '' : ` Bonne réponse : <b>${_naEsc(_naqChoiceText(q, q.answer))}</b>`}
        <p>${_naEsc(q.explanation || '')}</p><div class="na-actions">${_naqLinks(q)}</div></div>` : '';
    const last = s.i === s.qs.length - 1;
    const nav = exam
        ? `<div class="naq-nav"><button class="na-btn" ${s.i ? '' : 'disabled'} onclick="naqGo(-1)">← Précédente</button><button class="na-btn primary" onclick="${last ? 'naqFinish()' : 'naqGo(1)'}">${last ? 'Terminer et corriger' : 'Suivante →'}</button></div>`
        : (a ? `<div class="naq-nav"><span></span><button class="na-btn primary" id="naqNext" onclick="naqNext()">${last ? 'Voir le bilan' : 'Question suivante →'}</button></div>` : '');
    const answered = s.ans.filter(Boolean).length;
    return `<div class="naq-play">
      <div class="naq-top"><button class="na-back" onclick="naqQuit()">← Quitter la série</button>
        <span class="naq-title">${_naEsc(s.title)}</span>
        ${exam ? `<span class="naq-timer">⏱ <b id="naqTimer">${_naqLeftTxt(s)}</b></span>` : `<span class="naq-score">${s.ans.filter(x => x && x.ok).length}/${answered} juste${answered > 1 ? 's' : ''}</span>`}</div>
      <div class="naq-pbar"><i style="width:${(100 * (s.i + (a ? 1 : 0)) / s.qs.length).toFixed(1)}%"></i></div>
      <div class="naq-q">
        <div class="naq-meta"><span class="naq-code ${NAQ_MSA_PARTS[q._g] ? 'msa' : 'nach'}">${_naEsc(code)}</span><span>Question ${s.i + 1} / ${s.qs.length}</span>${diff ? `<span class="naq-diff ${q.difficulty}">${diff}</span>` : ''}${_naqIsEs(q) ? '<span class="naq-es">🎓 EXPERTsuisse</span>' : ''}</div>
        <div class="naq-qt">${_naEsc(q.question)}</div>
        ${_naqOptsHtml(q, a, !exam)}
        ${fb}${nav}
      </div></div>`;
}
function _naqChoiceText(q, c) { return q.type === 'vrai_faux' ? (c ? 'Vrai' : 'Faux') : String((q.options || [])[c] == null ? '' : q.options[c]); }
async function naqAnswer(v) {
    const s = NAQ.s; if (!s || s.done) return;
    const q = s.qs[s.i];
    if (s.mode !== 'exam' && s.ans[s.i]) return;
    const ok = v === q.answer;
    s.ans[s.i] = { choice: v, ok, ms: Date.now() - s.qt0 };
    if (s.mode !== 'exam') await _naqRecord(q, s.ans[s.i]);
    _naqRerender();
    if (s.mode !== 'exam') { const n = document.getElementById('naqNext'); if (n) n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
}
async function _naqRecord(q, a, noRefresh) {
    try { await api('qcm_record_attempt', q.id, a.ok, String(a.choice), null, a.ms, null, q.module, q.norm_code); } catch (e) { console.warn('qcm_record_attempt', e); }
    try { if (typeof errbookRecord === 'function') errbookRecord(q, a.ok, _naqChoiceText(q, a.choice), 'qcm'); } catch (e) {}
    if (!noRefresh) await _naqRefreshTr();
}
async function _naqRefreshTr() {
    try { const t = await api('get_qcm_tracking_data'); if (t) { NAQ.tr = t; NAQ.tr.stats = t.stats || {}; } } catch (e) {}
}
function naqNext() { const s = NAQ.s; if (!s) return; if (s.i >= s.qs.length - 1) { _naqFinish(); return; } s.i++; s.qt0 = Date.now(); _naqRerender(); _naScrollTop(); }
function naqGo(d) { const s = NAQ.s; if (!s) return; s.i = Math.max(0, Math.min(s.qs.length - 1, s.i + d)); s.qt0 = Date.now(); _naqRerender(); }
function naqFinish() {
    const s = NAQ.s; if (!s) return;
    const left = s.qs.length - s.ans.filter(Boolean).length;
    if (left && !confirm(left + ' question(s) sans réponse. Terminer quand même ?')) return;
    _naqFinish();
}
async function _naqFinish() {
    const s = NAQ.s; if (!s || s.done) return;
    clearInterval(s.timer);
    if (s.mode === 'exam') { for (let i = 0; i < s.qs.length; i++) if (s.ans[i]) await _naqRecord(s.qs[i], s.ans[i], true); await _naqRefreshTr(); }
    s.done = true; s.t1 = Date.now();
    _naqRerender(); _naScrollTop();
}
function naqQuit() { if (NAQ.s) clearInterval(NAQ.s.timer); NAQ.s = null; _naqRerender(); _naScrollTop(); }
function naqRetryWrong() {
    const s = NAQ.s; if (!s) return;
    const wrong = s.qs.filter((q, i) => !s.ans[i] || !s.ans[i].ok);
    _naqBegin(_naqShuffle(wrong), 'Reprise des questions ratées');
}
function _naqSummaryHtml() {
    const s = NAQ.s, n = s.qs.length, good = s.ans.filter(a => a && a.ok).length, pct = Math.round(100 * good / n);
    const mins = Math.max(1, Math.round((s.t1 - s.t0) / 60000));
    const byG = {};
    s.qs.forEach((q, i) => { const g = byG[q._g] = byG[q._g] || { n: 0, ok: 0 }; g.n++; if (s.ans[i] && s.ans[i].ok) g.ok++; });
    const groups = Object.entries(byG).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([g, v]) => `<span class="naq-chip ${v.ok === v.n ? 'ok' : v.ok ? 'mid' : 'ko'}" onclick="${_naOn('naqStartGroup', g)}">${_naEsc(_naqGroupLabel(g)[0])} ${v.ok}/${v.n}</span>`).join('');
    const wrong = s.qs.map((q, i) => [q, s.ans[i]]).filter(([q, a]) => !a || !a.ok);
    const msg = pct >= 85 ? '🏆 Excellent !' : pct >= 65 ? '👍 Bien joué.' : pct >= 40 ? '💪 Continue, ça rentre.' : '📖 Reprends les cours de ces normes.';
    return `<div class="naq-play">
      <div class="naq-top"><button class="na-back" onclick="naqQuit()">← Retour aux QCM</button><span class="naq-title">${_naEsc(s.title)}</span></div>
      <div class="naq-sum"><div class="naq-ring" style="--p:${pct}"><b>${pct} %</b><small>${good}/${n}</small></div>
        <div><h3>${msg}</h3><p>${n} questions en ${mins} min.${s.mode === 'exam' ? ' Réponses enregistrées dans ton suivi.' : ''}</p>
        <div class="na-actions">${wrong.length ? `<button class="na-btn primary" onclick="naqRetryWrong()">🔁 ${wrong.length > 1 ? 'Refaire les ' + wrong.length + ' ratées' : 'Refaire la ratée'}</button>` : ''}<button class="na-btn" onclick="naqStartMix()">▶ Nouvelle série</button><button class="na-btn" onclick="naqQuit()">📊 Tableau de maîtrise</button></div></div></div>
      <h3 class="naq-sh">Par norme <small>touche pour t'entraîner dessus</small></h3><div class="naq-chips">${groups}</div>
      ${wrong.length ? `<h3 class="naq-sh">À revoir</h3>${wrong.map(([q, a]) => `<div class="naq-wrong"><div class="naq-meta"><span class="naq-code ${NAQ_MSA_PARTS[q._g] ? 'msa' : 'nach'}">${_naEsc(_naqGroupLabel(q._g)[0])}</span></div>
        <div class="naq-qt sm">${_naEsc(q.question)}</div>
        <div class="naq-ans">${a ? `<span class="ko">Ta réponse : ${_naEsc(_naqChoiceText(q, a.choice))}</span>` : '<span class="ko">Pas de réponse</span>'}<span class="ok">Bonne réponse : ${_naEsc(_naqChoiceText(q, q.answer))}</span></div>
        <details><summary>Pourquoi ?</summary><p>${_naEsc(q.explanation || '')}</p><div class="na-actions">${_naqLinks(q)}</div></details></div>`).join('')}` : ''}
    </div>`;
}

// Raccourcis clavier : 1-4 / A-D / V-F pour répondre, Entrée pour continuer
document.addEventListener('keydown', e => {
    if (!NAQ.s || NAQ.s.done || NA.view !== 'qcm' || !document.querySelector('.naq-play')) return;
    if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
    if (document.querySelector('.na-vw.on, #naModal.on')) return;
    const q = NAQ.s.qs[NAQ.s.i], k = e.key.toLowerCase();
    if (k === 'enter') { const n = document.getElementById('naqNext'); if (n) { e.preventDefault(); n.click(); } return; }
    if (q.type === 'vrai_faux') { if (k === 'v' || k === '1') naqAnswer(true); else if (k === 'f' || k === '2') naqAnswer(false); return; }
    const idx = '1234567'.indexOf(k) >= 0 ? '1234567'.indexOf(k) : 'abcdefg'.indexOf(k);
    if (idx >= 0 && idx < (q.options || []).length) naqAnswer(idx);
});

(function _naqStyles() {
    if (document.getElementById('naqStyles')) return;
    const s = document.createElement('style');
    s.id = 'naqStyles';
    s.textContent = `
.naq-hero { padding:14px 16px; margin:0 0 12px; border-radius:18px; border:1px solid var(--na-bd); background:linear-gradient(135deg, color-mix(in srgb, var(--na-acc) 14%, var(--na-card)), var(--na-card)); }
.naq-kpis { display:grid; grid-template-columns:repeat(5, 1fr); gap:8px; margin-bottom:10px; }
.naq-kpis div { display:flex; flex-direction:column; padding:8px 10px; border-radius:12px; background:var(--na-card); border:1px solid var(--na-bd); }
.naq-kpis div.hot { border-color:color-mix(in srgb, #f59e0b 60%, var(--na-bd)); }
.naq-kpis b { font-size:20px; color:var(--na-tx); } .naq-kpis span { font-size:12.5px; font-weight:700; color:var(--na-soft); } .naq-kpis small { font-size:11px; color:var(--na-mut); }
.naq-bar { display:flex; height:9px; border-radius:99px; overflow:hidden; background:var(--na-card2); border:1px solid var(--na-bd); min-width:60px; }
.naq-bar i { display:block; height:100%; } .naq-bar i.m { background:var(--na-ok); } .naq-bar i.o { background:#60a5fa; } .naq-bar i.k { background:var(--na-ko); }
.naq-launch { display:grid; grid-template-columns:repeat(auto-fill, minmax(210px, 1fr)); gap:8px; margin:0 0 12px; }
.naq-card { display:flex; flex-direction:column; gap:3px; align-items:flex-start; text-align:left; padding:12px 14px; border-radius:16px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-tx); font:inherit; cursor:pointer; }
.naq-card:hover { border-color:var(--na-acc); }
.naq-card.primary { background:linear-gradient(135deg, var(--na-acc), color-mix(in srgb, var(--na-acc) 60%, #7c3aed)); border-color:transparent; color:#fff; }
.naq-card.primary small { color:rgba(255,255,255,.88); }
.naq-card b { font-size:15px; } .naq-card small { font-size:12.5px; color:var(--na-mut); line-height:1.4; }
.naq-ic { font-size:20px; }
.naq-tools { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:0 0 10px; font-size:13px; color:var(--na-mut); }
.na-seg.sm button { padding:5px 10px; font-size:12.5px; }
.naq-sh { margin:16px 2px 8px; font-size:16px; color:var(--na-tx); } .naq-sh small { font-weight:500; font-size:12px; color:var(--na-mut); margin-left:6px; }
.naq-bloc { margin:0 0 10px; padding:10px; border-radius:16px; border:1px solid var(--na-bd); background:var(--na-card); }
.naq-bloc-h { display:flex; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap; }
.naq-bloc-h h3 { margin:0; font-size:14.5px; flex:1; min-width:160px; color:var(--na-tx); }
.naq-dot { width:12px; height:12px; border-radius:50%; background:var(--c); }
.naq-bloc-m { font-size:12px; color:var(--na-mut); }
.naq-rows { display:grid; gap:6px; }
.naq-row { display:grid; grid-template-columns:minmax(0, 1fr) 150px 70px 62px 128px 36px; align-items:center; gap:8px; padding:7px 8px; border-radius:12px; border:1px solid var(--na-bd); background:var(--na-card2); }
.naq-row.ko { border-color:color-mix(in srgb, var(--na-ko) 45%, var(--na-bd)); }
.naq-row.ok { border-color:color-mix(in srgb, var(--na-ok) 45%, var(--na-bd)); }
.naq-row-main { display:flex; align-items:center; gap:8px; min-width:0; background:none; border:0; padding:0; font:inherit; color:var(--na-tx); text-align:left; cursor:pointer; }
.naq-code { flex:0 0 auto; padding:2px 8px; border-radius:8px; font-size:12px; font-weight:800; background:color-mix(in srgb, var(--na-acc) 14%, transparent); color:var(--na-acc); white-space:nowrap; }
.naq-code.msa { background:color-mix(in srgb, var(--na-msa) 14%, transparent); color:var(--na-msa); }
.naq-t { font-size:13.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.naq-prog { display:flex; flex-direction:column; gap:3px; } .naq-prog small, .naq-num small { font-size:11px; color:var(--na-mut); }
.naq-num { display:flex; flex-direction:column; align-items:center; font-weight:800; font-size:14px; color:var(--na-tx); } .naq-num i { font-style:normal; color:var(--na-mut); font-weight:500; }
.naq-lv { font-size:12px; color:var(--na-soft); white-space:nowrap; }
.naq-go { width:32px; height:32px; border-radius:50%; border:0; background:var(--na-acc); color:#fff; font-size:12px; cursor:pointer; }
.naq-play { max-width:820px; margin:0 auto; }
.naq-top { display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:8px; }
.naq-top .na-back { margin:0; }
.naq-title { flex:1; font-weight:800; color:var(--na-tx); min-width:120px; }
.naq-score, .naq-timer { font-size:13px; color:var(--na-mut); } .naq-timer b { color:var(--na-tx); font-size:16px; }
.naq-pbar { height:6px; border-radius:99px; background:var(--na-card2); overflow:hidden; margin-bottom:10px; } .naq-pbar i { display:block; height:100%; background:var(--na-acc); transition:width .25s; }
.naq-q, .naq-wrong { padding:16px; border-radius:18px; border:1px solid var(--na-bd); background:var(--na-card); }
.naq-wrong { padding:12px 14px; margin-bottom:8px; }
.naq-meta { display:flex; flex-wrap:wrap; align-items:center; gap:8px; font-size:12.5px; color:var(--na-mut); margin-bottom:8px; }
.naq-diff { padding:1px 8px; border-radius:99px; border:1px solid var(--na-bd); } .naq-diff.hard { color:var(--na-ko); } .naq-diff.easy { color:var(--na-ok); }
.naq-es { padding:1px 8px; border-radius:99px; background:color-mix(in srgb, #f59e0b 16%, transparent); color:#b45309; font-weight:700; }
.naq-qt { white-space:pre-line; font-size:16.5px; line-height:1.55; font-weight:650; color:var(--na-tx); margin-bottom:12px; } .naq-qt.sm { font-size:14.5px; margin-bottom:6px; }
.naq-opts { display:grid; gap:8px; } .naq-opts.vf { grid-template-columns:1fr 1fr; }
.naq-opt { display:flex; gap:10px; align-items:flex-start; text-align:left; padding:11px 12px; border-radius:14px; border:1.5px solid var(--na-bd); background:var(--na-card2); color:var(--na-tx); font:inherit; font-size:15px; line-height:1.45; cursor:pointer; }
.naq-opt:hover:not([disabled]) { border-color:var(--na-acc); }
.naq-k { flex:0 0 26px; height:26px; display:grid; place-items:center; border-radius:8px; background:var(--na-card); border:1px solid var(--na-bd); font-weight:800; font-size:13px; }
.naq-opt.picked { border-color:var(--na-acc); background:color-mix(in srgb, var(--na-acc) 10%, var(--na-card2)); }
.naq-opt.good { border-color:var(--na-ok); background:color-mix(in srgb, var(--na-ok) 13%, var(--na-card2)); }
.naq-opt.bad { border-color:var(--na-ko); background:color-mix(in srgb, var(--na-ko) 12%, var(--na-card2)); }
.naq-opt.dim { opacity:.55; } .naq-opt[disabled] { cursor:default; }
.naq-fb { margin-top:12px; padding:12px 14px; border-radius:14px; border:1px solid var(--na-bd); font-size:14.5px; color:var(--na-soft); }
.naq-fb.ok { border-color:color-mix(in srgb, var(--na-ok) 50%, var(--na-bd)); background:color-mix(in srgb, var(--na-ok) 8%, transparent); }
.naq-fb.ko { border-color:color-mix(in srgb, var(--na-ko) 50%, var(--na-bd)); background:color-mix(in srgb, var(--na-ko) 7%, transparent); }
.naq-fb b { color:var(--na-tx); } .naq-fb p, .naq-wrong p { white-space:pre-line; margin:8px 0; line-height:1.55; }
.naq-fb .na-actions, .naq-wrong .na-actions { margin:6px 0 0; }
.naq-nav { display:flex; justify-content:space-between; gap:8px; margin-top:12px; }
.naq-sum { display:flex; align-items:center; gap:18px; padding:16px; border-radius:18px; border:1px solid var(--na-bd); background:var(--na-card); margin-bottom:8px; }
.naq-sum h3 { margin:0 0 4px; color:var(--na-tx); } .naq-sum p { margin:0 0 8px; color:var(--na-mut); font-size:13.5px; }
.naq-ring { flex:none; width:96px; height:96px; border-radius:50%; display:flex; flex-direction:column; align-items:center; justify-content:center; background:radial-gradient(closest-side, var(--na-card) 76%, transparent 78%), conic-gradient(var(--na-ok) calc(var(--p) * 1%), var(--na-card2) 0); }
.naq-ring b { font-size:21px; color:var(--na-tx); } .naq-ring small { font-size:12px; color:var(--na-mut); }
.naq-chips { display:flex; flex-wrap:wrap; gap:6px; }
.naq-chip { padding:4px 10px; border-radius:99px; font-size:12.5px; font-weight:700; border:1px solid var(--na-bd); cursor:pointer; }
.naq-chip.ok { color:var(--na-ok); } .naq-chip.mid { color:#d97706; } .naq-chip.ko { color:var(--na-ko); }
.naq-ans { display:flex; flex-direction:column; gap:3px; font-size:13.5px; } .naq-ans .ko { color:var(--na-ko); } .naq-ans .ok { color:var(--na-ok); font-weight:700; }
.naq-wrong summary { cursor:pointer; color:var(--na-acc); font-size:13px; margin-top:6px; }
@media (max-width: 860px) {
  .naq-kpis { grid-template-columns:repeat(3, 1fr); }
  .naq-row { grid-template-columns:minmax(0,1fr) 60px 56px 32px; grid-template-areas:'main acc due go' 'prog prog lv lv'; row-gap:4px; }
  .naq-row-main { grid-area:main; } .naq-prog { grid-area:prog; } .naq-num.acc { grid-area:acc; } .naq-num.due { grid-area:due; } .naq-lv { grid-area:lv; text-align:right; } .naq-go { grid-area:go; }
  .naq-prog { flex-direction:row; align-items:center; gap:6px; } .naq-prog .naq-bar { flex:1; }
}
@media (max-width: 480px) {
  .naq-kpis { grid-template-columns:repeat(6, 1fr); gap:6px; } .naq-kpis div { grid-column:span 2; padding:6px 8px; } .naq-kpis div:nth-child(n+4) { grid-column:span 3; }
  .naq-kpis b { font-size:17px; } .naq-kpis span { font-size:11.5px; } .naq-kpis small { display:none; }
  .naq-launch { grid-template-columns:1fr 1fr; } .naq-card { padding:10px 11px; } .naq-card small { font-size:11.5px; }
  .naq-card.primary { grid-column:span 2; }
  .naq-qt { font-size:15.5px; } .naq-opt { font-size:14.5px; }
  .naq-sum { flex-direction:column; text-align:center; } .naq-sum .na-actions { justify-content:center; }
  .naq-row { grid-template-columns:minmax(0,1fr) 50px 48px 32px; gap:6px; padding:7px; }
  .naq-row-main { flex-direction:column; align-items:flex-start; gap:3px; }
  .naq-row-main .naq-t { white-space:normal; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; font-size:13px; line-height:1.3; }
  .naq-num { font-size:13px; } .naq-num small { font-size:10px; } .naq-lv { font-size:11px; }
}`;
    document.head.appendChild(s);
})();
