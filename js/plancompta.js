// ══════════════════════════════════════════════════════════════
// 📒 Plan comptable suisse — page « Ressources → Plan comptable suisse »
// Bilan (art. 959a CO) et compte de résultat par nature (art. 959b CO)
// construits à partir du plan comptable général PME ; chaque compte ouvre
// une fiche : nature, sens débit/crédit, écritures types, nom anglais.
// Données : data/plan_comptable.json (162 comptes).
// ══════════════════════════════════════════════════════════════
const PC_VER = (() => {
    try { const m = (document.currentScript && document.currentScript.src || '').match(/[?&]v=(\d+)/); return m ? m[1] : ''; }
    catch (e) { return ''; }
})();
const PC_CLASS_COLORS = { 1: '#3b82f6', 2: '#8b5cf6', 3: '#10b981', 4: '#f59e0b', 5: '#f97316', 6: '#ef4444', 7: '#06b6d4', 8: '#64748b', 9: '#a855f7' };
const PC_CLASS_SHORT = { 1: 'Actifs', 2: 'Passifs', 3: 'Produits', 4: 'Matériel & marchandises', 5: 'Personnel', 6: 'Autres charges', 7: 'Activités annexes', 8: 'Hors exploitation & impôts', 9: 'Clôture' };
const PC = {
    data: null, byNum: {}, order: [], lineOf: {},
    view: 'bilan', en: true, demo: false, cls: null, q: '', sel: null, defi: false,
    quiz: null,
};
let _pcLoading = null;

function _pcPrefs() {
    try { return JSON.parse(localStorage.getItem('swisscpa_pc_prefs') || '{}') || {}; } catch (e) { return {}; }
}
function _pcSavePrefs() {
    try { localStorage.setItem('swisscpa_pc_prefs', JSON.stringify({ view: PC.view === 'quiz' ? 'bilan' : PC.view, en: PC.en, demo: PC.demo })); } catch (e) {}
}

async function _pcLoad() {
    if (PC.data) return PC.data;
    if (!_pcLoading) _pcLoading = (async () => {
        const r = await fetch('data/plan_comptable.json' + (PC_VER ? '?v=' + PC_VER : ''));
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const d = await r.json();
        PC.data = d;
        d.accounts.forEach(a => { PC.byNum[a.num] = a; PC.order.push(a.num); });
        for (const key of ['bilan_actif', 'bilan_passif', 'resultat']) d.lines[key].forEach(l => { PC.lineOf[l.id] = Object.assign({ stmt: key }, l); });
        return d;
    })();
    try { return await _pcLoading; } catch (e) { _pcLoading = null; throw e; }
}

// ── Utilitaires ──────────────────────────────────────────────────────
function _pcEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function _pcMd(s) { return _pcEsc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
function _pcFmt(v) {
    const n = Math.round(Math.abs(v));
    return (v < 0 ? '−' : '') + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
}
function _pcNorm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function _pcKind(a) { return (PC.data.kinds || {})[a.kind] || { fr: a.kind, en: '', solde: 'D', plus: 'D' }; }
function _pcColor(a) { return PC_CLASS_COLORS[a.cls] || '#64748b'; }
function _pcShuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function _pcIsNeg(a) { return a.kind === 'actif_corr' || a.kind === 'cp_neg' || a.kind === 'produit_neg' || a.kind === 'charge_neg'; }

// Effet d'un compte sur le total de son poste (bilan) ou sur le résultat (CR)
function _pcSigned(a) {
    const v = a.demo || 0;
    if (!v) return 0;
    if (a.cls <= 2) return (a.kind === 'actif_corr' || a.kind === 'cp_neg') ? -v : v;
    if (a.kind === 'produit' || a.kind === 'charge_neg' || a.kind === 'variation') return v;
    return -v;
}
function _pcLineAccounts(lineId) { return PC.data.accounts.filter(a => a.line === lineId); }
function _pcLineTotal(lineId) { return _pcLineAccounts(lineId).reduce((s, a) => s + _pcSigned(a), 0); }

// ── Rendu principal ─────────────────────────────────────────────────
async function renderPlanCompta(container) {
    _pcInjectStyles();
    const p = _pcPrefs();
    if (p.view) PC.view = p.view;
    if (typeof p.en === 'boolean') PC.en = p.en;
    if (typeof p.demo === 'boolean') PC.demo = p.demo;
    container.innerHTML = '<div class="pc"><div class="pc-loading">Chargement du plan comptable…</div></div>';
    try { await _pcLoad(); }
    catch (e) {
        container.innerHTML = '<div class="pc"><div class="pc-loading">Impossible de charger le plan comptable (' + _pcEsc(e.message) + ').</div></div>';
        return;
    }
    const d = PC.data;
    const nAcc = d.accounts.length;
    container.innerHTML = `
    <div class="pc" id="pcRoot">
      <header class="pc-hero">
        <div class="pc-hero-txt">
          <div class="pc-kicker">🇨🇭 Plan comptable général PME · art. 957 ss CO</div>
          <h1 class="pc-title">Plan comptable suisse</h1>
          <p class="pc-sub">Les <b>${nAcc} comptes</b> du plan PME rangés comme dans le <b>bilan</b> et le <b>compte de résultat</b>. Touche un compte pour voir ce qu'il contient, s'il augmente au <b>débit</b> ou au <b>crédit</b>, ses <b>écritures types</b> et son nom en <b>anglais</b>.</p>
        </div>
        <div class="pc-classes" role="list" aria-label="Les 9 classes du plan comptable">
          ${d.classes.map(c => `<button class="pc-clchip${PC.cls === c.num ? ' on' : ''}" role="listitem" style="--c:${PC_CLASS_COLORS[c.num]}" onclick="pcFilterCls(${c.num})" title="${_pcEsc(c.title)}"><b>${c.num}</b><span>${_pcEsc(PC_CLASS_SHORT[c.num] || c.title)}</span></button>`).join('')}
        </div>
      </header>
      <div class="pc-bar">
        <nav class="pc-views" role="tablist" aria-label="Vues du plan comptable">
          ${[['bilan', '📊', 'Bilan'], ['cr', '📈', 'Compte de résultat'], ['list', '🔢', 'Tous les comptes'], ['quiz', '🎯', 'Teste-toi']].map(([v, ic, l]) =>
              `<button role="tab" id="pcTab_${v}" aria-selected="${PC.view === v}" class="pc-view${PC.view === v ? ' on' : ''}" onclick="pcSetView('${v}')"><span>${ic}</span> ${l}</button>`).join('')}
        </nav>
        <div class="pc-tools">
          <label class="pc-search"><span aria-hidden="true">🔎</span><input id="pcQ" type="search" placeholder="Numéro, nom, mot anglais, opération (« loyer », « 1176 », « payables »)…" value="${_pcEsc(PC.q)}" oninput="pcSearch(this.value)" autocomplete="off"></label>
          <button class="pc-tog${PC.en ? ' on' : ''}" id="pcTogEn" onclick="pcToggleEn()" title="Afficher les noms anglais">🇬🇧 Anglais</button>
          <button class="pc-tog${PC.demo ? ' on' : ''}" id="pcTogDemo" onclick="pcToggleDemo()" title="Afficher un exemple chiffré">💰 Exemple chiffré</button>
        </div>
      </div>
      <div id="pcBody" class="pc-body"></div>
      <div id="pcBackdrop" class="pc-backdrop" onclick="pcClose()"></div>
      <aside id="pcDrawer" class="pc-drawer" role="dialog" aria-modal="true" aria-label="Fiche du compte" tabindex="-1"></aside>
    </div>`;
    try {
        const tb = document.getElementById('tabBar'), sb = document.getElementById('subTabBar');
        const h = (tb ? tb.offsetHeight : 0) + (sb && sb.offsetParent ? sb.offsetHeight : 0) + 6;
        document.getElementById('pcRoot').style.setProperty('--pc-sticky', h + 'px');
    } catch (e) {}
    _pcRenderBody();
    if (window._pcPendingOpen) { const n = window._pcPendingOpen; window._pcPendingOpen = null; pcOpen(n); }
}

// Ouverture depuis ailleurs (recherche, cours…)
function plancomptaOpen(num) {
    window._pcPendingOpen = String(num);
    if (typeof navigate === 'function') navigate('plancompta');
}

function pcSetView(v) {
    PC.view = v;
    if (v !== 'list' && PC.q) { PC.q = ''; const i = document.getElementById('pcQ'); if (i) i.value = ''; }
    document.querySelectorAll('.pc-view').forEach(b => { const on = b.id === 'pcTab_' + v; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    _pcSavePrefs();
    if (v === 'quiz') pcQuizStart(); else _pcRenderBody();
}
function pcToggleEn() { PC.en = !PC.en; document.getElementById('pcTogEn').classList.toggle('on', PC.en); _pcSavePrefs(); _pcRenderBody(true); if (PC.sel) pcOpen(PC.sel); }
function pcToggleDemo() { PC.demo = !PC.demo; document.getElementById('pcTogDemo').classList.toggle('on', PC.demo); _pcSavePrefs(); _pcRenderBody(true); if (PC.sel) pcOpen(PC.sel); }
function pcFilterCls(n) {
    PC.cls = PC.cls === n ? null : n;
    document.querySelectorAll('.pc-clchip').forEach((b, i) => b.classList.toggle('on', PC.cls === i + 1));
    if (PC.view === 'quiz') { pcQuizStart(); return; }
    if (PC.cls) {
        if (PC.cls <= 2) PC.view = 'bilan'; else if (PC.cls <= 8) PC.view = 'cr'; else PC.view = 'list';
        if (PC.q) PC.view = 'list';
        document.querySelectorAll('.pc-view').forEach(b => { const on = b.id === 'pcTab_' + PC.view; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    }
    _pcRenderBody();
}
let _pcSearchT = null;
function pcSearch(q) {
    PC.q = q;
    clearTimeout(_pcSearchT);
    _pcSearchT = setTimeout(() => {
        if (q.trim() && PC.view !== 'list') {
            PC.view = 'list';
            document.querySelectorAll('.pc-view').forEach(b => { const on = b.id === 'pcTab_list'; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
        }
        _pcRenderBody(true);
    }, 120);
}

function _pcRenderBody(keepScroll) {
    const body = document.getElementById('pcBody');
    if (!body) return;
    if (PC.view === 'quiz') { _pcQuizRender(); return; }
    body.innerHTML = PC.view === 'bilan' ? _pcBilanHtml() : PC.view === 'cr' ? _pcCrHtml() : _pcListHtml();
    if (!keepScroll) { /* rien : la page reste où elle est */ }
}

// ── Ligne de compte (réutilisée partout) ─────────────────────────────
function _pcRow(a, opts) {
    opts = opts || {};
    const k = _pcKind(a);
    const neg = _pcIsNeg(a);
    let right = '';
    if (PC.demo && a.cls < 9) {
        const v = _pcSigned(a);
        right = a.demo ? `<span class="pc-amt${v < 0 ? ' neg' : ''}">${_pcFmt(v)}</span>` : '<span class="pc-amt pc-amt-0">—</span>';
    } else if (k.plus === 'D' || k.plus === 'C') {
        right = `<span class="pc-dc dc-${k.plus}" title="Augmente au ${k.plus === 'D' ? 'débit' : 'crédit'}">${k.plus === 'D' ? 'D' : 'C'}<i>+</i></span>`;
    }
    const kindChip = opts.kind ? `<span class="pc-kind k-${a.kind}" title="${_pcEsc(k.fr)}">${_pcEsc(k.short || k.fr)}</span>` : '';
    return `<button class="pc-row${neg ? ' is-neg' : ''}${PC.sel === a.num ? ' sel' : ''}" style="--c:${_pcColor(a)}" onclick="pcOpen('${a.num}')" data-num="${a.num}">
        <span class="pc-num">${a.num}</span>
        <span class="pc-nm"><span class="pc-fr">${neg ? '<span class="pc-minus" title="Poste qui vient en diminution">−</span>' : ''}${_pcEsc(a.fr)}</span>${PC.en ? `<span class="pc-en">${_pcEsc(a.en)}</span>` : ''}</span>
        ${kindChip}${right}</button>`;
}

// ── Vue Bilan ────────────────────────────────────────────────────────
function _pcSideHtml(key, title, en, hint) {
    const lines = PC.data.lines[key];
    let html = '', curL1 = null, l1Total = 0, sideTotal = 0;
    const blocks = [];
    lines.forEach(l => {
        if (l.lvl === 1) { curL1 = { l, items: [] }; blocks.push(curL1); }
        else if (curL1) curL1.items.push(l);
    });
    blocks.forEach(b => {
        const l1Sum = b.items.reduce((s, l) => s + _pcLineTotal(l.id), 0);
        sideTotal += l1Sum;
        const shown = b.items.map(l => {
            let accs = _pcLineAccounts(l.id);
            if (PC.cls && !accs.some(a => a.cls === PC.cls)) return '';
            const t = _pcLineTotal(l.id);
            return `<div class="pc-line">
                <div class="pc-line-h"><span class="pc-line-l">${_pcEsc(l.label)}${PC.en ? `<small>${_pcEsc(l.en)}</small>` : ''}</span><span class="pc-art">${_pcEsc(l.art)}</span>${PC.demo ? `<span class="pc-line-t">${_pcFmt(t)}</span>` : ''}</div>
                <div class="pc-accs">${accs.map(a => _pcRow(a)).join('')}</div>
            </div>`;
        }).join('');
        html += `<section class="pc-l1">
            <div class="pc-l1-h"><span>${_pcEsc(b.l.label)}${PC.en ? `<small>${_pcEsc(b.l.en)}</small>` : ''}</span><span class="pc-art">${_pcEsc(b.l.art)}</span>${PC.demo ? `<b>${_pcFmt(l1Sum)}</b>` : ''}</div>
            ${shown}
        </section>`;
    });
    return { html: `<div class="pc-side pc-side-${key === 'bilan_actif' ? 'a' : 'p'}">
        <div class="pc-side-h"><h2>${title}</h2><span class="pc-side-en">${PC.en ? _pcEsc(en) : ''}</span><p>${hint}</p></div>
        ${html}
        ${PC.demo ? `<div class="pc-side-total"><span>Total ${title.toLowerCase()}</span><b>${_pcFmt(sideTotal)}</b></div>` : ''}
    </div>`, total: sideTotal, blocks };
}

function _pcBilanHtml() {
    const A = _pcSideHtml('bilan_actif', 'Actif', 'Assets', "Ce que l'entreprise <b>possède</b> — du plus liquide (en haut) au moins liquide.");
    const P = _pcSideHtml('bilan_passif', 'Passif', 'Liabilities and equity', "Comment c'est <b>financé</b> — du plus exigible (en haut) aux capitaux propres.");
    let top = '';
    if (PC.demo) {
        const bl = (side, ids) => ids.reduce((s, id) => s + _pcLineTotal(id), 0);
        const ac = bl('a', ['liq', 'deb', 'acr', 'stk', 'rga']), ai = bl('a', ['ifi', 'par', 'ico', 'iin', 'cnl']);
        const fct = bl('p', ['fou', 'dfc', 'adc', 'rgp']), flt = bl('p', ['dfl', 'adl', 'pro']);
        const cp = bl('p', ['cap', 'rlc', 'rlb', 'rfa', 'bre', 'bex', 'ppa']);
        const tot = A.total || 1;
        const pct = v => Math.round(v / tot * 1000) / 10;
        const liq2 = (_pcLineTotal('liq') + _pcLineTotal('deb') + _pcLineTotal('acr')) / (fct || 1);
        const liq3 = ac / (fct || 1);
        const ok = Math.abs(A.total - P.total) < 0.5;
        top = `<div class="pc-demo">
            <div class="pc-demo-h"><b>💰 ${_pcEsc(PC.data.demo.name)}</b> <span>${_pcEsc(PC.data.demo.desc)}</span></div>
            <div class="pc-struct">
              <div class="pc-struct-col"><div class="pc-struct-t">Actif</div>
                <div class="pc-sb" style="flex:${ac}; --c:#3b82f6"><b>Actif circulant</b><span>${pct(ac)} %</span></div>
                <div class="pc-sb" style="flex:${ai}; --c:#1d4ed8"><b>Actif immobilisé</b><span>${pct(ai)} %</span></div>
              </div>
              <div class="pc-struct-col"><div class="pc-struct-t">Passif</div>
                <div class="pc-sb" style="flex:${fct}; --c:#a855f7"><b>Fonds étrangers CT</b><span>${pct(fct)} %</span></div>
                <div class="pc-sb" style="flex:${flt}; --c:#7c3aed"><b>Fonds étrangers LT</b><span>${pct(flt)} %</span></div>
                <div class="pc-sb" style="flex:${cp}; --c:#059669"><b>Capitaux propres</b><span>${pct(cp)} %</span></div>
              </div>
            </div>
            <div class="pc-ratios">
              <div class="pc-ratio"><b>${pct(cp)} %</b><span>Taux de fonds propres</span><em>capitaux propres ÷ total du bilan</em></div>
              <div class="pc-ratio"><b>${Math.round(liq2 * 100)} %</b><span>Liquidité de degré 2</span><em>(liquidités + créances) ÷ fonds étrangers CT — cible ≥ 100 %</em></div>
              <div class="pc-ratio"><b>${Math.round(liq3 * 100)} %</b><span>Liquidité de degré 3</span><em>actif circulant ÷ fonds étrangers CT — cible ≥ 150 %</em></div>
              <div class="pc-ratio"><b>${Math.round((cp + flt) / (ai || 1) * 100)} %</b><span>Couverture des immobilisations 2</span><em>(capitaux propres + FE LT) ÷ actif immobilisé — cible ≥ 100 %</em></div>
            </div>
            <div class="pc-balance ${ok ? 'ok' : 'ko'}">${ok ? '⚖️ Équilibre : total actif = total passif = CHF ' + _pcFmt(A.total) : '⚠️ Bilan déséquilibré'}</div>
        </div>`;
    } else {
        top = `<div class="pc-legend">
            <span><b class="pc-dc dc-D">D<i>+</i></b> augmente au <b>débit</b></span>
            <span><b class="pc-dc dc-C">C<i>+</i></b> augmente au <b>crédit</b></span>
            <span><span class="pc-minus">−</span> poste qui vient <b>en diminution</b> (correctif)</span>
            <span class="pc-legend-tip">💡 Active <b>Exemple chiffré</b> pour voir un vrai bilan avec ses montants et ses ratios.</span>
        </div>`;
    }
    return `${top}<div class="pc-bilan">${A.html}${P.html}</div>
        <div class="pc-foot">Structure minimale des art. 959a CO (bilan) — l'actif est classé par liquidité décroissante, le passif par exigibilité, puis les capitaux propres. Les comptes 9xxx (clôture) sont dans « Tous les comptes ».</div>`;
}

// ── Vue Compte de résultat (présentation en escalier, par nature) ─────
function _pcCrHtml() {
    const lines = PC.data.lines.resultat;
    let run = 0, ca = 0;
    const caT = _pcLineTotal('ca');
    const rows = lines.map(l => {
        if (l.total) {
            const pc = caT ? Math.round(run / caT * 1000) / 10 : 0;
            return `<div class="pc-crt${l.id === 'T_net' ? ' net' : ''}">
                <div class="pc-crt-l"><b>= ${_pcEsc(l.label)}</b>${PC.en ? `<small>${_pcEsc(l.en)}</small>` : ''}${l.hint ? `<em>${_pcEsc(l.hint)}</em>` : ''}</div>
                ${PC.demo ? `<div class="pc-crt-v"><b class="${run < 0 ? 'neg' : ''}">${_pcFmt(run)}</b><span>${pc} % du CA</span></div>` : (l.art ? `<span class="pc-art">${_pcEsc(l.art)}</span>` : '')}
            </div>`;
        }
        let accs = _pcLineAccounts(l.id);
        const t = _pcLineTotal(l.id);
        run += t;
        if (PC.cls && !accs.some(a => a.cls === PC.cls)) return `<div class="pc-crl pc-crl-dim"><div class="pc-crl-h"><span class="pc-sign">${l.sign > 0 ? '+' : '−'}</span><span class="pc-line-l">${_pcEsc(l.label)}</span>${PC.demo ? `<span class="pc-line-t">${_pcFmt(t)}</span>` : ''}</div></div>`;
        return `<div class="pc-crl">
            <div class="pc-crl-h"><span class="pc-sign ${l.sign > 0 ? 'p' : 'm'}">${l.sign > 0 ? '+' : '−'}</span><span class="pc-line-l">${_pcEsc(l.label)}${PC.en ? `<small>${_pcEsc(l.en)}</small>` : ''}</span><span class="pc-art">${_pcEsc(l.art)}</span>${PC.demo ? `<span class="pc-line-t${t < 0 ? ' neg' : ''}">${_pcFmt(t)}</span>` : ''}</div>
            <div class="pc-accs pc-accs-cr">${accs.map(a => _pcRow(a)).join('')}</div>
        </div>`;
    }).join('');
    const top = PC.demo
        ? `<div class="pc-demo"><div class="pc-demo-h"><b>💰 ${_pcEsc(PC.data.demo.name)}</b> <span>Compte de résultat ${PC.data.demo.year} : chaque palier montre ce qui reste après une famille de charges.</span></div></div>`
        : `<div class="pc-legend"><span><b class="pc-sign p">+</b> ajoute au résultat</span><span><b class="pc-sign m">−</b> retranche du résultat</span><span><span class="pc-minus">−</span> diminution de produit ou de charge (fonctionne « à l'envers »)</span><span class="pc-legend-tip">💡 Les paliers <b>marge brute → EBITDA → EBIT → EBT → bénéfice</b> sont ceux du plan PME.</span></div>`;
    return `${top}<div class="pc-cr">${rows}</div>
        <div class="pc-foot">Compte de résultat par nature (art. 959b al. 2 CO). Le bénéfice est viré au bilan (compte 2979) ; la clôture technique passe par le 9200.</div>`;
}

// ── Vue Liste (recherche) ───────────────────────────────────────────
function _pcMatch(a, toks) {
    if (!a._x) {
        const k = _pcKind(a);
        a._x = _pcNorm([a.num, a.fr, a.en, a.note, k.fr, k.en, a.tip || '', ...(a.ops || []).map(o => o.t)].join(' '));
    }
    return toks.every(t => /^\d+$/.test(t) ? a.num.startsWith(t) || a._x.includes(' ' + t) : a._x.includes(t));
}
function _pcListHtml() {
    const toks = _pcNorm(PC.q).split(/\s+/).filter(Boolean);
    const d = PC.data;
    let n = 0;
    const html = d.classes.map(c => {
        if (PC.cls && c.num !== PC.cls) return '';
        const groups = c.groups.map(g => {
            const accs = d.accounts.filter(a => a.grp === g.code && a.cls === c.num && (!toks.length || _pcMatch(a, toks)));
            if (!accs.length) return '';
            n += accs.length;
            return `<div class="pc-grp"><div class="pc-grp-h"><span class="pc-grp-c">${_pcEsc(g.code.replace(/b$/, ''))}</span>${_pcEsc(g.title)}</div><div class="pc-accs pc-accs-list">${accs.map(a => _pcRow(a, { kind: true })).join('')}</div></div>`;
        }).join('');
        if (!groups) return '';
        return `<section class="pc-cls" style="--c:${PC_CLASS_COLORS[c.num]}"><div class="pc-cls-h"><b>${c.num}</b><span>${_pcEsc(c.title)}</span></div>${c.intro && !toks.length ? `<p class="pc-cls-i">${_pcEsc(c.intro)}</p>` : ''}${groups}</section>`;
    }).join('');
    const head = `<div class="pc-count">${toks.length ? `<b>${n}</b> compte${n > 1 ? 's' : ''} pour « ${_pcEsc(PC.q)} »` : `<b>${n}</b> comptes${PC.cls ? ' dans la classe ' + PC.cls : ''} — tape un numéro, un nom (FR ou EN) ou une opération`}</div>`;
    return head + (html || `<div class="pc-empty">🤷 Aucun compte ne correspond. Essaie « salaires », « receivables », « 22 » ou « amortissement ».</div>`);
}

// ── Fiche d'un compte ───────────────────────────────────────────────
function _pcAccLink(num, cur) {
    const a = PC.byNum[num];
    if (!a) return _pcEsc(num);
    return `<button class="pc-je-acc${num === cur ? ' cur' : ''}" style="--c:${_pcColor(a)}" onclick="pcOpen('${num}')"><b>${num}</b> ${_pcEsc(a.fr)}${PC.en ? `<small>${_pcEsc(a.en)}</small>` : ''}</button>`;
}
function _pcTAccount(a) {
    const k = _pcKind(a);
    let dTxt, cTxt, foot;
    if (a.kind === 'variation') {
        dTxt = '<b>Baisse</b> du stock<br><small>(diminue le résultat)</small>'; cTxt = '<b>Hausse</b> du stock<br><small>(augmente le résultat)</small>';
        foot = 'Solde débiteur <b>ou</b> créditeur selon le sens de la variation';
    } else if (a.kind === 'prive') {
        dTxt = '<b>Prélèvements</b> privés<br><small>(espèces, nature, primes)</small>'; cTxt = '<b>Apports</b> privés<br><small>et salaire de l\'exploitant</small>';
        foot = 'Soldé au bouclement contre le capital (2800)';
    } else if (a.kind === 'cloture') {
        dTxt = 'Charges / actifs<br><small>reportés au bouclement</small>'; cTxt = 'Produits / passifs<br><small>reportés au bouclement</small>';
        foot = 'Compte technique : il sert à solder les autres comptes en fin d\'exercice';
    } else {
        const plus = k.plus === 'D';
        dTxt = plus ? '<span class="pc-t-plus">＋</span> augmente' : '<span class="pc-t-min">−</span> diminue';
        cTxt = plus ? '<span class="pc-t-min">−</span> diminue' : '<span class="pc-t-plus">＋</span> augmente';
        foot = `Solde normal <b>${k.solde === 'D' ? 'débiteur' : 'créditeur'}</b>${a.kind.endsWith('_neg') || a.kind === 'actif_corr' ? ' — il fonctionne à l\'inverse du poste qu\'il corrige' : ''}`;
    }
    const sideCls = s => (k.plus === s && !['variation', 'prive', 'cloture'].includes(a.kind)) ? ' plus' : '';
    return `<div class="pc-t" style="--c:${_pcColor(a)}">
        <div class="pc-t-h"><span>Débit <small>(Soll · debit)</small></span><b>${a.num}</b><span>Crédit <small>(Haben · credit)</small></span></div>
        <div class="pc-t-b"><div class="pc-t-s${sideCls('D')}">${dTxt}</div><div class="pc-t-s${sideCls('C')}">${cTxt}</div></div>
        <div class="pc-t-f">${foot}</div>
    </div>`;
}

function pcOpen(num) {
    const a = PC.byNum[num];
    const dr = document.getElementById('pcDrawer');
    if (!a || !dr) return;
    PC.sel = num;
    document.querySelectorAll('.pc-row.sel').forEach(r => r.classList.remove('sel'));
    document.querySelectorAll(`.pc-row[data-num="${num}"]`).forEach(r => r.classList.add('sel'));
    const k = _pcKind(a);
    const cls = PC.data.classes.find(c => c.num === a.cls) || {};
    const grp = (cls.groups || []).find(g => g.code === a.grp) || {};
    const line = a.line ? PC.lineOf[a.line] : null;
    const stmt = line ? (line.stmt === 'resultat' ? 'Compte de résultat' : line.stmt === 'bilan_actif' ? 'Bilan — actif' : 'Bilan — passif') : 'Comptes de clôture';
    const i = PC.order.indexOf(num);
    const prev = PC.order[i - 1], next = PC.order[i + 1];
    const related = [];
    (a.ops || []).forEach(o => o.d.concat(o.c).forEach(x => { if (x !== num && !related.includes(x)) related.push(x); }));
    const canSpeak = 'speechSynthesis' in window;
    const ops = (a.ops || []).map((o, j) => {
        const je = `<div class="pc-je">${o.d.map(x => `<div class="pc-je-r d"><span class="pc-je-s">Débit</span>${_pcAccLink(x, num)}</div>`).join('')}${o.c.map(x => `<div class="pc-je-r c"><span class="pc-je-s">Crédit</span>${_pcAccLink(x, num)}</div>`).join('')}</div>`;
        return `<li class="pc-op">
            <div class="pc-op-t"><span class="pc-op-n">${j + 1}</span>${_pcEsc(o.t)}</div>
            ${PC.defi ? `<div class="pc-je-hide" id="pcJe${j}">${je}<button class="pc-je-btn" onclick="this.parentNode.classList.add('shown')">🤔 Débit ? Crédit ? — 👀 Voir l'écriture</button></div>` : je}
        </li>`;
    }).join('');
    dr.innerHTML = `
      <div class="pc-dr-top" style="--c:${_pcColor(a)}">
        <div class="pc-dr-nav">
          <button class="pc-dr-btn" ${prev ? `onclick="pcOpen('${prev}')"` : 'disabled'} title="Compte précédent (←)">‹ ${prev || ''}</button>
          <button class="pc-dr-btn" ${next ? `onclick="pcOpen('${next}')"` : 'disabled'} title="Compte suivant (→)">${next || ''} ›</button>
          <button class="pc-dr-x" onclick="pcClose()" aria-label="Fermer la fiche">✕</button>
        </div>
        <div class="pc-dr-num">${a.num}</div>
        <h2 class="pc-dr-fr">${_pcEsc(a.fr)}</h2>
        <div class="pc-dr-en">🇬🇧 <span>${_pcEsc(a.en)}</span>${canSpeak ? `<button class="pc-say" onclick="pcSpeak('${a.num}')" title="Écouter la prononciation" aria-label="Écouter le nom anglais">🔊</button>` : ''}</div>
        <div class="pc-dr-chips">
          <span class="pc-kind k-${a.kind}">${_pcEsc(k.fr)} · <i>${_pcEsc(k.en)}</i></span>
          <span class="pc-chip">Classe ${a.cls} · ${_pcEsc(PC_CLASS_SHORT[a.cls] || '')}</span>
          <span class="pc-chip">Groupe ${_pcEsc((grp.code || '').replace(/b$/, ''))}</span>
        </div>
      </div>
      <div class="pc-dr-body">
        ${_pcTAccount(a)}
        <section class="pc-dr-sec"><h3>📦 Ce qu'on y trouve</h3><p>${_pcMd(a.note)}</p>
          ${line ? `<div class="pc-where" ${line.stmt === 'resultat' ? `onclick="pcClose();pcSetView('cr')"` : `onclick="pcClose();pcSetView('bilan')"`}><span>📍 ${stmt}</span><b>${_pcEsc(line.label)}</b>${PC.en ? `<small>${_pcEsc(line.en)}</small>` : ''}${line.art ? `<em>${_pcEsc(line.art)}</em>` : ''}</div>` : ''}
          ${PC.demo && a.demo ? `<div class="pc-dr-demo">💰 Solde dans l'exemple ${_pcEsc(PC.data.demo.name)} : <b>CHF ${_pcFmt(a.demo)}</b></div>` : ''}
        </section>
        ${a.tip ? `<div class="pc-tip">💡 ${_pcMd(a.tip)}</div>` : ''}
        ${ops ? `<section class="pc-dr-sec"><div class="pc-dr-sec-h"><h3>🧾 Opérations types</h3><button class="pc-defi${PC.defi ? ' on' : ''}" onclick="pcToggleDefi()" title="Cacher les écritures pour s'entraîner">🎯 Mode défi</button></div><ol class="pc-ops">${ops}</ol></section>` : ''}
        ${related.length ? `<section class="pc-dr-sec"><h3>🔗 Comptes souvent utilisés avec ${a.num}</h3><div class="pc-rel">${related.slice(0, 10).map(x => { const r = PC.byNum[x]; return r ? `<button class="pc-relb" style="--c:${_pcColor(r)}" onclick="pcOpen('${x}')"><b>${x}</b> ${_pcEsc(r.fr)}</button>` : ''; }).join('')}</div></section>` : ''}
      </div>`;
    dr.classList.add('open');
    document.getElementById('pcBackdrop').classList.add('open');
    dr.scrollTop = 0;
    try { dr.focus({ preventScroll: true }); } catch (e) {}
}
function pcClose() {
    PC.sel = null;
    const dr = document.getElementById('pcDrawer');
    if (dr) dr.classList.remove('open');
    const bd = document.getElementById('pcBackdrop');
    if (bd) bd.classList.remove('open');
    document.querySelectorAll('.pc-row.sel').forEach(r => r.classList.remove('sel'));
}
function pcToggleDefi() { PC.defi = !PC.defi; if (PC.sel) pcOpen(PC.sel); }
function pcSpeak(num) {
    const a = PC.byNum[num];
    if (!a || !('speechSynthesis' in window)) return;
    try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(a.en.replace(/—/g, ','));
        u.lang = 'en-GB'; u.rate = 0.92;
        speechSynthesis.speak(u);
    } catch (e) {}
}
document.addEventListener('keydown', e => {
    const dr = document.getElementById('pcDrawer');
    if (!dr || !dr.classList.contains('open')) return;
    if (e.key === 'Escape') { pcClose(); e.preventDefault(); }
    else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !/INPUT|TEXTAREA/.test((e.target && e.target.tagName) || '')) {
        const i = PC.order.indexOf(PC.sel);
        const n = PC.order[i + (e.key === 'ArrowLeft' ? -1 : 1)];
        if (n) { pcOpen(n); e.preventDefault(); }
    }
});

// ── Teste-toi ───────────────────────────────────────────────────────
function _pcPool() {
    const all = PC.data.accounts.filter(a => a.cls < 9);
    const p = all.filter(a => !PC.cls || a.cls === PC.cls);
    return p.length >= 6 ? p : all;
}
function _pcPick(pool, n, exclude, pref) {
    const ex = new Set(exclude || []);
    let cand = pool.filter(a => !ex.has(a.num));
    if (pref) { const p = cand.filter(pref); if (p.length >= n) cand = p; }
    return _pcShuffle(cand).slice(0, n);
}
function _pcMakeQuestion(type, pool) {
    const all = PC.data.accounts.filter(a => a.cls < 9);
    const a = pool[Math.floor(Math.random() * pool.length)];
    const k = _pcKind(a);
    const sameCls = x => x.cls === a.cls;
    if (type === 'name') {
        const ds = _pcPick(all, 3, [a.num], x => sameCls(x) && x.fr !== a.fr);
        return { a, q: `Que désigne le compte <b class="pc-qnum">${a.num}</b> ?`, opts: _pcShuffle([a, ...ds].map(x => ({ t: x.fr, ok: x === a }))) };
    }
    if (type === 'num') {
        const ds = _pcPick(all, 3, [a.num], x => sameCls(x) && x.fr !== a.fr);
        return { a, q: `Quel est le numéro du compte « <b>${_pcEsc(a.fr)}</b> » ?`, opts: _pcShuffle([a, ...ds].map(x => ({ t: x.num, ok: x === a }))) };
    }
    if (type === 'en') {
        const ds = _pcPick(all, 3, [a.num], x => sameCls(x) && x.en !== a.en);
        if (Math.random() < 0.5) return { a, q: `Comment dit-on « <b>${_pcEsc(a.fr)}</b> » (${a.num}) en anglais ?`, opts: _pcShuffle([a, ...ds].map(x => ({ t: x.en, ok: x === a }))) };
        return { a, q: `🇬🇧 « <b>${_pcEsc(a.en)}</b> » correspond à quel compte ?`, opts: _pcShuffle([a, ...ds].map(x => ({ t: x.num + ' ' + x.fr, ok: x === a }))) };
    }
    if (type === 'dc') {
        if (!(k.plus === 'D' || k.plus === 'C') || a.kind === 'prive') return null;
        return { a, q: `Le compte <b>${a.num} ${_pcEsc(a.fr)}</b> augmente…`, opts: [{ t: 'au débit', ok: k.plus === 'D' }, { t: 'au crédit', ok: k.plus === 'C' }] };
    }
    if (type === 'nature') {
        const kinds = ['actif', 'actif_corr', 'passif', 'cp', 'produit', 'produit_neg', 'charge', 'charge_neg'];
        if (!kinds.includes(a.kind)) return null;
        const others = _pcShuffle(kinds.filter(x => x !== a.kind)).slice(0, 3);
        return { a, q: `De quelle nature est le compte <b>${a.num} ${_pcEsc(a.fr)}</b> ?`, opts: _pcShuffle([a.kind, ...others].map(x => ({ t: PC.data.kinds[x].fr, ok: x === a.kind }))) };
    }
    if (type === 'poste') {
        const line = PC.lineOf[a.line];
        if (!line) return null;
        const sib = PC.data.lines[line.stmt].filter(l => !l.total && l.lvl !== 1 && l.id !== line.id);
        const ds = _pcShuffle(sib).slice(0, 3);
        return { a, q: `Dans quel poste ${line.stmt === 'resultat' ? 'du compte de résultat' : 'du bilan'} figure le compte <b>${a.num} ${_pcEsc(a.fr)}</b> ?`, opts: _pcShuffle([line, ...ds].map(l => ({ t: l.label, ok: l === line }))) };
    }
    if (type === 'op') {
        const withOps = pool.filter(x => (x.ops || []).length);
        if (!withOps.length) return null;
        const b = withOps[Math.floor(Math.random() * withOps.length)];
        const o = b.ops[Math.floor(Math.random() * b.ops.length)];
        const side = Math.random() < 0.5 ? 'd' : 'c';
        const good = o[side][Math.floor(Math.random() * o[side].length)];
        const ga = PC.byNum[good];
        const inEntry = new Set(o.d.concat(o.c));
        const other = o[side === 'd' ? 'c' : 'd'].filter(x => !o[side].includes(x));
        const ds = [];
        if (other.length) ds.push(PC.byNum[other[0]]);
        _pcPick(all, 3, [...inEntry], x => x.cls === ga.cls || x.cls === (PC.byNum[other[0]] || {}).cls).forEach(x => { if (ds.length < 3) ds.push(x); });
        return { a: ga, op: o, q: `🧾 <b>${_pcEsc(o.t)}</b><br>Quel compte est <b>${side === 'd' ? 'débité' : 'crédité'}</b> ?`, opts: _pcShuffle([ga, ...ds].map(x => ({ t: x.num + ' ' + x.fr, ok: x === ga }))) };
    }
    return null;
}
function pcQuizStart() {
    const pool = _pcPool();
    const types = ['name', 'num', 'en', 'dc', 'nature', 'poste', 'op', 'op', 'dc', 'en'];
    const qs = [];
    let guard = 0;
    while (qs.length < 10 && guard++ < 200) {
        const t = types[qs.length % types.length];
        const q = _pcMakeQuestion(Math.random() < 0.8 ? t : types[Math.floor(Math.random() * types.length)], pool);
        if (!q || q.opts.length < 2 || new Set(q.opts.map(o => o.t)).size !== q.opts.length) continue;
        if (qs.some(x => x.q === q.q)) continue;
        qs.push(q);
    }
    PC.quiz = { qs: _pcShuffle(qs), i: 0, score: 0, answered: false, missed: [] };
    _pcQuizRender();
}
function _pcQuizBest() { try { return JSON.parse(localStorage.getItem('swisscpa_pc_quiz') || '{}') || {}; } catch (e) { return {}; } }
function _pcQuizRender() {
    const body = document.getElementById('pcBody');
    if (!body) return;
    const z = PC.quiz;
    if (!z) { pcQuizStart(); return; }
    const scope = PC.cls && PC.cls < 9 ? `Classe ${PC.cls} · ${_pcEsc(PC_CLASS_SHORT[PC.cls])}` : 'Toutes les classes';
    if (z.i >= z.qs.length) {
        const best = _pcQuizBest();
        const pct = z.score / z.qs.length;
        const msg = pct === 1 ? '🏆 Sans faute ! Tu connais ton plan comptable sur le bout des doigts.' : pct >= 0.7 ? '👏 Très bien ! Encore un tour pour viser le 10/10 ?' : pct >= 0.4 ? '💪 Pas mal — revois les comptes ratés ci-dessous.' : '📚 Commence par parcourir le bilan et le compte de résultat, puis réessaie.';
        body.innerHTML = `<div class="pc-quiz pc-quiz-end">
            <div class="pc-qz-score">${z.score}<span>/${z.qs.length}</span></div>
            <p class="pc-qz-msg">${msg}</p>
            <p class="pc-qz-best">Meilleur score : <b>${best.best || z.score}/10</b> · ${best.played || 1} série${(best.played || 1) > 1 ? 's' : ''} jouée${(best.played || 1) > 1 ? 's' : ''}</p>
            ${z.missed.length ? `<div class="pc-qz-missed"><h3>À revoir</h3><div class="pc-rel">${[...new Set(z.missed)].map(x => { const r = PC.byNum[x]; return r ? `<button class="pc-relb" style="--c:${_pcColor(r)}" onclick="pcOpen('${x}')"><b>${x}</b> ${_pcEsc(r.fr)}</button>` : ''; }).join('')}</div></div>` : ''}
            <div class="pc-qz-actions"><button class="pc-btn pc-btn-p" onclick="pcQuizStart()">🔁 Nouvelle série</button><button class="pc-btn" onclick="pcSetView('bilan')">📊 Revoir le bilan</button></div>
        </div>`;
        return;
    }
    const q = z.qs[z.i];
    body.innerHTML = `<div class="pc-quiz">
        <div class="pc-qz-top"><span>🎯 Question ${z.i + 1} / ${z.qs.length}</span><span class="pc-qz-scope">${scope}</span><span>✅ ${z.score}</span></div>
        <div class="pc-qz-bar"><i style="width:${z.i / z.qs.length * 100}%"></i></div>
        <div class="pc-qz-q">${q.q}</div>
        <div class="pc-qz-opts${q.opts.length === 2 ? ' two' : ''}">${q.opts.map((o, j) => `<button class="pc-qz-o" id="pcQo${j}" onclick="pcQuizAnswer(${j})">${_pcEsc(o.t)}</button>`).join('')}</div>
        <div id="pcQzFb" class="pc-qz-fb"></div>
    </div>`;
}
function pcQuizAnswer(j) {
    const z = PC.quiz;
    if (!z || z.answered) return;
    const q = z.qs[z.i];
    const ok = q.opts[j].ok;
    z.answered = true;
    if (ok) z.score++; else z.missed.push(q.a.num);
    try { window.swisscpaDaily && window.swisscpaDaily.log('q'); } catch (e) {}
    q.opts.forEach((o, i) => {
        const b = document.getElementById('pcQo' + i);
        if (!b) return;
        b.disabled = true;
        if (o.ok) b.classList.add('ok'); else if (i === j) b.classList.add('ko');
    });
    const a = q.a, k = _pcKind(a);
    const line = a.line ? PC.lineOf[a.line] : null;
    const entry = q.op ? `<div class="pc-qz-je">${q.op.d.map(x => `<span class="d">Débit ${x} ${_pcEsc((PC.byNum[x] || {}).fr || '')}</span>`).join('')}${q.op.c.map(x => `<span class="c">Crédit ${x} ${_pcEsc((PC.byNum[x] || {}).fr || '')}</span>`).join('')}</div>` : '';
    document.getElementById('pcQzFb').innerHTML = `<div class="pc-qz-fbb ${ok ? 'ok' : 'ko'}">
        <div class="pc-qz-fbt">${ok ? '✅ Exact !' : '❌ Pas tout à fait.'}</div>
        ${entry}
        <div class="pc-qz-exp"><b>${a.num} ${_pcEsc(a.fr)}</b> · 🇬🇧 ${_pcEsc(a.en)}<br>${_pcEsc(k.fr)}${k.plus === 'D' || k.plus === 'C' ? ` — augmente au <b>${k.plus === 'D' ? 'débit' : 'crédit'}</b>` : ''}${line ? ` — poste « ${_pcEsc(line.label)} »` : ''}</div>
        <div class="pc-qz-actions"><button class="pc-btn" onclick="pcOpen('${a.num}')">📒 Voir la fiche</button><button class="pc-btn pc-btn-p" onclick="pcQuizNext()">${z.i + 1 < z.qs.length ? 'Question suivante →' : 'Voir mon score 🏁'}</button></div>
    </div>`;
    if (z.i + 1 >= z.qs.length) {
        try {
            const best = _pcQuizBest();
            best.best = Math.max(best.best || 0, z.score);
            best.played = (best.played || 0) + 1;
            localStorage.setItem('swisscpa_pc_quiz', JSON.stringify(best));
        } catch (e) {}
    }
}
function pcQuizNext() { const z = PC.quiz; if (!z) return; z.i++; z.answered = false; _pcQuizRender(); }

// ── Styles ──────────────────────────────────────────────────────────
function _pcInjectStyles() {
    if (document.getElementById('pcStyles')) return;
    const s = document.createElement('style');
    s.id = 'pcStyles';
    s.textContent = `
.pc { --pc-bg:#0f172a; --pc-card:#1e293b; --pc-card2:#162033; --pc-bd:#334155; --pc-tx:#e2e8f0; --pc-mut:#94a3b8; --pc-soft:#cbd5e1;
  --pc-d:#38bdf8; --pc-c:#f472b6; max-width:1240px; margin:0 auto; padding:4px 2px 60px; color:var(--pc-tx); }
body.light-mode .pc { --pc-bg:#f8fafc; --pc-card:#ffffff; --pc-card2:#f8fafc; --pc-bd:#e2e8f0; --pc-tx:#0f172a; --pc-mut:#64748b; --pc-soft:#334155; --pc-d:#0284c7; --pc-c:#db2777; }
.pc-loading,.pc-empty { padding:50px 10px; text-align:center; color:var(--pc-mut); }
.pc-hero { position:relative; overflow:hidden; border-radius:22px; padding:26px 26px 20px; margin:6px 0 14px;
  background:radial-gradient(1200px 300px at 0% 0%, rgba(220,38,38,.28), transparent 60%), radial-gradient(700px 260px at 100% 100%, rgba(59,130,246,.22), transparent 60%), var(--pc-card);
  border:1px solid var(--pc-bd); }
.pc-hero::after { content:'+'; position:absolute; right:22px; top:6px; font-size:120px; font-weight:900; color:rgba(220,38,38,.13); line-height:1; pointer-events:none; }
.pc-kicker { font-size:12px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#f87171; margin-bottom:4px; }
body.light-mode .pc-kicker { color:#dc2626; }
.pc-title { font-size:30px; font-weight:850; letter-spacing:-.02em; margin:0 0 6px; color:var(--pc-tx); }
.pc-sub { margin:0 0 16px; color:var(--pc-soft); font-size:14.5px; line-height:1.55; max-width:820px; }
.pc-classes { display:grid; grid-template-columns:repeat(9,1fr); gap:6px; position:relative; z-index:1; }
.pc-clchip { display:flex; flex-direction:column; align-items:flex-start; gap:2px; padding:8px 9px; border-radius:12px; cursor:pointer; text-align:left;
  background:color-mix(in srgb, var(--c) 13%, transparent); border:1px solid color-mix(in srgb, var(--c) 35%, transparent); color:var(--pc-tx); transition:transform .12s, background .12s; }
.pc-clchip b { font-size:18px; color:var(--c); line-height:1; }
.pc-clchip span { font-size:11px; line-height:1.25; color:var(--pc-soft); }
.pc-clchip:hover { transform:translateY(-2px); }
.pc-clchip.on { background:var(--c); border-color:var(--c); }
.pc-clchip.on b, .pc-clchip.on span { color:#fff; }
.pc-bar { position:sticky; top:var(--pc-sticky, 0px); z-index:5; display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between;
  padding:8px; margin-bottom:14px; border-radius:16px; background:color-mix(in srgb, var(--pc-card) 92%, transparent); backdrop-filter:blur(8px); border:1px solid var(--pc-bd); }
.pc-views { display:flex; gap:4px; flex-wrap:wrap; }
.pc-view { border:0; background:transparent; color:var(--pc-soft); padding:9px 14px; border-radius:11px; font-weight:650; font-size:14px; cursor:pointer; }
.pc-view:hover { background:color-mix(in srgb, var(--pc-tx) 7%, transparent); }
.pc-view.on { background:#dc2626; color:#fff; box-shadow:0 4px 14px rgba(220,38,38,.3); }
.pc-tools { display:flex; gap:6px; align-items:center; flex:1; justify-content:flex-end; min-width:280px; }
.pc-search { flex:1; display:flex; align-items:center; gap:6px; background:var(--pc-bg); border:1px solid var(--pc-bd); border-radius:11px; padding:0 10px; max-width:460px; }
.pc-search input, body.light-mode .pc-search input { flex:1; border:0 !important; outline:0; background:transparent !important; box-shadow:none !important; color:var(--pc-tx); padding:9px 0; font-size:14px; min-width:0; border-radius:0; }
.pc-search:focus-within { border-color:#dc2626; box-shadow:0 0 0 3px rgba(220,38,38,.15); }
.pc-tog { border:1px solid var(--pc-bd); background:var(--pc-bg); color:var(--pc-soft); padding:8px 11px; border-radius:11px; font-size:13px; font-weight:600; cursor:pointer; white-space:nowrap; }
.pc-tog.on { background:color-mix(in srgb, #10b981 18%, transparent); border-color:#10b981; color:var(--pc-tx); }
.pc-legend { display:flex; flex-wrap:wrap; gap:8px 18px; align-items:center; font-size:13px; color:var(--pc-soft); padding:10px 14px; margin-bottom:14px; border-radius:14px; background:var(--pc-card2); border:1px dashed var(--pc-bd); }
.pc-legend-tip { margin-left:auto; color:var(--pc-mut); }
.pc-dc { display:inline-flex; align-items:center; justify-content:center; min-width:30px; height:22px; padding:0 6px; border-radius:7px; font-size:11.5px; font-weight:800; font-style:normal; }
.pc-dc i { font-style:normal; font-size:10px; margin-left:1px; }
.dc-D { color:var(--pc-d); background:color-mix(in srgb, var(--pc-d) 14%, transparent); }
.dc-C { color:var(--pc-c); background:color-mix(in srgb, var(--pc-c) 14%, transparent); }
.pc-minus { display:inline-flex; align-items:center; justify-content:center; width:16px; height:16px; border-radius:50%; background:#ef4444; color:#fff; font-size:12px; font-weight:900; margin-right:5px; vertical-align:1px; }
.pc-bilan { display:grid; grid-template-columns:1fr 1fr; gap:14px; align-items:start; }
.pc-side { border-radius:18px; background:var(--pc-card); border:1px solid var(--pc-bd); padding:14px; }
.pc-side-a { border-top:4px solid #3b82f6; }
.pc-side-p { border-top:4px solid #8b5cf6; }
.pc-side-h { display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 10px; margin-bottom:10px; }
.pc-side-h h2 { margin:0; font-size:22px; font-weight:850; }
.pc-side-a .pc-side-h h2 { color:#60a5fa; } .pc-side-p .pc-side-h h2 { color:#a78bfa; }
body.light-mode .pc-side-a .pc-side-h h2 { color:#1d4ed8; } body.light-mode .pc-side-p .pc-side-h h2 { color:#6d28d9; }
.pc-side-en { font-size:13px; color:var(--pc-mut); font-style:italic; }
.pc-side-h p { flex-basis:100%; margin:2px 0 0; font-size:13px; color:var(--pc-mut); }
.pc-l1 { margin-top:12px; }
.pc-l1-h { display:flex; align-items:center; gap:8px; padding:8px 10px; border-radius:10px; font-weight:800; font-size:14.5px; text-transform:uppercase; letter-spacing:.03em;
  background:color-mix(in srgb, var(--pc-tx) 6%, transparent); }
.pc-l1-h > span:first-child { flex:1; }
.pc-l1-h small, .pc-line-l small, .pc-crt-l small { display:block; text-transform:none; letter-spacing:0; font-weight:500; font-style:italic; font-size:11.5px; color:var(--pc-mut); }
.pc-art { font-size:10.5px; font-weight:700; color:var(--pc-mut); background:color-mix(in srgb, var(--pc-tx) 7%, transparent); padding:2px 7px; border-radius:20px; white-space:nowrap; text-transform:none; letter-spacing:0; }
.pc-line { margin:8px 0 4px 6px; padding-left:10px; border-left:2px solid var(--pc-bd); }
.pc-line-h { display:flex; align-items:center; gap:8px; margin-bottom:5px; }
.pc-line-l { flex:1; font-weight:700; font-size:13.5px; color:var(--pc-soft); }
.pc-line-t { font-variant-numeric:tabular-nums; font-weight:800; font-size:13.5px; }
.pc-line-t.neg, .pc-crt-v b.neg, .pc-amt.neg { color:#f87171; }
body.light-mode .pc-line-t.neg, body.light-mode .pc-crt-v b.neg, body.light-mode .pc-amt.neg { color:#dc2626; }
.pc-accs { display:flex; flex-direction:column; gap:3px; }
.pc-row { display:flex; align-items:center; gap:10px; width:100%; text-align:left; padding:7px 9px; border-radius:10px; cursor:pointer; color:var(--pc-tx);
  background:var(--pc-card2); border:1px solid transparent; transition:border-color .12s, transform .12s, background .12s; }
.pc-row:hover { border-color:color-mix(in srgb, var(--c) 60%, transparent); background:color-mix(in srgb, var(--c) 8%, var(--pc-card2)); transform:translateX(2px); }
.pc-row.sel { border-color:var(--c); background:color-mix(in srgb, var(--c) 14%, var(--pc-card2)); }
.pc-num { flex:none; min-width:46px; text-align:center; font-variant-numeric:tabular-nums; font-weight:800; font-size:13px; color:#fff; background:var(--c); border-radius:7px; padding:3px 0; }
.pc-row.is-neg .pc-num { background:transparent; color:var(--c); box-shadow:inset 0 0 0 2px var(--c); }
.pc-nm { flex:1; min-width:0; display:flex; flex-direction:column; }
.pc-fr { font-size:13.5px; line-height:1.3; }
.pc-row.is-neg .pc-fr { font-style:italic; color:var(--pc-soft); }
.pc-en { font-size:11.5px; color:var(--pc-mut); font-style:italic; line-height:1.3; }
.pc-amt { flex:none; font-variant-numeric:tabular-nums; font-weight:700; font-size:13px; }
.pc-amt-0 { color:var(--pc-mut); font-weight:400; }
.pc-side-total { display:flex; justify-content:space-between; margin-top:14px; padding:12px 14px; border-radius:12px; font-weight:850; font-size:16px; text-transform:uppercase;
  background:linear-gradient(90deg, color-mix(in srgb, #dc2626 18%, transparent), transparent); border:1px solid color-mix(in srgb, #dc2626 35%, transparent); }
.pc-side-total b { font-variant-numeric:tabular-nums; }
.pc-foot { margin:18px 4px 0; font-size:12.5px; color:var(--pc-mut); line-height:1.5; }
.pc-demo { border-radius:18px; background:var(--pc-card); border:1px solid var(--pc-bd); padding:14px; margin-bottom:14px; }
.pc-demo-h { font-size:13.5px; color:var(--pc-mut); margin-bottom:10px; }
.pc-demo-h b { color:var(--pc-tx); font-size:15px; margin-right:6px; }
.pc-struct { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.pc-struct-col { display:flex; flex-direction:column; height:170px; gap:3px; }
.pc-struct-t { font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:.06em; color:var(--pc-mut); }
.pc-sb { min-height:26px; border-radius:9px; padding:5px 10px; display:flex; justify-content:space-between; align-items:center; color:#fff; font-size:12.5px; background:var(--c); }
.pc-ratios { display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-top:12px; }
.pc-ratio { display:flex; flex-direction:column; padding:10px 12px; border-radius:12px; background:var(--pc-card2); border:1px solid var(--pc-bd); }
.pc-ratio b { font-size:22px; font-weight:850; color:#10b981; font-variant-numeric:tabular-nums; }
.pc-ratio span { font-size:13px; font-weight:700; }
.pc-ratio em { font-size:11.5px; color:var(--pc-mut); font-style:normal; margin-top:2px; }
.pc-balance { margin-top:10px; text-align:center; font-weight:750; font-size:14px; padding:8px; border-radius:10px; }
.pc-balance.ok { color:#10b981; background:color-mix(in srgb, #10b981 12%, transparent); }
.pc-balance.ko { color:#ef4444; background:color-mix(in srgb, #ef4444 12%, transparent); }
/* Compte de résultat */
.pc-cr { display:flex; flex-direction:column; gap:8px; max-width:980px; margin:0 auto; }
.pc-crl { border-radius:16px; background:var(--pc-card); border:1px solid var(--pc-bd); padding:10px 12px; }
.pc-crl-dim { opacity:.45; }
.pc-crl-h { display:flex; align-items:center; gap:10px; margin-bottom:8px; }
.pc-crl-dim .pc-crl-h { margin:0; }
.pc-sign { flex:none; width:26px; height:26px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; font-weight:900; font-size:16px; }
.pc-sign.p { background:color-mix(in srgb, #10b981 18%, transparent); color:#10b981; }
.pc-sign.m { background:color-mix(in srgb, #ef4444 16%, transparent); color:#ef4444; }
.pc-accs-cr { display:grid; grid-template-columns:repeat(auto-fill, minmax(290px, 1fr)); gap:4px; }
.pc-crt { display:flex; align-items:center; gap:12px; padding:12px 16px; border-radius:14px; color:var(--pc-tx);
  background:linear-gradient(90deg, color-mix(in srgb, #dc2626 16%, var(--pc-card)), var(--pc-card)); border:1px solid color-mix(in srgb, #dc2626 35%, var(--pc-bd)); }
.pc-crt-l { flex:1; display:flex; flex-direction:column; }
.pc-crt-l b { font-size:15px; }
.pc-crt-l em { font-size:12px; color:var(--pc-mut); font-style:normal; margin-top:2px; }
.pc-crt-v { text-align:right; display:flex; flex-direction:column; }
.pc-crt-v b { font-size:18px; font-variant-numeric:tabular-nums; }
.pc-crt-v span { font-size:11.5px; color:var(--pc-mut); }
.pc-crt.net { background:linear-gradient(90deg, #dc2626, #b91c1c); border-color:#dc2626; color:#fff; }
.pc-crt.net .pc-crt-l small, .pc-crt.net .pc-crt-l em, .pc-crt.net .pc-crt-v span { color:rgba(255,255,255,.85); }
.pc-crt.net .pc-crt-v b.neg { color:#fff; }
/* Liste */
.pc-count { font-size:13.5px; color:var(--pc-mut); margin:0 4px 12px; }
.pc-count b { color:var(--pc-tx); }
.pc-cls { margin-bottom:16px; border-radius:18px; background:var(--pc-card); border:1px solid var(--pc-bd); padding:12px 14px; border-top:4px solid var(--c); }
.pc-cls-h { display:flex; align-items:center; gap:10px; font-size:17px; font-weight:800; }
.pc-cls-h b { width:34px; height:34px; border-radius:10px; display:inline-flex; align-items:center; justify-content:center; background:var(--c); color:#fff; font-size:18px; }
.pc-cls-i { font-size:13px; color:var(--pc-mut); line-height:1.5; margin:8px 0 2px; }
.pc-grp { margin-top:12px; }
.pc-grp-h { font-size:12.5px; font-weight:750; color:var(--pc-soft); margin-bottom:5px; display:flex; gap:8px; align-items:center; }
.pc-grp-c { font-variant-numeric:tabular-nums; color:var(--c); font-weight:850; }
.pc-accs-list { display:grid; grid-template-columns:repeat(auto-fill, minmax(360px, 1fr)); gap:4px; }
.pc-kind { flex:none; font-size:10.5px; font-weight:700; padding:2px 8px; border-radius:20px; white-space:nowrap; background:color-mix(in srgb, var(--pc-tx) 8%, transparent); color:var(--pc-soft); }
.pc-kind.k-actif { background:rgba(59,130,246,.16); color:#60a5fa; }
.pc-kind.k-actif_corr, .pc-kind.k-cp_neg, .pc-kind.k-produit_neg, .pc-kind.k-charge_neg { background:rgba(239,68,68,.14); color:#f87171; }
.pc-kind.k-passif { background:rgba(168,85,247,.16); color:#c084fc; }
.pc-kind.k-cp, .pc-kind.k-prive { background:rgba(16,185,129,.16); color:#34d399; }
.pc-kind.k-produit { background:rgba(16,185,129,.16); color:#34d399; }
.pc-kind.k-charge { background:rgba(249,115,22,.16); color:#fb923c; }
.pc-kind.k-variation, .pc-kind.k-cloture { background:rgba(168,85,247,.14); color:#c084fc; }
body.light-mode .pc-kind.k-actif { color:#1d4ed8; } body.light-mode .pc-kind.k-passif, body.light-mode .pc-kind.k-variation, body.light-mode .pc-kind.k-cloture { color:#7e22ce; }
body.light-mode .pc-kind.k-cp, body.light-mode .pc-kind.k-prive, body.light-mode .pc-kind.k-produit { color:#047857; } body.light-mode .pc-kind.k-charge { color:#c2410c; }
body.light-mode .pc-kind.k-actif_corr, body.light-mode .pc-kind.k-cp_neg, body.light-mode .pc-kind.k-produit_neg, body.light-mode .pc-kind.k-charge_neg { color:#b91c1c; }
/* Fiche */
.pc-backdrop { position:fixed; inset:0; background:rgba(2,6,23,.5); opacity:0; pointer-events:none; transition:opacity .2s; z-index:1200; }
.pc-backdrop.open { opacity:1; pointer-events:auto; }
.pc-drawer { position:fixed; top:0; right:0; bottom:0; width:min(560px, 100vw); background:var(--pc-bg); border-left:1px solid var(--pc-bd); z-index:1201; overflow-y:auto;
  transform:translateX(105%); transition:transform .25s cubic-bezier(.2,.8,.2,1); box-shadow:-20px 0 60px rgba(0,0,0,.35); outline:none; }
.pc-drawer.open { transform:none; }
.pc-dr-top { padding:14px 20px 16px; background:linear-gradient(160deg, color-mix(in srgb, var(--c) 32%, var(--pc-card)), var(--pc-card)); border-bottom:1px solid var(--pc-bd); }
.pc-dr-nav { display:flex; gap:6px; align-items:center; margin-bottom:6px; }
.pc-dr-btn { border:1px solid var(--pc-bd); background:color-mix(in srgb, var(--pc-bg) 60%, transparent); color:var(--pc-soft); border-radius:9px; padding:5px 10px; font-size:12.5px; font-weight:700; cursor:pointer; font-variant-numeric:tabular-nums; }
.pc-dr-btn:disabled { opacity:.35; cursor:default; }
.pc-dr-x { margin-left:auto; border:0; background:color-mix(in srgb, var(--pc-tx) 10%, transparent); color:var(--pc-tx); width:34px; height:34px; border-radius:50%; font-size:16px; cursor:pointer; }
.pc-dr-num { font-size:44px; font-weight:900; letter-spacing:.02em; color:var(--c); line-height:1; font-variant-numeric:tabular-nums; }
.pc-dr-fr { margin:6px 0 4px; font-size:21px; font-weight:800; line-height:1.25; color:var(--pc-tx); }
.pc-dr-en { display:flex; align-items:center; gap:6px; font-size:15px; font-style:italic; color:var(--pc-soft); }
.pc-say { border:0; background:color-mix(in srgb, var(--pc-tx) 10%, transparent); border-radius:50%; width:30px; height:30px; cursor:pointer; font-size:14px; }
.pc-dr-chips { display:flex; flex-wrap:wrap; gap:6px; margin-top:10px; }
.pc-chip { font-size:11.5px; font-weight:650; padding:3px 9px; border-radius:20px; background:color-mix(in srgb, var(--pc-tx) 9%, transparent); color:var(--pc-soft); }
.pc-dr-chips .pc-kind { font-size:11.5px; padding:3px 9px; }
.pc-dr-body { padding:16px 20px 40px; display:flex; flex-direction:column; gap:14px; }
.pc-t { border-radius:14px; overflow:hidden; border:1px solid var(--pc-bd); background:var(--pc-card); }
.pc-t-h { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; padding:8px 12px; border-bottom:3px solid var(--c); font-weight:800; font-size:13px; }
.pc-t-h span:last-child { text-align:right; }
.pc-t-h small { font-weight:500; color:var(--pc-mut); font-size:10.5px; }
.pc-t-h b { padding:0 12px; color:var(--c); }
.pc-t-b { display:grid; grid-template-columns:1fr 1fr; }
.pc-t-s { padding:14px 12px; text-align:center; font-size:14px; color:var(--pc-soft); line-height:1.4; }
.pc-t-s + .pc-t-s { border-left:3px solid var(--c); }
.pc-t-s.plus { background:color-mix(in srgb, #10b981 12%, transparent); color:var(--pc-tx); font-weight:700; }
.pc-t-plus { color:#10b981; font-weight:900; font-size:18px; } .pc-t-min { color:#ef4444; font-weight:900; font-size:18px; }
.pc-t-s small { color:var(--pc-mut); font-weight:500; }
.pc-t-f { padding:8px 12px; font-size:12.5px; color:var(--pc-mut); border-top:1px dashed var(--pc-bd); text-align:center; }
.pc-t-f b { color:var(--pc-tx); }
.pc-dr-sec h3 { margin:0 0 8px; font-size:15px; font-weight:800; }
.pc-dr-sec p { margin:0; font-size:14px; line-height:1.6; color:var(--pc-soft); }
.pc-dr-sec-h { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px; }
.pc-dr-sec-h h3 { margin:0; }
.pc-where { margin-top:10px; padding:10px 12px; border-radius:12px; background:var(--pc-card); border:1px solid var(--pc-bd); cursor:pointer; display:flex; flex-direction:column; gap:1px; }
.pc-where:hover { border-color:#dc2626; }
.pc-where span { font-size:11.5px; font-weight:700; color:var(--pc-mut); text-transform:uppercase; letter-spacing:.04em; }
.pc-where b { font-size:14px; } .pc-where small { font-style:italic; color:var(--pc-mut); font-size:12px; } .pc-where em { font-style:normal; font-size:11.5px; color:var(--pc-mut); }
.pc-dr-demo { margin-top:8px; font-size:13.5px; color:var(--pc-soft); }
.pc-tip { padding:12px 14px; border-radius:12px; font-size:13.5px; line-height:1.55; background:var(--cl-tip-bg, rgba(132,204,22,.12)); border:1px solid var(--cl-tip-bd, rgba(132,204,22,.3)); color:var(--pc-tx); }
.pc-defi { border:1px solid var(--pc-bd); background:var(--pc-card); color:var(--pc-soft); border-radius:20px; padding:4px 11px; font-size:12px; font-weight:700; cursor:pointer; }
.pc-defi.on { background:#f59e0b; border-color:#f59e0b; color:#111827; }
.pc-ops { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:10px; }
.pc-op { border-radius:12px; background:var(--pc-card); border:1px solid var(--pc-bd); padding:10px 12px; }
.pc-op-t { display:flex; gap:8px; font-size:13.5px; font-weight:650; line-height:1.45; margin-bottom:8px; }
.pc-op-n { flex:none; width:22px; height:22px; border-radius:50%; background:color-mix(in srgb, var(--pc-tx) 10%, transparent); display:inline-flex; align-items:center; justify-content:center; font-size:11.5px; font-weight:800; }
.pc-je { display:flex; flex-direction:column; gap:3px; font-size:13px; }
.pc-je-r { display:flex; align-items:center; gap:8px; }
.pc-je-r.c { padding-left:26px; }
.pc-je-s { flex:none; width:52px; font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:.04em; }
.pc-je-r.d .pc-je-s { color:var(--pc-d); } .pc-je-r.c .pc-je-s { color:var(--pc-c); }
.pc-je-acc { flex:1; min-width:0; text-align:left; border:1px solid var(--pc-bd); background:var(--pc-card2); color:var(--pc-tx); border-radius:8px; padding:4px 8px; cursor:pointer; font-size:12.5px; line-height:1.3; }
.pc-je-acc b { color:var(--c); font-variant-numeric:tabular-nums; margin-right:3px; }
.pc-je-acc small { display:block; font-style:italic; color:var(--pc-mut); font-size:11px; }
.pc-je-acc.cur { border-color:var(--c); background:color-mix(in srgb, var(--c) 14%, var(--pc-card2)); font-weight:700; }
.pc-je-acc:hover { border-color:var(--c); }
.pc-je-hide { position:relative; }
.pc-je-hide .pc-je { filter:blur(6px); user-select:none; pointer-events:none; }
.pc-je-hide.shown .pc-je { filter:none; pointer-events:auto; user-select:auto; }
.pc-je-btn { position:absolute; inset:0; margin:auto; width:max-content; height:max-content; border:0; border-radius:20px; padding:8px 14px; font-weight:750; font-size:13px; cursor:pointer; background:#f59e0b; color:#111827; box-shadow:0 6px 18px rgba(0,0,0,.25); }
.pc-je-hide.shown .pc-je-btn { display:none; }
.pc-rel { display:flex; flex-wrap:wrap; gap:6px; }
.pc-relb { border:1px solid color-mix(in srgb, var(--c) 45%, transparent); background:color-mix(in srgb, var(--c) 10%, transparent); color:var(--pc-tx); border-radius:20px; padding:5px 11px; font-size:12.5px; cursor:pointer; }
.pc-relb b { color:var(--c); font-variant-numeric:tabular-nums; }
/* Quiz */
.pc-quiz { max-width:760px; margin:0 auto; border-radius:20px; background:var(--pc-card); border:1px solid var(--pc-bd); padding:20px 22px 22px; }
.pc-qz-top { display:flex; justify-content:space-between; gap:10px; font-size:13px; font-weight:700; color:var(--pc-mut); }
.pc-qz-scope { font-weight:600; }
.pc-qz-bar { height:6px; border-radius:6px; background:color-mix(in srgb, var(--pc-tx) 10%, transparent); margin:10px 0 18px; overflow:hidden; }
.pc-qz-bar i { display:block; height:100%; background:linear-gradient(90deg, #dc2626, #f97316); border-radius:6px; transition:width .3s; }
.pc-qz-q { font-size:19px; font-weight:650; line-height:1.5; margin-bottom:16px; }
.pc-qnum { font-size:24px; color:#f87171; font-variant-numeric:tabular-nums; }
body.light-mode .pc-qnum { color:#dc2626; }
.pc-qz-opts { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.pc-qz-o { text-align:left; border:2px solid var(--pc-bd); background:var(--pc-card2); color:var(--pc-tx); border-radius:14px; padding:12px 14px; font-size:14.5px; cursor:pointer; line-height:1.35; transition:border-color .12s, transform .12s; }
.pc-qz-o:hover:not(:disabled) { border-color:#dc2626; transform:translateY(-1px); }
.pc-qz-o.ok { border-color:#10b981; background:color-mix(in srgb, #10b981 16%, var(--pc-card2)); }
.pc-qz-o.ko { border-color:#ef4444; background:color-mix(in srgb, #ef4444 14%, var(--pc-card2)); }
.pc-qz-o:disabled { cursor:default; }
.pc-qz-opts.two .pc-qz-o { text-align:center; font-weight:750; font-size:16px; padding:16px; }
.pc-qz-fb { margin-top:14px; }
.pc-qz-fbb { border-radius:14px; padding:12px 14px; border:1px solid var(--pc-bd); }
.pc-qz-fbb.ok { background:color-mix(in srgb, #10b981 10%, transparent); border-color:color-mix(in srgb, #10b981 40%, transparent); }
.pc-qz-fbb.ko { background:color-mix(in srgb, #ef4444 9%, transparent); border-color:color-mix(in srgb, #ef4444 40%, transparent); }
.pc-qz-fbt { font-weight:800; font-size:15px; margin-bottom:6px; }
.pc-qz-je { display:flex; flex-direction:column; gap:2px; font-size:13px; margin-bottom:6px; font-variant-numeric:tabular-nums; }
.pc-qz-je .d { color:var(--pc-d); font-weight:700; } .pc-qz-je .c { color:var(--pc-c); font-weight:700; padding-left:22px; }
.pc-qz-exp { font-size:13.5px; color:var(--pc-soft); line-height:1.55; }
.pc-qz-actions { display:flex; flex-wrap:wrap; gap:8px; justify-content:flex-end; margin-top:12px; }
.pc-btn { border:1px solid var(--pc-bd); background:var(--pc-card2); color:var(--pc-tx); border-radius:11px; padding:9px 14px; font-weight:700; font-size:13.5px; cursor:pointer; }
.pc-btn-p { background:#dc2626; border-color:#dc2626; color:#fff; }
.pc-quiz-end { text-align:center; }
.pc-qz-score { font-size:64px; font-weight:900; line-height:1; color:#f87171; }
body.light-mode .pc-qz-score { color:#dc2626; }
.pc-qz-score span { font-size:28px; color:var(--pc-mut); }
.pc-qz-msg { font-size:16px; font-weight:650; margin:10px 0 4px; }
.pc-qz-best { color:var(--pc-mut); font-size:13px; margin:0 0 14px; }
.pc-qz-missed { text-align:left; margin:10px 0; }
.pc-qz-missed h3 { font-size:14px; margin:0 0 8px; }
.pc-quiz-end .pc-qz-actions { justify-content:center; }
@media (max-width: 1000px) {
  .pc-classes { grid-template-columns:repeat(5, 1fr); }
  .pc-ratios { grid-template-columns:1fr 1fr; }
}
@media (max-width: 820px) {
  .pc-bilan { grid-template-columns:1fr; }
  .pc-tools { min-width:0; flex-basis:100%; flex-wrap:wrap; }
  .pc-search { max-width:none; flex-basis:100%; }
  .pc-accs-list { grid-template-columns:1fr; }
}
@media (max-width: 600px) {
  .pc { padding:0 0 60px; }
  .pc-hero { padding:18px 14px 14px; border-radius:18px; }
  .pc-hero::after { font-size:80px; }
  .pc-title { font-size:24px; }
  .pc-sub { font-size:13.5px; }
  .pc-kicker { font-size:10.5px; }
  .pc-hero::after { display:none; }
  .pc-classes { grid-template-columns:repeat(3, 1fr); gap:5px; }
  .pc-clchip { flex-direction:row; align-items:center; gap:6px; padding:6px 7px; min-width:0; }
  .pc-clchip b { font-size:15px; }
  .pc-clchip span { font-size:10.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; min-width:0; }
  .pc-bar { position:static; padding:6px; }
  .pc-views { display:grid; grid-template-columns:1fr 1fr; width:100%; }
  .pc-view { padding:9px 6px; font-size:13px; }
  .pc-tog { flex:1; }
  .pc-legend-tip { margin-left:0; }
  .pc-side { padding:10px; }
  .pc-line { margin-left:0; padding-left:7px; }
  .pc-row { gap:8px; padding:7px; }
  .pc-num { min-width:42px; font-size:12px; }
  .pc-accs-cr { grid-template-columns:1fr; }
  .pc-struct-col { height:150px; }
  .pc-sb { font-size:11px; padding:4px 7px; }
  .pc-ratios { grid-template-columns:1fr 1fr; }
  .pc-ratio b { font-size:18px; }
  .pc-crt { padding:10px 12px; }
  .pc-crt-v b { font-size:15px; }
  .pc-kind { display:none; }
  .pc-dr-chips .pc-kind { display:inline-block; }
  .pc-dr-top { padding:12px 14px 14px; }
  .pc-dr-body { padding:14px 14px 40px; }
  .pc-dr-num { font-size:36px; }
  .pc-dr-fr { font-size:18px; }
  .pc-quiz { padding:16px 14px; }
  .pc-qz-q { font-size:17px; }
  .pc-qz-opts { grid-template-columns:1fr; }
  .pc-qz-opts.two { grid-template-columns:1fr 1fr; }
  .pc-je-r.c { padding-left:12px; }
}
`;
    document.head.appendChild(s);
}
