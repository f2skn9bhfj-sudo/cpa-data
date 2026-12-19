/* ═══════════════════════════════════════════════════════════
   Swiss CPA Revision — Module QCM (version avancée)
   ═══════════════════════════════════════════════════════════

   FEATURES :
   • Filtres : module, difficulté, type, norme
   • Presets : Flash / Standard / Session / Examen blanc
   • Sélections spéciales : Favoris ⭐ · Points faibles · Due SR · Mes erreurs
   • Mode Examen blanc (100 Q · 3h · timer · pas de feedback)
   • Mode Standard / Correction / Deep-dive
   • Bookmarks + Notes par question
   • Confidence rating (Sûr / Devine)
   • Spaced Repetition (SM-2 simplifié)
   • Stats par question (accuracy, times answered, avg time)
   • Radar de maîtrise par module
   • Score d'examen prédit
   • Historique des sessions
   • Raccourcis clavier (1-4, Enter, B, N, S, F)
   • Shuffle des options (anti-mémorisation)
   • Skip & return (report à la fin de session)
   • Link-to-source (ouvre la norme associée)
   • Pause intelligente / Resume session
*/

const qcm = {
    // Catalogue
    catalog: [],          // questions brutes
    summary: [],          // résumé par module

    // Tracking persistent (chargé au démarrage)
    tracking: {
        stats: {},        // qid -> {attempts, correct, accuracy, avg_time_ms, last_at, streak}
        bookmarks: {},    // qid -> {starred, note}
        due_ids: [],
        counts: {},
    },

    // UI state
    _view: 'setup',       // setup | quiz | result | history
    _container: null,

    // Filtres (setup)
    filters: {
        modules: new Set(),
        diffs: new Set(),
        types: new Set(),
        norms: new Set(),
    },
    preset: 'standard',
    count: 20,
    mode: 'training',     // training | exam_review | exam_blind
    order: 'random',      // random | module
    shuffleOptions: true,
    specialSelection: null,  // null | 'starred' | 'weak' | 'due' | 'recent_wrong'

    // Session en cours
    session: null,        // {id, questions, answers, start, currentIdx, skipped, timer}
};


// ══════════════════════════════════════════════════════════════
// PERSISTENCE LOCALE (filtres, session en cours, ...)
// ══════════════════════════════════════════════════════════════

const QCM_STATE_LS_KEY = 'swisscpa_qcm_state';
const QCM_STATE_TTL_MS = 24 * 3600 * 1000; // 24 h

function _qcmSaveState() {
    try {
        const s = qcm.session;
        const payload = {
            savedAt: Date.now(),
            view: qcm._view || null,
            preset: qcm.preset, count: qcm.count,
            mode: qcm.mode, order: qcm.order,
            shuffleOptions: qcm.shuffleOptions,
            specialSelection: qcm.specialSelection || null,
            filters: {
                modules: [...qcm.filters.modules],
                diffs:   [...qcm.filters.diffs],
                types:   [...qcm.filters.types],
                norms:   [...qcm.filters.norms],
            },
            session: s ? {
                id: s.id || null,
                questionIds: (s.questions || []).map(q => q.id),
                answers: s.answers || [],
                currentIdx: s.currentIdx || 0,
                start: s.start, mode: s.mode,
                speedMode: !!s.speedMode, isExam: !!s.isExam,
                timerSeconds: s.timerSeconds || null,
                skipped: s.skipped ? [...s.skipped] : [],
                elapsedMs: Date.now() - (s.start || Date.now()),
            } : null,
        };
        localStorage.setItem(QCM_STATE_LS_KEY, JSON.stringify(payload));
    } catch (e) { /* localStorage plein ou désactivé */ }
}

function _qcmLoadState() {
    try {
        const raw = localStorage.getItem(QCM_STATE_LS_KEY);
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (!data || !data.savedAt) return null;
        if (Date.now() - data.savedAt > QCM_STATE_TTL_MS) {
            localStorage.removeItem(QCM_STATE_LS_KEY);
            return null;
        }
        return data;
    } catch (_) { return null; }
}

function _qcmClearState() {
    try { localStorage.removeItem(QCM_STATE_LS_KEY); } catch (_) {}
}

// Reprend une session QCM persistée (bannière "↩ Reprendre la session QCM ?").
function _qcmResumeFromSaved() {
    const saved = _qcmLoadState();
    if (!saved) { _qcmRenderSetup(); return; }

    // Restaure les filtres (toujours utile, même hors session active).
    if (saved.filters) {
        qcm.filters.modules = new Set(saved.filters.modules || []);
        qcm.filters.diffs   = new Set(saved.filters.diffs   || []);
        qcm.filters.types   = new Set(saved.filters.types   || []);
        qcm.filters.norms   = new Set(saved.filters.norms   || []);
    }
    if (saved.preset) qcm.preset = saved.preset;
    if (saved.count) qcm.count = saved.count;
    if (saved.mode)  qcm.mode  = saved.mode;
    if (saved.order) qcm.order = saved.order;
    if (typeof saved.shuffleOptions === 'boolean') qcm.shuffleOptions = saved.shuffleOptions;
    qcm.specialSelection = saved.specialSelection || null;

    // Si une session était en cours et reconstructible depuis le catalogue, la rétablir.
    if (saved.session && Array.isArray(saved.session.questionIds) && saved.session.questionIds.length) {
        const map = {};
        for (const q of qcm.catalog) map[q.id] = q;
        const qs = saved.session.questionIds.map(id => map[id]).filter(Boolean);
        if (qs.length === saved.session.questionIds.length) {
            qcm.session = {
                id: saved.session.id || null,
                questions: qs,
                answers: saved.session.answers && saved.session.answers.length === qs.length
                    ? saved.session.answers
                    : new Array(qs.length).fill(null),
                currentIdx: Math.min(saved.session.currentIdx || 0, qs.length - 1),
                start: Date.now() - (saved.session.elapsedMs || 0),
                questionStart: Date.now(),
                mode: saved.session.mode || 'training',
                speedMode: !!saved.session.speedMode,
                isExam: !!saved.session.isExam,
                timerSeconds: saved.session.timerSeconds || null,
                skipped: new Set(saved.session.skipped || []),
            };
            _qcmRenderQuestion();
            return;
        }
    }
    // Sinon : juste retomber sur le setup avec filtres restaurés.
    _qcmRenderSetup();
}


// ══════════════════════════════════════════════════════════════
// ENTRY POINT
// ══════════════════════════════════════════════════════════════

async function renderQcm(container) {
    qcm._container = container;
    qcm._view = 'setup';

    _qcmInjectStyles();

    if (!qcm.catalog.length) {
        container.innerHTML = `<div style="padding:40px;text-align:center;color:#64748b">Chargement des questions…</div>`;
        try {
            const data = await api('get_qcm_catalog');
            qcm.catalog = (data && data.questions) || [];
            qcm.summary = (data && data.summary) || [];
            // Modules dans l'ordre M1 → M16 puis l'annuaire ISA, avec leur vrai nom.
            const ord = m => m === 'AUDIT' ? 99 : (parseInt(String(m).replace(/\D/g, ''), 10) || 98);
            qcm.summary.sort((x, y) => ord(x.module) - ord(y.module));
            try {
                const mods = await api('get_modules');
                const nm = {};
                (mods || []).forEach(m => { nm[m.code] = m.name; });
                qcm.summary.forEach(s => { if (nm[s.module]) s.module_name = nm[s.module]; });
            } catch (e) { /* noms facultatifs */ }
        } catch (e) {
            container.innerHTML = `<div style="padding:40px;text-align:center;color:#ef4444">Erreur catalogue : ${escapeHtml(String(e))}</div>`;
            return;
        }
    }

    // Load tracking snapshot
    try {
        const t = await api('get_qcm_tracking_data');
        qcm.tracking = t || { stats: {}, bookmarks: {}, due_ids: [], counts: {} };
    } catch (e) {
        console.warn('qcm tracking load failed:', e);
    }

    _qcmBindKeys();

    // Arrivée depuis l'accueil (« Plan du jour ») : la série démarre directement.
    if (window._qcmPlanPending) {
        const p = window._qcmPlanPending;
        window._qcmPlanPending = null;
        if (await _qcmStartPlan(p)) return;
    }
    // Arrivée depuis les Modules (page IFRS, fiche d'une norme ou « Lancer cette série » d'une leçon).
    let focus = window._qcmFocusPending || null;
    window._qcmFocusPending = null;
    if (!focus) {
        try {
            const raw = sessionStorage.getItem('qcmLessonFilter');
            if (raw) { sessionStorage.removeItem('qcmLessonFilter'); focus = Object.assign({ n: 30 }, JSON.parse(raw)); }
        } catch (e) { /* stockage indisponible */ }
    }
    if (focus && _qcmStartFocus(focus)) return;

    // Bannière "↩ Reprendre la session QCM ?" si état présent et < 24 h.
    const saved = _qcmLoadState();
    if (saved) {
        const hasLiveSession = saved.session && Array.isArray(saved.session.questionIds) && saved.session.questionIds.length;
        const ageMin = Math.round((Date.now() - saved.savedAt) / 60000);
        const subtitle = hasLiveSession
            ? `Session en cours : ${saved.session.questionIds.length} questions · ${saved.session.currentIdx + 1}<sup>e</sup> en cours`
            : `Filtres et réglages restaurés (il y a ${ageMin} min)`;
        container.innerHTML = `
            <div class="qcm-resume-banner" style="margin:18px 0;padding:14px 18px;background:linear-gradient(135deg,#1e3a5f22,#3b82f622);border:1px solid #3b82f6;border-radius:10px;display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap">
                <div>
                    <div style="font-size:14px;color:#93c5fd;font-weight:600">↩ Reprendre la session QCM ?</div>
                    <div style="font-size:12px;color:#cbd5e1;margin-top:4px">${subtitle}</div>
                </div>
                <div style="display:flex;gap:8px">
                    <button class="btn btn-primary" onclick="_qcmResumeFromSaved()">Reprendre</button>
                    <button class="btn btn-outline" onclick="_qcmDiscardSavedState()">Ignorer</button>
                </div>
            </div>
            <div id="qcmSetupAnchor"></div>`;
        // On rend également le setup complet en dessous pour ne pas cacher la page.
        _qcmRenderSetup();
        return;
    }

    _qcmRenderSetup();
}

function _qcmDiscardSavedState() {
    _qcmClearState();
    _qcmRenderSetup();
}


// ══════════════════════════════════════════════════════════════
// SETUP VIEW (page d'accueil du module QCM)
// ══════════════════════════════════════════════════════════════

function _qcmRenderSetup() {
    const el = qcm._container;
    if (!el) return;
    qcm._view = 'setup';

    const total = qcm.catalog.length;
    const filteredCount = _qcmFilteredQuestions().length;
    const modules = qcm.summary;
    const t = qcm.tracking;
    const countsTot = t.counts || {};

    // Selection stats
    const starredCount = Object.values(t.bookmarks).filter(b => b.starred).length;
    const dueCount = (t.due_ids || []).length;
    const weakCount = _qcmWeakCount();
    const esCount = qcm.catalog.filter(_qcmIsEsStyle).length;
    const ifrsCount = qcm.catalog.filter(_qcmIsIfrs).length;
    const totalQuestionsSeen = countsTot.total_questions_seen || 0;

    el.innerHTML = `
        <div class="page-title">❓ Module QCM</div>
        <div class="page-subtitle">Questions à choix multiples + vrai/faux — mode examen, points faibles, révision espacée</div>

        <!-- Hero stats (ta progression QCM globale) -->
        <div class="qcm-hero">
            <div class="qcm-hero-stat">
                <div class="qcm-hero-val" style="color:#3b82f6">${total}</div>
                <div class="qcm-hero-lbl">Questions disponibles</div>
            </div>
            <div class="qcm-hero-stat">
                <div class="qcm-hero-val" style="color:#22c55e">${totalQuestionsSeen}</div>
                <div class="qcm-hero-lbl">Déjà vues</div>
            </div>
            <div class="qcm-hero-stat">
                <div class="qcm-hero-val" style="color:#eab308">${countsTot.correct_rate || 0}<span style="font-size:14px;color:var(--text-muted)">%</span></div>
                <div class="qcm-hero-lbl">Taux de réussite</div>
            </div>
            <div class="qcm-hero-stat ${dueCount ? 'qcm-hero-active' : ''}">
                <div class="qcm-hero-val" style="color:${dueCount ? '#f59e0b' : 'var(--text-muted)'}">${dueCount}</div>
                <div class="qcm-hero-lbl">À réviser (SR)</div>
            </div>
            <div class="qcm-hero-stat ${starredCount ? 'qcm-hero-active' : ''}">
                <div class="qcm-hero-val" style="color:${starredCount ? '#fbbf24' : 'var(--text-muted)'}">${starredCount}</div>
                <div class="qcm-hero-lbl">Favoris ⭐</div>
            </div>
            <div class="qcm-hero-stat">
                <div class="qcm-hero-val" style="color:#ef4444">${weakCount}</div>
                <div class="qcm-hero-lbl">Points faibles</div>
            </div>
        </div>

        <!-- Sélections spéciales (sessions intelligentes) -->
        <div class="qcm-section-title">🎯 Sessions intelligentes</div>
        <div class="qcm-special-row">
            <button class="qcm-special qcm-special-ifrs ${ifrsCount === 0 ? 'qcm-disabled' : ''}" onclick="_qcmStartFocus({ n: 20 })" ${ifrsCount === 0 ? 'disabled' : ''}>
                <div class="qcm-special-title">🌍 Focus IFRS</div>
                <div class="qcm-special-desc"><b>20</b> questions ciblées parmi <b>${ifrsCount}</b> : à revoir, ratées, puis nouvelles</div>
            </button>
            <button class="qcm-special qcm-special-errbook" onclick="navigate('carnet')">
                <div class="qcm-special-title">📕 Carnet d'erreurs</div>
                <div class="qcm-special-desc"><b id="qcmEbCount">…</b> questions ratées à maîtriser (2 bonnes réponses d'affilée)</div>
            </button>
            <button class="qcm-special qcm-special-due ${dueCount === 0 ? 'qcm-disabled' : ''}" onclick="_qcmStartSpecial('due')" ${dueCount === 0 ? 'disabled' : ''}>
                <div class="qcm-special-title">🔁 Révision espacée (SR)</div>
                <div class="qcm-special-desc"><b>${dueCount}</b> questions dues — ancrage mémoire long terme</div>
            </button>
            <button class="qcm-special qcm-special-weak ${weakCount === 0 ? 'qcm-disabled' : ''}" onclick="_qcmStartSpecial('weak')" ${weakCount === 0 ? 'disabled' : ''}>
                <div class="qcm-special-title">🎯 Points faibles</div>
                <div class="qcm-special-desc">Tes <b>${weakCount}</b> questions les plus ratées</div>
            </button>
            <button class="qcm-special qcm-special-star ${starredCount === 0 ? 'qcm-disabled' : ''}" onclick="_qcmStartSpecial('starred')" ${starredCount === 0 ? 'disabled' : ''}>
                <div class="qcm-special-title">⭐ Mes favoris</div>
                <div class="qcm-special-desc"><b>${starredCount}</b> questions marquées</div>
            </button>
            <button class="qcm-special qcm-special-es ${esCount === 0 ? 'qcm-disabled' : ''}" onclick="_qcmStartEsStyle()" ${esCount === 0 ? 'disabled' : ''}>
                <div class="qcm-special-title">🎓 Format EXPERTsuisse</div>
                <div class="qcm-special-desc"><b>${esCount}</b> questions « Identifiez la réponse correcte » · 20 au hasard</div>
            </button>
            <button class="qcm-special qcm-special-wrong" onclick="_qcmStartSpecial('recent_wrong')">
                <div class="qcm-special-title">✗ Mes erreurs récentes</div>
                <div class="qcm-special-desc">50 dernières questions ratées</div>
            </button>
            <button class="qcm-special qcm-special-exam" onclick="_qcmStartExamBlanc()">
                <div class="qcm-special-title">📝 Examen blanc</div>
                <div class="qcm-special-desc">100 Q sur les 4 domaines du diplôme · 3 h · note suisse 1–6</div>
            </button>
            <button class="qcm-special qcm-special-hist" onclick="_qcmShowHistory()">
                <div class="qcm-special-title">🕐 Historique</div>
                <div class="qcm-special-desc">Voir tes sessions passées</div>
            </button>
        </div>

        <!-- Presets rapides -->
        <div class="qcm-section-title">⚡ Démarrage rapide</div>
        <div class="qcm-presets">
            <button class="qcm-preset ${qcm.preset === 'flash' ? 'qcm-preset-active' : ''}" onclick="_qcmApplyPreset('flash')">
                <div class="qcm-preset-icon">⚡</div>
                <div class="qcm-preset-title">Flash</div>
                <div class="qcm-preset-desc">10 questions aléatoires</div>
            </button>
            <button class="qcm-preset ${qcm.preset === 'standard' ? 'qcm-preset-active' : ''}" onclick="_qcmApplyPreset('standard')">
                <div class="qcm-preset-icon">📚</div>
                <div class="qcm-preset-title">Standard</div>
                <div class="qcm-preset-desc">20 questions</div>
            </button>
            <button class="qcm-preset ${qcm.preset === 'session' ? 'qcm-preset-active' : ''}" onclick="_qcmApplyPreset('session')">
                <div class="qcm-preset-icon">🎯</div>
                <div class="qcm-preset-title">Session</div>
                <div class="qcm-preset-desc">50 questions</div>
            </button>
            <button class="qcm-preset ${qcm.preset === 'speed' ? 'qcm-preset-active' : ''}" onclick="_qcmApplyPreset('speed')">
                <div class="qcm-preset-icon">⏱</div>
                <div class="qcm-preset-title">Vitesse</div>
                <div class="qcm-preset-desc">30 Q · 30s max/Q</div>
            </button>
        </div>

        <!-- Filtres -->
        <div class="qcm-section-title">Filtres</div>
        <div class="qcm-filters">
            <div class="qcm-filter-group">
                <div class="qcm-filter-lbl">Modules</div>
                <div class="qcm-chips" id="qcmModules"></div>
            </div>
            <div class="qcm-filter-group">
                <div class="qcm-filter-lbl">Difficulté</div>
                <div class="qcm-chips" id="qcmDiffs"></div>
            </div>
            <div class="qcm-filter-group">
                <div class="qcm-filter-lbl">Type</div>
                <div class="qcm-chips" id="qcmTypes"></div>
            </div>
            <div class="qcm-filter-group">
                <div class="qcm-filter-lbl">Normes / thèmes <span class="qcm-filter-hint">— cherche une norme précise (ex. « 240 », « fraude », « TVA », « RPC 10 »)</span></div>
                <input type="text" id="qcmNormSearch" class="qcm-norm-search" placeholder="🔎 Rechercher une norme ou un thème…" autocomplete="off" oninput="_qcmRenderNorms()">
                <div class="qcm-norm-picker" id="qcmNorms"></div>
                <div class="qcm-norm-selected" id="qcmNormSelected"></div>
            </div>
        </div>

        <!-- Configuration -->
        <div class="qcm-section-title">Configuration</div>
        <div class="qcm-config">
            <div class="qcm-config-group">
                <div class="qcm-filter-lbl">Nombre de questions</div>
                <div class="qcm-chips" id="qcmCounts"></div>
            </div>
            <div class="qcm-config-group">
                <div class="qcm-filter-lbl">Mode</div>
                <div class="qcm-chips" id="qcmModes"></div>
            </div>
            <div class="qcm-config-group">
                <div class="qcm-filter-lbl">Ordre</div>
                <div class="qcm-chips" id="qcmOrders"></div>
            </div>
            <div class="qcm-config-group">
                <div class="qcm-filter-lbl">Options</div>
                <div class="qcm-chips" id="qcmToggles"></div>
            </div>
        </div>

        <!-- Action -->
        <div class="qcm-action-row">
            <div class="qcm-filter-count">
                <span id="qcmFilterCount" style="font-size:18px;font-weight:800;color:#3b82f6">${filteredCount}</span>
                <span style="color:var(--text-muted);font-size:12px">questions filtrées · </span>
                <span id="qcmSessionCount" style="color:var(--text-bright);font-weight:700">${Math.min(qcm.count, filteredCount)}</span>
                <span style="color:var(--text-muted);font-size:12px">sélectionnées pour la session</span>
            </div>
            <button class="qcm-btn-start" onclick="_qcmStartQuiz()">▶ Démarrer</button>
        </div>

        <!-- Tableau de maîtrise -->
        <div class="qcm-section-title" id="qcmMasteryTitle">📊 Tableau de maîtrise</div>
        <div class="qmt" id="qcmCoverage"></div>
    `;

    _qcmRenderChips();
    _qcmRenderCoverage();
    api('get_error_book').then(d => {
        const b = document.getElementById('qcmEbCount');
        if (b && d) b.textContent = (d.active || []).length;
    }).catch(() => {});
}


// ══════════════════════════════════════════════════════════════
// CHIPS (filtres + config)
// ══════════════════════════════════════════════════════════════

function _qcmRenderChips() {
    // Modules
    const modEl = document.getElementById('qcmModules');
    if (modEl) {
        const mods = qcm.summary.map(s => s.module);
        modEl.innerHTML = mods.map(m => {
            const c = getModuleColor ? getModuleColor(m) : '#64748b';
            const active = qcm.filters.modules.has(m);
            const count = (qcm.summary.find(s => s.module === m) || {}).total || 0;
            const nm = (qcm.summary.find(s => s.module === m) || {}).module_name || '';
            return `<button class="qcm-chip ${active ? 'active' : ''}" title="${escapeAttr(nm)}"
                data-kind="module" data-val="${escapeAttr(m)}"
                style="${active ? `background:${c};color:#fff;border-color:${c}` : `border-color:${c}44`}">
                ${escapeHtml(m === 'AUDIT' ? 'ISA' : m)} <span class="qcm-chip-count">${count}</span>
            </button>`;
        }).join('') +
        `<button class="qcm-chip qcm-chip-clear" data-kind="module" data-val="__clear__">✕ Tous</button>`;

        modEl.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', _qcmChipClick));
    }

    // Difficultés
    const diffEl = document.getElementById('qcmDiffs');
    if (diffEl) {
        const diffs = [
            { k: 'easy', lbl: '🟢 Facile' },
            { k: 'medium', lbl: '🟡 Moyen' },
            { k: 'hard', lbl: '🔴 Difficile' },
        ];
        diffEl.innerHTML = diffs.map(d => {
            const active = qcm.filters.diffs.has(d.k);
            const c = qcm.catalog.filter(q => q.difficulty === d.k).length;
            return `<button class="qcm-chip ${active ? 'active' : ''}" data-kind="diff" data-val="${d.k}">
                ${d.lbl} <span class="qcm-chip-count">${c}</span>
            </button>`;
        }).join('');
        diffEl.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', _qcmChipClick));
    }

    // Types
    const typeEl = document.getElementById('qcmTypes');
    if (typeEl) {
        const types = [
            { k: 'mcq', lbl: 'QCM (4 réponses)' },
            { k: 'vrai_faux', lbl: 'Vrai / Faux' },
        ];
        typeEl.innerHTML = types.map(t => {
            const active = qcm.filters.types.has(t.k);
            const c = qcm.catalog.filter(q => q.type === t.k).length;
            return `<button class="qcm-chip ${active ? 'active' : ''}" data-kind="type" data-val="${t.k}">
                ${t.lbl} <span class="qcm-chip-count">${c}</span>
            </button>`;
        }).join('');
        typeEl.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', _qcmChipClick));
    }

    // Normes — sélecteur cherchable groupé par module (voir _qcmRenderNorms)
    _qcmRenderNorms();

    // Counts
    const cntEl = document.getElementById('qcmCounts');
    if (cntEl) {
        const options = [5, 10, 20, 30, 50, 100];
        cntEl.innerHTML = options.map(c => {
            const active = qcm.count === c;
            return `<button class="qcm-chip ${active ? 'active' : ''}" data-kind="count" data-val="${c}">${c}</button>`;
        }).join('') +
        `<button class="qcm-chip ${qcm.count > 100 ? 'active' : ''}" data-kind="count" data-val="all">Tout</button>`;
        cntEl.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', _qcmChipClick));
    }

    // Modes
    const modesEl = document.getElementById('qcmModes');
    if (modesEl) {
        const modes = [
            { k: 'training', lbl: '📖 Entraînement (feedback immédiat)' },
            { k: 'exam_review', lbl: '📝 Examen (score final)' },
        ];
        modesEl.innerHTML = modes.map(m => {
            const active = qcm.mode === m.k;
            return `<button class="qcm-chip ${active ? 'active' : ''}" data-kind="mode" data-val="${m.k}">${m.lbl}</button>`;
        }).join('');
        modesEl.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', _qcmChipClick));
    }

    // Orders
    const ordEl = document.getElementById('qcmOrders');
    if (ordEl) {
        const orders = [
            { k: 'random', lbl: '🎲 Aléatoire' },
            { k: 'module', lbl: '📚 Par module' },
        ];
        ordEl.innerHTML = orders.map(o => {
            const active = qcm.order === o.k;
            return `<button class="qcm-chip ${active ? 'active' : ''}" data-kind="order" data-val="${o.k}">${o.lbl}</button>`;
        }).join('');
        ordEl.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', _qcmChipClick));
    }

    // Toggles
    const togEl = document.getElementById('qcmToggles');
    if (togEl) {
        togEl.innerHTML = `
            <button class="qcm-chip ${qcm.shuffleOptions ? 'active' : ''}" data-kind="toggle" data-val="shuffle">
                🔀 Mélanger les options
            </button>
        `;
        togEl.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', _qcmChipClick));
    }
}


// Index des normes du catalogue : {code: {code, count, title, module, module_name}}
function _qcmNormIndex() {
    if (qcm._normIndex && qcm._normIndexLen === (qcm.catalog || []).length) return qcm._normIndex;
    const idx = {};
    (qcm.catalog || []).forEach(q => {
        const code = q.norm_code || '—';
        if (!idx[code]) idx[code] = { code, count: 0, title: '', module: q.module || '', module_name: q.module_name || q.module || '' };
        idx[code].count++;
        if (!idx[code].title) idx[code].title = (q.norm_title || q.lesson_title || '').trim();
    });
    qcm._normIndex = idx;
    qcm._normIndexLen = (qcm.catalog || []).length;
    return idx;
}

// "L10 — Échantillonnage (ISA 530)" -> "Échantillonnage (ISA 530)"
function _qcmCleanTitle(t) {
    return (t || '').replace(/^L\d+\s*[—–-]\s*/, '').trim();
}

// Sélecteur de normes : recherche live + regroupement par module + titres
function _qcmRenderNorms() {
    const host = document.getElementById('qcmNorms');
    if (!host) return;
    const idx = _qcmNormIndex();
    const searchEl = document.getElementById('qcmNormSearch');
    const query = (searchEl ? searchEl.value : '').toLowerCase().trim();
    const modFilter = qcm.filters.modules;

    const groups = {};
    Object.values(idx).forEach(n => {
        if (modFilter.size && !modFilter.has(n.module)) return;     // respecte le filtre Modules
        const hay = (n.code + ' ' + n.title + ' ' + n.module_name).toLowerCase();
        if (query && !hay.includes(query)) return;
        (groups[n.module] = groups[n.module] || []).push(n);
    });

    const modOrder = (qcm.summary || []).map(s => s.module);
    const mods = Object.keys(groups).sort((a, b) => {
        const ia = modOrder.indexOf(a), ib = modOrder.indexOf(b);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });

    if (!mods.length) {
        host.innerHTML = `<div class="qcm-norm-empty">Aucune norme ne correspond${query ? ` à « ${escapeHtml(query)} »` : ''}.</div>`;
    } else {
        const prevScroll = host.scrollTop;
        host.innerHTML = mods.map(m => {
            const c = (typeof getModuleColor === 'function') ? getModuleColor(m) : '#64748b';
            const mn = groups[m][0].module_name || m;
            const items = groups[m]
                .sort((a, b) => a.code.localeCompare(b.code, 'fr', { numeric: true }))
                .map(n => {
                    const active = qcm.filters.norms.has(n.code);
                    const ttl = _qcmCleanTitle(n.title);
                    return `<button class="qcm-norm-item ${active ? 'active' : ''}" data-kind="norm" data-val="${escapeAttr(n.code)}"
                        style="${active ? `border-color:${c};background:${c}1f` : ''}" title="${escapeAttr(ttl)}">
                        <span class="qcm-norm-code" style="color:${c}">${escapeHtml(n.code)}</span>
                        ${ttl ? `<span class="qcm-norm-title">${escapeHtml(ttl)}</span>` : ''}
                        <span class="qcm-norm-count">${n.count}</span>
                    </button>`;
                }).join('');
            return `<div class="qcm-norm-group">
                <div class="qcm-norm-group-hd"><span class="qcm-norm-dot" style="background:${c}"></span>${escapeHtml(m)} · ${escapeHtml(mn)} <span class="qcm-norm-group-n">${groups[m].length}</span></div>
                <div class="qcm-norm-group-items">${items}</div>
            </div>`;
        }).join('');
        host.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', _qcmChipClick));
        host.scrollTop = prevScroll;
    }

    const selEl = document.getElementById('qcmNormSelected');
    if (selEl) {
        const sel = [...qcm.filters.norms];
        selEl.innerHTML = sel.length
            ? `<span class="qcm-norm-sel-lbl">${sel.length} sélectionnée(s) :</span> `
              + sel.map(s => `<span class="qcm-norm-sel-chip">${escapeHtml(s)}</span>`).join('')
              + ` <button class="qcm-norm-sel-clear" onclick="_qcmClearNorms()">✕ vider</button>`
            : '';
    }
}

function _qcmClearNorms() {
    qcm.filters.norms.clear();
    _qcmRenderNorms();
    _qcmUpdateFilterCount();
    _qcmSaveState();
}

function _qcmChipClick(e) {
    const b = e.currentTarget;
    const kind = b.dataset.kind;
    const val = b.dataset.val;

    if (kind === 'module') {
        if (val === '__clear__') qcm.filters.modules.clear();
        else if (qcm.filters.modules.has(val)) qcm.filters.modules.delete(val);
        else qcm.filters.modules.add(val);
    } else if (kind === 'diff') {
        if (qcm.filters.diffs.has(val)) qcm.filters.diffs.delete(val);
        else qcm.filters.diffs.add(val);
    } else if (kind === 'type') {
        if (qcm.filters.types.has(val)) qcm.filters.types.delete(val);
        else qcm.filters.types.add(val);
    } else if (kind === 'norm') {
        if (qcm.filters.norms.has(val)) qcm.filters.norms.delete(val);
        else qcm.filters.norms.add(val);
    } else if (kind === 'count') {
        qcm.count = val === 'all' ? 99999 : parseInt(val, 10) || 20;
    } else if (kind === 'mode') {
        qcm.mode = val;
    } else if (kind === 'order') {
        qcm.order = val;
    } else if (kind === 'toggle') {
        if (val === 'shuffle') qcm.shuffleOptions = !qcm.shuffleOptions;
    }

    if (kind === 'norm') _qcmRenderNorms();   // re-render ciblé : garde la recherche et le scroll
    else _qcmRenderChips();
    _qcmUpdateFilterCount();
    _qcmSaveState();
}


function _qcmUpdateFilterCount() {
    const filtered = _qcmFilteredQuestions();
    const fcEl = document.getElementById('qcmFilterCount');
    const scEl = document.getElementById('qcmSessionCount');
    if (fcEl) fcEl.textContent = filtered.length;
    if (scEl) scEl.textContent = Math.min(qcm.count, filtered.length);
}


function _qcmApplyPreset(preset) {
    qcm.preset = preset;
    qcm._speedMode = false;  // reset first, then activate only if speed
    if (preset === 'flash') { qcm.count = 10; qcm.mode = 'training'; }
    else if (preset === 'standard') { qcm.count = 20; qcm.mode = 'training'; }
    else if (preset === 'session') { qcm.count = 50; qcm.mode = 'training'; }
    else if (preset === 'speed') { qcm.count = 30; qcm.mode = 'training'; qcm._speedMode = true; }

    _qcmRenderSetup();
}


function _qcmFilteredQuestions() {
    return qcm.catalog.filter(q => {
        if (qcm.filters.modules.size && !qcm.filters.modules.has(q.module)) return false;
        if (qcm.filters.diffs.size && !qcm.filters.diffs.has(q.difficulty)) return false;
        if (qcm.filters.types.size && !qcm.filters.types.has(q.type)) return false;
        if (qcm.filters.norms.size && !qcm.filters.norms.has(q.norm_code)) return false;
        return true;
    });
}


function _qcmWeakCount() {
    const stats = qcm.tracking.stats || {};
    return Object.values(stats).filter(s => s.attempts >= 2 && s.accuracy < 60).length;  // même règle que _qcmIsWeak (api)
}


// ── Tableau de maîtrise (remplace l'ancienne « Couverture par module ») ──
// Domaine d'examen → module → thème (norm_code) : questions vues, réussite (dernière réponse),
// maîtrisées (2 bonnes d'affilée), à revoir (révision espacée), points faibles, état, et ▶ qui
// lance 20 questions ciblées (à revoir → ratées → jamais vues → le reste).
const QMT_KEY = 'swisscpa_qcm_mt';
function _qmtPrefs() {
    if (!qcm._mt) {
        let p = {};
        try { p = JSON.parse(localStorage.getItem(QMT_KEY) || '{}') || {}; } catch (e) { p = {}; }
        qcm._mt = { filter: p.filter || 'all', sort: p.sort || 'prog', open: new Set(p.open || []) };
    }
    return qcm._mt;
}
function _qmtSave() {
    const m = _qmtPrefs();
    try { localStorage.setItem(QMT_KEY, JSON.stringify({ filter: m.filter, sort: m.sort, open: [...m.open] })); } catch (e) { /* stockage indisponible */ }
}
function _qmtNew(extra) { return Object.assign({ n: 0, seen: 0, ok: 0, mast: 0, due: 0, weak: 0 }, extra || {}); }
function _qmtAdd(o, s, isDue) {
    o.n++;
    if (s && s.attempts) {
        o.seen++;
        if (s.last_was_correct) o.ok++;
        if (s.last_was_correct && ((s.streak || 0) >= 2 || (s.attempts >= 2 && s.accuracy >= 80))) o.mast++;
        if (s.attempts >= 2 && s.accuracy < 60) o.weak++;
    }
    if (isDue) o.due++;
}
function _qmtStats() {
    const st = (qcm.tracking && qcm.tracking.stats) || {};
    const due = new Set((qcm.tracking && qcm.tracking.due_ids) || []);
    const mods = {}, doms = {};
    QCM_EXAM_DOMAINS.forEach(d => { doms[d.id] = _qmtNew(); });
    for (const q of qcm.catalog) {
        const m = mods[q.module] || (mods[q.module] = _qmtNew({ mod: q.module, name: q.module_name || '', themes: {} }));
        const code = q.norm_code || '—';
        const t = m.themes[code] || (m.themes[code] = _qmtNew({ code, title: q.norm_title || '' }));
        const s = st[q.id], isDue = due.has(q.id);
        _qmtAdd(m, s, isDue); _qmtAdd(t, s, isDue);
        const d = _qcmExamDomainOf(q.module);
        if (d) _qmtAdd(doms[d.id], s, isDue);
    }
    return { mods, doms };
}
function _qmtLevel(o) {
    if (!o.seen) return { ic: '⚪', t: 'Pas commencé', k: 'none' };
    const acc = o.ok / o.seen, cov = o.seen / o.n;
    if (o.seen >= 3 && acc < 0.6) return { ic: '🔴', t: 'À retravailler', k: 'bad' };
    if (cov >= 0.7 && acc >= 0.8) return { ic: '🟢', t: 'Maîtrisé', k: 'good' };
    return { ic: '🟠', t: 'En cours', k: 'mid' };
}
function _qmtPct(a, b) { return b ? Math.round(a / b * 100) : 0; }
function _qmtBar(o) {
    const w = x => (o.n ? (x / o.n * 100).toFixed(2) : 0) + '%';
    const okNotMast = Math.max(0, o.ok - o.mast), wrong = Math.max(0, o.seen - o.ok);
    return `<div class="qmt-bar" title="${o.mast} maîtrisées · ${okNotMast} réussies · ${wrong} ratées · ${o.n - o.seen} jamais vues"><i class="qmt-b-mast" style="width:${w(o.mast)}"></i><i class="qmt-b-ok" style="width:${w(okNotMast)}"></i><i class="qmt-b-ko" style="width:${w(wrong)}"></i></div>`;
}
function _qmtRow(o, kind, key, label, sub) {
    const lv = _qmtLevel(o);
    const acc = o.seen ? _qmtPct(o.ok, o.seen) + ' %' : '—';
    return `<div class="qmt-row qmt-r-${kind}">
        <div class="qmt-name">${label}${sub ? `<span class="qmt-sub">${sub}</span>` : ''}</div>
        <div class="qmt-prog">${_qmtBar(o)}<span class="qmt-num">${o.seen}/${o.n} vues</span></div>
        <div class="qmt-c qmt-acc" data-l="Réussite">${acc}</div>
        <div class="qmt-c${o.due ? ' qmt-hot' : ''}" data-l="À revoir">${o.due || '<span class="qmt-z">0</span>'}</div>
        <div class="qmt-c${o.weak ? ' qmt-bad' : ''}" data-l="Faibles">${o.weak || '<span class="qmt-z">0</span>'}</div>
        <div class="qmt-lv qmt-lv-${lv.k}">${lv.ic} <span>${lv.t}</span></div>
        <button class="qmt-go" onclick="event.preventDefault();event.stopPropagation();qmtStart('${kind}','${escapeAttr(key).replace(/'/g, '&#39;')}')" title="Lancer 20 questions ciblées" aria-label="Lancer 20 questions ciblées">▶</button>
    </div>`;
}
function _qmtShow(o, f) {
    if (f === 'all') return true;
    const k = _qmtLevel(o).k;
    return f === 'none' ? k === 'none' : (k === 'bad' || k === 'mid' || o.due > 0);
}
function _qmtSortThemes(list, sort) {
    if (sort === 'weak') return list.sort((a, b) => {
        const sa = a.seen ? a.ok / a.seen : 2, sb = b.seen ? b.ok / b.seen : 2;
        return sa - sb || b.due - a.due || a.code.localeCompare(b.code, 'fr', { numeric: true });
    });
    return list.sort((a, b) => a.code.localeCompare(b.code, 'fr', { numeric: true }));
}
// Priorités : poids du domaine à l'examen × faiblesse (réussite < 70 %), puis questions à revoir,
// puis grands thèmes jamais travaillés.
function _qmtPriorities(mods) {
    const out = [];
    Object.values(mods).forEach(m => {
        const d = _qcmExamDomainOf(m.mod), share = d ? d.share / 100 : 0.1;
        Object.values(m.themes).forEach(t => {
            if (t.n < 3) return;
            const acc = t.seen ? t.ok / t.seen : 0;
            let score, why;
            if (t.seen >= 3 && acc < 0.7) { score = share * (1.2 - acc) * 2 + t.due * 0.05 + t.weak * 0.08; why = `${Math.round(acc * 100)} % de réussite`; }
            else if (t.due) { score = share * 0.5 + t.due * 0.05; why = `${t.due} à revoir`; }
            else if (!t.seen) { score = share * 0.35 * Math.min(1, t.n / 25); why = `${t.n} questions jamais vues`; }
            else return;
            out.push({ t, m, score, why });
        });
    });
    return out.sort((a, b) => b.score - a.score).slice(0, 6);
}
function _qcmRenderCoverage() {
    const el = document.getElementById('qcmCoverage');
    if (!el) return;
    const P = _qmtPrefs();
    const { mods, doms } = _qmtStats();
    const domHtml = QCM_EXAM_DOMAINS.map(d => {
        const o = doms[d.id], lv = _qmtLevel(o);
        return `<button class="qmt-dom" onclick="qmtStart('dom','${d.id}')">
            <div class="qmt-dom-h"><span>${d.ic} ${escapeHtml(d.label)}</span><b title="Poids indicatif à l'examen">${d.share} %</b></div>
            ${_qmtBar(o)}
            <div class="qmt-dom-s"><span><b>${_qmtPct(o.seen, o.n)} %</b> vues</span><span><b>${o.seen ? _qmtPct(o.ok, o.seen) + ' %' : '—'}</b> réussite</span><span><b>${o.due}</b> à revoir</span></div>
            <div class="qmt-dom-go"><span class="qmt-lv-${lv.k}">${lv.ic} ${lv.t}</span><span>▶ 20 questions</span></div>
        </button>`;
    }).join('');
    const prio = _qmtPriorities(mods);
    const prioHtml = prio.length ? `<div class="qmt-prio"><div class="qmt-prio-h">🎯 Tes priorités <span>poids à l'examen × points faibles</span></div><div class="qmt-prio-l">${
        prio.map(p => `<button class="qmt-chip" onclick="qmtStart('theme','${escapeAttr(p.m.mod + '|' + p.t.code).replace(/'/g, '&#39;')}')"><b>${escapeHtml(p.t.code)}</b><span>${escapeHtml(p.why)}</span></button>`).join('')
    }</div></div>` : '';
    const order = (qcm.summary || []).map(s => s.module);
    const modList = Object.values(mods).sort((a, b) => {
        const ia = order.indexOf(a.mod), ib = order.indexOf(b.mod);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    const rows = modList.map(m => {
        const themes = _qmtSortThemes(Object.values(m.themes), P.sort).filter(t => _qmtShow(t, P.filter));
        if (!themes.length && !_qmtShow(m, P.filter)) return '';
        const c = (typeof getModuleColor === 'function') ? getModuleColor(m.mod) : '#64748b';
        const code = m.mod === 'AUDIT' ? 'ISA' : m.mod;
        const nT = Object.keys(m.themes).length;
        const head = _qmtRow(m, 'mod', m.mod, `<span class="qmt-code">${escapeHtml(code)}</span> ${escapeHtml(m.name)}`, `${nT} thème${nT > 1 ? 's' : ''}`);
        const body = themes.map(t => _qmtRow(t, 'theme', m.mod + '|' + t.code, escapeHtml(t.code), escapeHtml(_qcmCleanTitle(t.title) || ''))).join('')
            || `<div class="qmt-empty">Aucun thème ne correspond au filtre.</div>`;
        return `<details class="qmt-mod" data-mod="${escapeAttr(m.mod)}"${P.open.has(m.mod) ? ' open' : ''} style="--c:${c}">
            <summary>${head}</summary><div class="qmt-themes">${body}</div></details>`;
    }).join('');
    const tot = _qmtNew();
    Object.values(mods).forEach(m => { ['n', 'seen', 'ok', 'mast', 'due'].forEach(k => { tot[k] += m[k]; }); });
    const chip = (k, v, l) => `<button class="qmt-f${P[k] === v ? ' on' : ''}" onclick="qmtSet('${k}','${v}')">${l}</button>`;
    el.innerHTML = `
        <div class="qmt-intro">Sur <b>${tot.n}</b> questions : <b>${tot.seen}</b> vues, <b>${tot.mast}</b> maîtrisées (2 bonnes réponses d'affilée), <b>${tot.due}</b> à revoir. Touche un module pour voir ses thèmes, ▶ pour lancer 20 questions ciblées.</div>
        <div class="qmt-doms">${domHtml}</div>
        ${prioHtml}
        <div class="qmt-tools">
            <div class="qmt-fs">${chip('filter', 'all', 'Tout')}${chip('filter', 'todo', 'À travailler')}${chip('filter', 'none', 'Pas commencés')}</div>
            <div class="qmt-fs">${chip('sort', 'prog', 'Ordre du programme')}${chip('sort', 'weak', 'Plus faibles d’abord')}</div>
        </div>
        <div class="qmt-legend"><span><i class="qmt-b-mast"></i>maîtrisées</span><span><i class="qmt-b-ok"></i>réussies</span><span><i class="qmt-b-ko"></i>ratées</span><span><i class="qmt-b-none"></i>jamais vues</span></div>
        <div class="qmt-head" aria-hidden="true"><div>Module / thème</div><div>Progression</div><div>Réussite</div><div>À revoir</div><div>Faibles</div><div>État</div><div></div></div>
        <div class="qmt-list">${rows || '<div class="qmt-empty">Rien à afficher avec ce filtre.</div>'}</div>`;
    el.querySelectorAll('details.qmt-mod').forEach(d => d.addEventListener('toggle', () => {
        if (d.open) P.open.add(d.dataset.mod); else P.open.delete(d.dataset.mod);
        _qmtSave();
    }));
}
function qmtSet(k, v) { const P = _qmtPrefs(); P[k] = v; _qmtSave(); _qcmRenderCoverage(); }
function qmtStart(kind, key) {
    let pool;
    if (kind === 'dom') { const d = QCM_EXAM_DOMAINS.find(x => x.id === key); pool = d ? qcm.catalog.filter(q => d.modules.includes(q.module)) : []; }
    else if (kind === 'mod') pool = qcm.catalog.filter(q => q.module === key);
    else {
        const i = key.indexOf('|'), mod = key.slice(0, i), code = key.slice(i + 1);
        pool = qcm.catalog.filter(q => q.module === mod && (q.norm_code || '—') === code);
    }
    if (!pool.length) return;
    const st = (qcm.tracking && qcm.tracking.stats) || {};
    const due = new Set((qcm.tracking && qcm.tracking.due_ids) || []);
    const rank = q => { const s = st[q.id]; if (due.has(q.id)) return 0; if (s && s.attempts && s.last_was_correct === false) return 1; if (!s || !s.attempts) return 2; return 3; };
    const buckets = [[], [], [], []];
    _qcmShuffle(pool.slice()).forEach(q => buckets[rank(q)].push(q));
    _qcmStartFocus({ ids: buckets.flat().slice(0, 20).map(q => q.id) });
}


// ══════════════════════════════════════════════════════════════
// START QUIZ
// ══════════════════════════════════════════════════════════════

async function _qcmStartQuiz() {
    const filtered = _qcmFilteredQuestions();
    if (!filtered.length) {
        alert('Aucune question ne correspond à tes filtres.');
        return;
    }
    const picked = _qcmPickQuestions(filtered, qcm.count, qcm.order);
    if (!picked.length) return;
    _qcmStartSession(picked, {
        mode: qcm.mode,
        speedMode: qcm._speedMode || false,
        shuffleOptions: qcm.shuffleOptions,
    });
    qcm._speedMode = false;  // Reset
}


// ── Format de l'examen EXPERTsuisse : phrase à compléter + « (Identifiez la réponse correcte) » ──
function _qcmIsEsStyle(q) { return /\(Identifiez la (?:réponse|les réponses) correcte/.test((q && q.question) || ''); }
function _qcmStartEsStyle(n) {
    const pool = _qcmShuffle(qcm.catalog.filter(_qcmIsEsStyle));
    if (!pool.length) { alert('Aucune question au format EXPERTsuisse.'); return; }
    _qcmStartSession(pool.slice(0, n || 20), { mode: 'training', specialSelection: null, shuffleOptions: qcm.shuffleOptions });
}

// ── Focus IFRS / série d'une norme (onglet QCM, page IFRS des Modules) ──
// opts : { n, codes: ['IFRS 16', …] } pour une ou plusieurs normes, { lessonId } pour une leçon,
// rien pour toute la matière IFRS (M4 + normes IFRS/IAS du M11).
// Priorité : à revoir (répétition espacée) → ratées → jamais vues → déjà réussies ; au plus 3 par norme.
const QCM_IFRS_CODE = /^(IAS|IFRS)\s?\d/;
function _qcmIsIfrs(q) { return !!q && (q.module === 'M4' || (q.module === 'M11' && QCM_IFRS_CODE.test(q.norm_code || ''))); }
function qcmFocusStart(opts) {
    window._qcmFocusPending = Object.assign({ n: 20 }, opts || {});
    navigate('qcm');
}
function _qcmStartFocus(p) {
    p = p || {};
    const n = p.n || 20;
    let pool;
    if (p.ids) {
        // Carnet d'erreurs : version du catalogue si elle existe, sinon l'instantané enregistré.
        const byId = {};
        qcm.catalog.forEach(q => { byId[q.id] = q; });
        pool = p.ids.map(id => byId[id] || (p.snaps && p.snaps[id] ? Object.assign({ id, difficulty: 'medium' }, p.snaps[id]) : null)).filter(Boolean);
        if (!pool.length) { alert('Aucune question pour cette sélection.'); return false; }
        _qcmStartSession(p.special === 'practice' ? pool : _qcmShuffle(pool), { mode: p.mode || 'training', timerSeconds: p.timerSeconds || null, specialSelection: p.special || null, shuffleOptions: qcm.shuffleOptions });
        return true;
    }
    if (p.lessonId) pool = qcm.catalog.filter(q => q.lesson_id === p.lessonId);
    else if (p.prefix) pool = qcm.catalog.filter(q => String(q.id).startsWith(p.prefix));
    else if (p.codes && p.codes.length) { const want = new Set(p.codes); pool = qcm.catalog.filter(q => want.has(q.norm_code)); }
    else pool = qcm.catalog.filter(_qcmIsIfrs);
    if (!pool.length) { alert('Aucune question pour cette sélection.'); return false; }
    const stats = (qcm.tracking && qcm.tracking.stats) || {};
    const due = new Set((qcm.tracking && qcm.tracking.due_ids) || []);
    const rank = q => {
        const st = stats[q.id];
        if (due.has(q.id)) return 0;
        if (st && st.attempts && st.last_was_correct === false) return 1;
        if (!st || !st.attempts) return 2;
        return 3;
    };
    const buckets = [[], [], [], []];
    _qcmShuffle(pool).forEach(q => buckets[rank(q)].push(q));
    const ordered = buckets.flat();
    const cap = (p.codes || p.lessonId) ? Infinity : 3;
    const perNorm = {}, picked = [];
    for (const q of ordered) {
        if (picked.length >= n) break;
        const k = q.norm_code || '';
        if ((perNorm[k] || 0) >= cap) continue;
        perNorm[k] = (perNorm[k] || 0) + 1;
        picked.push(q);
    }
    for (const q of ordered) { if (picked.length >= n) break; if (!picked.includes(q)) picked.push(q); }
    _qcmStartSession(_qcmShuffle(picked), { mode: 'training', specialSelection: null, shuffleOptions: qcm.shuffleOptions });
    return true;
}

// ── Série du « Plan du jour » (accueil) ──
// Priorité : questions à revoir (répétition espacée) → points faibles → erreurs
// récentes → questions jamais vues, tirées au hasard dans tous les modules.
function qcmPlanStart(n) {
    window._qcmPlanPending = { n: n || 10 };
    navigate('qcm');
}
async function _qcmStartPlan(p) {
    const n = p.n || 10;
    let ids = [];
    for (const kind of ['due', 'weak', 'recent_wrong']) {
        if (ids.length >= n) break;
        try {
            const more = await api('qcm_get_selection', kind, n * 3);
            (more || []).forEach(id => { if (!ids.includes(id)) ids.push(id); });
        } catch (e) { /* sélection indisponible : on complète au hasard */ }
    }
    const want = new Set(_qcmShuffle(ids.slice(0, n * 2)).slice(0, n));
    let selected = qcm.catalog.filter(q => want.has(q.id));
    if (selected.length < n) {
        const seen = (qcm.tracking && qcm.tracking.stats) || {};
        const fresh = _qcmShuffle(qcm.catalog.filter(q => !seen[q.id] && !want.has(q.id)));
        selected = selected.concat(fresh.slice(0, n - selected.length));
    }
    if (!selected.length) return false;
    _qcmStartSession(_qcmShuffle(selected), { mode: 'training', specialSelection: null, shuffleOptions: qcm.shuffleOptions });
    return true;
}

async function _qcmStartSpecial(kind) {
    let ids = [];
    try {
        ids = await api('qcm_get_selection', kind, kind === 'due' ? 100 : 50);
    } catch (e) {
        alert('Erreur de chargement : ' + e);
        return;
    }
    const selected = qcm.catalog.filter(q => ids.includes(q.id));
    if (!selected.length) {
        alert('Aucune question à réviser pour cette sélection.');
        return;
    }
    _qcmStartSession(selected, {
        mode: 'training',
        specialSelection: kind,
        shuffleOptions: qcm.shuffleOptions,
    });
}


// ── Examen blanc « expert-comptable » ────────────────────────────────
// 100 questions réparties sur les 4 grands domaines du diplôme fédéral
// (répartition indicative, pas un barème officiel). Dans chaque domaine, les
// modules sont tirés en proportion de leur banque de questions, avec un
// minimum par module pour couvrir tout le programme.
const QCM_EXAM_DOMAINS = [
    // IFRS renforcé : M4 et M11 pèsent 1,6 fois plus que leur banque de questions dans le domaine reporting.
    { id: 'reporting', label: 'Comptabilité & reporting', ic: '📘', share: 35, modules: ['M3', 'M4', 'M11'], boost: { M4: 1.6, M11: 1.6 } },
    { id: 'audit',     label: 'Audit & assurance',       ic: '🔍', share: 25, modules: ['M2', 'M5', 'M10', 'M12', 'M14', 'AUDIT'] },
    { id: 'fiscal',    label: 'Fiscalité & TVA',          ic: '🏛️', share: 20, modules: ['M7', 'M8'] },
    { id: 'droit',     label: 'Droit, IT & pratique pro', ic: '⚖️', share: 20, modules: ['M1', 'M6', 'M9', 'M13', 'M15', 'M16'] },
];
function _qcmExamDomainOf(mod) { return QCM_EXAM_DOMAINS.find(d => d.modules.includes(mod)) || null; }
// Échelle suisse : note = 1 + 5 × taux de réussite, arrondie au demi-point ; 4 = suffisant (60 %).
function _qcmSwissGrade(correct, total) {
    if (!total) return 1;
    return Math.round((1 + 5 * correct / total) * 2) / 2;
}

function _qcmStartExamBlanc() {
    const TOTAL = 100, MIN_PER_MODULE = 3;
    const picked = [];
    for (const d of QCM_EXAM_DOMAINS) {
        const quota = Math.round(TOTAL * d.share / 100);
        const mods = d.modules.filter(m => qcm.catalog.some(q => q.module === m));
        const pools = mods.map(m => _qcmShuffle(qcm.catalog.filter(q => q.module === m)));
        if (!pools.length) continue;
        const size = pools.reduce((s, p) => s + p.length, 0);
        // part proportionnelle (racine carrée pour ne pas écraser les petits modules) + plancher
        const w = pools.map((p, i) => Math.sqrt(p.length) * ((d.boost && d.boost[mods[i]]) || 1));
        const wsum = w.reduce((a, b) => a + b, 0);
        let alloc = pools.map((p, i) => Math.min(p.length, Math.max(MIN_PER_MODULE, Math.round(quota * w[i] / wsum))));
        // ajuste au quota du domaine
        let diff = Math.min(quota, size) - alloc.reduce((a, b) => a + b, 0);
        for (let k = 0; diff !== 0 && k < 500; k++) {
            const i = k % pools.length;
            if (diff > 0 && alloc[i] < pools[i].length) { alloc[i]++; diff--; }
            else if (diff < 0 && alloc[i] > Math.min(MIN_PER_MODULE, pools[i].length)) { alloc[i]--; diff++; }
        }
        pools.forEach((p, i) => picked.push(...p.slice(0, alloc[i])));
    }
    if (picked.length < 50) {
        alert('Pas assez de questions pour un examen blanc (min 50 exigées).');
        return;
    }
    const final = _qcmShuffle(picked);
    const parts = QCM_EXAM_DOMAINS.map(d => `${d.ic} ${d.label} : ${final.filter(q => d.modules.includes(q.module)).length}`).join('\n');
    if (!confirm(`📝 Examen blanc — ${final.length} questions · 3 h · aucun feedback pendant l'épreuve.\n\n${parts}\n\nNote finale sur l'échelle suisse (1 à 6, 4 = suffisant). Démarrer ?`)) return;
    _qcmStartSession(final, {
        mode: 'exam_blind',
        shuffleOptions: true,
        timerSeconds: 180 * 60,  // 3h
        isExam: true,
    });
}


function _qcmPickQuestions(pool, count, order) {
    let selected = [];
    const capped = Math.min(count, pool.length);
    if (order === 'module') {
        const byMod = {};
        pool.forEach(q => { (byMod[q.module] = byMod[q.module] || []).push(q); });
        const mods = Object.keys(byMod).sort();
        const perMod = Math.ceil(capped / mods.length);
        mods.forEach(m => {
            selected.push(..._qcmShuffle(byMod[m]).slice(0, perMod));
        });
        selected = selected.slice(0, capped);
    } else {
        selected = _qcmShuffle([...pool]).slice(0, capped);
    }
    return selected;
}


function _qcmShuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}


// ══════════════════════════════════════════════════════════════
// SESSION (quiz en cours)
// ══════════════════════════════════════════════════════════════

// ── Mélange des options sans casser les renvois ─────────────────────
// Les options peuvent porter leur propre lettre (« B. … ») et l'explication
// citer des lettres (« Réponse : C », « Piège A »). On retire les lettres
// intégrées (le badge affiché suffit), on renumérote les lettres citées, et on
// ne mélange pas une question dont les options se réfèrent les unes aux autres
// (« Toutes ces réponses », « A et C ») ou dont l'explication cite des lettres
// d'une manière non reconnue. (Pas de lookbehind : compatibilité vieux Safari.)
const _QCM_PREFIX = /^\s*([A-D])[.)]\s+/;
const _QCM_SELF_REF = /toutes (ces|les) (r[ée]ponses|propositions)|aucune (de ces|des) |les deux|\b[A-D]\s*(et|\+|,|ou)\s*[A-D]\b|ci-dessus/i;
const _QCM_LETTER_RX = [
    /(\b(?:[Rr][ée]ponses?|[Pp]i[èe]ges?|[Oo]ptions?|[Pp]ropositions?)(?:\s+(?:correcte|juste|exacte))?\s*:?\s*\**\s*)([A-D])\b/g,
    /(\bbonne\s+r[ée]ponse(?:\s+est)?\s*:?\s*\**\s*)([A-D])\b/g,
    /(^\s*[-•]?\s*\**)([A-D])(\**\s*[:)–-]\s)/gm,
];
const _QCM_STANDALONE = /(^|[^\w&.'’\/-])([A-D])(?![\w&'’\/-])/;

function _qcmStripPrefixes(options) {
    const all = options.every((o, i) => { const m = String(o).match(_QCM_PREFIX); return m && m[1] === 'ABCD'[i]; });
    return all ? options.map(o => String(o).replace(_QCM_PREFIX, '')) : options.slice();
}
function _qcmCanShuffle(q) {
    if (_QCM_SELF_REF.test((q.options || []).join(' || '))) return false;
    let rest = String(q.explanation || '');
    for (const rx of _QCM_LETTER_RX) rest = rest.replace(rx, (m, a, l, c) => a + '#' + (typeof c === 'string' ? c : ''));
    return !_QCM_STANDALONE.test(rest);
}
function _qcmRemapLetters(text, map) {
    let out = String(text || '');
    for (const rx of _QCM_LETTER_RX) {
        out = out.replace(rx, (m, a, l, c) => a + 'ABCD'[map['ABCD'.indexOf(l)]] + (typeof c === 'string' ? c : ''));
    }
    return out;
}

async function _qcmStartSession(questions, opts) {
    const q2 = questions.map(q => {
        const clone = { ...q };
        if (q.type === 'mcq' && Array.isArray(q.options)) {
            clone.options = _qcmStripPrefixes(q.options);
            if (opts.shuffleOptions && _qcmCanShuffle(q)) {
                const indexed = clone.options.map((opt, i) => ({ opt, i }));
                const shuffled = _qcmShuffle([...indexed]);
                const map = {};                       // ancien index → nouvel index
                shuffled.forEach((s, newIdx) => { map[s.i] = newIdx; });
                clone.options = shuffled.map(s => s.opt);
                clone.answer = map[q.answer];
                clone.explanation = _qcmRemapLetters(q.explanation, map);
            }
        }
        return clone;
    });

    // Create backend session
    let sessionId = null;
    try {
        sessionId = await api('qcm_create_session', opts.mode, {
            count: q2.length,
            filters: {
                modules: [...qcm.filters.modules],
                diffs: [...qcm.filters.diffs],
                types: [...qcm.filters.types],
                norms: [...qcm.filters.norms],
            },
            special: opts.specialSelection || null,
            exam: opts.isExam || false,
        });
    } catch (e) { console.warn('qcm_create_session failed:', e); }

    qcm.session = {
        id: sessionId,
        questions: q2,
        answers: new Array(q2.length).fill(null),  // {choice, correct, confidence, time_ms, flagged}
        currentIdx: 0,
        start: Date.now(),
        questionStart: Date.now(),
        mode: opts.mode,
        speedMode: opts.speedMode || false,
        isExam: opts.isExam || false,
        timerSeconds: opts.timerSeconds || null,
        skipped: new Set(),
    };

    _qcmRenderQuestion();
    _qcmSaveState();
}


function _qcmRenderQuestion() {
    const s = qcm.session;
    if (!s) return;
    qcm._view = 'quiz';

    const q = s.questions[s.currentIdx];
    const ans = s.answers[s.currentIdx];
    const total = s.questions.length;
    const correct = s.answers.filter(a => a && a.correct).length;
    const answered = s.answers.filter(a => a !== null).length;

    const bm = qcm.tracking.bookmarks[q.id] || {};
    const stats = qcm.tracking.stats[q.id];

    s.questionStart = Date.now();  // reset timer

    const timerHTML = s.timerSeconds ? `<div class="qcm-timer" id="qcmTimer">--:--:--</div>` : '';

    // For speed mode : 30s countdown per question
    const speedTimer = s.speedMode ? `<div class="qcm-speedbar"><div class="qcm-speedbar-fill" id="qcmSpeedBar" style="animation-duration:30s"></div></div>` : '';

    qcm._container.innerHTML = `
        <div class="qcm-quiz-head">
            <button class="qcm-abort" onclick="_qcmAbort()">← Quitter</button>
            <div class="qcm-progress">
                <span>${s.currentIdx + 1}/${total}</span>
                <div class="qcm-progressbar">
                    <div class="qcm-progressbar-fill" style="width:${(s.currentIdx + 1) / total * 100}%"></div>
                </div>
                ${s.mode !== 'exam_blind' ? `<span class="qcm-score-mini">✓ ${correct}/${answered}</span>` : ''}
            </div>
            ${timerHTML}
        </div>
        ${speedTimer}

        <div class="qcm-card ${s.mode === 'exam_blind' ? 'qcm-card-exam' : ''}">
            <div class="qcm-badges">
                <span class="qcm-badge qcm-badge-mod" style="background:${getModuleColor ? getModuleColor(q.module) + '22' : '#33415544'};color:${getModuleColor ? getModuleColor(q.module) : '#fff'}">${escapeHtml(q.module)}</span>
                <span class="qcm-badge qcm-badge-norm">${escapeHtml(q.norm_code)}</span>
                <span class="qcm-badge qcm-badge-diff qcm-diff-${q.difficulty}">${q.difficulty === 'easy' ? '🟢 facile' : q.difficulty === 'hard' ? '🔴 difficile' : '🟡 moyen'}</span>
                <span class="qcm-badge qcm-badge-type">${q.type === 'mcq' ? 'QCM' : 'V/F'}</span>
                ${stats ? `<span class="qcm-badge qcm-badge-stats" title="${stats.attempts}× vu · ${stats.accuracy}% réussite">📊 ${stats.accuracy}%</span>` : ''}
            </div>

            <div class="qcm-q-actions">
                <button class="qcm-q-action ${bm.starred ? 'active' : ''}" onclick="_qcmToggleBookmark('${escapeAttr(q.id)}')" title="Favori (B)">
                    ${bm.starred ? '⭐' : '☆'}
                </button>
                <button class="qcm-q-action ${bm.note ? 'active' : ''}" onclick="_qcmOpenNote('${escapeAttr(q.id)}')" title="Note (N)">
                    📝
                </button>
                <button class="qcm-q-action" onclick="_qcmSkip()" title="Reporter (S)">
                    🔖
                </button>
                ${q.norm_code ? `<button class="qcm-q-action" onclick="_qcmGoToNorm('${escapeAttr(q.module)}')" title="Voir la norme">📖</button>` : ''}
                ${q.lesson_id ? `<button class="qcm-q-action" onclick="_qcmGoToLesson('${escapeAttr(q.module)}','${escapeAttr(q.lesson_id)}','${escapeAttr(q.section_id || '')}')" title="Voir la leçon liée">${String(q.lesson_id).startsWith('na_') ? '🗂️ Voir la fiche' : '📖 Voir la leçon'}</button>` : ''}
            </div>

            <div class="qcm-question">${formatAnswer(q.question)}</div>

            <div class="qcm-options" id="qcmOptions"></div>

            <div class="qcm-confidence ${ans ? 'qcm-hide' : ''}" id="qcmConfidence">
                <span class="qcm-conf-lbl">Ton niveau de confiance :</span>
                <button class="qcm-conf-btn" data-conf="sure" onclick="_qcmSetConfidence('sure')" title="Je suis sûr (C)">
                    💪 Je suis sûr
                </button>
                <button class="qcm-conf-btn" data-conf="guess" onclick="_qcmSetConfidence('guess')" title="Je devine (G)">
                    🎲 Je devine
                </button>
            </div>

            <div class="qcm-feedback ${ans ? '' : 'qcm-hide'}" id="qcmFeedback"></div>

            <div class="qcm-nav">
                <button class="qcm-nav-btn qcm-nav-prev" onclick="_qcmPrev()" ${s.currentIdx === 0 ? 'disabled' : ''}>← Précédente</button>
                <button class="qcm-nav-btn qcm-nav-next" onclick="_qcmNext()" ${!ans && s.mode !== 'exam_blind' ? 'disabled' : ''}>Suivante →</button>
                <button class="qcm-nav-btn qcm-nav-finish" onclick="_qcmFinish()">🏁 Terminer</button>
            </div>
        </div>
    `;

    _qcmRenderOptions();
    if (s.timerSeconds) _qcmStartTimer();
    if (s.speedMode && !ans) _qcmStartSpeedTimer();
}


function _qcmRenderOptions() {
    const s = qcm.session;
    const q = s.questions[s.currentIdx];
    const ans = s.answers[s.currentIdx];
    const el = document.getElementById('qcmOptions');
    if (!el) return;

    if (q.type === 'mcq') {
        el.innerHTML = (q.options || []).map((opt, i) => {
            let cls = 'qcm-opt';
            if (ans) {
                if (i === q.answer) cls += ' qcm-opt-correct';
                if (i === ans.choice && i !== q.answer) cls += ' qcm-opt-wrong';
                if (i === ans.choice) cls += ' qcm-opt-selected';
            }
            const kbd = String.fromCharCode(65 + i);
            return `<button class="${cls}" data-i="${i}" onclick="_qcmAnswer(${i})" ${ans ? 'disabled' : ''}>
                <span class="qcm-opt-kbd">${kbd}</span>
                <span class="qcm-opt-text">${formatAnswer(opt)}</span>
            </button>`;
        }).join('');
    } else {
        // vrai_faux
        el.innerHTML = [true, false].map(v => {
            let cls = 'qcm-opt qcm-opt-vf';
            if (ans) {
                if (v === q.answer) cls += ' qcm-opt-correct';
                if (v === ans.choice && v !== q.answer) cls += ' qcm-opt-wrong';
                if (v === ans.choice) cls += ' qcm-opt-selected';
            }
            return `<button class="${cls}" onclick="_qcmAnswer(${v})" ${ans ? 'disabled' : ''}>
                <span class="qcm-opt-kbd">${v ? 'V' : 'F'}</span>
                <span class="qcm-opt-text">${v ? '✓ Vrai' : '✗ Faux'}</span>
            </button>`;
        }).join('');
    }
}


// Texte de la réponse choisie (pour le carnet d'erreurs) : option affichée ou Vrai / Faux.
function _qcmChoiceText(q, choice) {
    if (q.type === 'vrai_faux') return (choice === true || choice === 'true') ? 'Vrai' : 'Faux';
    const o = (q.options || [])[choice];
    return o == null ? '' : String(o);
}

async function _qcmAnswer(choice) {
    const s = qcm.session;
    if (!s) return;
    const q = s.questions[s.currentIdx];
    if (s.answers[s.currentIdx]) return;  // already answered

    const timeMs = Date.now() - s.questionStart;
    const correct = choice === q.answer;

    s.answers[s.currentIdx] = {
        choice, correct,
        confidence: s._pendingConfidence || null,
        time_ms: timeMs,
        flagged: s.skipped.has(s.currentIdx),
    };
    s._pendingConfidence = null;

    // Persist attempt to backend (for training modes; exam_blind saves at finish)
    if (s.mode !== 'exam_blind') {
        try {
            await api('qcm_record_attempt', q.id, correct, String(choice),
                s.answers[s.currentIdx].confidence, timeMs,
                s.id, q.module, q.norm_code);
        } catch (e) { console.warn('qcm_record_attempt failed:', e); }
        if (typeof errbookRecord === 'function') errbookRecord(q, correct, _qcmChoiceText(q, choice), 'qcm');
    }

    // Update tracking for display
    const prev = qcm.tracking.stats[q.id] || { attempts: 0, correct: 0 };
    qcm.tracking.stats[q.id] = {
        ...prev,
        attempts: prev.attempts + 1,
        correct: prev.correct + (correct ? 1 : 0),
        accuracy: Math.round((prev.correct + (correct ? 1 : 0)) / (prev.attempts + 1) * 100),
    };

    if (s.mode !== 'exam_blind') {
        _qcmShowFeedback();
    } else {
        // Exam mode : auto-next after short delay
        setTimeout(() => _qcmNext(), 400);
    }
    _qcmRenderOptions();  // refresh visuals
    _qcmSaveState();
}


function _qcmSetConfidence(c) {
    const s = qcm.session;
    if (!s) return;
    s._pendingConfidence = c;
    const el = document.getElementById('qcmConfidence');
    if (el) {
        el.querySelectorAll('.qcm-conf-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.conf === c);
        });
    }
}


function _qcmShowFeedback() {
    const s = qcm.session;
    const q = s.questions[s.currentIdx];
    const ans = s.answers[s.currentIdx];
    if (!ans) return;

    // Hide confidence
    const confEl = document.getElementById('qcmConfidence');
    if (confEl) confEl.classList.add('qcm-hide');

    // Show explanation
    const fbEl = document.getElementById('qcmFeedback');
    if (fbEl) {
        fbEl.classList.remove('qcm-hide');
        const emoji = ans.correct ? '✅' : '❌';
        const title = ans.correct ? 'Bonne réponse !' : 'Mauvaise réponse';
        const confLabel = ans.confidence === 'sure' ? ' · confiance : sûr'
            : ans.confidence === 'guess' ? ' · confiance : deviné' : '';
        const signal = ans.correct && ans.confidence === 'guess' ? ' ⚠️ À consolider (tu as deviné juste)'
            : !ans.correct && ans.confidence === 'sure' ? ' 🚨 Conception erronée (tu étais sûr)' : '';
        fbEl.innerHTML = `
            <div class="qcm-fb-head ${ans.correct ? 'qcm-fb-ok' : 'qcm-fb-ko'}">
                ${emoji} ${title}<span style="font-size:12px;color:var(--text-muted);font-weight:500">${confLabel}${signal}</span>
            </div>
            ${q.explanation ? `<div class="qcm-explanation">${formatAnswer(q.explanation)}</div>` : ''}
            ${q.na && typeof naOpenPar === 'function' ? `<button class="qcm-na-btn" onclick="qcmOpenNa(${s.currentIdx})">📍 Ouvrir ${q.na[0] === 'msa' ? 'le MSA' : 'la NA-CH'} à ce passage</button>` : ''}
        `;
    }

    // Enable next
    const nextBtn = document.querySelector('.qcm-nav-next');
    if (nextBtn) nextBtn.disabled = false;
}


// QCM NA-CH / MSA : ouvre le PDF de l'utilisateur au paragraphe ou à la section cités (normes.js).
function qcmOpenNa(i) {
    const q = qcm.session && qcm.session.questions[i];
    if (!q || !q.na) return;
    if (q.na[0] === 'msa') naOpenSec(q.na[1]);
    else naOpenPar(q.na[0], q.na[1]);
}

function _qcmNext() {
    const s = qcm.session;
    if (!s) return;
    if (s.currentIdx < s.questions.length - 1) {
        s.currentIdx++;
        _qcmRenderQuestion();
        _qcmSaveState();
    } else if (s.skipped.size > 0) {
        // Go back to first skipped
        const skippedIdx = Math.min(...s.skipped);
        s.currentIdx = skippedIdx;
        s.skipped.delete(skippedIdx);
        _qcmRenderQuestion();
        _qcmSaveState();
    } else {
        _qcmFinish();
    }
}


function _qcmPrev() {
    const s = qcm.session;
    if (!s || s.currentIdx === 0) return;
    s.currentIdx--;
    _qcmRenderQuestion();
    _qcmSaveState();
}


function _qcmSkip() {
    const s = qcm.session;
    if (!s) return;
    s.skipped.add(s.currentIdx);
    _qcmNext();
}


async function _qcmFinish() {
    const s = qcm.session;
    if (!s) return;
    const unanswered = s.answers.filter(a => a === null).length;
    if (unanswered > 0 && !confirm(`${unanswered} question(s) non répondue(s). Terminer quand même ?`)) return;

    _qcmStopTimer();

    // Exam mode : batch-save all attempts now
    if (s.mode === 'exam_blind') {
        for (let i = 0; i < s.questions.length; i++) {
            const a = s.answers[i];
            if (!a) continue;
            const q = s.questions[i];
            try {
                await api('qcm_record_attempt', q.id, a.correct, String(a.choice),
                    a.confidence, a.time_ms, s.id, q.module, q.norm_code);
                await api('error_book_record', q, a.correct, _qcmChoiceText(q, a.choice), 'examen');
            } catch (e) { /* ignore */ }
        }
    }

    const total = s.questions.length;
    const correct = s.answers.filter(a => a && a.correct).length;
    const duration = Math.round((Date.now() - s.start) / 1000);

    try {
        await api('qcm_complete_session', s.id, total, correct, duration, false);
    } catch (e) { console.warn(e); }

    // Reload tracking
    try {
        const t = await api('get_qcm_tracking_data');
        if (t) qcm.tracking = t;
    } catch (e) { /* ignore */ }

    _qcmClearState();
    _qcmRenderResult();
}


async function _qcmAbort() {
    const s = qcm.session;
    if (!s) { _qcmRenderSetup(); return; }
    if (!confirm('Quitter la session ? Ta progression sera sauvegardée.')) return;
    _qcmStopTimer();
    const total = s.questions.length;
    const correct = s.answers.filter(a => a && a.correct).length;
    const duration = Math.round((Date.now() - s.start) / 1000);
    try {
        await api('qcm_complete_session', s.id, total, correct, duration, true);
    } catch (e) { /* ignore */ }
    qcm.session = null;
    try {
        const t = await api('get_qcm_tracking_data');
        if (t) qcm.tracking = t;
    } catch (e) { /* ignore */ }
    _qcmClearState();
    _qcmRenderSetup();
}


// ══════════════════════════════════════════════════════════════
// TIMER (mode examen)
// ══════════════════════════════════════════════════════════════

function _qcmStartTimer() {
    const s = qcm.session;
    if (!s || !s.timerSeconds) return;
    const endTime = s.start + s.timerSeconds * 1000;

    _qcmStopTimer();
    qcm._timerInterval = setInterval(() => {
        const remaining = Math.max(0, endTime - Date.now());
        const sec = Math.floor(remaining / 1000);
        const h = Math.floor(sec / 3600);
        const m = Math.floor((sec % 3600) / 60);
        const sc = sec % 60;
        const el = document.getElementById('qcmTimer');
        if (el) {
            el.textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sc).padStart(2, '0')}`;
            if (sec <= 300) el.style.color = '#ef4444';  // red last 5 min
            else if (sec <= 900) el.style.color = '#f59e0b';  // orange last 15 min
        }
        if (remaining === 0) {
            _qcmStopTimer();
            alert('⏰ Temps écoulé !');
            _qcmFinish();
        }
    }, 1000);
}


function _qcmStopTimer() {
    if (qcm._timerInterval) {
        clearInterval(qcm._timerInterval);
        qcm._timerInterval = null;
    }
}


function _qcmStartSpeedTimer() {
    const el = document.getElementById('qcmSpeedBar');
    if (!el) return;
    // Auto-advance after 30s if no answer
    _qcmStopSpeedTimer();
    qcm._speedTimeout = setTimeout(() => {
        const s = qcm.session;
        if (s && !s.answers[s.currentIdx]) {
            // Record as wrong with "no answer"
            s.answers[s.currentIdx] = {
                choice: null, correct: false, confidence: null,
                time_ms: 30000, flagged: false,
            };
            _qcmNext();
        }
    }, 30000);
}


function _qcmStopSpeedTimer() {
    if (qcm._speedTimeout) {
        clearTimeout(qcm._speedTimeout);
        qcm._speedTimeout = null;
    }
}


// ══════════════════════════════════════════════════════════════
// BOOKMARK + NOTES
// ══════════════════════════════════════════════════════════════

async function _qcmToggleBookmark(qid) {
    try {
        const starred = await api('qcm_toggle_bookmark', qid);
        qcm.tracking.bookmarks[qid] = {
            ...(qcm.tracking.bookmarks[qid] || {}),
            starred,
        };
        _qcmRenderQuestion();
    } catch (e) { console.warn(e); }
}


function _qcmOpenNote(qid) {
    const bm = qcm.tracking.bookmarks[qid] || {};
    const existing = bm.note || '';
    const updated = prompt('Ta note pour cette question :\n(vide pour supprimer)', existing);
    if (updated === null) return;
    api('qcm_set_note', qid, updated).then(() => {
        qcm.tracking.bookmarks[qid] = {
            ...(qcm.tracking.bookmarks[qid] || {}),
            note: updated,
        };
        _qcmRenderQuestion();
    });
}


function _qcmGoToNorm(moduleCode) {
    if (typeof navigate === 'function') {
        try { if (typeof modSelectedId !== 'undefined') modSelectedId = moduleCode; } catch (_) {}
        navigate('modules');
    }
}

// Deep-link vers la leçon parent du QCM (ancre = section_id quand fourni).
// Persiste l'état QCM courant pour permettre la reprise via la bannière.
function _qcmGoToLesson(moduleCode, lessonId, sectionId) {
    try { _qcmSaveState(); } catch (_) {}
    // QCM NA-CH & MSA : la « leçon » est la fiche de la norme (ou le MSA) de la page NA-CH & MSA.
    if (String(lessonId).startsWith('na_') && typeof normesOpen === 'function') {
        const id = String(lessonId).slice(3);
        if (id.startsWith('msa')) normesOpenView('msa'); else normesOpen(id);
        return;
    }
    if (typeof window.modOpenLessonAt === 'function') {
        window.modOpenLessonAt(moduleCode, lessonId, sectionId || null);
    } else if (typeof navigate === 'function') {
        // Fallback : bascule sur l'onglet sans ancre.
        navigate('modules');
    }
}


// ══════════════════════════════════════════════════════════════
// KEYBOARD SHORTCUTS
// ══════════════════════════════════════════════════════════════

function _qcmBindKeys() {
    if (qcm._keysBound) return;
    qcm._keysBound = true;
    document.addEventListener('keydown', (e) => {
        if (qcm._view !== 'quiz') return;
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

        const s = qcm.session;
        if (!s) return;
        const q = s.questions[s.currentIdx];
        const ans = s.answers[s.currentIdx];

        // Options 1-4 for MCQ
        if (!ans && q.type === 'mcq' && /^[1-4]$/.test(e.key)) {
            const i = parseInt(e.key, 10) - 1;
            if (i < q.options.length) _qcmAnswer(i);
            e.preventDefault();
        }
        // V/F
        if (!ans && q.type === 'vrai_faux') {
            if (e.key === 'v' || e.key === 'V') { _qcmAnswer(true); e.preventDefault(); }
            if (e.key === 'f' || e.key === 'F') { _qcmAnswer(false); e.preventDefault(); }
        }
        // Enter = next
        if (e.key === 'Enter') {
            if (ans) _qcmNext();
            e.preventDefault();
        }
        // B = bookmark
        if (e.key === 'b' || e.key === 'B') {
            _qcmToggleBookmark(q.id);
            e.preventDefault();
        }
        // N = note
        if (e.key === 'n' || e.key === 'N') {
            _qcmOpenNote(q.id);
            e.preventDefault();
        }
        // S = skip
        if (e.key === 's' || e.key === 'S') {
            _qcmSkip();
            e.preventDefault();
        }
        // C = confidence sure, G = guess
        if (!ans && (e.key === 'c' || e.key === 'C')) { _qcmSetConfidence('sure'); e.preventDefault(); }
        if (!ans && (e.key === 'g' || e.key === 'G')) { _qcmSetConfidence('guess'); e.preventDefault(); }
        // Left/Right arrows
        if (e.key === 'ArrowLeft') { _qcmPrev(); e.preventDefault(); }
        if (e.key === 'ArrowRight') { _qcmNext(); e.preventDefault(); }
        // Escape = abort
        if (e.key === 'Escape') { _qcmAbort(); e.preventDefault(); }
    });
}


// ══════════════════════════════════════════════════════════════
// RESULTAT (fin de session)
// ══════════════════════════════════════════════════════════════

async function _qcmRenderResult() {
    qcm._view = 'result';
    const s = qcm.session;
    if (!s) { _qcmRenderSetup(); return; }

    const total = s.questions.length;
    const correct = s.answers.filter(a => a && a.correct).length;
    const incorrect = s.answers.filter(a => a && !a.correct).length;
    const unanswered = total - correct - incorrect;
    const pct = total ? Math.round(correct / total * 100) : 0;
    const pctColor = pct >= 80 ? '#22c55e' : pct >= 60 ? '#eab308' : '#ef4444';
    const grade = pct >= 90 ? '🏆 Excellent' : pct >= 80 ? '⭐ Très bien' : pct >= 60 ? '👍 Correct' : pct >= 40 ? '⚠ À travailler' : '❌ Révisions nécessaires';
    const duration = Math.round((Date.now() - s.start) / 1000);
    const mins = Math.floor(duration / 60);
    const secs = duration % 60;
    const avgTime = total ? Math.round(duration / total) : 0;

    // Per module
    const byModule = {};
    s.questions.forEach((q, i) => {
        const a = s.answers[i];
        const m = q.module;
        if (!byModule[m]) byModule[m] = { total: 0, correct: 0, name: q.module_name };
        byModule[m].total++;
        if (a && a.correct) byModule[m].correct++;
    });

    // Confidence quadrants
    const quad = { sure_ok: 0, sure_ko: 0, guess_ok: 0, guess_ko: 0, none_ok: 0, none_ko: 0 };
    s.answers.forEach(a => {
        if (!a) return;
        const k = (a.confidence || 'none') + (a.correct ? '_ok' : '_ko');
        quad[k] = (quad[k] || 0) + 1;
    });

    // Predicted score (if exam)
    let predicted = null;
    try { predicted = await api('qcm_get_predicted_exam_score'); } catch (e) {}

    // Examen blanc : note suisse globale + par domaine du diplôme
    let examBlock = '';
    if (s.isExam) {
        const g = _qcmSwissGrade(correct, total);
        const gColor = g >= 4 ? '#16a34a' : g >= 3.5 ? '#d97706' : '#dc2626';
        const rows = QCM_EXAM_DOMAINS.map(d => {
            const idx = s.questions.map((q, i) => d.modules.includes(q.module) ? i : -1).filter(i => i >= 0);
            if (!idx.length) return '';
            const ok = idx.filter(i => s.answers[i] && s.answers[i].correct).length;
            const dg = _qcmSwissGrade(ok, idx.length);
            const c = dg >= 4 ? '#16a34a' : dg >= 3.5 ? '#d97706' : '#dc2626';
            return `<div class="qcm-result-mod">
                <div class="qcm-result-mod-head">
                    <span>${d.ic} ${d.label}</span>
                    <span style="color:${c};font-weight:800">${dg.toFixed(1)}</span>
                </div>
                <div class="qcm-result-mod-bar"><div class="qcm-result-mod-fill" style="width:${Math.round(ok / idx.length * 100)}%;background:${c}"></div></div>
                <div style="font-size:11px;color:var(--text-muted)">${ok} / ${idx.length} · ${Math.round(ok / idx.length * 100)} %</div>
            </div>`;
        }).join('');
        examBlock = `
        <div class="qcm-section-title">🎓 Note d'examen (échelle suisse)</div>
        <div class="qcm-result-cards">
            <div class="qcm-result-card">
                <div class="qcm-result-card-val" style="color:${gColor}">${g.toFixed(1)}<span style="font-size:14px;color:#64748b"> / 6</span></div>
                <div class="qcm-result-card-lbl">${g >= 4 ? '✅ Suffisant (≥ 4)' : '❌ Insuffisant (< 4)'} · note = 1 + 5 × réussite</div>
            </div>
        </div>
        <div class="qcm-result-modules">${rows}</div>
        <div style="font-size:11px;color:var(--text-muted);margin:6px 0 18px">Répartition et barème indicatifs, pour situer ton niveau ; l'examen fédéral réel comporte surtout des études de cas.</div>`;
    }

    qcm._container.innerHTML = `
        <div class="qcm-result-hero">
            <div class="qcm-result-grade">${grade}</div>
            <div class="qcm-result-score" style="color:${pctColor}">${correct}<span class="qcm-result-total">/ ${total}</span></div>
            <div class="qcm-result-pct" style="color:${pctColor}">${pct}%</div>
            <div class="qcm-result-meta">
                Durée : ${mins}m ${secs}s · Moyenne : ${avgTime}s/Q
                ${s.isExam ? ' · 📝 Examen blanc' : ''}
            </div>
        </div>

        <div class="qcm-result-cards">
            <div class="qcm-result-card">
                <div class="qcm-result-card-val" style="color:#22c55e">${correct}</div>
                <div class="qcm-result-card-lbl">Correctes</div>
            </div>
            <div class="qcm-result-card">
                <div class="qcm-result-card-val" style="color:#ef4444">${incorrect}</div>
                <div class="qcm-result-card-lbl">Incorrectes</div>
            </div>
            ${unanswered ? `<div class="qcm-result-card">
                <div class="qcm-result-card-val" style="color:#64748b">${unanswered}</div>
                <div class="qcm-result-card-lbl">Non répondues</div>
            </div>` : ''}
            ${predicted && predicted.predicted !== null ? `<div class="qcm-result-card">
                <div class="qcm-result-card-val" style="color:#8b5cf6">${predicted.predicted}<span style="font-size:14px;color:#64748b">%</span></div>
                <div class="qcm-result-card-lbl">Score examen prédit (±${predicted.confidence}%)</div>
            </div>` : ''}
        </div>

        ${examBlock}
        <div class="qcm-section-title">📊 Performance par module</div>
        <div class="qcm-result-modules">
            ${Object.entries(byModule).map(([m, v]) => {
                const p = Math.round(v.correct / v.total * 100);
                const c = getModuleColor ? getModuleColor(m) : '#64748b';
                return `<div class="qcm-result-mod">
                    <div class="qcm-result-mod-head">
                        <span style="color:${c};font-weight:800">${escapeHtml(m)}</span>
                        <span style="color:var(--text-bright);font-weight:700">${v.correct}/${v.total} (${p}%)</span>
                    </div>
                    <div class="qcm-result-mod-bar">
                        <div class="qcm-result-mod-fill" style="width:${p}%;background:${c}"></div>
                    </div>
                </div>`;
            }).join('')}
        </div>

        ${Object.values(quad).some(v => v > 0) ? `
        <div class="qcm-section-title">🧠 Quadrants de confiance</div>
        <div class="qcm-quad-grid">
            <div class="qcm-quad qcm-quad-ok">
                <div class="qcm-quad-val">${quad.sure_ok || 0}</div>
                <div class="qcm-quad-lbl">💪✓ Sûr + juste<br><small>Maîtrisé</small></div>
            </div>
            <div class="qcm-quad qcm-quad-warn">
                <div class="qcm-quad-val">${quad.guess_ok || 0}</div>
                <div class="qcm-quad-lbl">🎲✓ Deviné + juste<br><small>À consolider</small></div>
            </div>
            <div class="qcm-quad qcm-quad-info">
                <div class="qcm-quad-val">${quad.guess_ko || 0}</div>
                <div class="qcm-quad-lbl">🎲✗ Deviné + faux<br><small>Apprendre</small></div>
            </div>
            <div class="qcm-quad qcm-quad-alert">
                <div class="qcm-quad-val">${quad.sure_ko || 0}</div>
                <div class="qcm-quad-lbl">💪✗ Sûr + faux<br><small>🚨 Priorité absolue</small></div>
            </div>
        </div>
        ` : ''}

        <div class="qcm-section-title">Détail des questions</div>
        <div class="qcm-result-list">
            ${s.questions.map((q, i) => {
                const a = s.answers[i];
                if (!a) return `<div class="qcm-result-item qcm-result-skip">
                    <span>Q${i+1}</span> <span>Non répondue</span>
                    <span style="color:#64748b">—</span>
                </div>`;
                const icon = a.correct ? '✅' : '❌';
                return `<div class="qcm-result-item ${a.correct ? 'qcm-result-ok' : 'qcm-result-ko'}" onclick="_qcmReviewQuestion(${i})">
                    <span class="qcm-ri-icon">${icon}</span>
                    <span class="qcm-ri-num">Q${i+1}</span>
                    <span class="qcm-ri-mod" style="color:${getModuleColor ? getModuleColor(q.module) : '#64748b'}">${escapeHtml(q.module)}</span>
                    <span class="qcm-ri-text">${escapeHtml(q.question.substring(0, 100))}${q.question.length > 100 ? '…' : ''}</span>
                    <span class="qcm-ri-time">${a.time_ms ? Math.round(a.time_ms / 1000) + 's' : '—'}</span>
                </div>`;
            }).join('')}
        </div>

        <div class="qcm-result-actions">
            <button class="qcm-btn-start" onclick="_qcmRenderSetup()">↺ Nouvelle session</button>
            <button class="qcm-btn-secondary" onclick="_qcmStartSpecial('weak')">🎯 Réviser mes points faibles</button>
            <button class="qcm-btn-secondary" onclick="_qcmShowHistory()">🕐 Historique</button>
        </div>
    `;
}


function _qcmReviewQuestion(idx) {
    const s = qcm.session;
    if (!s) return;
    s.currentIdx = idx;
    qcm._view = 'quiz';
    _qcmRenderQuestion();
    // Force show answer for review
    const a = s.answers[idx];
    if (a) {
        _qcmShowFeedback();
    }
}


// ══════════════════════════════════════════════════════════════
// HISTORY
// ══════════════════════════════════════════════════════════════

async function _qcmShowHistory() {
    qcm._view = 'history';
    let history = [];
    try { history = await api('qcm_get_sessions_history', 30); } catch (e) {}
    let mastery = [];
    try { mastery = await api('qcm_get_topic_mastery'); } catch (e) {}

    qcm._container.innerHTML = `
        <button class="qcm-btn-secondary" onclick="_qcmRenderSetup()" style="margin-bottom:20px">← Retour</button>
        <div class="page-title">🕐 Historique QCM</div>

        ${mastery.length ? `
            <div class="qcm-section-title">Maîtrise par module</div>
            <div class="qcm-mastery-grid">
                ${mastery.map(m => {
                    const c = getModuleColor ? getModuleColor(m.module) : '#64748b';
                    const col = m.accuracy >= 80 ? '#22c55e' : m.accuracy >= 60 ? '#eab308' : '#ef4444';
                    return `<div class="qcm-mastery-card" style="border-top-color:${c}">
                        <div class="qcm-mastery-head">
                            <span style="color:${c};font-weight:800">${escapeHtml(m.module)}</span>
                            <span style="color:${col};font-weight:800;font-size:18px">${m.accuracy}%</span>
                        </div>
                        <div class="qcm-mastery-stats">
                            ${m.correct}/${m.attempts} bonnes réponses · ${m.questions_seen} questions vues
                        </div>
                        <div class="qcm-mastery-bar">
                            <div class="qcm-mastery-fill" style="width:${m.accuracy}%;background:${col}"></div>
                        </div>
                    </div>`;
                }).join('')}
            </div>
        ` : ''}

        <div class="qcm-section-title">Sessions passées (${history.length})</div>
        <div class="qcm-history-list">
            ${history.length ? history.map(h => {
                const d = new Date(h.started_at);
                const mins = h.duration_s ? Math.floor(h.duration_s / 60) : 0;
                const secs = h.duration_s ? h.duration_s % 60 : 0;
                const col = h.accuracy >= 80 ? '#22c55e' : h.accuracy >= 60 ? '#eab308' : '#ef4444';
                const modeIcon = h.mode === 'exam_blind' ? '📝' : h.mode === 'training' ? '📖' : '🎯';
                return `<div class="qcm-history-item ${h.aborted ? 'qcm-hist-aborted' : ''}">
                    <div class="qcm-hist-date">${d.toLocaleDateString('fr-CH')} ${d.toLocaleTimeString('fr-CH', {hour:'2-digit',minute:'2-digit'})}</div>
                    <div class="qcm-hist-mode">${modeIcon} ${h.mode}${h.aborted ? ' (interrompue)' : ''}</div>
                    <div class="qcm-hist-score" style="color:${col}">${h.correct}/${h.total} (${h.accuracy}%)</div>
                    <div class="qcm-hist-dur">${mins}m ${secs}s</div>
                </div>`;
            }).join('') : '<div class="qcm-empty">Aucune session enregistrée.</div>'}
        </div>
    `;
}


// ══════════════════════════════════════════════════════════════
// STYLES
// ══════════════════════════════════════════════════════════════

function _qcmInjectStyles() {
    if (document.getElementById('qcmStyles')) return;
    const style = document.createElement('style');
    style.id = 'qcmStyles';
    style.textContent = `

    /* ── Hero ── */
    .qcm-hero {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px;
        margin: 16px 0 24px;
    }
    .qcm-hero-stat {
        background: var(--bg-secondary); border: 1px solid var(--border);
        border-radius: 10px; padding: 14px; text-align: center;
        transition: border-color .15s;
    }
    .qcm-hero-stat.qcm-hero-active { border-color: #fbbf24; background: rgba(251, 191, 36, 0.08); }
    .qcm-hero-val { font-size: 28px; font-weight: 800; line-height: 1; }
    .qcm-hero-lbl { font-size: 11px; color: var(--text-muted); margin-top: 6px; text-transform: uppercase; letter-spacing: 0.5px; }

    /* ── Section titles ── */
    .qcm-section-title {
        font-size: 13px; font-weight: 700; color: var(--text-bright);
        margin: 24px 0 12px; text-transform: uppercase; letter-spacing: 1.5px;
    }

    /* ── Special sessions ── */
    .qcm-special-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-bottom: 20px; }
    .qcm-special {
        background: var(--bg-secondary); border: 1px solid var(--border);
        border-radius: 10px; padding: 14px 16px; cursor: pointer; text-align: left;
        color: var(--text-primary); transition: all .15s;
    }
    .qcm-special:hover:not(:disabled) { border-color: #3b82f6; transform: translateY(-2px); }
    .qcm-special:disabled { opacity: .4; cursor: not-allowed; }
    .qcm-special.qcm-disabled { opacity: .4; cursor: not-allowed; }
    .qcm-special-title { font-size: 14px; font-weight: 700; color: var(--text-bright); margin-bottom: 4px; }
    .qcm-special-desc { font-size: 12px; color: var(--text-secondary); }
    .qcm-special-due { border-left: 3px solid #f59e0b; }
    .qcm-special-weak { border-left: 3px solid #ef4444; }
    .qcm-special-star { border-left: 3px solid #fbbf24; }
    .qcm-special-wrong { border-left: 3px solid #f97316; }
    .qcm-special-es { border-left: 3px solid #0ea5e9; }
    .qcm-special-errbook { border-left: 3px solid #ef4444; background: linear-gradient(90deg, rgba(239, 68, 68, 0.09), transparent); }
    .qcm-special-ifrs { border-left: 3px solid #10b981; background: linear-gradient(90deg, rgba(16, 185, 129, 0.10), transparent); }
    .qcm-special-exam { border-left: 3px solid #8b5cf6; background: linear-gradient(90deg, rgba(139, 92, 246, 0.08), transparent); }
    .qcm-special-hist { border-left: 3px solid #64748b; }

    /* ── Presets ── */
    .qcm-presets { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; margin-bottom: 20px; }
    .qcm-preset {
        background: var(--bg-secondary); border: 1px solid var(--border);
        border-radius: 10px; padding: 16px; cursor: pointer; text-align: center;
        color: var(--text-primary); transition: all .15s;
    }
    .qcm-preset:hover { border-color: #3b82f6; }
    .qcm-preset-active { border-color: #3b82f6; background: rgba(59, 130, 246, 0.08); }
    .qcm-preset-icon { font-size: 24px; margin-bottom: 4px; }
    .qcm-preset-title { font-weight: 700; color: var(--text-bright); }
    .qcm-preset-desc { font-size: 11px; color: var(--text-muted); margin-top: 2px; }

    /* ── Filters / config ── */
    .qcm-filters, .qcm-config { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; margin-bottom: 16px; }
    .qcm-filter-group, .qcm-config-group {
        min-width: 0;
        background: var(--bg-secondary); border: 1px solid var(--border);
        border-radius: 10px; padding: 12px 14px;
    }
    .qcm-filter-lbl { font-size: 11px; color: var(--text-muted); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; }
    .qcm-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .qcm-chips-scroll { max-height: 120px; overflow-y: auto; }
    .qcm-chip {
        background: var(--bg-tertiary); border: 1px solid var(--border);
        color: var(--text-primary); padding: 5px 10px; border-radius: 6px;
        font-size: 12px; cursor: pointer; transition: all .1s;
    }
    .qcm-chip:hover { border-color: #3b82f6; }
    .qcm-chip.active { background: #1e3a8a; color: #dbeafe; border-color: #3b82f6; }
    .qcm-chip-count { opacity: .7; font-size: 10px; margin-left: 4px; }
    .qcm-chip-clear { background: transparent; opacity: .6; }

    /* ── Sélecteur de normes : recherche + groupes ── */
    .qcm-filter-hint { text-transform: none; letter-spacing: 0; font-weight: 400; color: var(--text-muted); }
    .qcm-norm-search {
        width: 100%; box-sizing: border-box; margin-bottom: 10px;
        background: var(--bg-tertiary); border: 1px solid var(--border);
        color: var(--text-primary); padding: 9px 12px; border-radius: 8px; font-size: 13px;
    }
    .qcm-norm-search:focus { outline: none; border-color: #3b82f6; }
    .qcm-norm-search::placeholder { color: var(--text-muted); }
    .qcm-norm-picker { max-height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; padding-right: 4px; }
    .qcm-norm-group-hd {
        font-size: 11px; font-weight: 700; color: var(--text-secondary);
        text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 6px;
        display: flex; align-items: center; gap: 6px;
        position: sticky; top: 0; background: var(--bg-secondary); padding: 3px 0; z-index: 1;
    }
    .qcm-norm-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .qcm-norm-group-n { background: var(--bg-tertiary); color: var(--text-muted); font-size: 10px; padding: 1px 6px; border-radius: 8px; font-weight: 600; }
    .qcm-norm-group-items { display: flex; flex-wrap: wrap; gap: 6px; }
    .qcm-norm-item {
        display: inline-flex; align-items: center; gap: 7px; max-width: 100%;
        background: var(--bg-tertiary); border: 1px solid var(--border);
        color: var(--text-primary); padding: 6px 10px; border-radius: 7px;
        font-size: 12px; cursor: pointer; transition: all .1s;
    }
    .qcm-norm-item:hover { border-color: #3b82f6; transform: translateY(-1px); }
    .qcm-norm-item.active { font-weight: 600; }
    .qcm-norm-code { font-weight: 800; white-space: nowrap; filter: brightness(1.35); }
    body.light-mode .qcm-norm-code { filter: brightness(0.72) saturate(1.2); }
    .qcm-norm-title { color: var(--text-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 220px; }
    .qcm-norm-count { background: rgba(148,163,184,.18); color: var(--text-secondary); font-size: 10px; padding: 1px 6px; border-radius: 8px; flex-shrink: 0; }
    .qcm-norm-empty { color: var(--text-muted); font-size: 13px; padding: 12px 4px; font-style: italic; }
    .qcm-norm-selected { margin-top: 10px; font-size: 12px; color: var(--text-muted); display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    .qcm-norm-sel-lbl { font-weight: 600; color: var(--text-secondary); }
    .qcm-norm-sel-chip { background: #1e3a8a; color: #dbeafe; padding: 2px 8px; border-radius: 6px; font-weight: 600; }
    .qcm-norm-sel-clear { background: transparent; border: 1px solid var(--border); color: var(--text-muted); padding: 2px 8px; border-radius: 6px; cursor: pointer; font-size: 11px; }
    .qcm-norm-sel-clear:hover { border-color: #ef4444; color: #ef4444; }

    /* ── Action row ── */
    .qcm-action-row {
        display: flex; justify-content: space-between; align-items: center;
        margin: 20px 0; padding: 16px; background: var(--bg-secondary);
        border: 1px solid var(--border); border-radius: 10px;
    }
    .qcm-btn-start {
        background: #1e40af; color: #dbeafe; border: 1px solid #3b82f6;
        padding: 12px 28px; border-radius: 8px; font-size: 15px;
        font-weight: 700; cursor: pointer; transition: all .15s;
    }
    .qcm-btn-start:hover { background: #2563eb; transform: translateY(-1px); }
    .qcm-btn-secondary {
        background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border);
        padding: 10px 18px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .qcm-btn-secondary:hover { border-color: #3b82f6; }

    /* ── Coverage ── */

    /* ── Quiz ── */
    .qcm-quiz-head {
        display: flex; justify-content: space-between; align-items: center;
        padding: 12px 16px; background: var(--bg-secondary);
        border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 10;
    }
    .qcm-abort {
        background: transparent; border: 1px solid var(--border); color: var(--text-muted);
        padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 12px;
    }
    .qcm-progress { display: flex; align-items: center; gap: 12px; flex: 1; margin: 0 20px; }
    .qcm-progress > span:first-child { font-size: 14px; font-weight: 700; color: var(--text-bright); min-width: 60px; }
    .qcm-progressbar { flex: 1; height: 6px; background: #0f172a; border-radius: 3px; overflow: hidden; }
    body.light-mode .qcm-progressbar, body.light-mode .qcm-result-mod-bar, body.light-mode .qcm-mastery-bar { background: #e5e7eb; }
    .qcm-progressbar-fill { height: 100%; background: linear-gradient(90deg, #3b82f6, #8b5cf6); transition: width .3s; }
    .qcm-score-mini { font-size: 13px; color: var(--text-secondary); min-width: 80px; text-align: right; }
    .qcm-timer {
        font-family: 'Courier New', monospace; font-size: 18px; font-weight: 800;
        color: var(--text-bright); padding: 4px 10px; background: var(--bg-tertiary);
        border-radius: 6px; letter-spacing: 1px;
    }
    .qcm-speedbar { height: 3px; background: #0f172a; overflow: hidden; }
    .qcm-speedbar-fill {
        height: 100%; background: linear-gradient(90deg, #22c55e, #eab308, #ef4444);
        animation: qcm-speed-shrink linear forwards;
    }
    @keyframes qcm-speed-shrink { from { width: 100%; } to { width: 0%; } }

    .qcm-card {
        max-width: 820px; margin: 20px auto; background: var(--bg-secondary);
        border: 1px solid var(--border); border-radius: 12px; padding: 24px;
    }
    .qcm-card-exam { border-color: #8b5cf6; background: linear-gradient(135deg, rgba(139, 92, 246, 0.03), var(--bg-secondary)); }

    .qcm-badges { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
    .qcm-badge {
        font-size: 11px; padding: 3px 8px; border-radius: 10px;
        font-weight: 700; letter-spacing: 0.5px;
    }
    .qcm-badge-mod { color: var(--text-bright); }
    .qcm-badge-norm { background: var(--bg-tertiary); color: var(--text-primary); }
    .qcm-badge-diff { background: var(--bg-tertiary); }
    .qcm-diff-easy { color: #22c55e; }
    .qcm-diff-medium { color: #eab308; }
    .qcm-diff-hard { color: #ef4444; }
    .qcm-badge-type { background: var(--bg-tertiary); color: var(--text-secondary); }
    .qcm-badge-stats { background: rgba(59, 130, 246, 0.1); color: #93c5fd; }

    .qcm-q-actions {
        display: flex; gap: 6px; float: right; margin-top: -30px;
    }
    .qcm-q-action {
        min-width: 32px; height: 32px; padding: 0 8px; white-space: nowrap; background: var(--bg-tertiary); border: 1px solid var(--border);
        border-radius: 6px; cursor: pointer; font-size: 14px;
        display: flex; align-items: center; justify-content: center;
        color: var(--text-muted); transition: all .15s;
    }
    .qcm-q-action:hover { color: var(--text-bright); border-color: #3b82f6; }
    .qcm-q-action.active { color: #fbbf24; border-color: #fbbf24; }
    @media (max-width: 768px) {
        /* téléphone : outils sous les badges (ils recouvraient badges et énoncé) */
        .qcm-q-actions { float: none; margin-top: 10px; flex-wrap: wrap; }
        .qcm-q-action { width: auto; min-width: 40px; height: auto; min-height: 40px; padding: 6px 10px; white-space: nowrap; }
        .qcm-question { margin-top: 14px; }
    }

    /* Tableau de maîtrise */
    .qmt { --qmt-ok: #3b82f6; --qmt-mast: #22c55e; --qmt-ko: #ef4444; --qmt-none: color-mix(in srgb, var(--text-muted) 22%, transparent); }
    .qmt-intro { font-size: 13px; color: var(--text-secondary); line-height: 1.5; margin: 0 0 12px; }
    .qmt-intro b { color: var(--text-bright); }
    .qmt-doms { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; margin-bottom: 14px; }
    .qmt-dom { text-align: left; background: var(--bg-secondary); border: 1px solid var(--border); border-radius: 14px; padding: 12px 14px; cursor: pointer; color: var(--text-primary); display: flex; flex-direction: column; gap: 8px; font: inherit; transition: border-color .15s, transform .15s; }
    .qmt-dom:hover { border-color: #3b82f6; transform: translateY(-1px); }
    .qmt-dom-h { display: flex; justify-content: space-between; gap: 8px; font-size: 14px; font-weight: 800; color: var(--text-bright); }
    .qmt-dom-h b { font-size: 12px; color: var(--text-muted); font-weight: 700; white-space: nowrap; }
    .qmt-dom-s { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 12px; color: var(--text-muted); }
    .qmt-dom-s b { color: var(--text-bright); }
    .qmt-dom-go { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; font-weight: 700; color: var(--text-secondary); }
    .qmt-bar { position: relative; display: flex; height: 8px; border-radius: 6px; overflow: hidden; background: var(--qmt-none); min-width: 60px; flex: 1; }
    .qmt-bar i, .qmt-legend i { display: block; height: 100%; }
    .qmt-b-mast { background: var(--qmt-mast); } .qmt-b-ok { background: var(--qmt-ok); } .qmt-b-ko { background: var(--qmt-ko); } .qmt-b-none { background: var(--qmt-none); }
    .qmt-prio { border: 1px solid color-mix(in srgb, #f59e0b 45%, var(--border)); background: color-mix(in srgb, #f59e0b 8%, var(--bg-secondary)); border-radius: 14px; padding: 10px 12px; margin-bottom: 14px; }
    .qmt-prio-h { font-size: 13px; font-weight: 800; color: var(--text-bright); margin-bottom: 8px; }
    .qmt-prio-h span { font-weight: 500; color: var(--text-muted); font-size: 12px; margin-left: 6px; }
    .qmt-prio-l { display: flex; flex-wrap: wrap; gap: 8px; }
    .qmt-chip { display: flex; flex-direction: column; align-items: flex-start; gap: 1px; padding: 7px 11px; border-radius: 10px; border: 1px solid var(--border); background: var(--bg-tertiary); color: var(--text-primary); cursor: pointer; font: inherit; font-size: 12px; text-align: left; }
    .qmt-chip b { font-size: 13px; color: var(--text-bright); }
    .qmt-chip span { color: var(--text-muted); }
    .qmt-chip:hover { border-color: #f59e0b; }
    .qmt-tools { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
    .qmt-fs { display: flex; flex-wrap: wrap; gap: 6px; }
    .qmt-f { padding: 6px 12px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg-secondary); color: var(--text-secondary); font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; }
    .qmt-f.on { background: #3b82f6; border-color: #3b82f6; color: #fff; }
    .qmt-legend { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 11px; color: var(--text-muted); margin: 6px 0 8px; }
    .qmt-legend span { display: inline-flex; align-items: center; gap: 5px; }
    .qmt-legend i { width: 12px; height: 8px; border-radius: 3px; }
    .qmt-head, .qmt-row { display: grid; grid-template-columns: minmax(180px, 2.2fr) minmax(140px, 1.6fr) 72px 70px 62px 128px 40px; gap: 10px; align-items: center; }
    .qmt-head { font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: .03em; padding: 0 12px 6px; border-bottom: 1px solid var(--border); }
    .qmt-head > div:nth-child(n+3) { text-align: center; }
    .qmt-list { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
    .qmt-mod { border: 1px solid var(--border); border-left: 4px solid var(--c, #64748b); border-radius: 12px; background: var(--bg-secondary); overflow: hidden; }
    .qmt-mod > summary { list-style: none; cursor: pointer; }
    .qmt-mod > summary::-webkit-details-marker { display: none; }
    .qmt-row { padding: 9px 12px; }
    .qmt-mod > summary .qmt-row:hover { background: color-mix(in srgb, var(--c, #64748b) 8%, transparent); }
    .qmt-name { min-width: 0; font-size: 13px; color: var(--text-bright); font-weight: 700; display: flex; flex-direction: column; gap: 1px; }
    .qmt-mod > summary .qmt-name::before { content: '▸'; position: absolute; margin-left: -10px; color: var(--text-muted); font-size: 10px; margin-top: 3px; }
    .qmt-mod[open] > summary .qmt-name::before { content: '▾'; }
    .qmt-mod > summary .qmt-name { padding-left: 10px; position: relative; }
    .qmt-code { color: var(--c, #64748b); font-weight: 900; }
    body.light-mode .qmt-code { filter: brightness(.75) saturate(1.2); }
    .qmt-sub { font-size: 11.5px; font-weight: 500; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .qmt-prog { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .qmt-num { font-size: 11px; color: var(--text-muted); white-space: nowrap; }
    .qmt-c { text-align: center; font-size: 13px; font-weight: 700; color: var(--text-secondary); }
    .qmt-acc { color: var(--text-bright); }
    .qmt-hot { color: #f59e0b; } .qmt-bad { color: #ef4444; } .qmt-z { opacity: .4; font-weight: 500; }
    .qmt-lv { font-size: 12px; font-weight: 700; color: var(--text-secondary); white-space: nowrap; }
    .qmt-lv-good { color: #16a34a; } .qmt-lv-bad { color: #dc2626; } .qmt-lv-mid { color: #d97706; } .qmt-lv-none { color: var(--text-muted); }
    .qmt-go { width: 34px; height: 34px; border-radius: 10px; border: 1px solid var(--border); background: var(--bg-tertiary); color: var(--text-bright); cursor: pointer; font-size: 13px; }
    .qmt-go:hover { background: #3b82f6; border-color: #3b82f6; color: #fff; }
    .qmt-themes { border-top: 1px solid var(--border); background: color-mix(in srgb, var(--c, #64748b) 4%, transparent); }
    .qmt-themes .qmt-row { padding: 7px 12px 7px 24px; border-bottom: 1px solid color-mix(in srgb, var(--border) 60%, transparent); }
    .qmt-themes .qmt-row:last-child { border-bottom: 0; }
    .qmt-themes .qmt-name { font-weight: 700; font-size: 12.5px; }
    .qmt-empty { padding: 12px; font-size: 13px; color: var(--text-muted); }
    @media (max-width: 860px) {
        .qmt-head { display: none; }
        .qmt-head, .qmt-row { grid-template-columns: minmax(0, 1fr) auto auto auto 40px; grid-template-areas: "name name name lv go" "prog prog prog prog prog" "acc due weak . ."; gap: 6px 10px; }
        .qmt-name { grid-area: name; } .qmt-prog { grid-area: prog; } .qmt-lv { grid-area: lv; } .qmt-go { grid-area: go; }
        .qmt-c { text-align: left; font-size: 12px; white-space: nowrap; }
        .qmt-c::before { content: attr(data-l) ' : '; font-weight: 500; color: var(--text-muted); }
        .qmt-acc { grid-area: acc; } .qmt-c:nth-child(4) { grid-area: due; } .qmt-c:nth-child(5) { grid-area: weak; }
        .qmt-lv span { display: none; }
        .qmt-themes .qmt-row { padding-left: 16px; }
        .qmt-doms { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .qmt-dom { padding: 10px 11px; }
        .qmt-dom-h { font-size: 13px; }
    }
    @media (max-width: 420px) { .qmt-doms { grid-template-columns: 1fr; } }

    .qcm-question { font-size: 16px; color: var(--text-bright); line-height: 1.5; margin: 20px 0; font-weight: 500; }
    .qcm-options { display: flex; flex-direction: column; gap: 10px; margin: 20px 0; }
    .qcm-opt {
        background: var(--bg-tertiary); border: 2px solid var(--border);
        color: var(--text-primary); padding: 14px 18px; border-radius: 8px;
        cursor: pointer; text-align: left; display: flex; gap: 12px; align-items: center;
        font-size: 14px; line-height: 1.5; transition: all .15s;
    }
    .qcm-opt:hover:not(:disabled) { border-color: #3b82f6; background: rgba(59, 130, 246, 0.05); }
    .qcm-opt:disabled { cursor: default; }
    .qcm-opt-kbd {
        background: var(--bg-secondary); color: var(--text-secondary); font-weight: 800;
        padding: 4px 10px; border-radius: 4px; font-size: 13px;
        font-family: monospace; min-width: 32px; text-align: center;
    }
    .qcm-opt-correct { border-color: #22c55e; background: rgba(34, 197, 94, 0.1); }
    .qcm-opt-correct .qcm-opt-kbd { background: #22c55e; color: #fff; }
    .qcm-opt-wrong { border-color: #ef4444; background: rgba(239, 68, 68, 0.1); }
    .qcm-opt-wrong .qcm-opt-kbd { background: #ef4444; color: #fff; }
    .qcm-opt-selected { font-weight: 600; }
    .qcm-opt-vf { font-size: 16px; }

    .qcm-confidence {
        display: flex; align-items: center; gap: 8px; margin-top: 16px;
        padding: 10px 14px; background: rgba(139, 92, 246, 0.06);
        border: 1px solid rgba(139, 92, 246, 0.2); border-radius: 8px;
    }
    .qcm-conf-lbl { font-size: 12px; color: var(--text-secondary); font-weight: 600; }
    .qcm-conf-btn {
        background: var(--bg-tertiary); border: 1px solid var(--border);
        color: var(--text-primary); padding: 6px 12px; border-radius: 6px;
        font-size: 12px; cursor: pointer;
    }
    .qcm-conf-btn:hover { border-color: #8b5cf6; }
    .qcm-conf-btn.active { background: rgba(139, 92, 246, 0.2); color: #c4b5fd; border-color: #8b5cf6; }

    .qcm-hide { display: none !important; }

    .qcm-feedback { margin-top: 20px; padding: 16px; border-radius: 8px; }
    .qcm-fb-head { font-size: 15px; font-weight: 700; margin-bottom: 12px; }
    .qcm-fb-ok { color: #22c55e; }
    .qcm-fb-ko { color: #ef4444; }
    .qcm-explanation { font-size: 13px; line-height: 1.6; color: var(--text-primary); }
    .qcm-na-btn { margin-top: 10px; padding: 8px 12px; border-radius: 10px; border: 1px solid color-mix(in srgb, #0ea5e9 45%, transparent); background: color-mix(in srgb, #0ea5e9 12%, transparent); color: var(--text-bright); font-size: 13px; font-weight: 700; cursor: pointer; }
    .qcm-na-btn:hover { background: color-mix(in srgb, #0ea5e9 22%, transparent); }

    .qcm-nav { display: flex; justify-content: space-between; gap: 10px; margin-top: 24px; }
    .qcm-nav-btn {
        background: var(--bg-tertiary); border: 1px solid var(--border);
        color: var(--text-primary); padding: 10px 18px; border-radius: 6px;
        font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .qcm-nav-btn:hover:not(:disabled) { border-color: #3b82f6; }
    .qcm-nav-btn:disabled { opacity: .4; cursor: not-allowed; }
    .qcm-nav-next { background: #1e40af; color: #dbeafe; border-color: #3b82f6; }
    .qcm-nav-finish { background: #064e3b; color: #6ee7b7; border-color: #10b981; }

    /* ── Result ── */
    .qcm-result-hero {
        text-align: center; padding: 40px 20px;
        background: linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(139, 92, 246, 0.05));
        border: 1px solid var(--border); border-radius: 14px; margin-bottom: 24px;
    }
    .qcm-result-grade { font-size: 24px; font-weight: 700; color: var(--text-bright); margin-bottom: 10px; }
    .qcm-result-score { font-size: 72px; font-weight: 900; line-height: 1; }
    .qcm-result-total { font-size: 28px; color: var(--text-muted); font-weight: 500; }
    .qcm-result-pct { font-size: 28px; font-weight: 800; margin-top: 10px; }
    .qcm-result-meta { font-size: 12px; color: var(--text-muted); margin-top: 16px; }
    .qcm-result-cards {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 12px; margin-bottom: 24px;
    }
    .qcm-result-card {
        background: var(--bg-secondary); border: 1px solid var(--border);
        border-radius: 10px; padding: 16px; text-align: center;
    }
    .qcm-result-card-val { font-size: 28px; font-weight: 800; line-height: 1; }
    .qcm-result-card-lbl { font-size: 11px; color: var(--text-muted); margin-top: 6px; }
    .qcm-result-modules { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px; margin-bottom: 24px; }
    .qcm-result-mod {
        background: var(--bg-secondary); border: 1px solid var(--border);
        border-radius: 8px; padding: 10px 12px;
    }
    .qcm-result-mod-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px; }
    .qcm-result-mod-bar { height: 6px; background: #0f172a; border-radius: 3px; overflow: hidden; }
    .qcm-result-mod-fill { height: 100%; }
    .qcm-quad-grid {
        display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 24px;
    }
    .qcm-quad {
        background: var(--bg-secondary); border: 1px solid var(--border);
        border-radius: 10px; padding: 16px; text-align: center;
    }
    .qcm-quad-ok { border-left: 4px solid #22c55e; }
    .qcm-quad-warn { border-left: 4px solid #f59e0b; }
    .qcm-quad-info { border-left: 4px solid #3b82f6; }
    .qcm-quad-alert { border-left: 4px solid #ef4444; background: rgba(239, 68, 68, 0.05); }
    .qcm-quad-val { font-size: 28px; font-weight: 800; color: var(--text-bright); }
    .qcm-quad-lbl { font-size: 12px; color: var(--text-secondary); margin-top: 6px; }
    .qcm-quad-lbl small { display: block; font-size: 10px; color: var(--text-muted); margin-top: 2px; }

    .qcm-result-list { max-height: 400px; overflow-y: auto; margin-bottom: 20px; }
    .qcm-result-item {
        display: grid; grid-template-columns: 30px 40px 40px 1fr 50px;
        gap: 10px; padding: 10px; border-bottom: 1px solid var(--border);
        cursor: pointer; align-items: center; font-size: 13px;
    }
    .qcm-result-item:hover { background: rgba(59, 130, 246, 0.05); }
    .qcm-result-ok { }
    .qcm-result-ko { background: rgba(239, 68, 68, 0.03); }
    .qcm-result-skip { opacity: .6; }
    .qcm-ri-icon { font-size: 16px; }
    .qcm-ri-num { color: var(--text-muted); font-weight: 700; }
    .qcm-ri-mod { font-weight: 700; font-size: 11px; }
    .qcm-ri-text { color: var(--text-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .qcm-ri-time { color: var(--text-muted); font-size: 11px; text-align: right; }

    .qcm-result-actions {
        display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px; justify-content: center;
    }

    /* ── History ── */
    .qcm-mastery-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin-bottom: 24px; }
    .qcm-mastery-card { background: var(--bg-secondary); border: 1px solid var(--border); border-top: 3px solid; border-radius: 8px; padding: 10px 12px; }
    .qcm-mastery-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px; }
    .qcm-mastery-stats { font-size: 11px; color: var(--text-muted); margin-bottom: 6px; }
    .qcm-mastery-bar { height: 5px; background: #0f172a; border-radius: 3px; overflow: hidden; }
    .qcm-mastery-fill { height: 100%; }

    .qcm-history-list { border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
    .qcm-history-item {
        display: grid; grid-template-columns: 140px 1fr 100px 70px;
        gap: 10px; padding: 10px 14px; border-bottom: 1px solid var(--border);
        align-items: center; font-size: 13px;
    }
    .qcm-history-item:last-child { border-bottom: none; }
    .qcm-hist-aborted { opacity: .6; }
    .qcm-hist-date { color: var(--text-muted); font-size: 11px; }
    .qcm-hist-mode { color: var(--text-secondary); }
    .qcm-hist-score { font-weight: 800; text-align: right; }
    .qcm-hist-dur { color: var(--text-muted); font-size: 11px; text-align: right; }

    .qcm-empty { padding: 30px 20px; text-align: center; color: var(--text-muted); }
    `;
    document.head.appendChild(style);
}
