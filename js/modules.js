/* ═══════════════════════════════════════════════
   Unified Modules Page
   Replaces Normes + Fiscalite with 3-level nav:
   L1 = module pills  L2 = sidebar  L3 = reading pane
   ═══════════════════════════════════════════════ */

let modData = [];
let modSelectedId = null;      // selected module id
let modSelectedItem = null;    // {type:'norm'|'lesson_ifp'|'notion', id:...}
let modExpandedTopics = new Set();
let modLsMatches = [];
let modLsCurrent = -1;
// Pending deep-link from another tab (ex. QCM "Voir la leçon"). Consommé en fin
// de renderModules pour éviter la race condition DOM-pas-encore-prêt.
let _modPendingDeepLink = null;

// ── Entry point ──

async function renderModules(container) {
    modSelectedItem = null;
    modExpandedTopics = new Set();

    const [resp, coursesRaw] = await Promise.all([
        api('get_unified_modules'),
        api('get_trainer_courses'),
    ]);
    if (currentTab !== 'modules') { _modPendingDeepLink = null; return; }
    modData = (resp && resp.modules) ? resp.modules : [];

    // Cache norm_code -> norm_title for the sidebar labels
    window._coursNormMap = window._coursNormMap || {};
    const coursList = (coursesRaw && coursesRaw.courses) ? coursesRaw.courses : [];
    coursList.forEach(c => {
        if (c.norm_code) window._coursNormMap[c.norm_code] = c.norm_title || '';
    });

    if (modData.length === 0) {
        container.innerHTML = `
        ${modGetStyles()}
        <div class="mod-page fade-in">
            <div style="text-align:center;padding:60px 20px;color:#64748b">
                <div style="font-size:40px;opacity:.25;margin-bottom:10px">📚</div>
                <div>Aucun module disponible.</div>
            </div>
        </div>`;
        return;
    }

    if (!modSelectedId) modSelectedId = modData[0].id;

    container.innerHTML = `
    ${modGetStyles()}
    <div class="mod-page fade-in">
        <div class="mod-pills-wrap">
            <button class="mod-pills-arrow mod-pills-arrow-l" id="modPillsArrowL" onclick="modPillsScroll(-1)" title="Défiler à gauche">‹</button>
            <div class="mod-pills-bar" id="modPillsBar" onscroll="modUpdatePillsArrows()"></div>
            <button class="mod-pills-arrow mod-pills-arrow-r" id="modPillsArrowR" onclick="modPillsScroll(1)" title="Défiler à droite">›</button>
        </div>
        <div class="mod-layout">
            <div class="mod-sidebar" id="modSidebar"></div>
            <div class="mod-reading-wrap">
                <div class="mod-local-search" id="modLocalSearch" style="display:none">
                    <div class="mod-ls-field">
                        <span class="mod-ls-icon">⌕</span>
                        <input class="mod-ls-input" id="modLsInput" type="text"
                            placeholder="Rechercher dans cette norme… (Ctrl+F)"
                            oninput="modLocalSearch(this.value)"
                            onkeydown="modLsKeydown(event)">
                    </div>
                    <span class="mod-ls-count" id="modLsCount"></span>
                    <div class="mod-ls-nav-group">
                        <button class="mod-ls-nav-btn" onclick="modLsNav(-1)" title="Précédent (Shift+Entrée)">↑</button>
                        <button class="mod-ls-nav-btn" onclick="modLsNav(1)" title="Suivant (Entrée)">↓</button>
                    </div>
                    <button class="mod-ls-close" onclick="modLsHide()" title="Fermer (Échap)">✕</button>
                </div>
                <div class="mod-reading" id="modReading">
                    <div class="mod-empty-state">
                        <div style="font-size:44px;opacity:.2;margin-bottom:10px">📖</div>
                        <div>Sélectionnez un élément dans la liste</div>
                    </div>
                </div>
                <div class="mod-zoom" id="modZoom" role="group" aria-label="Zoom de la lecture">
                    <button class="mod-zoom-btn" onclick="modZoomStep(-1)" aria-label="Réduire" title="Réduire (Ctrl+−)">−</button>
                    <button class="mod-zoom-level" id="modZoomLevel" onclick="modZoomReset()" aria-label="Réinitialiser le zoom" title="Réinitialiser (Ctrl+0)">100%</button>
                    <button class="mod-zoom-btn" onclick="modZoomStep(1)" aria-label="Agrandir" title="Agrandir (Ctrl+=)">+</button>
                </div>
            </div>
        </div>
    </div>`;

    modRenderPills();
    modRenderSidebar();
    modZoomApply();

    // Apply pending deep-link (set by modOpenLessonAt before navigate).
    // Doit venir APRÈS la mise en place du DOM pour que #modReading existe.
    if (_modPendingDeepLink) {
        _applyPendingDeepLink();
    } else {
        // Sinon : accueil du module (présentation, leçons, normes) plutôt qu'un écran vide.
        modRenderEmpty();
    }
}

// ═══════════════════════════════════════
// Level 1 — Module pills
// ═══════════════════════════════════════

function modRenderPills() {
    const el = document.getElementById('modPillsBar');
    if (!el) return;

    const pills = modData.map(m => {
        const color = m.color || getModuleColor(m.code);
        const active = m.id === modSelectedId;
        const abbr = modAbbrev(m.name);
        return `<button class="mod-pill ${active ? 'mod-pill-active' : ''}"
                    style="${active ? `background:${color};color:#fff` : ''}"
                    onclick="modSelectModule('${escapeAttr(m.id)}')"
                    title="${escapeAttr(m.name)}">
                <span class="mod-pill-code">${escapeHtml(m.code)}</span>
                <span class="mod-pill-name">${escapeHtml(abbr)}</span>
            </button>`;
    }).join('');

    el.innerHTML = pills;
    requestAnimationFrame(modUpdatePillsArrows);
}

function modToggleTheme() {
    document.body.classList.toggle('light-mode');
    // Save preference
    const isLight = document.body.classList.contains('light-mode');
    localStorage.setItem('swisscpa_theme', isLight ? 'light' : 'dark');
    // Re-render pills to update toggle button label
    modRenderPills();
}

// Restore theme on load — SOMBRE par défaut. Le mode clair reste disponible
// via le toggle (sauvegardé sous 'light').
(function() {
    const saved = localStorage.getItem('swisscpa_theme');
    if (saved === 'light') document.body.classList.add('light-mode');
})();

function modAbbrev(name) {
    if (!name) return '';
    // Strip module code prefix like "Normes suisses (CO+RPC)" -> "Normes suisses"
    let s = name.replace(/\s*\(.*\)\s*$/, '');
    if (s.length > 18) s = s.substring(0, 16) + '...';
    return s;
}

function modSelectModule(id) {
    modSelectedId = id;
    modSelectedItem = null;
    modExpandedTopics = new Set();
    modRenderPills();
    modRenderSidebar();
    modRenderEmpty();
}

// ═══════════════════════════════════════
// Level 2 — Sidebar
// ═══════════════════════════════════════

function modRenderSidebar() {
    const el = document.getElementById('modSidebar');
    if (!el) return;
    // Sur mobile, la liste latérale est masquée tant que rien n'est ouvert :
    // l'accueil du module (modRenderEmpty) présente déjà leçons et normes.
    const layout = el.closest('.mod-layout');
    if (layout) layout.classList.toggle('mod-no-selection', !modSelectedItem);

    const m = modData.find(x => x.id === modSelectedId);
    if (!m) { el.innerHTML = ''; return; }

    const color = m.color || getModuleColor(m.code);
    const norms = m.norms || [];
    const refFrameworks = m.referenced_frameworks || [];
    const lessonsIfp = m.lessons_ifp || [];
    const lessonsNotion = m.lessons_notion || [];
    const fcCount = m.flashcard_count || 0;

    let html = `
    <div class="mod-sb-header" style="border-bottom-color:${color}44">
        <div class="mod-sb-code" style="color:${color}">${escapeHtml(m.code)}</div>
        <div class="mod-sb-name">${escapeHtml(m.name)}</div>
        ${m.year || m.phase ? `<div class="mod-sb-meta">${escapeHtml([m.year, m.phase].filter(Boolean).join(' — '))}</div>` : ''}
        ${m.hours_async || m.hours_sync ? `<div class="mod-sb-hours">${m.hours_async ? m.hours_async + 'h async' : ''} ${m.hours_sync ? '· ' + m.hours_sync + 'h sync' : ''}</div>` : ''}
    </div>`;

    // Norms section
    if (norms.length > 0) {
        html += `<div class="mod-sb-section">
            <div class="mod-sb-section-title">📘 Normes <span class="mod-sb-count">${norms.length}</span>
                ${(() => {
                    const done = norms.filter(x => (x.revision_count || 0) > 0).length;
                    if (!done) return '';
                    const pct = Math.round(done / norms.length * 100);
                    const c = pct >= 80 ? '#22c55e' : pct >= 40 ? '#f59e0b' : '#3b82f6';
                    return `<span class="mod-sb-prog-wrap" title="${done}/${norms.length} révisées (${pct}%)"><span class="mod-sb-prog-bar" style="width:${pct}%;background:${c}"></span></span>`;
                })()}
            </div>`;
        norms.forEach(n => {
            const isSel = modSelectedItem && modSelectedItem.type === 'norm' && modSelectedItem.id === n.id;
            const dot = n.confidence >= 4 ? '#22c55e' : n.confidence >= 1 ? '#eab308' : '#ef4444';
            const stars = modMiniStars(n.confidence);
            // Resolve norm title from trainer_courses cache if available
            const normTitle = (window._coursNormMap && window._coursNormMap[n.code]) ? window._coursNormMap[n.code] : (n.title || '');
            const titleHtml = normTitle
                ? `<span class="mod-sb-item-label" style="color:var(--text-secondary);font-size:11px;margin-left:4px" title="${escapeAttr(normTitle)}">${escapeHtml(modTruncate(normTitle, 28))}</span>`
                : '';
            html += `
            <div class="mod-sb-item ${isSel ? 'mod-sb-item-sel' : ''}" onclick="modSelectNorm('${escapeAttr(n.id)}')" title="${escapeAttr(n.code + (normTitle ? ' — ' + normTitle : ''))}">
                <span class="mod-sb-dot" style="background:${dot}"></span>
                <span class="mod-sb-item-code">${escapeHtml(n.code)}</span>
                ${titleHtml}
                <span class="mod-sb-item-stars">${stars}</span>
            </div>`;
        });
        html += `</div>`;
    }

    // Referenced frameworks section — broad labels pointing to their owner module.
    // Used so M1 can list LSR/IFRS/LIFD/etc. without duplicating them in M1.norms.
    if (refFrameworks.length > 0) {
        html += `<div class="mod-sb-section">
            <div class="mod-sb-section-title">📌 Référentiels mentionnés <span class="mod-sb-count">${refFrameworks.length}</span></div>`;
        refFrameworks.forEach(r => {
            const owner = r.owner_module || '';
            const label = r.label || '';
            const tip = (label ? label + (owner ? ' — voir dans ' + owner : '') : owner ? 'Voir dans ' + owner : r.code);
            const ownerBadge = owner ? `<span class="mod-sb-ref-owner" title="Module détaillant ce référentiel">${escapeHtml(owner)}</span>` : '';
            html += `
            <div class="mod-sb-item mod-sb-item-ref" onclick="modJumpToFramework('${escapeAttr(r.code)}','${escapeAttr(owner)}')" title="${escapeAttr(tip)}">
                <span class="mod-sb-item-code">${escapeHtml(r.code)}</span>
                ${label ? `<span class="mod-sb-item-label" style="color:var(--text-secondary);font-size:11px;margin-left:4px">${escapeHtml(modTruncate(label, 26))}</span>` : ''}
                ${ownerBadge}
            </div>`;
        });
        html += `</div>`;
    }

    // Lessons IFP section
    if (lessonsIfp.length > 0) {
        html += `<div class="mod-sb-section">
            <div class="mod-sb-section-title">📖 Leçons <span class="mod-sb-count">${lessonsIfp.length}</span></div>`;
        lessonsIfp.forEach(l => {
            const isSel = modSelectedItem && modSelectedItem.type === 'lesson_ifp' && modSelectedItem.id === l.id;
            html += `
            <div class="mod-sb-item ${isSel ? 'mod-sb-item-sel' : ''}" onclick="modSelectLessonIfp('${escapeAttr(l.id)}')">
                <span class="mod-sb-item-num">L${l.number}</span>
                <span class="mod-sb-item-label">${escapeHtml(modTruncate(modStripLessonNumPrefix(l.title, l.number), 30))}</span>
                ${modLessonBadge(l)}
            </div>`;
        });
        html += `</div>`;
    }

    // Notion lessons
    if (lessonsNotion.length > 0) {
        html += `<div class="mod-sb-section">
            <div class="mod-sb-section-title mod-sb-section-clickable" onclick="modSelectNotionLessons()">
                📝 Lecons Notion <span class="mod-sb-count">${lessonsNotion.length}</span>
            </div>
        </div>`;
    }

    // Flashcards
    if (fcCount > 0) {
        html += `<div class="mod-sb-section">
            <div class="mod-sb-section-title mod-sb-section-clickable" onclick="modSelectFlashcards()">
                🃏 Flashcards <span class="mod-sb-count">${fcCount}</span>
            </div>
        </div>`;
    }

    el.innerHTML = html;
}

function modMiniStars(level) {
    let s = '';
    for (let i = 1; i <= 5; i++) {
        s += `<span style="color:${i <= level ? '#fbbf24' : '#334155'};font-size:9px">★</span>`;
    }
    return s;
}

function modTruncate(str, len) {
    if (!str) return '';
    return str.length > len ? str.substring(0, len - 1) + '...' : str;
}

// ═══════════════════════════════════════
// Level 3 — Reading pane routing
// ═══════════════════════════════════════

const MODULE_INTROS = {
    M1: "Le vocabulaire et les repères de base de l'expertise comptable : référentiels, acteurs et cadre légal. Le point de départ de tout le cursus.",
    M2: "Premiers pas dans l'audit : à quoi il sert, comment une mission s'organise, et les normes qui l'encadrent.",
    M3: "Le socle comptable et juridique suisse : tenir, présenter et faire réviser les comptes, et le droit des sociétés (CO + Swiss GAAP RPC).",
    M4: "Le référentiel international, rangé en 6 thèmes. Commence par les incontournables 🔥, entraîne-toi norme par norme et regarde ta progression monter : chaque carte montre tes QCM vus et réussis.",
    M5: "Comment on prépare un audit : comprendre l'entité, évaluer les risques et bâtir la stratégie de mission.",
    M6: "Le droit utile à l'expert-comptable : contrats, sociétés, poursuites et responsabilités.",
    M7: "La fiscalité des entreprises : impôt sur le bénéfice et le capital, et leurs pièges récurrents.",
    M8: "La TVA suisse de A à Z : assujettissement, taux, déduction de l'impôt préalable et décomptes.",
    M9: "L'audit à l'ère des données : systèmes d'information, contrôles informatiques et analyse de données.",
    M10: "La dernière ligne droite de l'audit : conclure, documenter et rédiger le rapport.",
    M11: "Combiner les comptes d'un groupe : périmètre, méthodes de consolidation et écritures.",
    M12: "Le contrôle restreint (review) : une assurance limitée, ses spécificités et ses normes (SER).",
    M13: "La pratique du métier : indépendance, éthique, qualité et organisation du cabinet.",
    M14: "Au-delà de l'audit classique : les autres missions d'assurance et leurs cadres.",
    M15: "Le jugement professionnel : comment décider face à l'incertitude et à la complexité.",
    M16: "Tendances et regards sur l'audit : ce qui fait évoluer le métier.",
};
function _modStripMd(s) { return String(s || '').replace(/\*\*/g, '').replace(/[#`>]/g, '').replace(/\s+/g, ' ').trim(); }
function _modCleanTitle(t, code) {
    let s = String(t || '').replace(/^[A-Za-zÉ/]+\s*\d*[a-z]?(?:-\d+[a-z]?)?\s*[—–-]\s*/, '').replace(/\s*\(art\.[^)]*\)\s*$/, '').trim();
    return s || code;
}

// Accueil de module (remplace l'ancien panneau « sélectionnez un élément »).
function modRenderEmpty() {
    const el = document.getElementById('modReading');
    if (!el) return;
    const m = modData.find(x => x.id === modSelectedId);
    if (!m) { el.innerHTML = ''; return; }
    const color = m.color || getModuleColor(m.code);
    const norms = m.norms || [];
    const lessonsIfp = m.lessons_ifp || [];
    const lessonsNotion = m.lessons_notion || [];
    const fcCount = m.flashcard_count || 0;
    const intro = MODULE_INTROS[m.id] || ("Les normes et concepts clés du module « " + m.name + " ».");

    // Regroupe les normes par catégorie (CO / Swiss GAAP RPC / IFRS…)
    const groups = {};
    norms.forEach(n => { const c = n.category || 'Normes'; (groups[c] = groups[c] || []).push(n); });
    const catKeys = Object.keys(groups);

    let html = `<div class="mod-home fade-in" style="--mod-accent:${color}">`;
    html += `<div class="mod-home-hero" style="border-color:${color}55;background:linear-gradient(135deg, ${color}22, ${color}0a)">
        <div class="mod-home-code" style="color:${color}">${escapeHtml(m.code)}${m.year || m.phase ? ' · ' + escapeHtml([m.year, m.phase].filter(Boolean).join(' — ')) : ''}</div>
        <h2 class="mod-home-title">${escapeHtml(m.name)}</h2>
        <p class="mod-home-intro">${escapeHtml(intro)}</p>
        <div class="mod-home-facts">
            ${norms.length ? `<span class="mod-home-fact">📘 ${norms.length} norme${norms.length > 1 ? 's' : ''}</span>` : ''}
            ${lessonsIfp.length ? `<span class="mod-home-fact">📖 ${lessonsIfp.length} leçon${lessonsIfp.length > 1 ? 's' : ''}</span>` : ''}
            ${lessonsNotion.length ? `<span class="mod-home-fact">📝 ${lessonsNotion.length} fiches</span>` : ''}
            ${fcCount ? `<span class="mod-home-fact">🃏 ${fcCount} flashcards</span>` : ''}
            ${m.hours_async ? `<span class="mod-home-fact">⏱️ ${m.hours_async}h</span>` : ''}
        </div>
    </div>`;

    if (lessonsIfp.length && !(m.code === 'M4' && norms.length)) {
        html += `<div class="mod-home-lead">Leçons du module</div><div class="mod-home-group"><div class="mod-home-grid">`;
        lessonsIfp.forEach(l => {
            const title = _modCleanTitle(l.title || '', l.code || '');
            html += `<div class="mod-home-card" style="--c:${color}" onclick="modSelectLessonIfp('${escapeAttr(l.id)}')" role="button" tabindex="0"
                         onkeydown="if(event.key==='Enter')modSelectLessonIfp('${escapeAttr(l.id)}')">
                <div class="mod-home-card-code" style="color:${color}">${escapeHtml(l.code || '')}</div>
                <div class="mod-home-card-title">${escapeHtml(title)}</div>
                ${modLessonBadge(l, true)}
            </div>`;
        });
        html += `</div></div>`;
    }

    if (m.code === 'M4' && norms.length) {
        html += _modIfrsHomeHtml(m);
    } else if (norms.length) {
        html += `<div class="mod-home-lead">Explore les normes</div>`;
        catKeys.forEach(cat => {
            const cc = getColor(cat) || {};
            const acc = cc.accent || color;
            html += `<div class="mod-home-group">`;
            if (catKeys.length > 1) html += `<div class="mod-home-group-title" style="color:${acc}">${escapeHtml(cat)} <span style="opacity:.6">· ${groups[cat].length}</span></div>`;
            html += `<div class="mod-home-grid">`;
            groups[cat].forEach(n => {
                const rawTitle = (window._coursNormMap && window._coursNormMap[n.code]) || n.title || '';
                const title = _modCleanTitle(rawTitle, n.code);
                const teaser = n.summary ? _modStripMd(n.summary).slice(0, 95) : '';
                html += `<div class="mod-home-card" style="--c:${acc}" onclick="modSelectNorm('${escapeAttr(n.id)}')" role="button" tabindex="0">
                    <div class="mod-home-card-code" style="color:${acc}">${escapeHtml(n.code)}</div>
                    <div class="mod-home-card-title">${escapeHtml(title)}</div>
                    ${teaser ? `<div class="mod-home-card-teaser">${escapeHtml(teaser)}${n.summary && n.summary.length > 95 ? '…' : ''}</div>` : ''}
                </div>`;
            });
            html += `</div></div>`;
        });
    }

    const entries = [];
    if (lessonsNotion.length) entries.push(`<button class="mod-home-entry" onclick="modSelectNotionLessons()">📝 Leçons Notion (${lessonsNotion.length})</button>`);
    if (fcCount) entries.push(`<button class="mod-home-entry" onclick="modSelectFlashcards()">🃏 Flashcards (${fcCount})</button>`);
    if (entries.length) html += `<div class="mod-home-lead" style="margin-top:8px">Réviser autrement</div><div class="mod-home-entries">${entries.join('')}</div>`;

    if (!norms.length && !lessonsIfp.length && !entries.length) {
        html += `<div class="mod-empty-state"><div style="font-size:44px;opacity:.2;margin-bottom:10px">📖</div><div>Contenu en préparation pour ce module.</div></div>`;
    }

    html += `</div>`;
    el.innerHTML = html;
    el.scrollTop = 0;
    modLsHide();
    if (m.code === 'M4') _modIfrsFillProgress();
}

// ── Page d'accueil IFRS (M4) : parcours par thème, normes prioritaires, progression ──
// Les normes de consolidation vivent dans le M11 : leurs cartes ouvrent la fiche du M11.
const IFRS_THEMES = [
    { ic: '🧱', t: 'Présentation des comptes', d: 'Structure des états financiers, flux de trésorerie, méthodes et événements postérieurs.', codes: ['IFRS 18', 'IAS 1', 'IAS 7', 'IAS 8', 'IAS 10', 'IAS 24', 'IAS 33', 'OCI'] },
    { ic: '🏭', t: 'Actifs non financiers', d: 'Stocks, immobilisations, immeubles de placement, dépréciation et actifs destinés à la vente.', codes: ['Impairment', 'IAS 2', 'IAS 16', 'IAS 38', 'IAS 40', 'IAS 36', 'IFRS 5', 'IAS 23', 'IAS 20'] },
    { ic: '💰', t: "Chiffre d'affaires & locations", d: 'Le modèle en 5 étapes et le droit d\'utilisation au bilan du preneur.', codes: ['IFRS 15', 'IFRS 16'] },
    { ic: '📈', t: 'Instruments financiers, juste valeur & change', d: 'Classement et dépréciation (ECL), dettes ou capitaux propres, juste valeur, monnaies étrangères.', codes: ['IFRS 9', 'IAS 32', 'IFRS 7', 'IFRS 13', 'IAS 21'] },
    { ic: '🧾', t: 'Passifs, personnel & impôts', d: 'Provisions, prévoyance (IAS 19), impôts différés et paiements en actions.', codes: ['IAS 37', 'IAS 19', 'IAS 12', 'IFRS 2'] },
    { ic: '🏢', t: 'Groupes & consolidation', d: 'Contrôle, regroupements et goodwill, partenariats, mise en équivalence (fiches du M11).', codes: ['IFRS 10', 'IFRS 3', 'IFRS 11', 'IAS 28'], ext: 'M11' },
];
const IFRS_PRIORITY = ['IFRS 15', 'IFRS 16', 'IFRS 9', 'IAS 36', 'IAS 12', 'IAS 19', 'IAS 37', 'IFRS 3', 'IFRS 10', 'IAS 16', 'IAS 21', 'IFRS 18'];
const IFRS_NEW = { 'IFRS 18': 'Dès 2027', 'Impairment': 'Cours transversal' };

function _modIfrsFind(code) {
    for (const mm of modData || []) {
        const n = (mm.norms || []).find(x => x.code === code);
        if (n) return { n, m: mm };
    }
    return null;
}
function modOpenNormAnywhere(code) {
    const f = _modIfrsFind(code);
    if (!f) return;
    if (f.m.id === modSelectedId) { modSelectNorm(f.n.id); return; }
    navigateToNormByCode(code);
}
function _modIfrsCard(code, accent) {
    const f = _modIfrsFind(code);
    if (!f) return '';
    const n = f.n;
    const title = _modCleanTitle((window._coursNormMap && window._coursNormMap[n.code]) || n.title || '', n.code);
    const teaser = n.summary ? _modStripMd(n.summary).slice(0, 110) : '';
    const prio = IFRS_PRIORITY.includes(code);
    const badges = [
        IFRS_NEW[code] ? `<span class="ifrs-badge ifrs-badge-new">🆕 ${IFRS_NEW[code]}</span>` : '',
        prio ? '<span class="ifrs-badge ifrs-badge-hot">🔥 Incontournable</span>' : '',
        (n.sections || []).some(s => /^🧮/.test(s.title || '')) ? '<span class="ifrs-badge ifrs-badge-cas">🧮 Cas chiffré</span>' : '',
        (n.revision_count || 0) > 0 ? '<span class="ifrs-badge ifrs-badge-done">✓ Révisée</span>' : '',
        (() => {
            const r = _modReadAll()[n.id];
            if (!r) return '';
            if (r.done) return '<span class="ifrs-badge ifrs-badge-win">🏆 Parcours terminé</span>';
            const k = (r.s || []).length;
            return k ? `<span class="ifrs-badge ifrs-badge-step">📖 ${k} étape${k > 1 ? 's' : ''}</span>` : '';
        })(),
    ].join('');
    const q = (n.questions || []).length;
    const c = escapeAttr(code);
    return `<div class="mod-home-card ifrs-card${prio ? ' ifrs-card-hot' : ''}" style="--c:${accent}" onclick="modOpenNormAnywhere('${c}')" role="button" tabindex="0"
                 onkeydown="if(event.key==='Enter')modOpenNormAnywhere('${c}')">
        <div class="ifrs-card-top"><span class="mod-home-card-code" style="color:${accent}">${escapeHtml(code)}</span>${badges}</div>
        <div class="mod-home-card-title">${escapeHtml(title)}</div>
        ${teaser ? `<div class="mod-home-card-teaser">${escapeHtml(teaser)}${n.summary.length > 110 ? '…' : ''}</div>` : ''}
        <div class="ifrs-card-prog" data-ifrs-code="${c}"><span class="ifrs-prog-bar"><span style="width:0%"></span></span><span class="ifrs-prog-txt">${q ? q + ' QCM' : ''}</span></div>
        <div class="ifrs-card-actions">
            <button class="ifrs-mini" onclick="event.stopPropagation();modOpenNormAnywhere('${c}')">📖 Fiche</button>
            <button class="ifrs-mini ifrs-mini-go" onclick="event.stopPropagation();qcmFocusStart({ codes: ['${c}'], n: 15 })">✏️ 15 QCM</button>
        </div>
    </div>`;
}
function _modIfrsHomeHtml(m) {
    const accent = (getColor('IFRS / IAS') || {}).accent || m.color || '#10b981';
    const known = new Set(IFRS_THEMES.flatMap(t => t.codes));
    const others = (m.norms || []).filter(n => !known.has(n.code) && (n.sections || []).length).map(n => n.code);
    const themes = others.length ? IFRS_THEMES.concat([{ ic: '📚', t: 'Autres normes', d: '', codes: others }]) : IFRS_THEMES;
    const comp = (m.norms || []).find(n => n.code === 'Comparaison');
    const rev = (m.lessons_ifp || [])[0];
    let h = `<div class="ifrs-cta">
        <button class="ifrs-cta-main" onclick="qcmFocusStart({ n: 20 })"><span class="ifrs-cta-ic">🎯</span><span><b>Focus IFRS</b><small>20 QCM ciblés : à revoir, ratés, puis nouveaux</small></span></button>
        <button class="ifrs-cta-alt" onclick="modOpenNormAnywhere('IFRS 18')"><span class="ifrs-cta-ic">🆕</span><span><b>IFRS 18</b><small>Le nouveau compte de résultat dès 2027</small></span></button>
        <button class="ifrs-cta-alt" onclick="modOpenNormAnywhere('IFRS 3')"><span class="ifrs-cta-ic">🏢</span><span><b>Consolidation</b><small>Goodwill, minoritaires, cas chiffrés</small></span></button>
        ${rev ? `<button class="ifrs-cta-alt" onclick="modSelectLessonIfp('${escapeAttr(rev.id)}')"><span class="ifrs-cta-ic">📋</span><span><b>Fiche révision</b><small>Tout le module en une page</small></span></button>` : ''}
    </div>
    <div class="ifrs-stats" id="ifrsStats"><span>Ta progression IFRS se calcule…</span></div>
    <div class="mod-home-lead">🔥 Par où commencer — les incontournables de l'examen</div>
    <div class="ifrs-prio">${IFRS_PRIORITY.map(c => `<button class="ifrs-chip" onclick="modOpenNormAnywhere('${escapeAttr(c)}')">${escapeHtml(c)}</button>`).join('')}</div>
    <div class="mod-home-lead" style="margin-top:18px">Le parcours, thème par thème</div>`;
    themes.forEach((t, i) => {
        h += `<section class="ifrs-theme">
            <div class="ifrs-theme-head"><span class="ifrs-theme-num">${i + 1}</span><span class="ifrs-theme-ic">${t.ic}</span>
                <div><div class="ifrs-theme-title">${escapeHtml(t.t)}${t.ext ? ` <span class="ifrs-theme-ext">fiches ${escapeHtml(t.ext)}</span>` : ''}</div>
                ${t.d ? `<div class="ifrs-theme-desc">${escapeHtml(t.d)}</div>` : ''}</div>
                <span class="ifrs-theme-count" data-ifrs-theme="${i}"></span></div>
            <div class="mod-home-grid">${t.codes.map(c => _modIfrsCard(c, accent)).join('')}</div>
        </section>`;
    });
    if (comp) h += `<div class="mod-home-entries" style="margin:4px 0 18px"><button class="mod-home-entry" onclick="modSelectNorm('${escapeAttr(comp.id)}')">⚖️ Tableau comparatif IFRS / Swiss GAAP RPC / CO</button></div>`;
    window._ifrsThemes = themes;
    return h;
}
// Progression par norme : questions vues / réussies (données QCM du navigateur), remplie après l'affichage.
async function _modIfrsFillProgress() {
    let cat, tr;
    try { [cat, tr] = await Promise.all([api('get_qcm_catalog'), api('get_qcm_tracking_data')]); } catch (e) { return; }
    const stats = (tr && tr.stats) || {};
    const per = {};
    let T = 0, S = 0, O = 0;   // même périmètre que le « Focus IFRS » de l'onglet QCM
    for (const q of (cat && cat.questions) || []) {
        if (q.module !== 'M4' && q.module !== 'M11') continue;
        const k = q.norm_code || '';
        const p = per[k] || (per[k] = { total: 0, seen: 0, ok: 0 });
        const st = stats[q.id];
        const seen = !!(st && st.attempts), ok = seen && !!st.last_was_correct;
        p.total++; if (seen) p.seen++; if (ok) p.ok++;
        if (q.module === 'M4' || /^(IAS|IFRS)\s?\d/.test(k)) { T++; if (seen) S++; if (ok) O++; }
    }
    document.querySelectorAll('[data-ifrs-code]').forEach(el => {
        const p = per[el.getAttribute('data-ifrs-code')];
        if (!p || !p.total) return;
        const pct = Math.round(p.seen / p.total * 100);
        const rate = p.seen ? Math.round(p.ok / p.seen * 100) : null;
        const col = rate === null ? '#64748b' : rate >= 80 ? '#22c55e' : rate >= 60 ? '#f59e0b' : '#ef4444';
        el.querySelector('.ifrs-prog-bar > span').style.cssText = `width:${pct}%;background:${col}`;
        el.querySelector('.ifrs-prog-txt').textContent = p.seen ? `${p.seen}/${p.total} vues · ${rate} % réussies` : `${p.total} QCM à découvrir`;
    });
    (window._ifrsThemes || []).forEach((t, i) => {
        let tt = 0, ss = 0;
        t.codes.forEach(c => { const p = per[c]; if (p) { tt += p.total; ss += p.seen; } });
        const el = document.querySelector(`[data-ifrs-theme="${i}"]`);
        if (el && ss) el.textContent = `${Math.max(1, Math.round(ss / tt * 100))} % vu`;
    });
    const box = document.getElementById('ifrsStats');
    if (box && T) {
        const rate = S ? Math.round(O / S * 100) : 0;
        box.innerHTML = `<span><b>${T}</b> QCM IFRS</span><span><b>${S}</b> déjà travaillés (${Math.round(S / T * 100)} %)</span>${S ? `<span><b>${rate} %</b> de réussite</span>` : '<span>Commence par le Focus IFRS 👆</span>'}`;
    }
}

function modSelectNorm(normId) {
    const m = modData.find(x => x.id === modSelectedId);
    if (!m) return;
    const n = (m.norms || []).find(x => x.id === normId);
    if (!n) return;
    modSelectedItem = { type: 'norm', id: normId };
    modRenderSidebar();
    modRenderNormDetail(n, m);
    modLsShow();
    _modScrollToReadingOnMobile();
}

/**
 * Navigate directly to a specific norm by its code (e.g. "IAS 16", "RPC 30").
 * Used from other tabs (Entraînement → "Voir la norme complète").
 */
async function navigateToNormByCode(normCode) {
    // Ensure we're on the modules tab and data is loaded
    await navigate('modules');

    // Wait for data to load (premier chargement : unified_modules ≈ 6 MB)
    let attempts = 0;
    while ((!modData || modData.length === 0) && attempts < 100) {
        await new Promise(r => setTimeout(r, 60));
        attempts++;
    }
    if (!modData || modData.length === 0) return;

    // Find the module containing this norm (match by code, id or case-insensitive)
    const targetCode = (normCode || '').trim().toLowerCase();
    for (const m of modData) {
        const n = (m.norms || []).find(x => {
            const c = (x.code || '').trim().toLowerCase();
            const nid = (x.id || '').trim().toLowerCase();
            return c === targetCode || nid === targetCode;
        });
        if (n) {
            // renderModules() RÉINITIALISE modSelectedItem → on capture la cible
            // avant, puis on sélectionne après le re-render.
            const targetMid = m.id, targetNid = n.id;
            const main = document.getElementById('mainContent');
            if (main) { try { await renderModules(main); } catch (e) {} }
            modSelectedId = targetMid;
            modSelectedItem = { type: 'norm', id: targetNid };
            const m2 = modData.find(x => x.id === targetMid);
            const n2 = m2 && (m2.norms || []).find(x => x.id === targetNid);
            if (m2 && n2) {
                try { modRenderPills(); modRenderSidebar(); } catch (e) {}
                modRenderNormDetail(n2, m2);
                if (typeof modLsShow === 'function') modLsShow();
            }
            return;
        }
    }
    console.warn('Norme introuvable dans les modules :', normCode);
}

function modSelectLessonIfp(lessonId) {
    const m = modData.find(x => x.id === modSelectedId);
    if (!m) return;
    const l = (m.lessons_ifp || []).find(x => x.id === lessonId);
    if (!l) return;
    modSelectedItem = { type: 'lesson_ifp', id: lessonId };
    modRenderSidebar();
    modLsHide();
    modRenderLessonIfpDetail(l, m);
    _modScrollToReadingOnMobile();
}

// Mobile-only : auto-scroll vers le reading pane après sélection d'un item
// dans la sidebar. Sur desktop (≥ 769 px) ne fait rien.
// Multi-attempts car le contenu (QCM liés, flashcards liées, leçons Notion)
// charge en async et pousse le reading pane après le premier scroll.
function _modScrollToReadingOnMobile() {
    if (window.innerWidth >= 769) return;
    const doScroll = () => {
        const reading = document.getElementById('modReading');
        if (!reading) return;
        // Décale sous les barres collantes (rubriques + sous-barre), sinon le titre est masqué.
        const sticky = ['tabBar', 'subTabBar'].reduce((h, id) => {
            const e = document.getElementById(id);
            return h + (e && !e.classList.contains('hidden') ? e.offsetHeight : 0);
        }, 0);
        const y = reading.getBoundingClientRect().top + window.scrollY - sticky - 6;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    };
    requestAnimationFrame(() => {
        doScroll();
        setTimeout(doScroll, 200);
        setTimeout(doScroll, 600);
    });
}

/**
 * Deep-link entry — bascule sur l'onglet "modules", ouvre le module owner,
 * sélectionne la leçon, puis scrolle jusqu'à la section ciblée.
 *
 * Robuste face à la race condition : on stocke le deep-link dans
 * `_modPendingDeepLink` puis on déclenche navigate('modules'). renderModules
 * consomme le flag tout à la fin une fois le DOM monté et modData chargé.
 *
 * @param {string} moduleId   id du module owner OU code (ex. "M2")
 * @param {string} lessonId   id de la leçon (ex. "m2_L9")
 * @param {string} sectionId  id HTML de la section à scroller (ex. "m2_L9_s4")
 */
function modOpenLessonAt(moduleId, lessonId, sectionId) {
    _modPendingDeepLink = { moduleId, lessonId, sectionId: sectionId || null };
    // Si on est déjà sur l'onglet modules ET que modData est prêt, applique
    // immédiatement (pas besoin de re-render complet).
    if (currentTab === 'modules'
        && Array.isArray(modData) && modData.length > 0
        && document.getElementById('modReading')) {
        _applyPendingDeepLink();
        return;
    }
    if (typeof navigate === 'function') navigate('modules');
    // Sinon, renderModules consommera _modPendingDeepLink à la fin.
}

// Applique le deep-link courant (suppose modData chargé + DOM prêt).
function _applyPendingDeepLink() {
    if (!_modPendingDeepLink) return;
    const { moduleId, lessonId, sectionId } = _modPendingDeepLink;
    _modPendingDeepLink = null;

    if (!Array.isArray(modData) || modData.length === 0) return;

    const owner = modData.find(x => x.id === moduleId || x.code === moduleId);
    if (!owner) {
        console.warn('modOpenLessonAt : module introuvable', moduleId);
        return;
    }
    modSelectedId = owner.id;
    modExpandedTopics = new Set();

    if (!lessonId || /^note-\d+$/.test(lessonId)) {
        modSelectedItem = null;
        modRenderPills();
        modRenderSidebar();
        if (!lessonId) { modRenderEmpty(); return; }
        modSelectNotionLessons();
        const target = document.getElementById('mod-' + lessonId);
        if (target) {
            target.classList.add('km-note');
            requestAnimationFrame(() => { if (target.isConnected) target.scrollIntoView({block:'center'}); });
        }
        return;
    }
    // Tente d'abord les leçons IFP, puis fallback sur les normes (M3/M4).
    const lesson = (owner.lessons_ifp || []).find(x => x.id === lessonId);
    if (lesson) {
        modSelectedItem = { type: 'lesson_ifp', id: lessonId };
        modRenderPills();
        modRenderSidebar();
        modRenderLessonIfpDetail(lesson, owner);
    } else {
        const norm = (owner.norms || []).find(x =>
            x && (x.id === lessonId || x.code === lessonId));
        if (!norm) {
            console.warn('modOpenLessonAt : leçon/norme introuvable', lessonId);
            modSelectedItem = null;
            modRenderPills();
            modRenderSidebar();
            return;
        }
        modSelectedItem = { type: 'norm', id: norm.id };
        modRenderPills();
        modRenderSidebar();
        modRenderNormDetail(norm, owner);
    }

    // Scroll après render (laisse le DOM se settler).
    // Mobile : scroll robuste vers reading pane (plusieurs tentatives car
    // le contenu lazy-load décale la position après coup).
    _modScrollToReadingOnMobile();
    requestAnimationFrame(() => {
        setTimeout(() => {
            // Desktop ou ancre précise : scroll vers la section
            if (!sectionId) return;
            const target = document.getElementById(sectionId);
            if (target && target.scrollIntoView) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 80);
    });
}
// Expose globalement : appelé depuis qcm.js (deep-link "Voir la leçon").
if (typeof window !== 'undefined') window.modOpenLessonAt = modOpenLessonAt;

function modSelectNotionLessons() {
    modSelectedItem = { type: 'notion' };
    modRenderSidebar();
    modLsHide();
    modRenderNotionLessons();
}

function modSelectFlashcards() {
    modSelectedItem = { type: 'flashcards' };
    modRenderSidebar();
    modLsHide();
    modRenderFlashcardsPane();
}

// ═══════════════════════════════════════
// Norm detail (full reading pane)
// ═══════════════════════════════════════

// Repli « Approfondir le cours » : tout le détail est dans #modDeep (replié par
// défaut). Rien n'est retiré du DOM (recherche/PDF intacts) ; on bascule juste
// l'affichage. L'export PDF passe par l'API serveur, donc non affecté.
function modToggleDeep() {
    const d = document.getElementById('modDeep');
    const b = document.getElementById('modDeepToggle');
    if (!d) return;
    const willOpen = d.style.display === 'none';
    d.style.display = willOpen ? 'block' : 'none';
    if (b) {
        b.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        const main = b.querySelector('.mod-deep-main');
        const hint = b.querySelector('.mod-deep-hint');
        if (main) main.innerHTML = willOpen ? '<span class="mod-deep-ic">▴</span> Réduire le cours' : '<span class="mod-deep-ic">▶</span> Suivre le cours pas à pas';
        if (hint) hint.style.display = willOpen ? 'none' : '';
    }
}
function modExpandDeep() { const d = document.getElementById('modDeep'); if (d && d.style.display === 'none') modToggleDeep(); }
function modGotoSection(id) {
    modExpandDeep();
    // scrollIntoView/scrollTo « smooth » sont annulés par les chargements
    // différés (QCM, leçons liées) qui mutent le DOM → scroll INSTANTANÉ sur
    // le conteneur #modReading, puis re-calage après stabilisation.
    const goTo = () => {
        const e = document.getElementById(id);
        if (!e) return;
        const reading = document.getElementById('modReading');
        if (reading && reading.contains(e)) {
            const top = e.getBoundingClientRect().top - reading.getBoundingClientRect().top + reading.scrollTop - 14;
            reading.scrollTop = Math.max(0, top);
        } else {
            e.scrollIntoView({ block: 'start' });
        }
    };
    setTimeout(goTo, 60);
    setTimeout(goTo, 800);   // re-calage une fois les contenus lazy chargés
}

function modRenderNormDetail(n, m) {
    const el = document.getElementById('modReading');
    if (!el) return;

    const color = m.color || getModuleColor(m.code);
    const cat = n.category || '';
    const catColors = getColor(cat);
    const accent = catColors.accent || color;
    const accentBg = catColors.bg || color + '33';
    const fcCount = (n.flashcard_ids || []).length;

    // Sections « utiles » + helpers (réutilisés par le sommaire ET la boucle)
    const _isMeaningful = (s) => s && ((s.title && s.title.trim())
        || (s.content && s.content.trim().length > 20)
        || s.info || s.legal_quote || s.example || s.comparison
        || s.key_point || s.tip || s.warning);
    const meaningful = (n.sections || []).filter(_isMeaningful);
    const _secId = (sec, i) => sec.section_id || `${n.id}_s${i + 1}`;
    // ── Mode ludique sur les fiches de normes : même moteur que les leçons
    //    (étapes, questions flash rattachées par section_id, « J'ai compris », bilan) ──
    const _nlv = { id: n.id, content: meaningful.map((s, i) => Object.assign({}, s, { section_id: _secId(s, i), body: s.content || '' })), questions: n.questions || [] };
    const _nplay = modPlayPrepare(_nlv);
    window._modQuiz = window._modQuiz || {};
    window._modQuiz[n.id] = _nlv.questions;
    const _artM = String(n.code || '').match(/(\d+[a-z]?(?:-\d+[a-z]?)?)/);
    const artLabel = _artM && !/^(IAS|IFRS|RPC|ISA|OCI|NAS|SER|NCR)\b/i.test(String(n.code || '')) ? 'art. ' + _artM[1] : '';
    const _fact = (t) => `<span class="mod-fact">${t}</span>`;
    const facts = [
        artLabel ? _fact('§ ' + artLabel) : '',
        meaningful.length ? _fact('📖 ' + meaningful.length + ' sections') : '',
        fcCount ? _fact('🃏 ' + fcCount + ' flashcards') : '',
        (n.questions || []).length ? _fact('❓ ' + n.questions.length + ' QCM') : '',
        (n.cross_refs || []).length ? _fact('🔗 ' + n.cross_refs.length + ' liées') : '',
    ].filter(Boolean).join('');

    let html = `<div class="mod-detail fade-in" style="--mod-accent:${accent}">

    <!-- Header card -->
    <div class="mod-header-card" style="border-color:${accent}44;background:linear-gradient(135deg, ${accentBg}66, ${accentBg}22)">
        <div class="mod-hc-top">
            <div class="mod-hc-left">
                <div class="mod-hc-cat" style="color:${accent}">${escapeHtml(cat)}</div>
                <h2 class="mod-hc-title">${escapeHtml(n.title || n.code)}</h2>
            </div>
            <div class="mod-hc-actions">
                <button class="btn btn-outline" style="padding:6px 12px;font-size:12px" onclick="Carte.open('${escapeAttr(Carte.uid(n.id))}')">🗺️ Carte des connaissances</button>
                <div class="mod-hc-stars" id="modStars_${escapeAttr(n.id)}">${modClickableStars(n.id, n.confidence)}</div>
                <button class="btn btn-primary" style="padding:8px 16px;font-size:13px" onclick="modMarkRevised('${escapeAttr(n.id)}')">
                    ✅ Revise
                </button>
                <button class="btn btn-outline" style="padding:6px 12px;font-size:12px" onclick="modExportNormPdf('${escapeAttr(n.id)}', this)" title="Exporter cette norme en PDF">
                    📄 PDF
                </button>
                <button class="btn btn-outline" style="padding:6px 12px;font-size:12px;color:#8b5cf6;border-color:#8b5cf644" onclick="modOpenMindmap('${escapeAttr(n.code || n.id)}')" title="Voir la mindmap de cette norme">
                    🧠 Mindmap
                </button>
                ${(function () {
                    // État courant : FR par défaut, EN si toggle persistant
                    const curLang = (window.Translator && window.Translator.getCurrentLang)
                        ? window.Translator.getCurrentLang(n.id) : 'fr';
                    const hasEn = !!(window.Translator && window.Translator.hasEnglishVersion && window.Translator.hasEnglishVersion(n));
                    const label = (curLang === 'en') ? '🇫🇷 FR' : '🇬🇧 EN';
                    const title = (curLang === 'en')
                        ? 'Revenir au français'
                        : (hasEn
                            ? 'Afficher en anglais (traduction pré-faite, instantané)'
                            : 'Traduction EN à venir — click sur un mot pour traduire un terme isolé');
                    const dis = (curLang === 'fr' && !hasEn) ? '' : '';
                    const bg = hasEn || curLang === 'en' ? '' : 'opacity:0.55;';
                    return `<button class="btn btn-outline tr-toggle-btn" id="trToggle_${escapeAttr(n.id)}" data-lang="${curLang}" style="padding:6px 12px;font-size:12px;color:#38bdf8;border-color:#38bdf844;${bg}" onclick="modToggleNormLang('${escapeAttr(n.id)}', this)" title="${title}">${label}</button>`;
                })()}
                ${n.revision_count > 0 ? `<button class="btn btn-outline" style="padding:6px 12px;font-size:12px;color:#ef4444;border-color:#ef444444" onclick="modUndoRevised('${escapeAttr(n.id)}')" title="Annuler la derniere revision">
                    ↩ Annuler
                </button>` : ''}
            </div>
        </div>
        ${facts ? `<div class="mod-hc-facts">${facts}</div>` : ''}
        ${n.last_revised ? `<div class="mod-hc-meta">Derniere revision : ${modTimeAgo(n.last_revised)} · Revise ${n.revision_count}x</div>` : '<div class="mod-hc-meta">Jamais revise</div>'}
    </div>`;

    // ── Mini-sommaire navigable (sections titrées) ──
    {
        const titled = meaningful.map((s, i) => ({ s, i })).filter((x) => x.s.title && x.s.title.trim());
        if (titled.length >= 3) {
            html += `<nav class="mod-toc" aria-label="Sommaire de la fiche">
                ${titled.map((x) => {
                    const id = escapeAttr(_secId(x.s, x.i));
                    return `<button class="mod-toc-chip" onclick="modGotoSection('${id}')"><span class="mod-toc-num">${x.i + 1}</span>${escapeHtml(x.s.title)}</button>`;
                }).join('')}
            </nav>`;
        }
    }

    // ── « L'essentiel » : résumé + schéma + 3 points clés + mémo (vue rapide) ──
    const _tips3 = (n.exam_tips || []).slice(0, 3);
    const _mnemText = n.mnemonics ? (Array.isArray(n.mnemonics) ? n.mnemonics.join('\n') : n.mnemonics) : '';
    const _diagHtml = (Array.isArray(n.diagrams) ? n.diagrams : []).filter(dg => dg && dg.svg).map(dg => `<figure class="mod-figure" style="margin:14px 0 4px">
        <div class="mod-figure-svg">${dg.svg}</div>
        ${dg.title ? `<figcaption class="mod-figure-cap">${escapeHtml(dg.title)}${dg.caption ? ' · ' + escapeHtml(dg.caption) : ''}</figcaption>` : ''}
    </figure>`).join('');
    const _hasEss = !!(n.summary || _tips3.length || _mnemText || _diagHtml);
    if (_hasEss) {
        html += `<div class="mod-essentiel">
            <div class="mod-ess-kicker">⚡ L'essentiel</div>
            ${n.summary ? `<div class="mod-section-text">${formatAnswer(n.summary)}</div>` : ''}
            ${_diagHtml}
            ${_tips3.length ? `<div class="mod-ess-points">${_tips3.map(t => `<div class="mod-ess-point"><span class="mod-ess-ic">🎯</span><span>${formatAnswer(t)}</span></div>`).join('')}</div>` : ''}
            ${_mnemText ? `<div class="mod-mnemonic-box" style="margin-top:12px">💡 ${formatAnswer(_mnemText)}</div>` : ''}
        </div>`;
    }

    // ── Bouton « Approfondir » + conteneur repliable. Si pas d'« essentiel »,
    //    on ouvre directement le détail (pas de bouton solitaire). ──
    if (_hasEss) {
        html += `<button class="mod-deep-toggle" id="modDeepToggle" onclick="modToggleDeep()" aria-expanded="false">
            <span class="mod-deep-main"><span class="mod-deep-ic">▶</span> Suivre le cours pas à pas</span>
            <span class="mod-deep-hint">${_nplay.secs.length} étapes${_nplay.nq ? ' · ' + _nplay.nq + ' questions flash' : ''} · ~${_nplay.minutes} min</span>
        </button>
        <div id="modDeep" class="mod-deep" style="display:none">`;
    } else {
        html += `<div id="modDeep" class="mod-deep" style="display:block">`;
    }
    html += modPlayStrip(_nlv, accent);

    // ── Audio files (podcasts, NotebookLM-style) ──
    if (Array.isArray(n.audio_files) && n.audio_files.length > 0) {
        for (const af of n.audio_files) {
            if (!af || !af.path) continue;
            const mime = af.mime || 'audio/mpeg';
            const title = af.title || 'Audio';
            const kindLabel = af.kind === 'podcast' ? 'Podcast' : af.kind === 'lecture' ? 'Cours audio' : 'Audio';
            html += `<div class="mod-audio">
                <div class="mod-audio-head">
                    <span class="mod-audio-icon" aria-hidden="true">🎧</span>
                    <div class="mod-audio-meta">
                        <div class="mod-audio-kind">${escapeHtml(kindLabel)}</div>
                        <div class="mod-audio-title">${escapeHtml(title)}</div>
                    </div>
                </div>
                <audio class="mod-audio-player" controls preload="metadata">
                    <source src="${escapeAttr(af.path)}" type="${escapeAttr(mime)}">
                    Ton navigateur ne supporte pas la lecture audio.
                </audio>
            </div>`;
        }
    }

    // (résumé, mnémo et schémas sont affichés dans le panneau « L'essentiel » ci-dessus)

    // ── Seuils & chiffres clés (grille visuelle, données jusqu'ici non affichées) ──
    // Garde-fou : n'affiche que des items bien formés (label court qui commence
    // en majuscule/chiffre, valeur mono-ligne) — écarte les artefacts d'extraction.
    {
        const thrOk = (Array.isArray(n.thresholds) ? n.thresholds : []).filter(t => t && t.label && t.value
            && String(t.label).length <= 60 && !/\n/.test(String(t.value)) && /^[A-ZÀ-Ý0-9]/.test(String(t.label).trim()));
        if (thrOk.length > 0) {
            html += `<div class="mod-section">
                <h3 class="mod-section-title">📐 Seuils &amp; chiffres clés</h3>
                <div class="mod-thr-grid">
                    ${thrOk.map(t => `<div class="mod-thr-item">
                        <div class="mod-thr-val">${formatInline(String(t.value || ''))}</div>
                        <div class="mod-thr-label">${escapeHtml(t.label || '')}</div>
                    </div>`).join('')}
                </div>
            </div>`;
        }
    }

    // ── Sections from docx — ALL displayed directly, NO accordion ──
    // Garde toute section qui a un titre OU du contenu substantiel : les
    // titres-parents (ex: "2. Définition et concepts") n'ont pas de contenu
    // propre — leurs enfants 2.1, 2.2 le portent — mais on doit les afficher
    // comme séparateurs hiérarchiques, sinon la leçon paraît tronquée.
    if (meaningful.length > 0) {
        // Callouts pour les normes : même structure que les leçons IFP
        // (cf. modRenderLessonIfpDetail). Champs optionnels par section :
        // info, legal_quote, example, comparison, key_point, tip, warning.
        const renderCallout = (variant, icon, label, content) => content
            ? `<aside class="callout callout--${variant}" role="note">
                <span class="callout-icon" aria-hidden="true">${icon}</span>
                <div class="callout-label">${escapeHtml(label)}</div>
                <div class="callout-body">${formatAnswer(content)}</div>
               </aside>`
            : '';

        meaningful.forEach((sec, i) => {
            const secId = _secId(sec, i);
            const hasTitle = sec.title && sec.title.trim();
            const hasContent = sec.content && sec.content.trim().length > 0;
            html += `<div class="mod-section" id="${escapeAttr(secId)}"><span class="mod-anchor" id="modsec_${escapeAttr(secId)}"></span>`;
            if (hasTitle) {
                html += `<h3 class="mod-section-title"><span class="mod-sec-num">${i + 1}</span>${escapeHtml(sec.title)}</h3>`;
            }
            const calls = renderCallout('info',    '💡', 'Pour info',       sec.info)
                + renderCallout('legal',   '⚖️', 'Texte légal',     sec.legal_quote)
                + renderCallout('example', '🟢', 'Exemple concret', sec.example)
                + renderCallout('comp',    '📊', 'Comparaison',     sec.comparison)
                + renderCallout('key',     '🎯', 'Point clé',       sec.key_point)
                + renderCallout('tip',     '🧠', 'Astuce mémo',     sec.tip)
                + renderCallout('warn',    '⚠️', 'Attention',       sec.warning);
            // Cas en mode défi : les encadrés (point clé, astuce…) dévoileraient la réponse → dans la solution.
            const defi = hasContent && sec.content.includes(MOD_SOL);
            if (hasContent) html += _modTextWithSolution(sec.content, 'mod-section-text', defi ? calls : '');
            if (!defi) html += calls;
            html += modPlaySectionFoot(_nlv, secId);
            html += `</div>`;
        });
    }

    // ── Key rules — displayed as clean list ──
    if (n.key_rules && n.key_rules.length > 0) {
        html += `<div class="mod-section">
            <h3 class="mod-section-title">Regles essentielles</h3>
            ${n.key_rules.map(r => `<div class="mod-rule">${formatAnswer(r)}</div>`).join('')}
        </div>`;
    }

    // ── Memo items — displayed directly ──
    if (n.memo_items && n.memo_items.length > 0) {
        html += `<div class="mod-section">
            <h3 class="mod-section-title">Memo de revision</h3>`;
        n.memo_items.forEach(item => {
            html += `
            <div class="mod-memo-item">
                <div class="mod-memo-q">${escapeHtml(item.t || '')}</div>
                <div class="mod-memo-a">${formatAnswer(item.c || '')}</div>
            </div>`;
        });
        html += `</div>`;
    }

    // ── Exam tips — highlighted box ──
    if (n.exam_tips && n.exam_tips.length > 0) {
        html += `<div class="mod-tips-box">
            <div class="mod-tips-title">Points cles examen</div>
            ${n.exam_tips.map(t => `<div class="mod-tip">${formatAnswer(t)}</div>`).join('')}
        </div>`;
    }

    // ── Differences IFRS / RPC / CO ──
    if (n.key_differences) {
        const kd = n.key_differences;
        html += `<div class="mod-section">
            <h3 class="mod-section-title">Differences entre referentiels</h3>
            <div class="mod-diff-grid">`;
        if (Array.isArray(kd)) {
            kd.forEach(item => {
                html += `<div class="mod-diff-item"><div class="mod-diff-text">${formatAnswer(item)}</div></div>`;
            });
        } else {
            if (kd.ifrs) html += `<div class="mod-diff-item mod-diff-ifrs"><div class="mod-diff-tag">IFRS</div><div class="mod-diff-text">${formatAnswer(kd.ifrs)}</div></div>`;
            if (kd.rpc)  html += `<div class="mod-diff-item mod-diff-rpc"><div class="mod-diff-tag">RPC</div><div class="mod-diff-text">${formatAnswer(kd.rpc)}</div></div>`;
            if (kd.co)   html += `<div class="mod-diff-item mod-diff-co"><div class="mod-diff-tag">CO</div><div class="mod-diff-text">${formatAnswer(kd.co)}</div></div>`;
        }
        html += `</div></div>`;
    }

    // ── Comparaison synthétique référentiels (IFRS / RPC / CO) — donnée jusqu'ici non affichée ──
    if (n.comparisons) {
        const c = n.comparisons;
        const cards = [];
        if (Array.isArray(c)) {
            c.forEach(item => cards.push(`<div class="mod-comp-card"><div class="mod-comp-text">${formatAnswer(String(item))}</div></div>`));
        } else if (typeof c === 'object') {
            if (c.ifrs) cards.push(`<div class="mod-comp-card mod-comp-ifrs"><div class="mod-comp-tag">IFRS / IAS</div><div class="mod-comp-text">${formatAnswer(c.ifrs)}</div></div>`);
            if (c.rpc)  cards.push(`<div class="mod-comp-card mod-comp-rpc"><div class="mod-comp-tag">Swiss GAAP RPC</div><div class="mod-comp-text">${formatAnswer(c.rpc)}</div></div>`);
            if (c.co)   cards.push(`<div class="mod-comp-card mod-comp-co"><div class="mod-comp-tag">CO</div><div class="mod-comp-text">${formatAnswer(c.co)}</div></div>`);
        }
        if (cards.length) {
            html += `<div class="mod-section">
                <h3 class="mod-section-title">📊 Comparaison référentiels (synthèse)</h3>
                <div class="mod-comp-grid">${cards.join('')}</div>
            </div>`;
        }
    }

    // ── Flashcards — directly visible ──
    if (fcCount > 0) {
        html += `<div class="mod-section">
            <h3 class="mod-section-title">🃏 Flashcards (${fcCount})</h3>
            <div id="modNormFcList"><div style="color:#64748b;font-size:13px">Cliquez pour charger...</div></div>
            <button class="btn btn-outline" style="margin-top:6px" onclick="modLoadNormFc('${escapeAttr(n.id)}')">Afficher les flashcards</button>
        </div>`;
    }

    // ── Notion lessons ──
    html += `<div class="mod-section">
        <h3 class="mod-section-title">📚 Lecons liees</h3>
        <div id="modNormLessons"><div style="color:#64748b;font-size:13px">Chargement...</div></div>
    </div>`;
    setTimeout(() => modLoadNormLessons(n.code), 50);

    // ── Cross-references ──
    if (n.cross_refs && n.cross_refs.length > 0) {
        html += `<div class="mod-section">
            <h3 class="mod-section-title">🔗 Normes liees</h3>
            <div class="mod-related-grid">
                ${n.cross_refs.map(ref => `<span class="mod-related-chip" onclick="modJumpToNorm('${escapeAttr(ref)}')">${escapeHtml(ref)}</span>`).join('')}
            </div>
        </div>`;
    }

    // ── Word document (lazy) ──
    if (n.has_html) {
        html += `<div class="mod-section">
            <h3 class="mod-section-title">📄 Fiche originale Word</h3>
            <button class="btn btn-outline" onclick="modLoadNormHtml('${escapeAttr(n.id)}')">Charger la fiche</button>
            <div class="mod-docx-wrapper hidden" id="modDocxWrapper">
                <div style="padding:16px;color:#64748b">Chargement...</div>
            </div>
        </div>`;
    }

    // ── Questions non rattachées à une section + bilan ludique de la fiche ──
    if (_nplay.leftover.length) html += modRenderLessonQuiz(_nlv, accent, _nplay.leftover, 'Encore quelques questions');
    html += _modNormEndCard(n, m, accent);

    // ── QCMs liés à cette norme (lazy via api.get_qcm_for_lesson(n.id)) ──
    html += `<div class="mod-section" id="modNormQcmCard">
        <h3 class="mod-section-title">🃏 QCM liés à cette norme</h3>
        <div id="modNormQcmList"><div style="color:#64748b;padding:8px;font-size:13px">Chargement...</div></div>
    </div>`;

    html += `</div>`; // close #modDeep
    html += `</div>`; // close mod-detail
    el.innerHTML = html;
    el.scrollTop = 0;
    modPlayRefresh(n.id);

    // ── Active la traduction live (click-to-translate + selection) ──
    if (typeof window.Translator !== 'undefined') {
        const detailEl = el.querySelector('.mod-detail');
        if (detailEl) window.Translator.attachInteractive(detailEl);
    }

    // Lazy-load QCMs (réutilise modLoadLessonQcms — `n` a un `id` et un `code`)
    if (typeof modLoadLessonQcms === 'function') {
        // Adapter : on passe n comme "lesson" (l.id est consulté), wrapper la
        // recherche du conteneur sur #modNormQcmList. Solution simple :
        // appeler une variante dédiée.
        modLoadNormQcms(n, m);
    }
}

// Charge les QCMs liés à une norme (équivalent de modLoadLessonQcms).
async function modLoadNormQcms(norm, module) {
    const container = document.getElementById('modNormQcmList');
    if (!container) return;
    try {
        const items = await api('get_qcm_for_lesson', norm.id);
        const list = items || [];
        if (list.length === 0) {
            container.innerHTML = '<div style="color:#64748b;padding:8px;font-size:13px">Aucun QCM lié pour le moment.</div>';
            return;
        }
        let html = `<div style="margin-bottom:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <span style="font-size:13px;color:#94a3b8">${list.length} QCM</span>
            <button class="btn btn-primary" style="padding:4px 12px;font-size:12px" onclick="qcmFocusStart({ codes: ['${escapeAttr(norm.code)}'], n: 30 })">▶ S'entraîner sur cette norme dans l'onglet QCM</button>
        </div>`;
        list.forEach((q, i) => {
            const aId = 'mnqa_' + escapeAttr(norm.id) + '_' + i;
            const opts = Array.isArray(q.options) && q.options.length
                ? `<div style="margin-top:6px;font-size:12px;color:#94a3b8">${q.options.map((o, oi) => escapeHtml(/^\s*[A-D][.)]\s/.test(String(o)) ? String(o) : 'ABCD'[oi] + '. ' + o)).join(' · ')}</div>`
                : '';
            const explanation = q.explanation
                ? `<div style="margin-top:8px;color:#cbd5e1;font-size:12px;line-height:1.6;white-space:pre-wrap">${formatAnswer(q.explanation)}</div>`
                : '';
            const ansLabel = (q.type === 'vrai_faux')
                ? (q.answer ? '✓ Vrai' : '✗ Faux')
                : (typeof q.answer === 'number' ? `Réponse : ${String.fromCharCode(65 + q.answer)}` : '');
            html += `
            <div style="border:1px solid #334155;border-radius:6px;padding:10px;margin-bottom:8px;background:#1e293b">
                <div style="font-weight:600;font-size:13px;color:#e2e8f0">Q${i+1}. ${formatAnswer(q.question || '')}</div>
                ${opts}
                <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">
                    <button class="btn btn-outline" style="padding:3px 10px;font-size:12px" onclick="(function(el){var d=document.getElementById('${aId}');d.style.display=(d.style.display==='none')?'block':'none';el.textContent=(d.style.display==='none')?'Voir réponse':'Masquer réponse';})(this)">Voir réponse</button>
                </div>
                <div id="${aId}" style="display:none;margin-top:8px;padding-top:8px;border-top:1px solid #334155;font-size:13px;color:#cbd5e1;line-height:1.6">
                    <div style="color:#fbbf24;font-weight:600">${escapeHtml(ansLabel)}</div>
                    ${explanation}
                </div>
            </div>`;
        });
        container.innerHTML = html;
    } catch (e) {
        container.innerHTML = `<div style="color:#ef4444;padding:8px;font-size:13px">Erreur de chargement : ${escapeHtml(String(e))}</div>`;
    }
}

// ── Confidence stars ──

function modClickableStars(normId, level) {
    let s = '';
    for (let i = 1; i <= 5; i++) {
        s += `<span class="mod-star ${i <= level ? 'filled' : ''}" onclick="event.stopPropagation();modSetConfidence('${escapeAttr(normId)}',${i === level ? 0 : i})">★</span>`;
    }
    if (level > 0) {
        s += `<span class="mod-star-reset" onclick="event.stopPropagation();modSetConfidence('${escapeAttr(normId)}',0)" title="Remettre a 0">✕</span>`;
    }
    return `<span class="mod-stars-row">${s}</span>`;
}

async function modSetConfidence(normId, level) {
    const m = modData.find(x => x.id === modSelectedId);
    if (!m) return;
    const n = (m.norms || []).find(x => x.id === normId);
    if (!n) return;
    n.confidence = level;
    await api('update_norm', n.code, n.category, level);
    // Re-render preserving scroll
    const readEl = document.getElementById('modReading');
    const sideEl = document.getElementById('modSidebar');
    const readScroll = readEl ? readEl.scrollTop : 0;
    const sideScroll = sideEl ? sideEl.scrollTop : 0;
    modRenderSidebar();
    modRenderNormDetail(n, m);
    if (readEl) readEl.scrollTop = readScroll;
    if (sideEl) sideEl.scrollTop = sideScroll;
    modLsReapply();
}

async function modMarkRevised(normId) {
    const m = modData.find(x => x.id === modSelectedId);
    if (!m) return;
    const n = (m.norms || []).find(x => x.id === normId);
    if (!n) return;
    n.revision_count = (n.revision_count || 0) + 1;
    n.last_revised = new Date().toISOString();
    await api('update_norm', n.code, n.category, n.confidence);
    const readEl = document.getElementById('modReading');
    const sideEl = document.getElementById('modSidebar');
    const readScroll = readEl ? readEl.scrollTop : 0;
    const sideScroll = sideEl ? sideEl.scrollTop : 0;
    modRenderSidebar();
    modRenderNormDetail(n, m);
    if (readEl) readEl.scrollTop = readScroll;
    if (sideEl) sideEl.scrollTop = sideScroll;
}

async function modUndoRevised(normId) {
    const m = modData.find(x => x.id === modSelectedId);
    if (!m) return;
    const n = (m.norms || []).find(x => x.id === normId);
    if (!n) return;
    if (n.revision_count > 0) n.revision_count -= 1;
    if (n.revision_count === 0) n.last_revised = null;
    await api('update_norm', n.code, n.category, n.confidence);
    const readEl = document.getElementById('modReading');
    const sideEl = document.getElementById('modSidebar');
    const readScroll = readEl ? readEl.scrollTop : 0;
    const sideScroll = sideEl ? sideEl.scrollTop : 0;
    modRenderSidebar();
    modRenderNormDetail(n, m);
    if (readEl) readEl.scrollTop = readScroll;
    if (sideEl) sideEl.scrollTop = sideScroll;
    modLsReapply();
}

// ── PDF export ──

// Vrai fichier PDF généré dans le navigateur (js/pdf_maker.js) : fonctionne sur
// téléphone comme sur ordinateur ; l'ancienne API bureau n'existe plus ici.
async function _modMakePdf(item, title, btn) {
    if (!btn) btn = (typeof event !== 'undefined' && event && event.currentTarget) || null;
    const original = btn ? btn.innerHTML : null;
    if (btn) { btn.disabled = true; btn.innerHTML = '⏳ PDF…'; }
    try {
        if (!window.swisscpaPdf || typeof window.pdfBuildCoursHtml !== 'function') throw new Error('générateur PDF indisponible');
        const html = await window.pdfBuildCoursHtml(item);
        if (!html) throw new Error('fiche introuvable');
        await window.swisscpaPdf.make({ title, html, filename: title });
    } catch (e) {
        alert('Export PDF impossible : ' + (e && e.message || e));
    } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = original; }
    }
}

async function modExportNormPdf(normId, btn) {
    const owner = (modData || []).find(m => m.id === modSelectedId && (m.norms || []).some(n => n.id === normId))
        || (modData || []).find(m => (m.norms || []).some(n => n.id === normId));
    const n = owner && owner.norms.find(x => x.id === normId);
    const title = n ? (n.code && n.title && !n.title.startsWith(n.code) ? n.code + ' — ' + n.title : (n.title || n.code)) : 'Fiche';
    return _modMakePdf({ type: 'norm', moduleId: owner ? owner.id : null, id: normId }, title, btn);
}

async function modExportLessonPdf(moduleId, lessonId, btn) {
    const owner = (modData || []).find(m => m.id === moduleId);
    const l = owner && (owner.lessons_ifp || []).find(x => x.id === lessonId);
    const title = l ? ((owner.code ? owner.code + ' ' : '') + (l.title || l.id)) : 'Leçon';
    return _modMakePdf({ type: 'lesson_ifp', moduleId, id: lessonId }, title, btn);
}

// ── Toggle EN/FR d'une norme via swap pré-traduit (translator.js v2) ──
// Au lieu de traduire via API, on re-render la norme avec ses champs
// *_en (sections_en, title_en, summary_en…). Si pas de version EN dispo,
// translator.js affiche un message "Traduction EN à venir".
function modToggleNormLang(normId, btn) {
    if (typeof window.Translator === 'undefined') {
        console.error('[modules] Translator non chargé');
        alert('Module de traduction non chargé.');
        return;
    }
    // Cherche la norme/leçon dans modData en gardant le type
    let item = null, owner = null, kind = null;
    if (Array.isArray(modData)) {
        for (const m of modData) {
            for (const n of (m.norms || [])) {
                if (n.id === normId) { item = n; owner = m; kind = 'norm'; break; }
            }
            if (item) break;
            for (const l of (m.lessons_ifp || [])) {
                if (l.id === normId) { item = l; owner = m; kind = 'lesson'; break; }
            }
            if (item) break;
        }
    }
    if (!item || !owner) {
        console.warn('[modules] toggleNormLang : item introuvable', normId);
        return;
    }
    console.log('[modules] toggleNormLang:', { normId, kind, hasEn: window.Translator.hasEnglishVersion(item) });

    window.Translator.toggleNormLang(item, null, btn, function (nextLang) {
        const view = window.Translator.applyLang(item, nextLang);
        console.log('[modules] re-render', { kind, nextLang, viewKeys: Object.keys(view) });
        if (kind === 'lesson' && typeof modRenderLessonIfpDetail === 'function') {
            modRenderLessonIfpDetail(view, owner);
        } else if (typeof modRenderNormDetail === 'function') {
            modRenderNormDetail(view, owner);
        }
    });
}

function modShowExportFeedback(btn, res, originalLabel, defaultLabel) {
    if (!btn) {
        if (res && res.error) alert('Export PDF échoué : ' + res.error);
        return;
    }
    btn.disabled = false;
    if (res && res.ok) {
        btn.innerHTML = '✅ Exporté';
        setTimeout(() => { btn.innerHTML = originalLabel || defaultLabel; }, 1800);
    } else if (res && res.cancelled) {
        btn.innerHTML = originalLabel || defaultLabel;
    } else {
        btn.innerHTML = '❌ Erreur';
        if (res && res.error) console.error('export PDF:', res.error);
        setTimeout(() => { btn.innerHTML = originalLabel || defaultLabel; }, 2200);
        if (res && res.error) alert('Export PDF échoué : ' + res.error);
    }
}

// ── Lazy loaders for norm detail ──

async function modLoadNormHtml(normId) {
    const el = document.getElementById('modDocxWrapper');
    if (!el) return;
    el.classList.remove('hidden');
    el.innerHTML = '<div style="padding:16px;color:#64748b">Chargement de la fiche...</div>';
    const html = await api('get_norm_html', normId);
    if (html) {
        el.innerHTML = `<div class="docx-light-wrapper" style="border-radius:8px;max-height:700px;overflow-y:auto">${html}</div>`;
    } else {
        el.innerHTML = '<div style="padding:16px;color:#ef4444">Impossible de charger la fiche.</div>';
    }
}

async function modLoadNormFc(normId) {
    const m = modData.find(x => x.id === modSelectedId);
    if (!m) return;
    const n = (m.norms || []).find(x => x.id === normId);
    if (!n) return;
    const cat = n.category || '';
    const allCards = await api('get_flashcards', cat);
    if (!allCards) return;

    const ids = new Set(n.flashcard_ids || []);
    const cards = allCards.filter(c => ids.has(c.id));
    const el = document.getElementById('modNormFcList');
    if (!el) return;

    if (cards.length === 0) {
        el.innerHTML = '<div style="color:#64748b;padding:8px;font-size:13px">Aucune flashcard trouvee.</div>';
        return;
    }

    el.innerHTML = cards.map(c => {
        const badge = c.difficulty === 'piege' ? 'badge-hard' : c.difficulty === 'moyen' ? 'badge-medium' : 'badge-easy';
        const label = c.difficulty === 'piege' ? 'Piege' : c.difficulty === 'moyen' ? 'Moyen' : 'Facile';
        return `
        <div class="mod-fc" onclick="this.classList.toggle('show')">
            <div class="mod-fc-q">
                <span class="badge ${badge}" style="font-size:10px;margin-right:6px">${label}</span>
                ${formatAnswer(c.question)}
            </div>
            <div class="mod-fc-a">${formatAnswer(c.answer)}</div>
        </div>`;
    }).join('');
}

async function modLoadNormLessons(normCode) {
    const el = document.getElementById('modNormLessons');
    if (!el) return;

    const lessons = await api('get_lessons_for_norm', normCode);
    if (!lessons || lessons.length === 0) {
        el.innerHTML = '<div style="color:#64748b;font-size:13px;padding:4px">Aucune lecon Notion liee a cette norme</div>';
        return;
    }

    const bySection = {};
    lessons.forEach(l => {
        const sec = l.section || 'Sans section';
        if (!bySection[sec]) bySection[sec] = [];
        bySection[sec].push(l);
    });

    let html = `<div style="font-size:12px;color:#64748b;margin-bottom:8px">${lessons.length} lecon(s) liee(s) a ${escapeHtml(normCode)}</div>`;
    for (const [section, items] of Object.entries(bySection)) {
        html += `<div class="mod-lesson-section">
            <div class="mod-lesson-sec-title">${escapeHtml(section)}</div>`;
        items.forEach(l => {
            const statusIcon = l.status === 'Done' ? '✅' : l.status === 'In progress' ? '🔄' : '⬜';
            const prioClass = (l.priority || '').includes('Haute') ? 'mod-lesson-prio-haute' :
                              (l.priority || '').includes('Moyenne') ? 'mod-lesson-prio-moyenne' : 'mod-lesson-prio-faible';
            html += `
            <div class="mod-lesson-row">
                <span class="mod-lesson-status">${statusIcon}</span>
                <span class="mod-lesson-text">${addCrossRefs(l.concept || '')}</span>
                <span class="mod-lesson-prio ${prioClass}">${escapeHtml((l.priority || '').replace(/[🔴🟡🟢]\s*/g, ''))}</span>
            </div>`;
        });
        html += `</div>`;
    }
    el.innerHTML = html;
}

// ── Cross-ref jump ──

function modJumpToNorm(refCode) {
    // Find norm across all modules
    const clean = refCode.toLowerCase().replace(/\s/g, '');
    for (const m of modData) {
        for (const n of (m.norms || [])) {
            if (n.code.toLowerCase().replace(/\s/g, '') === clean) {
                modSelectedId = m.id;
                modSelectedItem = { type: 'norm', id: n.id };
                modRenderPills();
                modRenderSidebar();
                modRenderNormDetail(n, m);
                return;
            }
        }
    }
    // Fallback: show cross-ref popover if function exists
    if (typeof showCrossRefPopover === 'function') {
        showCrossRefPopover(event, clean, refCode);
    }
}

/**
 * Jump from a "referenced framework" chip in module X to where this label is
 * actually detailed (its owner_module). Tries to auto-select the matching norm
 * in the owner; falls back to a soft landing if the norm doesn't exist there yet.
 */
function modJumpToFramework(code, ownerModule) {
    if (!ownerModule) return;
    const target = modData.find(x => x.id === ownerModule || x.code === ownerModule);
    if (!target) {
        console.warn('Module owner introuvable :', ownerModule);
        return;
    }
    modSelectedId = target.id;
    modSelectedItem = null;
    modExpandedTopics = new Set();
    modRenderPills();
    modRenderSidebar();

    const clean = (code || '').toLowerCase().replace(/\s/g, '');
    const n = (target.norms || []).find(x => (x.code || '').toLowerCase().replace(/\s/g, '') === clean);
    if (n) {
        modSelectedItem = { type: 'norm', id: n.id };
        modRenderSidebar();
        modRenderNormDetail(n, target);
        // Center the active pill if scroll bar
        const bar = document.getElementById('modPillsBar');
        const active = bar && bar.querySelector('.mod-pill-active');
        if (active && active.scrollIntoView) {
            active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    } else {
        modRenderEmpty();
    }
}

// ═══════════════════════════════════════
// IFP Lesson detail
// ═══════════════════════════════════════

function modRenderLessonIfpDetail(l, m) {
    const el = document.getElementById('modReading');
    if (!el) return;

    const color = m.color || getModuleColor(m.code);
    const relMap = {
        'Haute':  { cls: 'mod-rel-high', label: 'Haute' },
        'Moyenne':{ cls: 'mod-rel-med',  label: 'Moyenne' },
        'Basse':  { cls: 'mod-rel-low',  label: 'Basse' }
    };
    const rel = relMap[l.exam_relevance] || relMap['Moyenne'];

    let html = `<div class="mod-detail fade-in">

    <!-- Header -->
    <div class="mod-header-card" style="border-color:${color}44;background:linear-gradient(135deg, ${color}22, ${color}0a)">
        <div class="mod-hc-top">
            <div class="mod-hc-left">
                <div class="mod-hc-cat" style="color:${color}">${escapeHtml(m.code)} — Leçon</div>
                <h2 class="mod-hc-title">
                    <span class="mod-lesson-num-badge" style="background:${color}22;color:${color}">L${l.number}</span>
                    ${escapeHtml(modStripLessonNumPrefix(l.title, l.number))}
                </h2>
            </div>
            <div class="mod-hc-actions">
                <button class="btn btn-outline" style="padding:6px 12px;font-size:12px" onclick="Carte.open('${escapeAttr(l.id)}')">🗺️ Carte des connaissances</button>
                <span class="mod-relevance ${rel.cls}">Pertinence : ${rel.label}</span>
                <button class="btn btn-outline" style="padding:6px 12px;font-size:12px" onclick="modExportLessonPdf('${escapeAttr(m.id)}', '${escapeAttr(l.id)}', this)" title="Exporter cette leçon en PDF">
                    📄 PDF
                </button>
                <button class="btn btn-outline" style="padding:6px 12px;font-size:12px;color:#8b5cf6;border-color:#8b5cf644" onclick="modOpenMindmap('${escapeAttr(l.id)}')" title="Voir la mindmap de cette leçon">
                    🧠 Mindmap
                </button>
                ${(function () {
                    const curLang = (window.Translator && window.Translator.getCurrentLang)
                        ? window.Translator.getCurrentLang(l.id) : 'fr';
                    const hasEn = !!(window.Translator && window.Translator.hasEnglishVersion && window.Translator.hasEnglishVersion(l));
                    const label = (curLang === 'en') ? '🇫🇷 FR' : '🇬🇧 EN';
                    const title = (curLang === 'en')
                        ? 'Revenir au français'
                        : (hasEn
                            ? 'Afficher en anglais (traduction pré-faite, instantané)'
                            : 'Traduction EN à venir — click sur un mot pour traduire un terme isolé');
                    const opacity = (hasEn || curLang === 'en') ? '' : 'opacity:0.55;';
                    return `<button class="btn btn-outline tr-toggle-btn" id="trToggle_${escapeAttr(l.id)}" data-lang="${curLang}" style="padding:6px 12px;font-size:12px;color:#38bdf8;border-color:#38bdf844;${opacity}" onclick="modToggleNormLang('${escapeAttr(l.id)}', this)" title="${title}">${label}</button>`;
                })()}
            </div>
        </div>
    </div>`;

    // ── Mode ludique : étapes, questions flash, progression ──
    modPlayPrepare(l);
    html += modPlayStrip(l, color);

    // ── Audio files (podcasts NotebookLM-style) ──
    if (Array.isArray(l.audio_files) && l.audio_files.length > 0) {
        for (const af of l.audio_files) {
            if (!af || !af.path) continue;
            const mime = af.mime || 'audio/mpeg';
            const title = af.title || 'Audio';
            const kindLabel = af.kind === 'podcast' ? 'Podcast' : af.kind === 'lecture' ? 'Cours audio' : 'Audio';
            html += `<div class="mod-audio">
                <div class="mod-audio-head">
                    <span class="mod-audio-icon" aria-hidden="true">🎧</span>
                    <div class="mod-audio-meta">
                        <div class="mod-audio-kind">${escapeHtml(kindLabel)}</div>
                        <div class="mod-audio-title">${escapeHtml(title)}</div>
                    </div>
                </div>
                <audio class="mod-audio-player" controls preload="metadata">
                    <source src="${escapeAttr(af.path)}" type="${escapeAttr(mime)}">
                    Ton navigateur ne supporte pas la lecture audio.
                </audio>
            </div>`;
        }
    }

    // Content sections (main course content)
    if (l.content && l.content.length > 0) {
        l.content.forEach((sec, i) => {
            if (typeof sec === 'string') {
                html += `<div class="mod-card"><div class="mod-card-text">${formatAnswer(sec)}</div></div>`;
            } else {
                const secId = sec.section_id || `${l.id}_s${i + 1}`;

                // Callouts via classes CSS tokenisées (cf. style.css → .callout--*).
                // Plus aucun inline style ni side-stripe ; thème dark/light géré par les tokens.
                const callout = (variant, icon, label, content) => content
                    ? `<aside class="callout callout--${variant}" role="note">
                        <span class="callout-icon" aria-hidden="true">${icon}</span>
                        <div class="callout-label">${escapeHtml(label)}</div>
                        <div class="callout-body">${formatAnswer(content)}</div>
                       </aside>`
                    : '';

                const infoHtml       = callout('info',    '💡', 'Pour info',         sec.info);
                const legalHtml      = callout('legal',   '⚖️', 'Texte légal',       sec.legal_quote);
                const exampleHtml    = callout('example', '🟢', 'Exemple concret',   sec.example);
                const comparisonHtml = callout('comp',    '📊', 'Comparaison',       sec.comparison);
                const keyPointHtml   = callout('key',     '🎯', 'Point clé',         sec.key_point);
                const tipHtml        = callout('tip',     '🧠', 'Astuce mémo',       sec.tip);
                const warningHtml    = callout('warn',    '⚠️', 'Attention',         sec.warning);

                // En-tête de section "ludique" : badge numéroté coloré (module)
                // + titre en vrai heading, accent de carte dans la couleur du module.
                const tMatch = (sec.title || '').match(/^\s*(\d+)[.)]\s*(.+)$/);
                const secNum = tMatch ? tMatch[1] : String(i + 1);
                const secTitle = tMatch ? tMatch[2] : (sec.title || '');
                const headHtml = sec.title
                    ? `<div class="mod-card-head" id="${escapeAttr(secId)}">
                           <span class="mod-card-num" style="background:${color}1f;color:${color}">${escapeHtml(secNum)}</span>
                           <h3 class="mod-card-heading">${escapeHtml(secTitle)}</h3>
                       </div>`
                    : '';

                html += `
                <div class="mod-card mod-card-rich" id="modsec_${escapeAttr(secId)}" style="--mc:${color}">
                    ${headHtml}
                    ${(() => {
                        const calls = infoHtml + legalHtml + exampleHtml + comparisonHtml + keyPointHtml + tipHtml + warningHtml;
                        const defi = String(sec.body || '').includes(MOD_SOL);
                        return _modTextWithSolution(sec.body || '', 'mod-card-text', defi ? calls : '') + (defi ? '' : calls);
                    })()}
                    ${modPlaySectionFoot(l, secId)}
                </div>`;
            }
        });
    } else {
        // No content yet — show topics as table of contents
        if (l.topics && l.topics.length > 0) {
            html += `<div class="mod-card">
                <div class="mod-card-label">Sommaire (${l.topics.length} themes)</div>
                <div class="mod-topics-list">`;
            l.topics.forEach((topic, ti) => {
                const topicKey = `${l.id}_t${ti}`;
                const isOpen = modExpandedTopics.has(topicKey);
                const hasSubs = topic.subtopics && topic.subtopics.length > 0;
                const arrow = hasSubs ? (isOpen ? '&#9660;' : '&#9654;') : '';
                const subsHtml = (hasSubs && isOpen)
                    ? `<div class="mod-subtopics">${topic.subtopics.map(s => `<div class="mod-sub">${escapeHtml(s)}</div>`).join('')}</div>`
                    : '';
                html += `
                <div class="mod-topic ${hasSubs ? 'mod-topic-clickable' : ''}" onclick="${hasSubs ? `modToggleTopic('${topicKey}', '${escapeAttr(l.id)}')` : ''}">
                    ${arrow ? `<span class="mod-topic-arrow">${arrow}</span>` : ''}
                    <span class="mod-topic-label">${escapeHtml(topic.t)}</span>
                    ${hasSubs ? `<span class="mod-topic-count">${topic.subtopics.length}</span>` : ''}
                </div>
                ${subsHtml}`;
            });
            html += `</div></div>`;
        }
        html += `<div class="mod-card" style="text-align:center;padding:20px">
            <div style="color:#64748b;font-size:13px">📝 Contenu detaille a venir — cette lecon sera remplie prochainement</div>
        </div>`;
    }

    // Cross-refs
    if (l.cross_refs && l.cross_refs.length > 0) {
        html += `<div class="mod-card">
            <div class="mod-card-label">🔗 References croisees</div>
            <div class="mod-related-grid">
                ${l.cross_refs.map(ref =>
                    `<span class="mod-related-chip" onclick="modJumpToNorm('${escapeAttr(ref)}')">${escapeHtml(ref)}</span>`
                ).join('')}
            </div>
        </div>`;
    }

    // Flashcards linked to this lesson (filtered by sub containing the lesson code, e.g. "M1L1")
    const lessonCodeShort = (l.code || '').replace(/[^A-Za-z0-9]/g, ''); // "M1-L1" -> "M1L1"
    if (lessonCodeShort) {
        html += `<div class="mod-card" id="modLessonFcCard">
            <div class="mod-card-label">🃏 Flashcards de cette leçon</div>
            <div id="modLessonFcList"><div style="color:#64748b;padding:8px;font-size:13px">Chargement...</div></div>
        </div>`;
    }

    // Quiz interactif "Teste-toi" — directement depuis l.questions (inline,
    // hors-ligne). À défaut, on retombe sur la carte QCM lazy via l'API.
    if (Array.isArray(l.questions) && l.questions.length > 0) {
        window._modQuiz = window._modQuiz || {};
        window._modQuiz[l.id] = l.questions;
        const play = (window._modPlay || {})[l.id];
        if (!play || !play.secs.length) html += modRenderLessonQuiz(l, color);
        else if (play.leftover.length) html += modRenderLessonQuiz(l, color, play.leftover, 'Encore quelques questions');
    } else {
        html += `<div class="mod-card" id="modLessonQcmCard">
            <div class="mod-card-label">🃏 QCM liés à cette leçon</div>
            <div id="modLessonQcmList"><div style="color:#64748b;padding:8px;font-size:13px">Chargement...</div></div>
        </div>`;
    }

    html += modPlayEndCard(l, m, color);
    html += `</div>`;
    el.innerHTML = html;
    el.scrollTop = 0;
    modPlayRefresh(l.id);

    // ── Active la traduction live (click-to-translate + selection) ──
    if (typeof window.Translator !== 'undefined') {
        const detailEl = el.querySelector('.mod-detail');
        if (detailEl) window.Translator.attachInteractive(detailEl);
    }

    // Async-load flashcards for this lesson
    if (lessonCodeShort) {
        modLoadLessonFlashcards(lessonCodeShort, l, m);
    }
    // Async-load QCMs for this lesson
    modLoadLessonQcms(l, m);
}

// ── Quiz interactif "Teste-toi" (rendu inline depuis l.questions) ──
const _modQuizAnswered = {};   // clé `${lessonId}_${qi}` → true
const _modQuizScore = {};      // lessonId → nb de bonnes réponses

function modQuizReset(l) {
    (l.questions || []).forEach((_, qi) => { delete _modQuizAnswered[l.id + '_' + qi]; });
    _modQuizScore[l.id] = 0;
}

function modRenderQuizQ(l, qi, label) {
    const q = (l.questions || [])[qi];
    if (!q) return '';
    const isVF = q.type === 'vrai_faux';
    const opts = isVF ? ['Vrai', 'Faux'] : (q.options || []);
    const btns = opts.map((o, oi) =>
        `<button class="mq-opt" id="mq_${escapeAttr(l.id)}_${qi}_${oi}"
                 onclick="modQuizAnswer('${escapeAttr(l.id)}',${qi},${oi})">${escapeHtml(isVF || /^\s*[A-D][.)]\s/.test(o) ? o : 'ABCD'[oi] + '. ' + o)}</button>`
    ).join('');
    return `<div class="mq-q">
        <div class="mq-prompt"><span class="mq-num">${escapeHtml(String(label))}</span><span>${escapeHtml(q.question)}</span></div>
        <div class="mq-opts">${btns}</div>
        <div class="mq-exp" id="mq_exp_${escapeAttr(l.id)}_${qi}"></div>
    </div>`;
}

// Quiz « Teste-toi » : toutes les questions (leçon sans étapes) ou seulement
// celles qui ne sont rattachées à aucune section (idxs).
function modRenderLessonQuiz(l, color, idxs, title) {
    const qs = l.questions || [];
    const list = idxs || qs.map((_, i) => i);
    if (!idxs) modQuizReset(l);
    let h = `<div class="mod-quiz" style="--mc:${color}">
        <div class="mod-quiz-head">
            <span class="mod-quiz-badge" style="background:${color}1f;color:${color}">🎯</span>
            <span class="mod-quiz-title">${escapeHtml(title || 'Teste-toi')}</span>
            <span class="mod-quiz-meta">${list.length} question${list.length > 1 ? 's' : ''}</span>
            ${idxs ? '' : `<span class="mod-quiz-score" id="mq_score_${escapeAttr(l.id)}">0 / ${qs.length}</span>`}
        </div>`;
    list.forEach((qi, k) => { h += modRenderQuizQ(l, qi, k + 1); });
    h += `</div>`;
    return h;
}

// ══════════════════════════════════════════════════════════════
// MODE LUDIQUE — étapes, questions flash, progression persistée
// (localStorage swisscpa_mod_read : { lessonId: { s: [sectionIds], done } })
// ══════════════════════════════════════════════════════════════
const MOD_READ_KEY = 'swisscpa_mod_read';
function _modReadAll() { try { return JSON.parse(localStorage.getItem(MOD_READ_KEY) || '{}') || {}; } catch (e) { return {}; } }
function _modReadSave(all) { try { localStorage.setItem(MOD_READ_KEY, JSON.stringify(all)); } catch (e) {} }

function _modLessonSecIds(l) {
    return (l.content || []).map((sec, i) => (sec && typeof sec === 'object') ? (sec.section_id || `${l.id}_s${i + 1}`) : null).filter(Boolean);
}

function modLessonBadge(l, big) {
    const r = _modReadAll()[l.id];
    if (!r) return '';
    const n = _modLessonSecIds(l).length;
    if (r.done) return `<span class="mod-read-badge mod-read-done${big ? ' big' : ''}" title="Leçon terminée">✓${big ? ' Terminée' : ''}</span>`;
    const k = (r.s || []).length;
    return k && n ? `<span class="mod-read-badge${big ? ' big' : ''}" title="${k} étape(s) validée(s) sur ${n}">${k}/${n}</span>` : '';
}

function modPlayPrepare(l) {
    window._modPlay = window._modPlay || {};
    const secs = _modLessonSecIds(l);
    const qBySec = {}, leftover = [];
    (l.questions || []).forEach((q, qi) => {
        if (q && secs.includes(q.section_id)) (qBySec[q.section_id] = qBySec[q.section_id] || []).push(qi);
        else leftover.push(qi);
    });
    let words = 0;
    (l.content || []).forEach(sec => {
        const t = typeof sec === 'string' ? sec
            : [sec.body, sec.info, sec.legal_quote, sec.example, sec.comparison, sec.key_point, sec.tip, sec.warning].filter(Boolean).join(' ');
        words += String(t).split(/\s+/).filter(Boolean).length;
    });
    const p = { secs, qBySec, leftover, minutes: Math.max(1, Math.round(words / 200)), nq: (l.questions || []).length };
    window._modPlay[l.id] = p;
    modQuizReset(l);
    _modSetLast(l, p);
    return p;
}

// Dernière leçon ouverte (+ la suivante du module) → carte « Plan du jour » de l'accueil.
const MOD_LAST_KEY = 'swisscpa_mod_last';
function _modSetLast(l, p) {
    try {
        const m = (modData || []).find(x => (x.lessons_ifp || []).some(y => y.id === l.id));
        if (!m) return;
        const ls = m.lessons_ifp || [];
        const i = ls.findIndex(y => y.id === l.id);
        const nx = ls[i + 1] || null;
        localStorage.setItem(MOD_LAST_KEY, JSON.stringify({
            lid: l.id, title: l.title || '', mid: m.id, mcode: m.code || '', n: p.secs.length,
            min: p.minutes, next: nx ? { lid: nx.id, title: nx.title || '' } : null, ts: Date.now(),
        }));
    } catch (e) { /* stockage indisponible */ }
}

function modPlayStrip(l, color) {
    const p = (window._modPlay || {})[l.id];
    if (!p || !p.secs.length) return '';
    const n = p.secs.length, lid = escapeAttr(l.id);
    const secObjs = (l.content || []).filter(sec => sec && typeof sec === 'object');
    const pills = p.secs.map((sid, i) => {
        const t = ((secObjs[i] && secObjs[i].title) || '').replace(/^\s*\d+[.)]\s*/, '');
        return `<button class="mod-step" id="mpStep_${lid}_${i}" title="${escapeAttr(t)}" onclick="modPlayGoto('${escapeAttr(sid)}')">${i + 1}</button>`;
    }).join('');
    return `<div class="mod-play" style="--mc:${color}">
        <div class="mod-play-top">
            <span class="mod-play-chip">⏱ ~${p.minutes} min</span>
            <span class="mod-play-chip">🧩 ${n} étape${n > 1 ? 's' : ''}</span>
            ${p.nq ? `<span class="mod-play-chip">⚡ ${p.nq} question${p.nq > 1 ? 's' : ''} flash</span>` : ''}
        </div>
        <div class="mod-play-bar"><span id="mpBar_${lid}"></span></div>
        <div class="mod-play-stats">
            <span id="mpSteps_${lid}">0 / ${n} étapes validées</span>
            ${p.nq ? `<span>⭐ <b id="mq_score_${lid}">0 / ${p.nq}</b> bonnes réponses</span>` : ''}
        </div>
        <div class="mod-steps" aria-label="Étapes de la leçon">${pills}</div>
    </div>`;
}

function modPlaySectionFoot(l, secId) {
    const p = (window._modPlay || {})[l.id];
    if (!p) return '';
    const i = p.secs.indexOf(secId);
    if (i < 0) return '';
    const qis = p.qBySec[secId] || [];
    const flash = qis.length
        ? `<div class="mod-flash"><div class="mod-flash-head">⚡ Question${qis.length > 1 ? 's' : ''} flash</div>${qis.map(qi => modRenderQuizQ(l, qi, qi + 1)).join('')}</div>`
        : '';
    return `${flash}<div class="mod-sec-foot">
        <span class="mod-sec-step">Étape ${i + 1} / ${p.secs.length}</span>
        <button class="mod-got" id="mpGot_${escapeAttr(l.id)}_${i}" onclick="modPlayToggle('${escapeAttr(l.id)}', ${i})">👍 J'ai compris</button>
    </div>`;
}

function modPlayEndCard(l, m, color) {
    const p = (window._modPlay || {})[l.id];
    if (!p || !p.secs.length) return '';
    const ls = m.lessons_ifp || [];
    const k = ls.findIndex(x => x.id === l.id);
    const next = k >= 0 ? ls[k + 1] : null;
    const lid = escapeAttr(l.id);
    return `<div class="mod-end" id="mpEnd_${lid}" style="--mc:${color}">
        <div class="mod-end-emoji" id="mpEndEmoji_${lid}">🏁</div>
        <div class="mod-end-title" id="mpEndTitle_${lid}">Bilan de la leçon</div>
        <div class="mod-end-text" id="mpEndText_${lid}"></div>
        <div class="mod-end-actions">
            ${p.nq ? `<button class="btn btn-outline" onclick="modLaunchLessonQcm('${lid}')">🎯 Refaire en mode QCM</button>` : ''}
            ${next ? `<button class="btn btn-primary" onclick="modSelectLessonIfp('${escapeAttr(next.id)}')">Leçon suivante →</button>` : ''}
        </div>
    </div>`;
}

// Bilan d'une fiche de norme (mêmes identifiants que le bilan d'une leçon → modPlayRefresh).
function _modNormNext(n, m) {
    const inIfrs = IFRS_THEMES.some(t => t.codes.includes(n.code));
    const order = inIfrs ? IFRS_THEMES.flatMap(t => t.codes) : (m.norms || []).map(x => x.code);
    for (let k = order.indexOf(n.code) + 1; k > 0 && k < order.length; k++) {
        const f = _modIfrsFind(order[k]);
        if (f && (f.n.sections || []).length) return f.n;
    }
    return null;
}
function _modNormEndCard(n, m, color) {
    const p = (window._modPlay || {})[n.id];
    if (!p || !p.secs.length) return '';
    const next = _modNormNext(n, m), lid = escapeAttr(n.id), code = escapeAttr(n.code || '');
    return `<div class="mod-end" id="mpEnd_${lid}" data-kind="norm" style="--mc:${color}">
        <div class="mod-end-emoji" id="mpEndEmoji_${lid}">🏁</div>
        <div class="mod-end-title" id="mpEndTitle_${lid}">Bilan de la fiche</div>
        <div class="mod-end-text" id="mpEndText_${lid}"></div>
        <div class="mod-end-actions">
            <button class="btn btn-outline" onclick="qcmFocusStart({ codes: ['${code}'], n: 15 })">🎯 15 QCM sur ${escapeHtml(n.code || '')}</button>
            ${next ? `<button class="btn btn-primary" onclick="modOpenNormAnywhere('${escapeAttr(next.code)}')">Fiche suivante : ${escapeHtml(next.code)} →</button>` : ''}
        </div>
    </div>`;
}

// Cas pratiques : le marqueur invisible \u2063\u2063 sépare l'énoncé de la solution,
// cachée derrière « Voir la solution » pour que l'on essaie d'abord.
const MOD_SOL = '\u2063\u2063';
function _modTextWithSolution(text, cls, extraHtml) {
    const t = String(text || '');
    const k = t.indexOf(MOD_SOL);
    if (k < 0) return `<div class="${cls}">${formatAnswer(t)}</div>`;
    return `<div class="${cls}">${formatAnswer(t.slice(0, k))}</div>
        <div class="mod-try">
            <div class="mod-try-text">🤔 <b>À toi de jouer !</b> Résous le cas sur une feuille (calculs, écritures, raisonnement), puis compare avec la solution.</div>
            <button class="mod-try-btn" onclick="modRevealSolution(this)">👀 Voir la solution</button>
        </div>
        <div class="mod-solution" hidden>
            <div class="mod-solution-kicker">✅ Solution</div>
            <div class="${cls}">${formatAnswer(t.slice(k + MOD_SOL.length))}</div>
            ${extraHtml || ''}
        </div>`;
}
function modRevealSolution(btn) {
    const box = btn.closest('.mod-try');
    const sol = box && box.nextElementSibling;
    if (!sol) return;
    sol.hidden = false;
    box.remove();
    sol.classList.add('mod-solution-pop');
}

function modPlayGoto(secId) {
    const el = document.getElementById('modsec_' + secId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function modPlayToggle(lid, i, forceOn) {
    const p = (window._modPlay || {})[lid];
    if (!p) return;
    const all = _modReadAll();
    const r = all[lid] || { s: [] };
    const sid = p.secs[i];
    const has = (r.s || []).includes(sid);
    if (has && forceOn) return;
    r.s = (has ? r.s.filter(x => x !== sid) : (r.s || []).concat([sid])).filter(x => p.secs.includes(x));
    if (!has && window.swisscpaDaily) swisscpaDaily.log('l');
    const complete = r.s.length === p.secs.length;
    if (complete && !r.done) r.done = new Date().toISOString();
    if (!complete) delete r.done;
    all[lid] = r;
    _modReadSave(all);
    modPlayRefresh(lid, !has && complete);
    try { modRenderSidebar(); } catch (e) {}
}

// Une étape est validée automatiquement quand toutes ses questions flash ont une réponse.
function modPlayAfterAnswer(lid, qi) {
    const p = (window._modPlay || {})[lid];
    const qs = (window._modQuiz || {})[lid];
    if (!p || !qs || !qs[qi]) return;
    const sid = qs[qi].section_id;
    const i = p.secs.indexOf(sid);
    if (i >= 0 && (p.qBySec[sid] || []).every(k => _modQuizAnswered[lid + '_' + k])) modPlayToggle(lid, i, true);
    else modPlayRefresh(lid);
}

function modPlayRefresh(lid, justFinished) {
    const p = (window._modPlay || {})[lid];
    if (!p || !p.secs.length) return;
    const r = _modReadAll()[lid] || { s: [] };
    const doneSet = new Set(r.s || []);
    const n = p.secs.length, k = p.secs.filter(x => doneSet.has(x)).length;
    p.secs.forEach((sid, i) => {
        const ok = doneSet.has(sid);
        const pill = document.getElementById(`mpStep_${lid}_${i}`);
        if (pill) pill.classList.toggle('done', ok);
        const btn = document.getElementById(`mpGot_${lid}_${i}`);
        if (btn) { btn.classList.toggle('done', ok); btn.textContent = ok ? '✓ Étape validée' : "👍 J'ai compris"; }
    });
    const bar = document.getElementById('mpBar_' + lid);
    if (bar) bar.style.width = Math.round(k / n * 100) + '%';
    const st = document.getElementById('mpSteps_' + lid);
    if (st) st.textContent = `${k} / ${n} étape${n > 1 ? 's validées' : ' validée'}`;
    const score = _modQuizScore[lid] || 0;
    const answered = Object.keys(_modQuizAnswered).filter(key => key.startsWith(lid + '_')).length;
    const end = document.getElementById('mpEnd_' + lid);
    if (end) {
        const finished = k === n;
        end.classList.toggle('mod-end-win', finished);
        const em = document.getElementById('mpEndEmoji_' + lid);
        const ti = document.getElementById('mpEndTitle_' + lid);
        const tx = document.getElementById('mpEndText_' + lid);
        const isNorm = end.dataset.kind === 'norm';
        if (em) em.textContent = finished ? '🏆' : '🏁';
        if (ti) ti.textContent = finished ? (isNorm ? 'Fiche terminée, bravo !' : 'Leçon terminée, bravo !') : (isNorm ? 'Bilan de la fiche' : 'Bilan de la leçon');
        if (tx) tx.textContent = `${k} / ${n} étapes validées`
            + (p.nq ? ` · ${score} / ${p.nq} bonnes réponses${answered < p.nq ? ` (${p.nq - answered} question${p.nq - answered > 1 ? 's' : ''} encore à faire)` : ''}` : '');
        if (justFinished) {
            end.classList.remove('mod-end-pop'); void end.offsetWidth; end.classList.add('mod-end-pop');
            _modPlayToast(end.dataset.kind === 'norm' ? '🎉 Fiche terminée !' : '🎉 Leçon terminée !');
        }
    }
}

function _modPlayToast(msg) {
    let t = document.getElementById('modPlayToast');
    if (!t) { t = document.createElement('div'); t.id = 'modPlayToast'; t.className = 'mod-play-toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
}

// Module et titre d'une leçon ou d'une fiche (pour le carnet d'erreurs).
function _modQuizCtx(id) {
    for (const m of modData || []) {
        const l = (m.lessons_ifp || []).find(x => x.id === id);
        if (l) return { module: m.code, norm_code: l.code || m.code, norm_title: l.title || '' };
        const n = (m.norms || []).find(x => x.id === id);
        if (n) return { module: m.code, norm_code: n.code, norm_title: n.title || '' };
    }
    return {};
}

function modQuizAnswer(lessonId, qi, oi) {
    const qs = (window._modQuiz || {})[lessonId];
    if (!qs || !qs[qi]) return;
    const key = lessonId + '_' + qi;
    if (_modQuizAnswered[key]) return;   // une seule réponse par question
    _modQuizAnswered[key] = true;

    const q = qs[qi];
    const isVF = q.type === 'vrai_faux';
    let correctIdx;
    if (isVF) {
        const a = q.answer;
        const isTrue = (a === true || a === 'true' || a === 'Vrai' || a === 'vrai' || a === 1);
        correctIdx = isTrue ? 0 : 1;
    } else {
        correctIdx = (typeof q.answer === 'number') ? q.answer : parseInt(q.answer, 10);
    }
    const nOpts = isVF ? 2 : (q.options || []).length;
    for (let k = 0; k < nOpts; k++) {
        const b = document.getElementById('mq_' + lessonId + '_' + qi + '_' + k);
        if (!b) continue;
        b.disabled = true;
        if (k === correctIdx) b.classList.add('mq-correct');
        else if (k === oi) b.classList.add('mq-wrong');
        else b.classList.add('mq-dim');
    }
    const ok = oi === correctIdx;
    if (window.swisscpaDaily) swisscpaDaily.log('l');
    // Carnet d'erreurs : les questions flash des cours y entrent aussi (et en sortent).
    if (typeof errbookRecord === 'function' && q.id) {
        const ctx = _modQuizCtx(lessonId);
        errbookRecord(Object.assign({}, q, ctx), ok, isVF ? (oi === 0 ? 'Vrai' : 'Faux') : (q.options || [])[oi], 'cours');
    }
    const exp = document.getElementById('mq_exp_' + lessonId + '_' + qi);
    if (exp) {
        exp.className = 'mq-exp ' + (ok ? 'mq-exp-ok' : 'mq-exp-no');
        exp.innerHTML = (ok ? '✅ Correct. ' : '❌ Incorrect. ')
            + (q.explanation ? formatAnswer(q.explanation) : '');
        exp.style.display = 'block';
    }
    if (ok) {
        _modQuizScore[lessonId] = (_modQuizScore[lessonId] || 0) + 1;
        const sc = document.getElementById('mq_score_' + lessonId);
        if (sc) sc.textContent = _modQuizScore[lessonId] + ' / ' + qs.length;
    }
    modPlayAfterAnswer(lessonId, qi);
}

// Load QCMs matching this lesson via the api `get_qcm_for_lesson`
async function modLoadLessonQcms(lesson, module) {
    const container = document.getElementById('modLessonQcmList');
    if (!container) return;
    try {
        const items = await api('get_qcm_for_lesson', lesson.id);
        const list = items || [];
        if (list.length === 0) {
            container.innerHTML = '<div class="u-text-muted u-mini-text">Aucun QCM lié pour le moment.</div>';
            return;
        }
        let html = `<div class="u-row-spread">
            <span class="u-text-muted u-mini-text">${list.length} QCM</span>
            <button class="btn btn-primary btn-sm" onclick="modLaunchLessonQcm('${escapeAttr(lesson.id)}')">▶ Lancer cette série dans l'onglet QCM</button>
        </div>`;
        list.forEach((q, i) => {
            const aId = 'mlqa_' + escapeAttr(lesson.id) + '_' + i;
            const opts = Array.isArray(q.options) && q.options.length
                ? `<div class="u-text-muted u-mini-text u-mt-6">${q.options.map((o, oi) => escapeHtml(/^\s*[A-D][.)]\s/.test(String(o)) ? String(o) : 'ABCD'[oi] + '. ' + o)).join(' · ')}</div>`
                : '';
            const explanation = q.explanation
                ? `<div class="u-text-secondary u-mini-text u-mt-8 u-prewrap">${formatAnswer(q.explanation)}</div>`
                : '';
            const ansLabel = (q.type === 'vrai_faux')
                ? (q.answer ? '✓ Vrai' : '✗ Faux')
                : (typeof q.answer === 'number' ? `Réponse : ${String.fromCharCode(65 + q.answer)}` : '');
            html += `
            <div class="u-list-item">
                <div class="u-text-strong u-mini-text">Q${i+1}. ${formatAnswer(q.question || '')}</div>
                ${opts}
                <div class="u-row u-mt-8">
                    <button class="btn btn-outline btn-xs" onclick="(function(el){var d=document.getElementById('${aId}');d.style.display=(d.style.display==='none')?'block':'none';el.textContent=(d.style.display==='none')?'Voir réponse':'Masquer réponse';})(this)">Voir réponse</button>
                    <button class="btn btn-primary btn-xs" onclick="modLaunchLessonQcm('${escapeAttr(lesson.id)}')">▶ Lancer cette série dans l'onglet QCM</button>
                </div>
                <div id="${aId}" class="u-collapsible">
                    <div class="u-answer-label">${escapeHtml(ansLabel)}</div>
                    ${explanation}
                </div>
            </div>`;
        });
        container.innerHTML = html;
    } catch (e) {
        container.innerHTML = `<div class="u-text-error u-mini-text">Erreur de chargement : ${escapeHtml(String(e))}</div>`;
    }
}

// Launch the QCM tab pre-filtered on this lesson
function modLaunchLessonQcm(lessonId) {
    try { sessionStorage.setItem('qcmLessonFilter', JSON.stringify({ lessonId })); } catch(e){}
    if (typeof navigate === 'function') navigate('qcm');
}

// Load flashcards matching this lesson (by subcategory containing the lesson code)
async function modLoadLessonFlashcards(lessonCodeShort, lesson, module) {
    const container = document.getElementById('modLessonFcList');
    if (!container) return;
    try {
        const cat = (module.code === 'M1') ? 'Expert suisse'
                  : (module.code === 'M2') ? 'Audit / ISA'
                  : null;
        const allCards = cat ? await api('get_flashcards', cat) : await api('get_flashcards');
        const matching = (allCards || []).filter(c => {
            const sub = (c.subcategory || c.sub || '').replace(/[^A-Za-z0-9]/g, '');
            return sub.indexOf(lessonCodeShort) !== -1;
        });
        if (matching.length === 0) {
            container.innerHTML = '<div class="u-text-muted u-mini-text">Aucune flashcard liée trouvée.</div>';
            return;
        }
        let html = `<div class="u-row-spread">
            <span class="u-text-muted u-mini-text">${matching.length} flashcards</span>
            <button class="btn btn-primary btn-sm" onclick="modLaunchLessonFlashcards('${escapeAttr(lessonCodeShort)}','${escapeAttr(module.code)}')">▶ Réviser</button>
        </div>`;
        matching.slice(0, 30).forEach((c, i) => {
            const cardId = 'mflc_' + lessonCodeShort + '_' + i;
            html += `
            <div class="u-list-item u-clickable" onclick="document.getElementById('${cardId}').style.display=document.getElementById('${cardId}').style.display==='none'?'block':'none'">
                <div class="u-text-strong u-mini-text">Q${i+1}. ${formatAnswer(c.question || c.q || '')}</div>
                <div id="${cardId}" class="u-collapsible u-prewrap">${formatAnswer(c.answer || c.a || '')}</div>
            </div>`;
        });
        if (matching.length > 30) {
            html += `<div class="u-text-muted u-mini-text u-text-center u-mt-6">… et ${matching.length - 30} autres (cliquer "Réviser" pour tout voir)</div>`;
        }
        container.innerHTML = html;
    } catch (e) {
        container.innerHTML = `<div style="color:#ef4444;padding:8px;font-size:13px">Erreur de chargement : ${escapeHtml(String(e))}</div>`;
    }
}

// Launch the trainer with cards filtered by lesson code
function modLaunchLessonFlashcards(lessonCodeShort, moduleCode) {
    // Store filter in session and switch to trainer
    try { sessionStorage.setItem('trainerLessonFilter', JSON.stringify({ lessonCode: lessonCodeShort, moduleCode })); } catch(e){}
    if (typeof switchTab === 'function') switchTab('trainer');
    else if (window.location && window.location.hash !== undefined) window.location.hash = '#trainer';
}

function modToggleTopic(topicKey, lessonId) {
    if (modExpandedTopics.has(topicKey)) {
        modExpandedTopics.delete(topicKey);
    } else {
        modExpandedTopics.add(topicKey);
    }
    const m = modData.find(x => x.id === modSelectedId);
    if (!m) return;
    const l = (m.lessons_ifp || []).find(x => x.id === lessonId);
    if (l) modRenderLessonIfpDetail(l, m);
}

// ═══════════════════════════════════════
// Notion lessons pane
// ═══════════════════════════════════════

function modRenderNotionLessons() {
    const el = document.getElementById('modReading');
    if (!el) return;
    const m = modData.find(x => x.id === modSelectedId);
    if (!m) return;

    const lessons = m.lessons_notion || [];
    const color = m.color || getModuleColor(m.code);

    // Group by section
    const bySection = {};
    lessons.forEach(l => {
        const sec = l.section || 'Sans section';
        if (!bySection[sec]) bySection[sec] = [];
        bySection[sec].push(l);
    });

    let html = `<div class="mod-detail fade-in">
    <div class="mod-header-card" style="border-color:${color}44;background:linear-gradient(135deg, ${color}22, ${color}0a)">
        <div class="mod-hc-top">
            <div class="mod-hc-left">
                <div class="mod-hc-cat" style="color:${color}">${escapeHtml(m.code)}</div>
                <h2 class="mod-hc-title">📝 Lecons Notion</h2>
            </div>
            <div class="mod-hc-actions">
                <span style="font-size:13px;color:#94a3b8">${lessons.length} lecon(s)</span>
            </div>
        </div>
    </div>`;

    for (const [section, items] of Object.entries(bySection)) {
        html += `<div class="mod-card">
            <div class="mod-card-label">${escapeHtml(section)}</div>`;
        items.forEach(l => {
            const statusIcon = l.status === 'Done' ? '✅' : l.status === 'In progress' ? '🔄' : '⬜';
            const prioClass = (l.priority || '').includes('Haute') ? 'mod-lesson-prio-haute' :
                              (l.priority || '').includes('Moyenne') ? 'mod-lesson-prio-moyenne' : 'mod-lesson-prio-faible';
            const typeTag = l.type ? `<span class="mod-notion-type">${escapeHtml(l.type)}</span>` : '';
            html += `
            <div class="mod-lesson-row" id="mod-note-${lessons.indexOf(l)}">
                <span class="mod-lesson-status">${statusIcon}</span>
                <span class="mod-lesson-text">${addCrossRefs(l.concept || '')}</span>
                ${typeTag}
                <span class="mod-lesson-prio ${prioClass}">${escapeHtml((l.priority || '').replace(/[🔴🟡🟢]\s*/g, ''))}</span>
            </div>`;
        });
        html += `</div>`;
    }

    html += `</div>`;
    el.innerHTML = html;
    el.scrollTop = 0;
}

// ═══════════════════════════════════════
// Flashcards pane
// ═══════════════════════════════════════

async function modRenderFlashcardsPane() {
    const el = document.getElementById('modReading');
    if (!el) return;
    const m = modData.find(x => x.id === modSelectedId);
    if (!m) return;

    const color = m.color || getModuleColor(m.code);
    el.innerHTML = `<div class="mod-detail fade-in">
        <div class="mod-header-card" style="border-color:${color}44;background:linear-gradient(135deg, ${color}22, ${color}0a)">
            <div class="mod-hc-top">
                <div class="mod-hc-left">
                    <div class="mod-hc-cat" style="color:${color}">${escapeHtml(m.code)}</div>
                    <h2 class="mod-hc-title">🃏 Flashcards</h2>
                </div>
                <div class="mod-hc-actions">
                    <span style="font-size:13px;color:#94a3b8">${m.flashcard_count || 0} flashcards</span>
                </div>
            </div>
        </div>
        <div class="mod-card">
            <div id="modAllFcList"><div style="color:#64748b;padding:20px;text-align:center">Chargement des flashcards...</div></div>
        </div>
    </div>`;
    el.scrollTop = 0;

    // Collect all flashcard IDs from norms in this module
    const allIds = new Set();
    (m.norms || []).forEach(n => {
        (n.flashcard_ids || []).forEach(id => allIds.add(id));
    });

    // Determine category for API call
    const firstNorm = (m.norms || [])[0];
    const cat = firstNorm ? firstNorm.category : '';
    const allCards = await api('get_flashcards', cat);
    const fcEl = document.getElementById('modAllFcList');
    if (!fcEl) return;

    if (!allCards || allCards.length === 0) {
        fcEl.innerHTML = '<div style="color:#64748b;padding:20px;text-align:center">Aucune flashcard disponible.</div>';
        return;
    }

    const cards = allIds.size > 0 ? allCards.filter(c => allIds.has(c.id)) : allCards;
    if (cards.length === 0) {
        fcEl.innerHTML = '<div style="color:#64748b;padding:20px;text-align:center">Aucune flashcard trouvee pour ce module.</div>';
        return;
    }

    fcEl.innerHTML = cards.map(c => {
        const badge = c.difficulty === 'piege' ? 'badge-hard' : c.difficulty === 'moyen' ? 'badge-medium' : 'badge-easy';
        const label = c.difficulty === 'piege' ? 'Piege' : c.difficulty === 'moyen' ? 'Moyen' : 'Facile';
        return `
        <div class="mod-fc" onclick="this.classList.toggle('show')">
            <div class="mod-fc-q">
                <span class="badge ${badge}" style="font-size:10px;margin-right:6px">${label}</span>
                ${formatAnswer(c.question)}
            </div>
            <div class="mod-fc-a">${formatAnswer(c.answer)}</div>
        </div>`;
    }).join('');
}

// ── Utility ──

// Strip a leading "L{n} — " (or "L{n} -", "L{n}:") from the lesson title
// when we already display the number as a separate badge, to avoid the
// "L1 — L1 — …" duplicate rendering.
function modStripLessonNumPrefix(title, number) {
    if (!title || number == null) return title || '';
    const n = String(number).trim();
    // matches "L1 — ", "L1 - ", "L1 : ", "L1. ", with optional spaces, case-insensitive
    const re = new RegExp('^\\s*L\\s*' + n + '\\s*[—\\-:\\.]\\s*', 'i');
    return title.replace(re, '').trim();
}

function modTimeAgo(dateStr) {
    if (!dateStr) return '';
    const diff = Date.now() - new Date(dateStr).getTime();
    const days = Math.floor(diff / 86400000);
    if (days === 0) return "aujourd'hui";
    if (days === 1) return 'hier';
    if (days < 7) return `il y a ${days}j`;
    if (days < 30) return `il y a ${Math.floor(days / 7)} sem.`;
    return `il y a ${Math.floor(days / 30)} mois`;
}

// ═══════════════════════════════════════
// Pills bar — arrow navigation
// ═══════════════════════════════════════

function modPillsScroll(dir) {
    const bar = document.getElementById('modPillsBar');
    if (!bar) return;
    bar.scrollBy({ left: dir * 220, behavior: 'smooth' });
    setTimeout(modUpdatePillsArrows, 250);
}

function modUpdatePillsArrows() {
    const bar = document.getElementById('modPillsBar');
    const l = document.getElementById('modPillsArrowL');
    const r = document.getElementById('modPillsArrowR');
    if (!bar || !l || !r) return;
    const canLeft = bar.scrollLeft > 4;
    const canRight = bar.scrollLeft < bar.scrollWidth - bar.clientWidth - 4;
    l.style.opacity = canLeft ? '1' : '0';
    l.style.pointerEvents = canLeft ? 'auto' : 'none';
    r.style.opacity = canRight ? '1' : '0';
    r.style.pointerEvents = canRight ? 'auto' : 'none';
}

// ═══════════════════════════════════════
// Local search (within current norm)
// ═══════════════════════════════════════

function modLsShow() {
    const bar = document.getElementById('modLocalSearch');
    if (bar) bar.style.display = 'flex';
    modLsMatches = [];
    modLsCurrent = -1;
    const inp = document.getElementById('modLsInput');
    if (inp) { inp.value = ''; inp.focus(); }
    const cnt = document.getElementById('modLsCount');
    if (cnt) cnt.textContent = '';
}

function modLsHide() {
    const bar = document.getElementById('modLocalSearch');
    if (bar) bar.style.display = 'none';
    modLsClearHighlights();
    modLsMatches = [];
    modLsCurrent = -1;
}

function modLsClearHighlights() {
    const el = document.getElementById('modReading');
    if (!el) return;
    el.querySelectorAll('mark.mod-hl').forEach(m => {
        const parent = m.parentNode;
        if (parent) {
            parent.replaceChild(document.createTextNode(m.textContent), m);
            parent.normalize();
        }
    });
}

function modLocalSearch(query) {
    modLsClearHighlights();
    modLsMatches = [];
    modLsCurrent = -1;
    const cnt = document.getElementById('modLsCount');
    if (!query || query.length < 2) {
        if (cnt) cnt.textContent = '';
        return;
    }
    const el = document.getElementById('modReading');
    if (!el) return;
    modExpandDeep();   // déplier le cours pour que les résultats soient visibles
    const lower = query.toLowerCase();
    const qLen = lower.length;

    // Collect all matching text nodes first (before any DOM mutation)
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const hits = [];
    let node;
    while ((node = walker.nextNode())) {
        if (node.nodeValue.toLowerCase().includes(lower)) {
            hits.push({ node, text: node.nodeValue });
        }
    }

    // Replace each hit node with a fragment containing mark elements
    hits.forEach(({ node, text }) => {
        const frag = document.createDocumentFragment();
        let cur = 0;
        let pos = text.toLowerCase().indexOf(lower, cur);
        while (pos >= 0) {
            if (pos > cur) frag.appendChild(document.createTextNode(text.slice(cur, pos)));
            const mark = document.createElement('mark');
            mark.className = 'mod-hl';
            mark.textContent = text.slice(pos, pos + qLen);
            frag.appendChild(mark);
            modLsMatches.push(mark);
            cur = pos + qLen;
            pos = text.toLowerCase().indexOf(lower, cur);
        }
        if (cur < text.length) frag.appendChild(document.createTextNode(text.slice(cur)));
        if (node.parentNode) node.parentNode.replaceChild(frag, node);
    });

    if (cnt) cnt.textContent = modLsMatches.length ? `${modLsMatches.length} résultat(s)` : 'Aucun résultat';
    if (modLsMatches.length > 0) modLsScrollTo(0);
}

function modLsScrollTo(idx) {
    if (idx < 0 || idx >= modLsMatches.length) return;
    if (modLsCurrent >= 0 && modLsMatches[modLsCurrent]) {
        modLsMatches[modLsCurrent].classList.remove('mod-hl-cur');
    }
    modLsCurrent = idx;
    const mark = modLsMatches[idx];
    mark.classList.add('mod-hl-cur');
    mark.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const cnt = document.getElementById('modLsCount');
    if (cnt) cnt.textContent = `${idx + 1} / ${modLsMatches.length}`;
}

function modLsNav(dir) {
    if (modLsMatches.length === 0) return;
    modLsScrollTo((modLsCurrent + dir + modLsMatches.length) % modLsMatches.length);
}

function modLsKeydown(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        modLsNav(e.shiftKey ? -1 : 1);
    } else if (e.key === 'Escape') {
        modLsHide();
    }
}

// Ctrl+F opens local search when viewing a norm
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        const bar = document.getElementById('modLocalSearch');
        if (!bar) return; // not on modules page
        e.preventDefault();
        if (bar.style.display === 'none') {
            // Only show if a norm is currently selected
            if (modSelectedItem && modSelectedItem.type === 'norm') {
                modLsShow();
            }
        } else {
            const inp = document.getElementById('modLsInput');
            if (inp) inp.focus();
        }
    }
}, { capture: true });

function modLsReapply() {
    const inp = document.getElementById('modLsInput');
    if (inp && inp.value.length >= 2) {
        modLsMatches = [];
        modLsCurrent = -1;
        modLocalSearch(inp.value);
    }
}

// ═══════════════════════════════════════
// Reading zoom (persisted)
// ═══════════════════════════════════════

const MOD_ZOOM_STEPS = [0.75, 0.85, 0.95, 1.0, 1.1, 1.25, 1.4, 1.6, 1.8];
const MOD_ZOOM_KEY = 'swisscpa_mod_zoom';
// Clé localStorage par sélecteur cible — chaque famille de cartes a son zoom.
const APP_ZOOM_KEY_PREFIX = 'swisscpa_zoom_';

// ── Helpers globaux (utilisables hors onglet Modules) ────────────────────
// `selector` : CSS selector de la zone à zoomer. Défaut : ".mod-reading".
//   - ".mod-reading"  → zoom de la lecture (Modules) — clé legacy MOD_ZOOM_KEY
//   - ".qcm-card"     → zoom des cartes QCM
//   - ".fc-card"      → zoom des cartes flashcards
function appZoomKey(selector) {
    if (!selector || selector === '.mod-reading') return MOD_ZOOM_KEY;
    return APP_ZOOM_KEY_PREFIX + selector.replace(/[^A-Za-z0-9]/g, '_');
}

function appZoomGet(selector) {
    const v = parseFloat(localStorage.getItem(appZoomKey(selector)));
    if (!v || isNaN(v)) return 1.0;
    return Math.min(Math.max(v, MOD_ZOOM_STEPS[0]), MOD_ZOOM_STEPS[MOD_ZOOM_STEPS.length - 1]);
}

function appZoomApply(selector) {
    const sel = selector || '.mod-reading';
    const z = appZoomGet(sel);
    document.querySelectorAll(sel).forEach(el => { el.style.zoom = z; });
    // Met à jour le label du zoom global (s'il est visible).
    const label = document.getElementById('appZoomLevel');
    if (label) label.textContent = Math.round(z * 100) + '%';
    // Met aussi à jour l'ancien label de l'onglet Modules pour rétro-compat.
    const oldLabel = document.getElementById('modZoomLevel');
    if (oldLabel && sel === '.mod-reading') oldLabel.textContent = Math.round(z * 100) + '%';
    // Active/désactive les boutons aux bornes (zoom legacy + global).
    const z0 = MOD_ZOOM_STEPS[0], zN = MOD_ZOOM_STEPS[MOD_ZOOM_STEPS.length - 1];
    document.querySelectorAll('#modZoom .mod-zoom-btn').forEach((btn, i) => {
        if (sel !== '.mod-reading') return;
        if (i === 0) btn.disabled = z <= z0 + 1e-6;
        if (i === 1) btn.disabled = z >= zN - 1e-6;
    });
    const minus = document.getElementById('appZoomMinus');
    const plus  = document.getElementById('appZoomPlus');
    if (minus) minus.disabled = z <= z0 + 1e-6;
    if (plus)  plus.disabled  = z >= zN - 1e-6;
    return z;
}

function appZoomStep(dir, selector) {
    const sel = selector || '.mod-reading';
    const cur = appZoomGet(sel);
    let idx = 0, best = Infinity;
    MOD_ZOOM_STEPS.forEach((s, i) => {
        const d = Math.abs(s - cur);
        if (d < best) { best = d; idx = i; }
    });
    const next = Math.min(Math.max(idx + dir, 0), MOD_ZOOM_STEPS.length - 1);
    localStorage.setItem(appZoomKey(sel), String(MOD_ZOOM_STEPS[next]));
    appZoomApply(sel);
}

function appZoomReset(selector) {
    const sel = selector || '.mod-reading';
    localStorage.setItem(appZoomKey(sel), '1');
    appZoomApply(sel);
}

// Expose pour tous les modules (qcm.js, flashcards.js, etc.)
if (typeof window !== 'undefined') {
    window.appZoomGet   = appZoomGet;
    window.appZoomApply = appZoomApply;
    window.appZoomStep  = appZoomStep;
    window.appZoomReset = appZoomReset;
}

// ── Aliases legacy (rétro-compat — onglet Modules + onclicks inline) ────
function modZoomGet()   { return appZoomGet('.mod-reading'); }
function modZoomApply() { return appZoomApply('.mod-reading'); }
function modZoomStep(dir) { return appZoomStep(dir, '.mod-reading'); }
function modZoomReset() { return appZoomReset('.mod-reading'); }

// Ctrl/Cmd +, -, 0 — zoom shortcuts (only when Modules page is active)
document.addEventListener('keydown', function(e) {
    if (!(e.ctrlKey || e.metaKey)) return;
    if (!document.getElementById('modZoom')) return; // not on modules page
    // Ignore if focus is inside an editable field (other than reading pane)
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) {
        const insideReading = document.getElementById('modReading')?.contains(t);
        if (!insideReading) return;
    }
    if (e.key === '+' || e.key === '=') {
        e.preventDefault(); modZoomStep(1);
    } else if (e.key === '-' || e.key === '_') {
        e.preventDefault(); modZoomStep(-1);
    } else if (e.key === '0') {
        e.preventDefault(); modZoomReset();
    }
}, { capture: true });

// Ctrl+wheel zoom over the reading pane
document.addEventListener('wheel', function(e) {
    if (!(e.ctrlKey || e.metaKey)) return;
    const reading = document.getElementById('modReading');
    if (!reading || !reading.contains(e.target)) return;
    e.preventDefault();
    modZoomStep(e.deltaY < 0 ? 1 : -1);
}, { passive: false, capture: true });

// ═══════════════════════════════════════
// Styles
// ═══════════════════════════════════════

function modGetStyles() {
    return `<style>
/* ── Page layout ── */
.mod-page {
    display: flex; flex-direction: column;
    height: calc(100vh - 80px);
    overflow: hidden;
}

/* ── Level 1: Module pills wrap + bar ── */
.mod-pills-wrap {
    display: flex; align-items: center; flex-shrink: 0; position: relative;
    background: linear-gradient(180deg, #0d1528 0%, #090e1c 100%);
    border-bottom: 1px solid rgba(255,255,255,.055);
    box-shadow: 0 2px 8px rgba(0,0,0,.35);
}
.mod-pills-bar {
    display: flex; gap: 3px; padding: 8px 6px;
    overflow-x: auto; overflow-y: hidden;
    flex: 1; align-items: center;
    scrollbar-width: none;
}
.mod-pills-bar::-webkit-scrollbar { display: none; }

/* Arrow navigation buttons */
.mod-pills-arrow {
    flex-shrink: 0; width: 28px; height: 100%;
    border: none; background: transparent; cursor: pointer;
    color: #475569; font-size: 22px; font-weight: 300; line-height: 1;
    transition: color .15s, opacity .2s; padding: 0 2px;
    display: flex; align-items: center; justify-content: center;
}
.mod-pills-arrow:hover { color: #94a3b8; }
.mod-pills-arrow-l { padding-left: 6px; }
.mod-pills-arrow-r { padding-right: 6px; }

.mod-pill {
    display: flex; align-items: center; gap: 6px;
    padding: 6px 13px; border-radius: 7px;
    border: 1px solid transparent;
    font-size: 12px; font-weight: 600;
    cursor: pointer; white-space: nowrap; flex-shrink: 0;
    background: rgba(255,255,255,.04); color: #566580;
    transition: background .15s, color .15s, border-color .15s;
}
.mod-pill:hover {
    background: rgba(255,255,255,.08); color: #94a3b8;
    border-color: rgba(255,255,255,.09);
}
.mod-pill-active {
    color: #fff !important;
    border-color: transparent !important;
    box-shadow: 0 2px 10px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.12);
}
.mod-pill-code { font-weight: 800; font-size: 11px; letter-spacing: .02em; }
.mod-pill-name { font-weight: 500; font-size: 11px; opacity: .85; }

/* Light/dark toggle */
.mod-theme-toggle {
    margin-left: auto; flex-shrink: 0;
    padding: 6px 12px; border-radius: 20px;
    border: 1px solid #334155; background: #1e293b;
    color: #94a3b8; font-size: 13px; cursor: pointer;
    transition: all .15s;
}
.mod-theme-toggle:hover { background: #334155; color: #e2e8f0; }

/* ── Light mode — Modules page ── */
body.light-mode .mod-pills-wrap {
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
    border-color: rgba(0,0,0,.07);
    box-shadow: 0 2px 6px rgba(0,0,0,.06);
}
body.light-mode .mod-pills-arrow { color: #cbd5e1; }
body.light-mode .mod-pills-arrow:hover { color: #64748b; }
body.light-mode .mod-pill { background: #f1f5f9; color: #64748b; border-color: transparent; }
body.light-mode .mod-pill:hover { background: #e2e8f0; color: #1e293b; border-color: #d1d9e0; }
body.light-mode .mod-pill-active { color: #fff !important; box-shadow: 0 2px 8px rgba(0,0,0,.2), inset 0 1px 0 rgba(255,255,255,.15); }

body.light-mode .mod-sidebar {
    background: #f9fafb;
    border-color: rgba(0,0,0,0.06);
}
body.light-mode .mod-sb-header { border-color: #e2e8f0; }
body.light-mode .mod-sb-code { color: #0f172a; }
body.light-mode .mod-sb-name { color: #334155; }
body.light-mode .mod-sb-meta, body.light-mode .mod-sb-hours { color: #94a3b8; }
body.light-mode .mod-sb-section-title { color: #64748b; }
body.light-mode .mod-sb-count { background: #e2e8f0; color: #64748b; }
body.light-mode .mod-sb-item { color: #475569; border-left-color: transparent; }
body.light-mode .mod-sb-item:hover { background: rgba(0,0,0,0.03); color: #1e293b; }
body.light-mode .mod-sb-item-sel {
    background: #eff6ff; border-left-color: #2563eb; color: #1e293b;
}
body.light-mode .mod-sb-dot { opacity: 0.8; }

body.light-mode .mod-reading {
    background: #fff;
    border-color: rgba(0,0,0,0.06);
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}

body.light-mode .mod-rd-header {
    background: linear-gradient(135deg, #f8fafc, #f1f5f9);
    border-color: #e2e8f0;
}
body.light-mode .mod-rd-title { color: #0f172a; }

body.light-mode .mod-card {
    background: #f8fafc;
    border: 1px solid rgba(0,0,0,0.06);
    box-shadow: 0 1px 2px rgba(0,0,0,0.02);
}
body.light-mode .mod-card-label { color: #334155; }
body.light-mode .mod-card-body, body.light-mode .mod-card-text { color: #475569; }
body.light-mode .mod-tip { background: #fffbeb; color: #92400e; border-left-color: #f59e0b; }
body.light-mode .mod-card-mnemonic { background: #f0fdf4; border-left-color: #22c55e; }
body.light-mode .mod-rule {
    background: #f8fafc;
    border-left-color: #3b82f6;
    color: #334155;
}

body.light-mode .mod-acc-header { color: #1e293b; }
body.light-mode .mod-acc-header:hover { background: #f1f5f9; }
body.light-mode .mod-acc-body { color: #475569; border-color: #f1f5f9; }
body.light-mode .mod-acc-item { border-color: #e2e8f0; }

body.light-mode .mod-diff-item { border-color: #e2e8f0; background: #fafbfc; }
body.light-mode .mod-diff-text { color: #475569; }

body.light-mode .mod-fc {
    background: #fff;
    border-color: rgba(0,0,0,0.06);
    box-shadow: 0 1px 2px rgba(0,0,0,0.02);
}
body.light-mode .mod-fc:hover { box-shadow: 0 2px 6px rgba(0,0,0,0.06); }
body.light-mode .mod-fc-q { color: #0f172a; }
body.light-mode .mod-fc-a { color: #475569; border-color: #f1f5f9; }

body.light-mode .mod-related-chip {
    background: #f8fafc; border-color: #e2e8f0;
    box-shadow: 0 1px 2px rgba(0,0,0,0.02);
}
body.light-mode .mod-related-chip:hover { background: #eff6ff; border-color: #93c5fd; }

body.light-mode .mod-empty-state { color: #94a3b8; }

/* ── Level 2 + 3 layout ── */
.mod-layout {
    display: flex; flex: 1; overflow: hidden;
}

/* ── Reading wrap: holds local search bar + reading pane ── */
.mod-reading-wrap {
    flex: 1; min-width: 0; display: flex; flex-direction: column; overflow: hidden;
    position: relative;
}

/* ── Floating zoom controls (bottom-right of reading pane) ── */
.mod-zoom {
    position: absolute; bottom: 16px; right: 20px;
    display: inline-flex; align-items: center;
    background: rgba(15, 23, 42, 0.72);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 999px;
    padding: 3px;
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35), 0 1px 0 rgba(255,255,255,.04) inset;
    z-index: 20;
    opacity: 0.55;
    transition: opacity .2s ease, transform .2s ease, box-shadow .2s ease;
    user-select: none;
}
.mod-zoom:hover {
    opacity: 1;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45), 0 1px 0 rgba(255,255,255,.05) inset;
}
.mod-zoom-btn, .mod-zoom-level {
    appearance: none; background: transparent; border: none; cursor: pointer;
    color: #cbd5e1; font-family: inherit; line-height: 1;
    transition: background .15s ease, color .15s ease, transform .1s ease;
}
.mod-zoom-btn {
    width: 30px; height: 30px; border-radius: 50%;
    font-size: 18px; font-weight: 600;
    display: flex; align-items: center; justify-content: center;
}
.mod-zoom-btn:hover { background: rgba(255,255,255,.10); color: #f1f5f9; }
.mod-zoom-btn:active { transform: scale(.92); }
.mod-zoom-btn:focus-visible {
    outline: 2px solid rgba(59,130,246,.55); outline-offset: 1px;
}
.mod-zoom-level {
    min-width: 52px; height: 30px; padding: 0 10px;
    border-radius: 999px;
    font-size: 12px; font-weight: 600; letter-spacing: .2px;
    font-variant-numeric: tabular-nums; color: #94a3b8;
}
.mod-zoom-level:hover { background: rgba(255,255,255,.08); color: #e2e8f0; }
.mod-zoom-level:focus-visible {
    outline: 2px solid rgba(59,130,246,.55); outline-offset: 1px;
}
.mod-zoom-btn[disabled] {
    opacity: .35; cursor: not-allowed;
}
.mod-zoom-btn[disabled]:hover { background: transparent; color: #cbd5e1; }

/* Light mode — zoom controls */
body.light-mode .mod-zoom {
    background: rgba(255, 255, 255, 0.82);
    border-color: rgba(15, 23, 42, 0.08);
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.12), 0 1px 0 rgba(255,255,255,.6) inset;
}
body.light-mode .mod-zoom-btn, body.light-mode .mod-zoom-level { color: #475569; }
body.light-mode .mod-zoom-btn:hover { background: rgba(15, 23, 42, 0.06); color: #0f172a; }
body.light-mode .mod-zoom-level { color: #64748b; }
body.light-mode .mod-zoom-level:hover { background: rgba(15, 23, 42, 0.05); color: #0f172a; }

/* ── Local search bar ── */
.mod-local-search {
    display: flex; align-items: center; gap: 8px;
    padding: 7px 14px; flex-shrink: 0;
    background: linear-gradient(180deg, #0d1528 0%, #090e1c 100%);
    border-bottom: 1px solid rgba(255,255,255,.055);
    box-shadow: 0 2px 6px rgba(0,0,0,.25);
}
.mod-ls-field {
    flex: 1; min-width: 0; position: relative; display: flex; align-items: center;
}
.mod-ls-icon {
    position: absolute; left: 11px;
    font-size: 16px; color: #475569; pointer-events: none;
    line-height: 1;
}
.mod-ls-input {
    width: 100%;
    background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1);
    border-radius: 20px;
    padding: 6px 14px 6px 32px; font-size: 13px; color: #cbd5e1; outline: none;
    transition: border-color .15s, background .15s, box-shadow .15s;
}
.mod-ls-input::placeholder { color: #3d4f68; }
.mod-ls-input:focus {
    border-color: rgba(59,130,246,.5);
    background: rgba(255,255,255,.09);
    box-shadow: 0 0 0 3px rgba(59,130,246,.12);
}
.mod-ls-count {
    font-size: 11px; color: #4a6080; white-space: nowrap;
    background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.07);
    padding: 3px 9px; border-radius: 10px;
    min-width: 70px; text-align: center; flex-shrink: 0;
    font-variant-numeric: tabular-nums;
}
.mod-ls-nav-group {
    display: flex; flex-shrink: 0;
    border: 1px solid rgba(255,255,255,.1); border-radius: 6px; overflow: hidden;
}
.mod-ls-nav-btn {
    background: rgba(255,255,255,.05); border: none;
    border-right: 1px solid rgba(255,255,255,.08);
    color: #64748b; padding: 5px 10px; cursor: pointer; font-size: 13px;
    transition: background .12s, color .12s; line-height: 1;
}
.mod-ls-nav-btn:last-child { border-right: none; }
.mod-ls-nav-btn:hover { background: rgba(255,255,255,.12); color: #e2e8f0; }
.mod-ls-close {
    flex-shrink: 0; background: transparent;
    border: 1px solid rgba(255,255,255,.08); border-radius: 50%;
    width: 26px; height: 26px; display: flex; align-items: center; justify-content: center;
    color: #475569; cursor: pointer; font-size: 12px;
    transition: background .15s, border-color .15s, color .15s;
}
.mod-ls-close:hover {
    background: rgba(239,68,68,.15); border-color: rgba(239,68,68,.35); color: #f87171;
}

/* ── Search highlights ── */
mark.mod-hl {
    background: rgba(251,191,36,.28); color: inherit;
    border-radius: 2px; padding: 1px 0;
}
mark.mod-hl-cur {
    background: #f59e0b; color: #0f172a;
    border-radius: 2px; padding: 1px 0;
    box-shadow: 0 0 0 2px rgba(245,158,11,.35);
}

/* Light mode — local search */
body.light-mode .mod-local-search {
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
    border-color: rgba(0,0,0,.07);
    box-shadow: 0 2px 4px rgba(0,0,0,.04);
}
body.light-mode .mod-ls-icon { color: #94a3b8; }
body.light-mode .mod-ls-input {
    background: #f1f5f9; border-color: #e2e8f0; color: #1e293b;
}
body.light-mode .mod-ls-input::placeholder { color: #94a3b8; }
body.light-mode .mod-ls-input:focus { border-color: #3b82f6; background: #fff; }
body.light-mode .mod-ls-count { background: #f1f5f9; border-color: #e2e8f0; color: #64748b; }
body.light-mode .mod-ls-nav-group { border-color: #e2e8f0; }
body.light-mode .mod-ls-nav-btn { background: #f8fafc; border-color: #e2e8f0; color: #64748b; }
body.light-mode .mod-ls-nav-btn:hover { background: #e2e8f0; color: #1e293b; }
body.light-mode .mod-ls-close { border-color: #e2e8f0; color: #94a3b8; }
body.light-mode .mod-ls-close:hover { background: #fee2e2; border-color: #fca5a5; color: #ef4444; }
body.light-mode mark.mod-hl { background: #fef08a; color: inherit; }
body.light-mode mark.mod-hl-cur { background: #f59e0b; color: #fff; box-shadow: 0 0 0 2px rgba(245,158,11,.3); }

/* ── Level 2: Sidebar ── */
.mod-sidebar {
    width: 260px; min-width: 260px; max-width: 260px;
    background: var(--bg-tertiary, #0c1322);
    border-right: 1px solid var(--border, #1e293b);
    overflow-y: auto; overflow-x: hidden;
    scrollbar-width: thin;
}
@media (min-width: 1600px) {
    .mod-sidebar { width: 300px; min-width: 300px; max-width: 300px; }
}
@media (min-width: 2000px) {
    .mod-sidebar { width: 340px; min-width: 340px; max-width: 340px; }
}
.mod-sidebar::-webkit-scrollbar { width: 4px; }
.mod-sidebar::-webkit-scrollbar-thumb { background: #334155; border-radius: 2px; }

.mod-sb-header {
    padding: 14px 14px 10px;
    border-bottom: 2px solid #334155;
    margin-bottom: 4px;
}
.mod-sb-code { font-size: 18px; font-weight: 800; }
.mod-sb-name { font-size: 13px; font-weight: 500; color: #e2e8f0; margin-top: 2px; line-height: 1.3; }
.mod-sb-meta { font-size: 11px; color: #64748b; margin-top: 4px; }
.mod-sb-hours { font-size: 11px; color: #475569; margin-top: 2px; }

.mod-sb-section { padding: 4px 0; }
.mod-sb-section-title {
    font-size: 11px; font-weight: 700; color: #94a3b8;
    padding: 8px 14px 4px; text-transform: uppercase; letter-spacing: .4px;
    display: flex; align-items: center; gap: 6px;
}
.mod-sb-section-clickable { cursor: pointer; }
.mod-sb-section-clickable:hover { color: #cbd5e1; }
.mod-sb-count {
    font-size: 10px; background: #334155; color: #94a3b8;
    padding: 1px 6px; border-radius: 8px; font-weight: 500;
}
.mod-sb-prog-wrap {
    flex: 1; height: 3px; background: rgba(255,255,255,.06);
    border-radius: 2px; overflow: hidden; margin-left: 6px;
    align-self: center; min-width: 30px;
}
.mod-sb-prog-bar {
    display: block; height: 100%; border-radius: 2px;
    transition: width .4s ease;
}
body.light-mode .mod-sb-prog-wrap { background: #e2e8f0; }

.mod-sb-item {
    display: flex; align-items: center; gap: 6px;
    padding: 6px 14px; cursor: pointer; font-size: 13px;
    color: #cbd5e1; transition: all .12s; border-left: 3px solid transparent;
}
.mod-sb-item:hover { background: rgba(255,255,255,.04); }
.mod-sb-item-sel {
    background: rgba(255,255,255,.07); border-left-color: var(--accent-blue, #3b82f6);
    color: #f1f5f9;
}
.mod-sb-dot {
    width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
}
.mod-sb-item-code { font-weight: 600; white-space: nowrap; }
.mod-sb-item-stars { margin-left: auto; flex-shrink: 0; }
.mod-sb-item-num {
    font-size: 11px; font-weight: 700; padding: 1px 6px; border-radius: 3px;
    background: rgba(221,107,32,.12); color: #dd6b20; white-space: nowrap;
}
.mod-sb-item-label {
    font-size: 12px; color: #94a3b8; overflow: hidden;
    text-overflow: ellipsis; white-space: nowrap;
}
.mod-sb-item-ref {
    font-size: 12.5px;
    color: #cbd5e1;
    font-style: italic;
}
.mod-sb-item-ref:hover {
    background: rgba(99,102,241,.08);
}
.mod-sb-ref-owner {
    margin-left: auto;
    font-size: 10px; font-weight: 700;
    padding: 1px 6px; border-radius: 4px;
    background: rgba(99,102,241,.15); color: #a5b4fc;
    flex-shrink: 0;
}
body.light-mode .mod-sb-item-ref { color: #475569; }
body.light-mode .mod-sb-item-ref:hover { background: rgba(99,102,241,.06); }
body.light-mode .mod-sb-ref-owner {
    background: rgba(99,102,241,.10); color: #4338ca;
}

/* ── Level 3: Reading pane ── */
.mod-reading {
    flex: 1; min-width: 0;
    overflow-y: auto; overflow-x: hidden;
    padding: 20px 28px 40px;
    background: var(--bg-primary, #0f172a);
    scrollbar-width: thin;
}
.mod-reading::-webkit-scrollbar { width: 6px; }
.mod-reading::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }

.mod-empty-state {
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; height: 100%;
    color: #475569; font-size: 15px;
}

/* Colonne de lecture CENTRÉE, largeur confortable (mesure de ligne lisible)
   au lieu de pleine largeur collée à gauche. */
.mod-detail { width: 100%; max-width: 760px; margin: 0 auto; }

/* On very wide screens, center content with generous width */
@media (min-width: 1600px) {
    .mod-reading { padding: 28px 48px 64px; }
    .mod-detail { max-width: 820px; }
}
@media (min-width: 2000px) {
    .mod-reading { padding: 34px 80px 88px; }
    .mod-detail { max-width: 880px; }
}
/* Mobile : la colonne reprend toute la largeur (pas de gouttières). */
@media (max-width: 768px) {
    .mod-detail { max-width: 100%; }
}

/* ── Header card ── */
.mod-header-card {
    border: 1px solid; border-radius: 10px; padding: 14px 18px;
    margin-bottom: 12px;
}
.mod-hc-top {
    display: flex; justify-content: space-between; align-items: flex-start;
    gap: 16px; flex-wrap: wrap;
}
.mod-hc-left { flex: 1; min-width: 0; }
.mod-hc-cat { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: .5px; margin-bottom: 4px; }
.mod-hc-title {
    font-size: 22px; font-weight: 700; color: #f1f5f9;
    margin: 0; line-height: 1.3; letter-spacing: -0.015em;
    word-wrap: break-word; overflow-wrap: break-word;
}
.mod-hc-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; flex-wrap: wrap; }
.mod-hc-meta { font-size: 12px; color: #64748b; margin-top: 8px; }

.mod-lesson-num-badge {
    display: inline-block; padding: 2px 10px; border-radius: 5px;
    font-size: 14px; font-weight: 700; margin-right: 6px;
}

/* ── Stars ── */
.mod-stars-row { display: inline-flex; align-items: center; gap: 2px; }
.mod-star {
    font-size: 18px; cursor: pointer; color: #334155; transition: color .12s;
    -webkit-user-select: none; user-select: none;
}
.mod-star.filled { color: #fbbf24; }
.mod-star:hover { color: #f59e0b; }
.mod-star-reset {
    font-size: 13px; color: #64748b; cursor: pointer; margin-left: 4px;
    transition: color .12s;
}
.mod-star-reset:hover { color: #ef4444; }

/* ── Cards ── */
.mod-card {
    background: var(--bg-secondary, #1e293b); border: 1px solid var(--border, #334155);
    border-radius: 8px; padding: 14px 18px; margin-bottom: 10px;
    word-wrap: break-word; overflow-wrap: break-word;
}
.mod-card-label {
    font-size: 13px; font-weight: 700; color: #94a3b8; margin-bottom: 8px;
    text-transform: uppercase; letter-spacing: .3px;
}
.mod-card-text {
    font-size: 15.5px; color: #cbd5e1; line-height: 1.8; max-width: 100%;
    word-wrap: break-word; overflow-wrap: break-word;
    white-space: pre-wrap;
}
/* La colonne .mod-detail est déjà plafonnée + centrée : on neutralise le
   cap 72ch (style.css) qui ancrait le texte à gauche avec gouttière à droite. */
.mod-reading .mod-card-text { max-width: 100%; }
.mod-card-text p { margin-bottom: 0.9em; }
.mod-card-text p:last-child { margin-bottom: 0; }
.mod-card-tips { border-left: 3px solid #f59e0b; }
.mod-tip {
    font-size: 13px; color: #e2e8f0; padding: 4px 0; line-height: 1.5;
    word-wrap: break-word; overflow-wrap: break-word;
    white-space: pre-wrap;
}
.mod-card-mnemonic { border-left: 3px solid #a78bfa; background: rgba(167,139,250,.06); }

/* Cartes de cours "ludiques" : en-tête numéroté à la couleur du module. */
.mod-card-rich {
    border-radius: 12px; border: 1px solid var(--border, #334155);
    padding: 16px 20px 18px; margin-bottom: 16px;
    background: var(--bg-secondary, #1e293b);
    transition: border-color .15s, box-shadow .15s;
}
.mod-card-rich:hover { box-shadow: 0 3px 14px rgba(0,0,0,.18); border-color: rgba(148,163,184,.32); }
.mod-card-head {
    display: flex; align-items: center; gap: 11px;
    margin: 0 0 13px; padding-bottom: 11px;
    border-bottom: 1px solid rgba(148,163,184,.15);
}
.mod-card-num {
    flex-shrink: 0; width: 28px; height: 28px; border-radius: 8px;
    display: inline-flex; align-items: center; justify-content: center;
    font-size: 14px; font-weight: 800; letter-spacing: -0.02em;
}
.mod-card-heading {
    margin: 0; font-size: 16.5px; font-weight: 700; line-height: 1.3;
    color: var(--text-bright, #f1f5f9); letter-spacing: -0.01em;
}

/* ── Differences grid ── */
.mod-diff-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }
.mod-diff-item {
    padding: 10px 14px; border-radius: 6px; border: 1px solid #334155;
    word-wrap: break-word; overflow-wrap: break-word; white-space: pre-wrap;
}
.mod-diff-ifrs { border-color: rgba(56,161,105,.3); background: rgba(56,161,105,.06); }
.mod-diff-rpc  { border-color: rgba(49,130,206,.3); background: rgba(49,130,206,.06); }
.mod-diff-co   { border-color: rgba(180,83,9,.3);   background: rgba(180,83,9,.06); }
.mod-diff-tag {
    font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px;
    margin-bottom: 6px;
}
.mod-diff-ifrs .mod-diff-tag { color: #38a169; }
.mod-diff-rpc  .mod-diff-tag { color: #3182ce; }
.mod-diff-co   .mod-diff-tag { color: #b45309; }
.mod-diff-text { font-size: 13px; color: #cbd5e1; line-height: 1.5; white-space: pre-wrap; word-wrap: break-word; }

/* ── Seuils & chiffres clés (grille de cartes) ── */
.mod-thr-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.mod-thr-item {
    background: rgba(99,102,241,.07); border: 1px solid rgba(99,102,241,.22);
    border-radius: 12px; padding: 13px 15px; transition: border-color .15s, background .15s;
}
.mod-thr-item:hover { border-color: rgba(99,102,241,.42); background: rgba(99,102,241,.11); }
.mod-thr-val { font-size: 19px; font-weight: 800; color: #a5b4fc; line-height: 1.2; word-wrap: break-word; font-variant-numeric: tabular-nums; }
.mod-thr-label { font-size: 12px; color: #94a3b8; margin-top: 5px; line-height: 1.35; }

/* ── Quick-facts (en-tête de fiche) ── */
.mod-hc-facts { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.mod-fact {
    font-size: 11.5px; font-weight: 600; color: #cbd5e1;
    background: rgba(148,163,184,.14); border: 1px solid rgba(148,163,184,.22);
    padding: 3px 9px; border-radius: 999px; white-space: nowrap;
}

/* ── Mini-sommaire navigable ── */
.mod-toc {
    display: flex; flex-wrap: wrap; gap: 7px; margin: 0 0 22px 0;
    padding: 12px 14px; border-radius: 12px;
    background: rgba(148,163,184,.06); border: 1px solid rgba(148,163,184,.14);
}
.mod-toc-chip {
    display: inline-flex; align-items: center; gap: 7px;
    font-size: 12.5px; color: #cbd5e1; cursor: pointer;
    background: var(--bg-secondary, #1e293b); border: 1px solid rgba(148,163,184,.2);
    padding: 5px 11px 5px 5px; border-radius: 999px;
    transition: border-color .15s, color .15s, transform .12s;
}
.mod-toc-chip:hover { border-color: var(--mod-accent, #6366f1); color: #fff; transform: translateY(-1px); }
.mod-toc-num {
    flex: 0 0 auto; width: 20px; height: 20px; border-radius: 50%;
    display: inline-flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 800; color: #fff; background: var(--mod-accent, #6366f1);
}

/* ── Schémas / figures (SVG) ── */
.mod-figure { margin: 0 0 24px; padding: 18px 16px; border-radius: 14px; background: rgba(148,163,184,.05); border: 1px solid rgba(148,163,184,.16); }
.mod-figure-svg { width: 100%; overflow-x: auto; }
.mod-figure-svg svg { display: block; max-width: 100%; height: auto; margin: 0 auto; }
.mod-figure-cap { margin-top: 12px; text-align: center; font-size: 12.5px; color: #94a3b8; font-style: italic; }
body.light-mode .mod-figure { background: #f8fafc; border-color: #e2e8f0; }
body.light-mode .mod-figure-cap { color: #64748b; }

/* ── Accueil de module ── */
.mod-home { max-width: 1040px; }
.mod-home-hero { border: 1px solid; border-radius: 16px; padding: 20px 22px; margin-bottom: 22px; }
.mod-home-code { font-size: 12px; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; }
.mod-home-title { font-size: 26px; font-weight: 800; color: #e2e8f0; margin: 7px 0 9px; letter-spacing: -0.02em; line-height: 1.15; }
.mod-home-intro { font-size: 15.5px; line-height: 1.65; color: #cbd5e1; margin: 0 0 15px; max-width: 72ch; }
.mod-home-facts { display: flex; flex-wrap: wrap; gap: 8px; }
.mod-home-fact { font-size: 12px; font-weight: 700; color: #cbd5e1; background: rgba(148,163,184,.14); border: 1px solid rgba(148,163,184,.22); border-radius: 999px; padding: 4px 11px; }
.mod-home-lead { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .07em; color: #64748b; margin: 4px 0 12px; }
.mod-home-group { margin-bottom: 20px; }
.mod-home-group-title { font-size: 12.5px; font-weight: 800; text-transform: uppercase; letter-spacing: .05em; margin: 0 0 10px; }
.mod-home-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; }
.mod-home-card { background: #1e293b; border: 1px solid #334155; border-radius: 14px; padding: 14px 16px; cursor: pointer; transition: border-color .15s, transform .12s, background .15s; }
.mod-home-card:hover { border-color: var(--c, #6366f1); transform: translateY(-2px); background: #243149; }
.mod-home-card-code { font-size: 12px; font-weight: 800; margin-bottom: 4px; }
.mod-home-card-title { font-size: 14.5px; font-weight: 700; color: #e2e8f0; line-height: 1.3; }
.mod-home-card-teaser { font-size: 12.5px; color: #94a3b8; line-height: 1.45; margin-top: 6px; }
.mod-home-entries { display: flex; flex-wrap: wrap; gap: 10px; }
.mod-home-entry { font-size: 13px; font-weight: 700; color: #cbd5e1; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 10px 16px; cursor: pointer; transition: border-color .15s, color .15s; }
.mod-home-entry:hover { border-color: var(--mod-accent, #6366f1); color: #fff; }
body.light-mode .mod-home-title { color: #0f172a; }
body.light-mode .mod-home-intro { color: #334155; }
body.light-mode .mod-home-fact { color: #475569; background: #f1f5f9; border-color: #e2e8f0; }
body.light-mode .mod-home-card { background: #fff; border-color: #e2e8f0; }
body.light-mode .mod-home-card:hover { background: #f8fafc; }
body.light-mode .mod-home-card-title { color: #0f172a; }
body.light-mode .mod-home-card-teaser { color: #64748b; }
body.light-mode .mod-home-entry { background: #fff; border-color: #e2e8f0; color: #475569; }
body.light-mode .mod-home-entry:hover { color: #0f172a; }

/* ── Accueil IFRS (M4) ── */
.ifrs-cta { display: grid; grid-template-columns: 1.3fr 1fr 1fr 1fr; gap: 12px; margin: -6px 0 14px; }
@media (max-width: 1180px) { .ifrs-cta { grid-template-columns: 1fr 1fr; } }
.ifrs-cta button { display: flex; align-items: center; gap: 12px; text-align: left; cursor: pointer; border-radius: 14px; padding: 14px 16px; border: 1px solid #334155; background: #1e293b; color: #e2e8f0; transition: transform .12s, border-color .15s; }
.ifrs-cta button:hover { transform: translateY(-2px); border-color: #10b981; }
.ifrs-cta b { display: block; font-size: 15px; }
.ifrs-cta small { display: block; font-size: 12px; color: #94a3b8; margin-top: 2px; line-height: 1.35; }
.ifrs-cta-ic { font-size: 24px; }
.ifrs-cta-main { background: linear-gradient(135deg, #059669, #0d9488) !important; border-color: transparent !important; }
.ifrs-cta-main small { color: #d1fae5 !important; }
.ifrs-stats { display: flex; flex-wrap: wrap; gap: 8px 18px; font-size: 13px; color: #94a3b8; background: rgba(16,185,129,.07); border: 1px solid rgba(16,185,129,.22); border-radius: 12px; padding: 10px 14px; margin-bottom: 20px; }
.ifrs-stats b { color: #e2e8f0; }
.ifrs-prio { display: flex; flex-wrap: wrap; gap: 8px; }
.ifrs-chip { font-size: 13px; font-weight: 800; color: #fcd34d; background: rgba(245,158,11,.1); border: 1px solid rgba(245,158,11,.35); border-radius: 999px; padding: 6px 13px; cursor: pointer; }
.ifrs-chip:hover { background: rgba(245,158,11,.2); }
.ifrs-theme { margin: 0 0 22px; }
.ifrs-theme-head { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 10px; }
.ifrs-theme-num { flex: 0 0 auto; width: 24px; height: 24px; border-radius: 50%; background: #10b981; color: #fff; font-size: 12px; font-weight: 800; display: flex; align-items: center; justify-content: center; margin-top: 1px; }
.ifrs-theme-ic { font-size: 20px; line-height: 1.2; }
.ifrs-theme-title { font-size: 16px; font-weight: 800; color: #e2e8f0; }
.ifrs-theme-ext { font-size: 11px; font-weight: 700; color: #94a3b8; border: 1px solid #475569; border-radius: 6px; padding: 1px 6px; margin-left: 4px; vertical-align: middle; }
.ifrs-theme-desc { font-size: 13px; color: #94a3b8; margin-top: 2px; line-height: 1.45; }
.ifrs-theme-count { margin-left: auto; flex: 0 0 auto; font-size: 12px; font-weight: 700; color: #10b981; white-space: nowrap; }
.ifrs-card { display: flex; flex-direction: column; }
.ifrs-card-hot { border-color: rgba(245,158,11,.45); }
.ifrs-card-top { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 4px; }
.ifrs-card-top .mod-home-card-code { margin: 0 4px 0 0; font-size: 13px; }
.ifrs-badge { font-size: 10.5px; font-weight: 800; border-radius: 6px; padding: 2px 6px; }
.ifrs-badge-hot { color: #fbbf24; background: rgba(245,158,11,.14); }
.ifrs-badge-new { color: #38bdf8; background: rgba(14,165,233,.15); }
.ifrs-badge-done { color: #4ade80; background: rgba(34,197,94,.14); }
.ifrs-badge-cas { color: #c4b5fd; background: rgba(139,92,246,.16); }
.ifrs-badge-win { color: #fde68a; background: rgba(234,179,8,.18); }
.ifrs-badge-step { color: #7dd3fc; background: rgba(14,165,233,.14); }
.mod-anchor { display: block; position: relative; top: -12px; height: 0; }
.mod-try { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; justify-content: space-between; margin: 14px 0 6px; padding: 14px 16px; border-radius: 14px; border: 2px dashed rgba(245,158,11,.55); background: rgba(245,158,11,.08); }
.mod-try-text { flex: 1 1 260px; font-size: 14px; line-height: 1.5; color: #fde68a; }
.mod-try-btn { flex: 0 0 auto; font-size: 14px; font-weight: 800; color: #fff; background: linear-gradient(135deg, #f59e0b, #ea580c); border: 0; border-radius: 10px; padding: 10px 16px; cursor: pointer; box-shadow: 0 4px 14px rgba(234,88,12,.3); transition: transform .12s; }
.mod-try-btn:hover { transform: translateY(-1px); }
.mod-solution { margin-top: 12px; padding: 14px 16px; border-radius: 14px; border: 1px solid rgba(34,197,94,.35); background: rgba(34,197,94,.06); }
.mod-solution-kicker { font-size: 12px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: #4ade80; margin-bottom: 8px; }
.mod-solution-pop { animation: modSolPop .35s ease-out; }
@keyframes modSolPop { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.ifrs-card-prog { display: flex; align-items: center; gap: 8px; margin-top: auto; padding-top: 10px; font-size: 11.5px; color: #94a3b8; }
.ifrs-prog-bar { flex: 1 1 auto; height: 5px; background: rgba(148,163,184,.2); border-radius: 999px; overflow: hidden; max-width: 110px; }
.ifrs-prog-bar > span { display: block; height: 100%; border-radius: 999px; }
.ifrs-card-actions { display: flex; gap: 8px; margin-top: 10px; }
.ifrs-mini { flex: 1; font-size: 12px; font-weight: 700; color: #cbd5e1; background: rgba(148,163,184,.1); border: 1px solid rgba(148,163,184,.25); border-radius: 8px; padding: 6px 8px; cursor: pointer; }
.ifrs-mini:hover { border-color: #10b981; color: #fff; }
.ifrs-mini-go { color: #6ee7b7; border-color: rgba(16,185,129,.4); }
@media (max-width: 760px) {
    .ifrs-cta { grid-template-columns: 1fr; }
    .ifrs-theme-count { display: none; }
}
body.light-mode .ifrs-cta button { background: #fff; border-color: #e2e8f0; color: #0f172a; }
body.light-mode .ifrs-cta small { color: #64748b; }
body.light-mode .ifrs-cta-main { color: #fff !important; }
body.light-mode .ifrs-stats { background: #ecfdf5; border-color: #a7f3d0; color: #475569; }
body.light-mode .ifrs-stats b { color: #0f172a; }
body.light-mode .ifrs-chip { color: #b45309; background: #fffbeb; border-color: #fcd34d; }
body.light-mode .ifrs-theme-title { color: #0f172a; }
body.light-mode .ifrs-theme-desc { color: #64748b; }
body.light-mode .ifrs-theme-count { color: #047857; }
body.light-mode .ifrs-card-hot { border-color: #fcd34d; }
body.light-mode .ifrs-badge-hot { color: #b45309; background: #fef3c7; }
body.light-mode .ifrs-badge-new { color: #0369a1; background: #e0f2fe; }
body.light-mode .ifrs-badge-done { color: #15803d; background: #dcfce7; }
body.light-mode .ifrs-badge-cas { color: #6d28d9; background: #ede9fe; }
body.light-mode .ifrs-badge-win { color: #a16207; background: #fef9c3; }
body.light-mode .ifrs-badge-step { color: #0369a1; background: #e0f2fe; }
body.light-mode .mod-try { background: #fffbeb; border-color: #fbbf24; }
body.light-mode .mod-try-text { color: #78350f; }
body.light-mode .mod-solution { background: #f0fdf4; border-color: #86efac; }
body.light-mode .mod-solution-kicker { color: #15803d; }
body.light-mode .ifrs-mini { color: #334155; background: #f8fafc; border-color: #e2e8f0; }
body.light-mode .ifrs-mini:hover { color: #0f172a; }
body.light-mode .ifrs-mini-go { color: #047857; border-color: #a7f3d0; }

/* ── « L'essentiel » + repli « Approfondir » ── */
.mod-essentiel { background: rgba(99,102,241,.07); border: 1px solid rgba(99,102,241,.2); border-radius: 14px; padding: 16px 18px; margin-bottom: 16px; }
.mod-ess-kicker { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; color: var(--mod-accent, #818cf8); margin-bottom: 9px; }
.mod-ess-points { margin-top: 12px; display: flex; flex-direction: column; gap: 9px; }
.mod-ess-point { display: flex; gap: 9px; align-items: flex-start; font-size: 14.5px; line-height: 1.5; color: #e2e8f0; }
.mod-ess-ic { flex: 0 0 auto; }
.mod-deep-toggle { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; text-align: left; cursor: pointer; background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 13px 16px; color: #e2e8f0; font-size: 15px; font-weight: 700; margin-bottom: 18px; transition: border-color .15s; }
.mod-deep-toggle:hover { border-color: var(--mod-accent, #6366f1); }
.mod-deep-ic { color: var(--mod-accent, #818cf8); font-weight: 800; margin-right: 6px; }
.mod-deep-hint { font-size: 12px; font-weight: 500; color: #64748b; }
body.light-mode .mod-essentiel { background: #eef2ff; border-color: #c7d2fe; }
body.light-mode .mod-ess-point { color: #1e293b; }
body.light-mode .mod-deep-toggle { background: #fff; border-color: #e2e8f0; color: #0f172a; }
body.light-mode .mod-deep-hint { color: #94a3b8; }

/* ── Comparaison référentiels (synthèse) ── */
.mod-comp-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 10px; }
.mod-comp-card { border-radius: 10px; padding: 12px 14px; border: 1px solid #334155; }
.mod-comp-ifrs { border-color: rgba(56,161,105,.35); background: rgba(56,161,105,.07); }
.mod-comp-rpc  { border-color: rgba(49,130,206,.35); background: rgba(49,130,206,.07); }
.mod-comp-co   { border-color: rgba(180,83,9,.35);   background: rgba(180,83,9,.07); }
.mod-comp-tag { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; margin-bottom: 6px; }
.mod-comp-ifrs .mod-comp-tag { color: #38a169; }
.mod-comp-rpc  .mod-comp-tag { color: #3182ce; }
.mod-comp-co   .mod-comp-tag { color: #b45309; }
.mod-comp-text { font-size: 13.5px; color: #cbd5e1; line-height: 1.55; }

/* ── Rules ── */
.mod-rule {
    font-size: 13px; color: #cbd5e1; padding: 6px 0;
    border-bottom: 1px solid #1e293b; line-height: 1.5;
    word-wrap: break-word; overflow-wrap: break-word; white-space: pre-wrap;
}
.mod-rule:last-child { border-bottom: none; }

/* ── Accordion ── */
/* ── Sections (no accordion, all visible) ── */
.mod-section { margin-bottom: 28px; }
.mod-section-title {
    font-size: 18.5px; font-weight: 700; color: #e2e8f0;
    margin: 0 0 14px 0; padding: 0 0 9px 0;
    border-bottom: 1px solid #334155; letter-spacing: -0.01em;
    display: flex; align-items: center; gap: 10px; scroll-margin-top: 12px;
}
.mod-sec-num {
    flex: 0 0 auto; width: 26px; height: 26px; border-radius: 8px;
    display: inline-flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 800; color: #fff; line-height: 1;
    background: var(--mod-accent, #6366f1); box-shadow: 0 2px 5px rgba(0,0,0,.28);
}
.mod-section { scroll-margin-top: 12px; }
.mod-section-text {
    font-size: 16px; color: #cbd5e1; line-height: 1.8;
    white-space: pre-wrap; word-wrap: break-word;
}
.mod-section-text p { margin-bottom: 0.95em; }
.mod-section-text p:last-child { margin-bottom: 0; }

/* Bigger text on wider screens */
@media (min-width: 1600px) {
    .mod-section { margin-bottom: 30px; }
    .mod-section-title { font-size: 20px; margin-bottom: 13px; padding-bottom: 10px; }
    .mod-section-text { font-size: 16.5px; line-height: 1.85; }
    .mod-card-text { font-size: 16.5px; line-height: 1.85; }
    .mod-hc-title { font-size: 24px; }
    .mod-rule { font-size: 15px; line-height: 1.7; padding: 10px 14px; }
    .mod-tip { font-size: 15px; line-height: 1.7; }
    .mod-mnemonic-box { font-size: 15.5px; padding: 12px 16px; }
    .mod-tips-box { padding: 14px 18px; }
    .mod-tips-title { font-size: 14px; }
    .mod-diff-text { font-size: 15px; line-height: 1.7; }
    .mod-fc-q { font-size: 15.5px; }
    .mod-fc-a { font-size: 14.5px; line-height: 1.75; }
}
@media (min-width: 2000px) {
    .mod-section-title { font-size: 21px; }
    .mod-section-text, .mod-card-text { font-size: 17px; line-height: 1.9; }
    .mod-hc-title { font-size: 26px; }
}

.mod-mnemonic-box {
    background: #14532d22; border-left: 3px solid #22c55e;
    padding: 10px 14px; border-radius: 6px; margin-bottom: 14px;
    font-size: 14px; color: #86efac; line-height: 1.5;
}

.mod-tips-box {
    background: #78350f22; border-left: 3px solid #f59e0b;
    padding: 12px 14px; border-radius: 6px; margin-bottom: 14px;
}
.mod-tips-title { font-size: 13px; font-weight: 700; color: #fbbf24; margin-bottom: 8px; text-transform: uppercase; letter-spacing: .3px; }

.mod-memo-item { margin-bottom: 10px; }
.mod-memo-q { font-size: 14px; font-weight: 600; color: #e2e8f0; margin-bottom: 4px; }
.mod-memo-a { font-size: 13px; color: #94a3b8; line-height: 1.6; white-space: pre-wrap; }

/* Light mode sections */
body.light-mode .mod-section-title { color: #0f172a; border-bottom-color: #e2e8f0; }
body.light-mode .mod-section-text { color: #334155; }
body.light-mode .mod-thr-item { background: #f5f7ff; border-color: #c7d2fe; }
body.light-mode .mod-thr-item:hover { background: #eef2ff; border-color: #a5b4fc; }
body.light-mode .mod-thr-val { color: #4338ca; }
body.light-mode .mod-thr-label { color: #64748b; }
body.light-mode .mod-fact { color: #475569; background: #f1f5f9; border-color: #e2e8f0; }
body.light-mode .mod-toc { background: #f8fafc; border-color: #e2e8f0; }
body.light-mode .mod-toc-chip { background: #fff; border-color: #e2e8f0; color: #475569; }
body.light-mode .mod-toc-chip:hover { color: #0f172a; }
body.light-mode .mod-section-title { border-bottom-color: #e2e8f0; }
body.light-mode .mod-comp-card { border-color: #e2e8f0; background: #fafbfc; }
body.light-mode .mod-comp-ifrs { border-color: rgba(5,150,105,.35); background: rgba(5,150,105,.06); }
body.light-mode .mod-comp-rpc  { border-color: rgba(37,99,235,.35); background: rgba(37,99,235,.06); }
body.light-mode .mod-comp-co   { border-color: rgba(180,83,9,.35);  background: rgba(180,83,9,.06); }
body.light-mode .mod-comp-text { color: #374151; }
body.light-mode .mod-mnemonic-box { background: #f0fdf4; color: #166534; border-left-color: #22c55e; }
body.light-mode .mod-tips-box { background: #fffbeb; border-left-color: #f59e0b; }
body.light-mode .mod-tips-title { color: #92400e; }
body.light-mode .mod-memo-q { color: #0f172a; }
body.light-mode .mod-memo-a { color: #475569; }

.mod-accordion { border-top: 1px solid #334155; }
.mod-acc-item { border-bottom: 1px solid #334155; }
.mod-acc-header {
    display: flex; justify-content: space-between; align-items: center;
    padding: 10px 4px; cursor: pointer; font-size: 14px; font-weight: 500;
    color: #e2e8f0; transition: color .12s;
    white-space: normal;
}
.mod-acc-header:hover { color: #f8fafc; }
.mod-acc-chevron { font-size: 12px; color: #64748b; transition: transform .2s; }
.mod-acc-body {
    display: none; padding: 0 4px 14px; font-size: 13px;
    color: #94a3b8; line-height: 1.6;
    word-wrap: break-word; overflow-wrap: break-word; white-space: pre-wrap;
}
.mod-acc-item.open .mod-acc-body { display: block; }
.mod-acc-item.open .mod-acc-chevron { transform: rotate(180deg); }

/* ── Flashcards ── */
.mod-fc {
    background: #0f172a; border: 1px solid #334155; border-radius: 6px;
    padding: 10px 14px; margin-bottom: 6px; cursor: pointer;
    transition: border-color .15s;
}
.mod-fc:hover { border-color: #475569; }
.mod-fc-q { font-size: 13px; color: #e2e8f0; line-height: 1.4; word-wrap: break-word; white-space: pre-wrap; }
.mod-fc-a {
    display: none; margin-top: 8px; padding-top: 8px;
    border-top: 1px solid #334155; font-size: 13px;
    color: #94a3b8; line-height: 1.5;
    word-wrap: break-word; overflow-wrap: break-word; white-space: pre-wrap;
}
.mod-fc.show .mod-fc-a { display: block; }

/* ── Notion lesson rows ── */
.mod-lesson-section { margin-bottom: 12px; }
.mod-lesson-sec-title {
    font-size: 12px; font-weight: 600; color: #64748b;
    padding: 4px 0; border-bottom: 1px solid #1e293b; margin-bottom: 4px;
}
.mod-lesson-row {
    display: flex; align-items: center; gap: 8px;
    padding: 6px 4px; font-size: 13px;
    border-radius: 4px; transition: background 0.1s;
}
.mod-lesson-row:hover { background: rgba(255,255,255,0.04); }
.mod-lesson-status { width: 20px; text-align: center; flex-shrink: 0; font-size: 14px; }
.mod-lesson-text { flex: 1; color: #e2e8f0; min-width: 0; word-wrap: break-word; white-space: pre-wrap; line-height: 1.4; }
.mod-lesson-prio {
    font-size: 10px; font-weight: 600; flex-shrink: 0;
    padding: 2px 8px; border-radius: 6px;
}
.mod-lesson-prio-haute { background: #7f1d1d44; color: #fca5a5; }
.mod-lesson-prio-moyenne { background: #78350f44; color: #fcd34d; }
.mod-lesson-prio-faible { background: #14532d44; color: #86efac; }
.mod-notion-type {
    font-size: 10px; padding: 1px 6px; border-radius: 3px;
    background: #334155; color: #94a3b8; flex-shrink: 0;
}

/* Light mode — Notion lessons */
body.light-mode .mod-lesson-sec-title { color: #475569; border-color: #e2e8f0; }
body.light-mode .mod-lesson-row:hover { background: #f1f5f9; }
body.light-mode .mod-lesson-text { color: #1e293b; }
body.light-mode .mod-lesson-prio-haute { background: #fee2e2; color: #991b1b; }
body.light-mode .mod-lesson-prio-moyenne { background: #fef9c3; color: #854d0e; }
body.light-mode .mod-lesson-prio-faible { background: #dcfce7; color: #166534; }
body.light-mode .mod-notion-type { background: #e2e8f0; color: #475569; }

/* ── Related chips ── */
.mod-related-grid { display: flex; flex-wrap: wrap; gap: 6px; }
.mod-related-chip {
    font-size: 12px; padding: 4px 10px; border-radius: 5px;
    background: rgba(59,130,246,.08); border: 1px solid rgba(59,130,246,.25);
    color: #60a5fa; cursor: pointer; transition: all .15s; white-space: nowrap;
}
.mod-related-chip:hover { background: rgba(59,130,246,.15); border-color: #3b82f6; }

/* ── IFP Lesson topics ── */
.mod-topics-list { padding: 0; }
.mod-topic {
    display: flex; align-items: center; gap: 6px;
    padding: 6px 8px; font-size: 13px; color: #cbd5e1;
    border-radius: 4px; margin-bottom: 1px;
}
.mod-topic-clickable { cursor: pointer; }
.mod-topic-clickable:hover { background: rgba(255,255,255,0.04); color: #f1f5f9; }
.mod-topic-arrow { font-size: 10px; color: #64748b; width: 12px; text-align: center; flex-shrink: 0; }
.mod-topic-label { flex: 1; word-wrap: break-word; }
.mod-topic-count { font-size: 10px; color: #475569; background: #334155; padding: 1px 6px; border-radius: 8px; }
.mod-subtopics { padding-left: 22px; margin-bottom: 2px; }
.mod-sub {
    font-size: 12px; color: #94a3b8; padding: 3px 0 3px 10px;
    border-left: 2px solid #334155; line-height: 1.35;
}

/* ── Relevance badges ── */
.mod-relevance {
    font-size: 12px; padding: 3px 10px; border-radius: 5px; font-weight: 600;
    white-space: nowrap;
}
.mod-rel-high { background: rgba(239,68,68,.12); color: #ef4444; }
.mod-rel-med  { background: rgba(245,158,11,.12); color: #f59e0b; }
.mod-rel-low  { background: rgba(100,116,139,.12); color: #94a3b8; }

/* ── Doc wrapper ── */
.mod-docx-wrapper.hidden { display: none; }
.mod-docx-toggle { margin-bottom: 8px; }

/* ── Content placeholder ── */
.mod-content-placeholder {
    padding: 16px; text-align: center; font-size: 13px;
    color: #64748b; font-style: italic;
    background: #0f172a; border-radius: 6px; border: 1px dashed #334155;
}

/* ── Priority classes (re-use global) ── */
.priority-high { color: #ef4444 !important; }
.priority-med  { color: #f59e0b !important; }
.priority-low  { color: #64748b !important; }

/* ── Animations ── */
@keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
.mod-detail.fade-in { animation: fadeIn .2s ease-out; }
/* ══ Mode ludique des leçons ══ */
.mod-play {
    margin: 0 0 16px; padding: 14px 16px 12px; border-radius: 14px;
    border: 1px solid color-mix(in srgb, var(--mc) 30%, transparent);
    background: linear-gradient(135deg, color-mix(in srgb, var(--mc) 12%, transparent), color-mix(in srgb, var(--mc) 3%, transparent));
}
.mod-play-top { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
.mod-play-chip {
    font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px;
    background: color-mix(in srgb, var(--mc) 16%, transparent); color: var(--text-bright, #f1f5f9);
}
.mod-play-bar { height: 8px; border-radius: 999px; background: rgba(148,163,184,.22); overflow: hidden; }
.mod-play-bar > span {
    display: block; height: 100%; width: 0; border-radius: 999px;
    background: linear-gradient(90deg, var(--mc), color-mix(in srgb, var(--mc) 55%, #22c55e));
    transition: width .5s cubic-bezier(.2,.8,.2,1);
}
.mod-play-stats { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; margin-top: 8px; font-size: 12.5px; color: var(--text-secondary); }
.mod-play-stats b { color: var(--text-bright, #f1f5f9); }
.mod-steps { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.mod-step {
    width: 30px; height: 30px; border-radius: 50%; cursor: pointer; font-weight: 800; font-size: 12.5px;
    border: 2px solid color-mix(in srgb, var(--mc) 45%, transparent); background: transparent; color: var(--text-secondary);
    transition: transform .15s, background .2s, color .2s;
}
.mod-step:hover { transform: translateY(-2px); color: var(--text-bright, #f1f5f9); }
.mod-step.done { background: var(--mc); border-color: var(--mc); color: #fff; }
.mod-card-rich { scroll-margin-top: 120px; }
/* Mots-clés surlignés façon marqueur, dans la couleur du module */
.mod-card-rich .mod-card-text strong {
    background: linear-gradient(transparent 64%, color-mix(in srgb, var(--mc) 24%, transparent) 64%);
    border-radius: 2px; padding: 0 1px;
}
.mod-flash {
    margin: 14px 0 4px; padding: 12px 14px; border-radius: 12px;
    border: 1px dashed color-mix(in srgb, var(--mc) 55%, transparent);
    background: color-mix(in srgb, var(--mc) 6%, transparent);
}
.mod-flash-head { font-size: 12px; font-weight: 800; letter-spacing: .4px; text-transform: uppercase; color: var(--mc); margin-bottom: 8px; }
.mod-flash .mq-q { margin: 0 0 10px; }
.mod-flash .mq-q:last-child { margin-bottom: 0; }
.mod-sec-foot {
    display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
    margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--border);
}
.mod-sec-step { font-size: 12px; font-weight: 700; color: var(--text-secondary); }
.mod-got {
    border: 1.5px solid var(--mc); background: transparent; color: var(--mc);
    font-weight: 700; font-size: 13px; padding: 7px 14px; border-radius: 999px; cursor: pointer;
    transition: transform .12s, background .2s, color .2s;
}
.mod-got:hover { transform: translateY(-1px); }
.mod-got.done { background: #16a34a; border-color: #16a34a; color: #fff; }
.mod-end {
    margin: 18px 0 8px; padding: 22px 18px; text-align: center; border-radius: 16px;
    border: 1px solid color-mix(in srgb, var(--mc) 35%, transparent);
    background: color-mix(in srgb, var(--mc) 8%, transparent);
}
.mod-end-emoji { font-size: 38px; line-height: 1; }
.mod-end-title { font-size: 18px; font-weight: 800; margin-top: 8px; color: var(--text-bright, #f1f5f9); }
.mod-end-text { font-size: 13.5px; color: var(--text-secondary); margin-top: 6px; }
.mod-end-actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.mod-end.mod-end-win { border-color: #16a34a; background: color-mix(in srgb, #22c55e 12%, transparent); }
.mod-end-pop .mod-end-emoji { animation: modEndPop .9s cubic-bezier(.2,1.6,.4,1); }
@keyframes modEndPop { 0% { transform: scale(.3) rotate(-25deg); } 60% { transform: scale(1.35) rotate(8deg); } 100% { transform: scale(1) rotate(0); } }
.mod-read-badge {
    margin-left: auto; flex-shrink: 0; font-size: 10.5px; font-weight: 800; padding: 1px 6px; border-radius: 999px;
    background: rgba(148,163,184,.18); color: var(--text-secondary);
}
.mod-read-badge.mod-read-done { background: #16a34a; color: #fff; }
.mod-read-badge.big { display: inline-block; margin-top: 8px; font-size: 11px; padding: 2px 8px; }
.mod-play-toast {
    position: fixed; left: 50%; top: 20%; transform: translate(-50%, -20px); opacity: 0; pointer-events: none;
    background: #16a34a; color: #fff; font-weight: 800; padding: 10px 18px; border-radius: 999px;
    box-shadow: 0 10px 30px rgba(0,0,0,.25); z-index: 9999; transition: transform .35s, opacity .35s;
}
.mod-play-toast.show { transform: translate(-50%, 0); opacity: 1; }
body.light-mode .mod-play-chip, body.light-mode .mod-play-stats b, body.light-mode .mod-end-title { color: #0f172a; }
body.light-mode .mod-step:hover { color: #0f172a; }
@media (max-width: 768px) {
    .mod-play { padding: 12px; }
    .mod-step { width: 28px; height: 28px; font-size: 12px; }
    .mod-got { width: 100%; }
    .mod-sec-foot { flex-direction: column; align-items: stretch; text-align: center; }
}
</style>`;
}
