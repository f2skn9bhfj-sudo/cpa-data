// ══════════════════════════════════════════════════════════════
// 📖 Cours NA-CH & MSA — vue « Cours » de la page normes (normes.js).
//   • MSA contrôle ordinaire 2024 : une leçon par chapitre / section,
//     rédigée pour l'app (data/normes_cours.json → msa).
//   • NA-CH : un cours par norme — cours ISA de data/audit.json
//     (annuaire_cours) + couche suisse (ajouts « -1 », MSA), ou cours
//     propre (data/normes_cours.json → nach) pour les normes suisses.
// Renvois [[msa:III.3.5]] / [[nach:isa320:A8]] → lecteur PDF (naOpenSec /
// naOpenPar). Progression : localStorage swisscpa_na_cours.
// ══════════════════════════════════════════════════════════════
const NAC = { data: null, loading: null, ann: null, annLoading: null, tab: 'msa', cur: null, sec: null, query: '', renderId: 0, returnTo: null, restore: null };

function _nacState() { try { const s = JSON.parse(localStorage.getItem('swisscpa_na_cours') || '{}') || {}; s.r = s.r || {}; return s; } catch (e) { return { r: {} }; } }
function _nacSave(s) { try { localStorage.setItem('swisscpa_na_cours', JSON.stringify(s)); } catch (e) {} }

async function _nacLoad() {
    if (NAC.data) return NAC.data;
    if (!NAC.loading) NAC.loading = (async () => {
        const r = await fetch('data/normes_cours.json' + (NA_VER ? '?v=' + NA_VER : ''));
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const d = await r.json();
        d.byId = {};
        d.bySection = Object.create(null);
        for (const l of d.msa) for (const key of l.secs) d.bySection[key] = l;
        d.msa.forEach((l, i) => { l.i = i; d.byId[l.id] = l; });
        Object.keys(d.nach || {}).forEach(k => { d.byId['nach-' + k] = d.nach[k]; });
        NAC.data = d;
        return d;
    })();
    try { return await NAC.loading; } catch (e) { NAC.loading = null; throw e; }
}
async function _nacAnn() {
    if (NAC.ann) return NAC.ann;
    if (!NAC.annLoading) NAC.annLoading = (async () => {
        let a = null;
        try { a = typeof api === 'function' ? await api('get_audit_data') : null; } catch (e) { a = null; }
        if (!a || !a.annuaire_cours) {
            const r = await fetch('data/audit.json' + (NA_VER ? '?v=' + NA_VER : ''));
            if (!r.ok) throw new Error('HTTP ' + r.status);
            a = await r.json();
        }
        if (!a?.annuaire_cours) throw new Error('Annuaire absent');
        NAC.ann = a.annuaire_cours;
        return NAC.ann;
    })();
    try { return await NAC.annLoading; } catch (e) { NAC.annLoading = null; throw e; }
}
function _nacAnnKey(n) { return !n ? null : n.id.startsWith('isqm') ? n.id.toUpperCase() : n.num || null; }

// ── Mise en forme ────────────────────────────────────────────────────
function _nacRef(raw, ctx) {
    const r = raw.split(':');
    const d = NA.data;
    if (r[0] === 'msa' && d.secBy[r[1]]) {
        const s = d.secBy[r[1]];
        return `<button class="nac-ref msa" onclick="${_naOn('naOpenSec', r[1])}" title="${_naEsc(s[2])}">📗 MSA ${_naEsc(r[1])}<small> · ${_naPageTxt('msa', s[3])}</small></button>`;
    }
    if (r[0] === 'nach' && d.byId[r[1]]) {
        const n = d.byId[r[1]];
        if (r[2] && n.pm[r[2]]) {
            const [p] = _naParLoc(n, r[2]);
            return `<button class="nac-ref" onclick="${_naOn('naOpenPar', n.id, r[2])}">📘 ${_naEsc(_naShort(n))} par. ${_naEsc(r[2])}<small> · p. ${p}</small></button>`;
        }
        return `<button class="nac-ref" onclick="${_naOn('naCoursOpen', 'nach-' + n.id)}">📘 ${_naEsc(_naShort(n))}</button>`;
    }
    return _naEsc(raw);
}
function _nacIn(s, ctx) {
    let h = _naEsc(s);
    h = h.replace(/\[\[([^\]]+)\]\]/g, (m, r) => '\u0001' + encodeURIComponent(r) + '\u0002');
    h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*(?!\s)([^*\n]+?)\*(?!\w)/g, '$1<em>$2</em>');
    if (ctx && ctx.norm) {
        const n = NA.data.byId[ctx.norm];
        h = h.replace(/§\s?([A-Z]?\d+[a-z]?)((?:-\d+)?(?:\([a-z]+\))*)(?:\s?–\s?[A-Z]?\d+[a-z]?(?:-\d+)?)?/g, (m, p1, p2) => {
            const sw = (p2.match(/^-\d+/) || [''])[0], id = n && n.pm[p1 + sw] ? p1 + sw : p1;
            return n && n.pm[id] ? `<button class="nac-par" onclick="${_naOn('naOpenPar', n.id, id)}" title="Ouvrir la NA-CH à ce paragraphe">${m}</button>` : m;
        });
    }
    return h.replace(/\u0001([^\u0002]+)\u0002/g, (m, r) => _nacRef(decodeURIComponent(r), ctx));
}
const NAC_CO = { '⚠️': 'warn', '💡': 'tip', '📌': 'key', '🧮': 'ex' };
function _nacMd(md, ctx) {
    const L = String(md || '').split('\n');
    let html = '', i = 0;
    const isTab = l => /^\s*\|/.test(l), isUl = l => /^\s*[-•]\s+/.test(l), isOl = l => /^\s*\d+[.)]\s+/.test(l);
    const coOf = l => { const m = l.match(/^\s*(⚠️|💡|📌|🧮)\s*(.*)$/); return m ? [NAC_CO[m[1]], m[1], m[2]] : null; };
    while (i < L.length) {
        const ln = L[i];
        if (!ln.trim()) { i++; continue; }
        if (isTab(ln)) {
            const rows = [];
            while (i < L.length && isTab(L[i])) { rows.push(L[i]); i++; }
            const cells = rows.filter(r => !/^\s*\|?\s*:?-{3,}/.test(r)).map(r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
            const [head, ...body] = cells;
            html += `<div class="nac-tw"><table class="nac-t nac-stk"><thead><tr>${head.map(c => `<th>${_nacIn(c, ctx)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, j) => `<td${j === 0 ? ' class="nac-t0"' : ''}${_nacLbl(head[j])}>${_nacIn(c, ctx)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
            continue;
        }
        if (isUl(ln) || isOl(ln)) {
            const ol = isOl(ln), items = [];
            while (i < L.length && (ol ? isOl(L[i]) : isUl(L[i]))) { items.push(L[i].replace(/^\s*(?:[-•]|\d+[.)])\s+/, '')); i++; }
            html += `<${ol ? 'ol' : 'ul'} class="nac-l">${items.map(t => `<li>${_nacIn(t, ctx)}</li>`).join('')}</${ol ? 'ol' : 'ul'}>`;
            continue;
        }
        const co = coOf(ln);
        if (co) { html += `<div class="nac-co ${co[0]}"><span class="nac-co-i" aria-hidden="true">${co[1]}</span><div>${_nacIn(co[2], ctx)}</div></div>`; i++; continue; }
        const para = [];
        while (i < L.length && L[i].trim() && !isTab(L[i]) && !isUl(L[i]) && !isOl(L[i]) && !coOf(L[i])) { para.push(L[i].trim()); i++; }
        html += `<p>${_nacIn(para.join(' '), ctx)}</p>`;
    }
    return html;
}
function _nacSecBtn(num) {
    const s = NA.data.secBy[num];
    return s ? `<button class="nac-loc" onclick="${_naOn('naOpenSec', num)}" title="Ouvrir le MSA à cette section">📍 MSA ${_naEsc(num)} · ${_naPageTxt('msa', s[3])}</button>` : '';
}

// ── Navigation ───────────────────────────────────────────────────────
// Une leçon peut couvrir un chapitre entier, une autre un sous-titre précis.
// Parcourir les parents du plus précis au plus général, indépendamment de l'ordre du cours.
function _nacMsaLesson(d, sec) {
    if (!sec || !NA.data.secBy[sec]) return null;
    for (let key = sec; key; key = key.includes('.') ? key.slice(0, key.lastIndexOf('.')) : '') {
        if (d.bySection[key]) return d.bySection[key];
    }
    return d.msa.find(l => l.secs.some(k => k.startsWith(sec + '.'))) || null;
}
function _nacSections(d, lesson) {
    if (!d.sectionsByLesson) {
        d.sectionsByLesson = new Map(d.msa.map(l=>[l,[]]));
        for (const s of NA.data.msa.sec) {
            if (s[0] && s[1]>=3) d.sectionsByLesson.get(_nacMsaLesson(d,s[0]))?.push(s);
        }
    }
    return d.sectionsByLesson.get(lesson) || [];
}
function naCoursRoute(hash) {
    const m = /^#cours(?:\/([a-z0-9.-]+))?$/i.exec(hash);
    if (!m) return false;
    const key = (m[1] || 'msa').toLowerCase();
    const msa = /^[ivx]+(?:\.(?:\d+|I))*$/i.test(key);
    NAC.tab = key === 'msa' || msa ? 'msa' : 'nach';
    NAC.cur = key === 'msa' || key === 'nach' || msa ? null : 'nach-' + key.toLowerCase();
    NAC.sec = msa ? key.toUpperCase() : null;
    NAC.query = '';
    NAC.returnTo = NAC.restore = null;
    normesOpenView('cours');
    return true;
}
async function naCoursRender(b) {
    const token = ++NAC.renderId;
    const active = () => token === NAC.renderId && NA.view === 'cours' && b.isConnected !== false;
    if (!NAC.data) b.innerHTML = '<div class="na-loading">Chargement des cours…</div>';
    // Les cours restent consultables si le supplément ou l’annuaire est indisponible.
    try {
        await Promise.all([_nacLoad(), _nalLoad().catch(() => null)]);
    } catch (_) {
        if (active()) b.innerHTML = '<div class="na-tip">Chargement des cours interrompu. <button class="na-btn sm" onclick="_naRenderBody()">Réessayer</button></div>';
        return;
    }
    if (!active()) return;
    if (NAC.sec) NAC.cur = _nacMsaLesson(NAC.data,NAC.sec)?.id || null;
    if (NAC.cur && !_nacExists(NAC.cur)) NAC.cur = null;
    const id = NAC.cur;
    if (id) {
        NAC.tab = id.startsWith('nach-') ? 'nach' : 'msa';
        if (NAC.tab === 'nach' && !NAC.data.nach[id.slice(5)] && !NAC.ann) {
            b.innerHTML = '<div class="na-loading">Chargement du cours…</div>';
            try { await _nacAnn(); } catch (_) { /* fiche suisse avec bouton de reprise */ }
            if (!active()) return;
        }
        const st = _nacState();
        if (st.last !== id) { st.last = id; _nacSave(st); }
    }
    b.innerHTML = id ? _nacCourseHtml(id) : _nacHomeHtml();
    const target = NAC.sec;
    NAC.sec = null;
    if (target) {
        const el = document.getElementById('nac-sec-' + target);
        if (el) {
            const plan = el.closest('details');
            if (plan) plan.open = true;
            requestAnimationFrame(() => { if (active() && el.isConnected) el.scrollIntoView({block:'center'}); });
        }
    }
    if (NAC.restore && NAC.restore.id === id) {
        const saved = NAC.restore;
        NAC.restore = null;
        const plan = document.getElementById('nac-resources');
        if (plan && saved.open) plan.open = true;
        requestAnimationFrame(() => { if (active()) window.scrollTo(0,saved.y); });
    }
}
function _nacExists(id) {
    return typeof id === 'string' && (Object.hasOwn(NAC.data.byId,id) ||
        (id.startsWith('nach-') && Object.hasOwn(NA.data.byId,id.slice(5))));
}
function naCoursOpen(id, sec) {
    NAC.cur = id; NAC.sec = sec || null; NAC.returnTo = null; NAC.restore = null;
    if (!NA.data || !document.getElementById('naRoot')) { NA.pending = { view: 'cours' }; navigate('normes'); return; }
    if (NA.view !== 'cours') { naSetView('cours'); return; }
    _naRenderBody(); _naScrollTop();
}
function naCoursHome() { naCoursOpen(null); }
function naCoursTab(t) { NAC.tab = t; NAC.query = ''; naCoursHome(); }
function naCoursOpenMsa(sec) { NAC.tab = 'msa'; naCoursOpen(null, sec); }
function naCoursOpenNorm(id) { naCoursOpen('nach-' + id); }
function naCoursRemember() {
    if (NA.view !== 'cours' || !NAC.cur) return;
    NAC.returnTo = { id:NAC.cur, y:window.scrollY, open:!!document.getElementById('nac-resources')?.open };
}
function naCoursBack() {
    if (!NAC.returnTo) return;
    NAC.restore = NAC.returnTo;
    NAC.cur = NAC.returnTo.id; NAC.sec = null; NAC.returnTo = null;
    naSetView('cours');
}
function naCoursRetry() {
    NAC.ann = null; NAC.annLoading = null; _naRenderBody();
}

function naCoursToggleRead(id) {
    const st = _nacState();
    if (st.r[id]) delete st.r[id]; else st.r[id] = _naToday();
    _nacSave(st);
    const b = document.getElementById('nacReadBtn');
    if (b) { const on = !!st.r[id]; b.classList.toggle('on', on); b.innerHTML = on ? '✓ Lu' : '○ Marquer comme lu'; }
    if (st.r[id] && typeof _naToast === 'function') _naToast('Bien joué ! Cours marqué comme lu.');
}
function naCoursQuiz(el, ev) {
    if (ev && ev.target && ev.target !== el && ev.target.closest && ev.target.closest('button')) return; // lien § / renvoi dans la réponse
    el.classList.toggle('on'); el.setAttribute('aria-expanded', el.classList.contains('on'));
}

// ── Accueil des cours ────────────────────────────────────────────────
// Le titre ne commence pas toujours sur la page demandée. Inclure alors
// la rubrique qui se poursuit depuis la page précédente.
function _nacMsaLocations(q) {
    const data = NA.data.msa;
    const page = /^(?:msa\s*)?p(?:age)?\.?\s*(\d+)$/i.exec(q);
    const nm = /^(?:msa\s*)?(?:([ivx]+)\s+)?nm\.?\s*(\d+)$/i.exec(q);
    const table = /^tab(?:leau)?\.?\s*(\d+)$/i.exec(q);
    if (table) {
        const row = data.tab.find(t=>t[0]===Number(table[1]));
        return row ? [NA.data.secBy[row[3]]] : [];
    }
    if (nm) {
        return Object.keys(data.nm).filter(part=>!nm[1] || part===nm[1].toUpperCase()).map(part=>
            data.sec.filter(s=>s[0].startsWith(part+'.') && s[5] && s[5]<=Number(nm[2]) && s[6]>=Number(nm[2])).pop()
        ).filter(Boolean);
    }
    if (!page) return null;
    const p = Number(page[1])+_naOff();
    const end = Math.max(...Object.values(data.nm).map(list=>list[list.length-1][1]));
    if (p <= _naOff() || p > end) return [];
    const starts = data.sec.filter(s=>s[0] && s[3]===p);
    const prev = data.sec.filter(s=>s[0] && s[3]<p).pop();
    return starts.length ? starts : (prev ? [prev] : []);
}

function naCoursSearch(q) {
    NAC.query = q;
    document.getElementById('nacMatches').innerHTML = _nacResults();
}
function _nacResults() {
    const q = NAC.query.trim();
    if (!q) return _nacCatalogue();
    const norm = s=>_naN(s).replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim();
    const locations = _nacMsaLocations(q);
    const code = /^(isa|isqm|nas)(?:[ -]?ch)?\s*(\d+)$/i.exec(q);
    const exact = NA.data.secBy[q.toUpperCase()]?.[0];
    const words = norm(q).split(' ').filter(Boolean);
    const match = s => words.every(t=>s.includes(t) || (t.length>4 && t.endsWith('s') && s.includes(t.slice(0,-1))));
    const hits = [];
    const push = (fn, arg, ref, title, hint='') => {
        hits.push(`<button class="nac-row" onclick="${_naOn(fn,arg)}"><span class="nac-row-t"><b>${_naEsc(ref)}</b> ${_naEsc(title)}
          ${hint ? `<small>${_naEsc(hint)}</small>` : ''}</span>→</button>`);
    };
    if (!locations && !exact) {
        for (const n of NA.data.norms) {
            const x = NAL.data?.extra.nach[n.id];
            const text = norm([n.code,n.id,n.t,n.ess,x?.title,x?.text,...n.keys.map(r=>r[1])].join(' '));
            if (code ? n.id===code[1].toLowerCase()+code[2] : match(text)) {
                push('naCoursOpenNorm',n.id,_naShort(n),n.t,'NA-CH · PDF p. '+n.p+'–'+n.e);
            }
        }
    }
    for (const l of NAC.data.msa) {
        const sections = _nacSections(NAC.data,l);
        let s;
        if (exact) {
            if (_nacMsaLesson(NAC.data,exact) !== l) continue;
            s = NA.data.secBy[exact];
        } else if (locations) {
            s = locations.find(k=>_nacMsaLesson(NAC.data,k[0])===l);
            if (!s) continue;
        } else {
            s = sections.find(s=>match(norm(s[2])));
            if (!s && !match(norm([l.id,l.t,l.tldr,...l.blocks.map(b=>b.h)].join(' ')))) {
                s = sections.find(s=>match(norm(NAL.data?.extra.msa[s[0]]?.text)));
                if (!s) continue;
            }
        }
        const first = s || NA.data.secBy[l.secs[0]];
        push(s ? 'naCoursOpenMsa':'naCoursOpen',s?s[0]:l.id,'MSA '+first[0],l.t,
            _naPageTxt('msa',first[3])+(s ? ' · '+first[2] : ''));
    }
    return `<p class="na-hint" role="status">${hits.length} cours dans les deux livres</p><div class="nac-rows">${hits.join('') ||
        '<p class="na-tip">Aucun cours trouvé. Essaie le nom d’une notion ou la référence d’une section.</p>'}</div>`;
}
function _nacHomeHtml() {
    const st = _nacState(), last = _nacExists(st.last) ? st.last : null;
    const n = last?.startsWith('nach-') ? NA.data.byId[last.slice(5)] : null;
    const lastT = n ? _naShort(n) + ' — ' + n.t : last ? NAC.data.byId[last].t : '';
    return `<div class="nac-home">
      <div class="nal-hero"><h2>Cours NA-CH &amp; MSA</h2>
        <p>Retrouve une leçon dans les deux livres. Les repères donnent la page imprimée du MSA et les paragraphes de ton recueil NA-CH.</p>
        <div class="nal-search"><input type="search" aria-label="Rechercher un cours" placeholder="ISA 315, postposition, p. 389, III Nm 1256, tableau 77…" value="${_naEsc(NAC.query)}" oninput="naCoursSearch(this.value)"></div>
        <button type="button" class="na-btn sm" onclick="NAMoteur.enter(NAC.query)">🔎 Rechercher aussi dans les deux livres</button>
        <div class="na-seg">${[['msa','MSA · '+NAC.data.msa.length+' leçons'],['nach','NA-CH · '+NA.data.norms.length+' normes']].map(([id,t])=>`<button class="${NAC.tab===id?'on':''}" onclick="${_naOn('naCoursTab',id)}">${t}</button>`).join('')}</div>
      </div>
      ${last ? `<button class="nac-resume" onclick="${_naOn('naCoursOpen',last)}"><span>▶</span><b>Reprendre</b> ${_naEsc(lastT)}</button>` : ''}
      <div id="nacMatches">${_nacResults()}</div></div>`;
}

function _nacCatalogue() {
    const d = NA.data, c = NAC.data, st = _nacState();
    const nMsa = c.msa.length, readMsa = c.msa.filter(l => st.r[l.id]).length;
    const readN = d.norms.filter(n => st.r['nach-' + n.id]).length;
    let body = '';
    if (NAC.tab === 'nach') {
        body = `<div class="nac-prog"><span>${readN}/${d.norms.length} cours lus</span><i style="--p:${Math.round(100 * readN / d.norms.length)}%"></i></div>` + d.blocs.map(bl => `
          <section class="nac-part" style="--c:${bl.c}"><div class="nac-part-h"><span class="nac-dot"></span><div><h3>${_naEsc(bl.t)}</h3><p>${_naEsc(bl.d)}</p></div></div>
          <div class="nac-rows">${bl.n.map(id => { const n = d.byId[id]; const on = st.r['nach-' + id];
              return `<button class="nac-row${on ? ' done' : ''}" onclick="${_naOn('naCoursOpenNorm', id)}"><span class="nac-ck">${on ? '✓' : '○'}</span><span class="nac-row-t"><b>${_naEsc(_naShort(n))}</b> ${_naEsc(n.t)}</span><span class="nac-row-m">${n.sw.length ? '🇨🇭 ' + n.sw.length : ''}</span></button>`; }).join('')}</div></section>`).join('');
    } else {
        body = `<div class="nac-prog"><span>${readMsa}/${nMsa} leçons lues · ~${c.msa.reduce((a, l) => a + l.min, 0)} min de lecture au total</span><i style="--p:${Math.round(100 * readMsa / Math.max(1, nMsa))}%"></i></div>` + d.msa.parts.map(pt => {
            const ls = c.msa.filter(l => l.part === pt.n);
            if (!ls.length) return '';
            const done = ls.filter(l => st.r[l.id]).length;
            return `<section class="nac-part msa"><div class="nac-part-h"><span class="nac-pn">${_naEsc(pt.n)}</span><div><h3>${_naEsc(pt.t)}</h3><p>${_naEsc(pt.d)}</p></div><span class="nac-pc">${done}/${ls.length}</span></div>
              <div class="nac-rows">${ls.map(l => `<button class="nac-row${st.r[l.id] ? ' done' : ''}" onclick="${_naOn('naCoursOpen', l.id)}"><span class="nac-ck">${st.r[l.id] ? '✓' : '○'}</span><span class="nac-row-t"><b>${_naEsc(l.secs.join(' · '))}</b> ${_naEsc(l.t)}</span><span class="nac-row-m">${l.min} min</span></button>`).join('')}</div></section>`;
        }).join('');
    }
    return body;
}

// ── Page d'un cours ──────────────────────────────────────────────────
function _nacCourseHtml(id) {
    if (id.startsWith('nach-')) {
        const nid = id.slice(5);
        const n = NA.data.byId[nid];
        if (!n) return _nacHomeHtml();
        const own = NAC.data.nach[nid];
        if (own) return _nacLessonHtml(own, { norm: nid });
        const a = NAC.ann && NAC.ann[_nacAnnKey(n)];
        return a ? _nacAnnHtml(n, a) : _nacNormFallback(n);
    }
    const l = NAC.data.byId[id];
    return l ? _nacLessonHtml(l, {}) : _nacHomeHtml();
}
function _nacHead(kicker, title, meta, id, extraBtns) {
    const on = !!_nacState().r[id];
    return `<button class="na-back" onclick="naCoursHome()">← Tous les cours</button>
      <header class="nac-h"><div class="nac-kick">${kicker}</div><h2>${_naEsc(title)}</h2><div class="nac-meta">${meta}</div>
      <div class="na-actions"><button id="nacReadBtn" class="na-btn${on ? ' on' : ''} nac-read" onclick="${_naOn('naCoursToggleRead', id)}">${on ? '✓ Lu' : '○ Marquer comme lu'}</button>${_nacBookEntry(id)}<button class="na-btn" onclick="${_naOn('Carte.open',id.startsWith('nach-')?id.slice(5):id)}">🗺️ Carte des connaissances</button>${extraBtns}<button class="na-btn" onclick="${_naOn('naCoursPdf', id)}">📄 PDF</button></div></header>
      ${typeof NAAnalyse === 'undefined' ? '' : NAAnalyse.mini(id,true)}`;
}
function _nacList(title, cls, arr, ctx) {
    return arr && arr.length ? `<section class="nac-box ${cls}"><h3>${title}</h3><ul class="nac-l">${arr.map(x => `<li>${_nacIn(x, ctx)}</li>`).join('')}</ul></section>` : '';
}
function _nacQuiz(qz, ctx) {
    return qz && qz.length ? `<section class="nac-box quiz"><h3>🧠 Teste-toi <small>touche une question pour voir la réponse</small></h3>${qz.map(([q, a]) => `<div class="nac-q" role="button" tabindex="0" aria-expanded="false" onclick="naCoursQuiz(this, event)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();naCoursQuiz(this, event);}"><span class="nac-qq">${_nacIn(q, ctx)}</span><span class="nac-qa">${_nacIn(a, ctx)}</span></div>`).join('')}</section>` : '';
}
function _nacLessonHtml(l, ctx) {
    const d = NA.data, isN = !!ctx.norm;
    const n = isN ? d.byId[ctx.norm] : null;
    const part = !isN ? d.msa.parts.find(p => p.n === l.part) : null;
    const kicker = isN ? `📘 NA-CH · ${_naEsc(d.blocs[n.b].t)}` : `📗 MSA · Partie ${_naEsc(l.part)} — ${_naEsc(part ? part.t : '')}`;
    const meta = `⏱ ~${l.min} min` + (isN ? ` · p. ${n.p}–${n.e} de la NA-CH` : ' · ' + l.secs.map(s => _nacSecBtn(s)).join(' '));
    const qcm = isN ? `<button class="na-btn" onclick="${_naOn('naQcm', n.id)}">❓ QCM sur cette norme</button><button class="na-btn" onclick="${_naOn('naShowNorm', n.id)}">🗂️ Fiche</button>`
        : `<button class="na-btn" onclick="${_naOn('naQcm', 'msa' + ({ I: 1, II: 2, III: 3, IV: 4, V: 5 }[l.part] || 3))}">❓ QCM MSA ${_naEsc(l.part)}</button>`;
    const toc = l.blocks.length > 2 ? `<nav class="nac-toc">${l.blocks.map((b, i) => `<a href="#" onclick="document.getElementById('nacB${i}').scrollIntoView({behavior:'smooth',block:'start'});return false;">${_naEsc(b.h)}</a>`).join('')}</nav>` : '';
    const blocks = l.blocks.map((b, i) => `<section class="nac-blk" id="nacB${i}"><h3><span>${_naEsc(b.h)}</span>${b.sec ? (isN ? (n.pm[b.sec] ? `<button class="nac-loc" onclick="${_naOn('naOpenPar', n.id, b.sec)}">📍 par. ${_naEsc(b.sec)} · p. ${_naParLoc(n, b.sec)[0]}</button>` : '') : _nacSecBtn(b.sec)) : ''}</h3>${_nacMd(b.md, ctx)}</section>`).join('');
    let pn = '';
    if (!isN) {
        const arr = NAC.data.msa, i = arr.indexOf(l), pr = arr[i - 1], nx = arr[i + 1];
        pn = `<nav class="na-prevnext">${pr ? `<button class="na-btn" onclick="${_naOn('naCoursOpen', pr.id)}">← ${_naEsc(pr.secs[0])} ${_naEsc(_nacCut(pr.t))}</button>` : '<span></span>'}${nx ? `<button class="na-btn primary" onclick="${_naOn('naCoursOpen', nx.id)}">${_naEsc(nx.secs[0])} ${_naEsc(_nacCut(nx.t))} →</button>` : ''}</nav>`;
    } else pn = _nacNormNav(n);
    return `<div class="nac">${_nacHead(kicker, isN ? _naShort(n) + ' — ' + n.t : l.t, meta, l.id || ('nach-' + ctx.norm), qcm)}
      <section class="nac-tldr"><h3>⚡ En 30 secondes</h3>${_nacMd(l.tldr, ctx)}</section>
      ${isN ? _nacNote(n) : _nacResources(l)}
      ${toc}${blocks}
      ${isN ? _nacSwissHtml(n) : ''}
      ${_nacList('🔢 Chiffres à retenir', 'num', l.chiffres, ctx)}
      ${_nacList('⚠️ Pièges d’examen', 'warn', l.pieges, ctx)}
      ${_nacList('📌 À retenir', 'key', l.retenir, ctx)}
      ${_nacQuiz(l.quiz, ctx)}
      ${pn}</div>`;
}
function _nacCut(t) { return t.length > 38 ? t.slice(0, 36).replace(/\s+\S*$/, '') + '…' : t; }
function _nacNormNav(n) {
    const d = NA.data, i = d.norms.indexOf(n), pr = d.norms[i - 1], nx = d.norms[i + 1];
    return `<nav class="na-prevnext">${pr ? `<button class="na-btn" onclick="${_naOn('naCoursOpenNorm', pr.id)}">← ${_naEsc(_naShort(pr))}</button>` : '<span></span>'}${nx ? `<button class="na-btn primary" onclick="${_naOn('naCoursOpenNorm', nx.id)}">${_naEsc(_naShort(nx))} →</button>` : ''}</nav>`;
}
// Couche suisse commune à tous les cours de normes
function _nacSwissHtml(n, includeKeys = true) {
    const d = NA.data;
    const sw = n.sw.map(([pid, lab, laws]) => `<li><button class="nac-par" onclick="${_naOn('naOpenPar', n.id, pid)}">par. ${_naEsc(pid)}</button> ${_naMd(lab)}${laws ? ` <small class="na-law">${_naEsc(laws)}</small>` : ''}</li>`).join('');
    const keys = includeKeys && n.keys.length ? _nacKeyList(n) : '';
    const msa = n.num ? d.msa.sec.filter(s => s[7].includes(n.code) && s[1] <= 4).slice(0, 10) : [];
    const msaL = NAC.data ? msa.map(s => `<li>${_nacSecBtn(s[0])} ${_naEsc(s[2])}</li>`).join('') : '';
    return `${sw ? `<section class="nac-box ch"><h3>🇨🇭 Ce que la NA-CH ajoute (${n.sw.length})</h3><p class="na-hint">Paragraphes « -1, -2… » sur fond gris dans la norme : droit suisse et pratique suisse.</p><ul class="nac-l">${sw}</ul></section>` : ''}
      ${keys ? `<section class="nac-box"><h3>🎯 Paragraphes à connaître</h3>${keys}</section>` : ''}
      ${msaL ? `<section class="nac-box msa"><h3>📗 Où le MSA en parle</h3><ul class="nac-l">${msaL}</ul></section>` : ''}`;
}
function _nacSchema(s, ctx) {
    if (!s) return '';
    let inner = '';
    if (s.type === 'pyramid') inner = `<ol class="nac-pyr">${(s.levels || []).map(x => `<li><b>${_nacIn(x.t, ctx)}</b><span>${_nacIn(x.d || '', ctx)}</span></li>`).join('')}</ol>`;
    else if (s.type === 'flow') inner = `<ol class="nac-flow">${(s.steps || []).map(x => `<li><b>${_nacIn(x.t, ctx)}</b><span>${_nacIn(x.d || '', ctx)}</span></li>`).join('')}</ol>`;
    else if (s.type === 'matrix') inner = `<div class="nac-tw"><table class="nac-t nac-stk"><thead><tr><th></th>${(s.xlabels || []).map(x => `<th>${_nacIn(x, ctx)}</th>`).join('')}</tr></thead><tbody>${(s.ylabels || []).map((y, i) => `<tr><td class="nac-t0">${_nacIn(y, ctx)}</td>${((s.cells || [])[i] || []).map((c, j) => `<td class="v-${_naEsc(c.v || '')}"${_nacLbl((s.xlabels || [])[j])}>${_nacIn(c.t || '', ctx)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    return `<section class="nac-box"><h3>🗺️ ${_naEsc(s.title || 'Schéma')}</h3>${inner}</section>`;
}
// Ressources pédagogiques de l’annuaire ISA. Certains titres n’ont pas de
// paragraphe introductif et reposent entièrement sur leur tableau.
// Intitulé de colonne recopié dans chaque cellule : sur téléphone, le tableau devient une pile de fiches.
function _nacLbl(h) {
    const t = String(h == null ? '' : h).replace(/\[\[[^\]]*\]\]/g, '').replace(/\*\*|__|`/g, '').replace(/\s+/g, ' ').trim();
    return t ? ` data-l="${_naEsc(t)}"` : '';
}
function _nacCompare(c) {
    if (!c) return '';
    const table = (head, rows) => `<div class="nac-tw"><table class="nac-t nac-stk"><thead><tr>${head.map(h => `<th scope="col">${_nacIn(h)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(row=>`<tr>${row.map((v,i)=>i ? `<td${_nacLbl(head[i])}>${_nacIn(v)}</td>` : `<th scope="row" class="nac-t0">${_nacIn(v)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    // ISA 800 et 805 terminent le tableau par un comparatif transposé des trois normes.
    const normal = c.rows.filter(r=>r.length===c.headers.length);
    const across = c.rows.filter(r=>r.length!==c.headers.length);
    return `<div class="nac-compare"><h4>${_nacIn(c.title)}</h4>${table(c.headers,normal)}
        ${across.length ? table(['Critère','ISA 800','ISA 805','ISA 810'],across) : ''}</div>`;
}
function _nacMemo(m) {
    if (!m?.items?.length) return '';
    return `<section class="nac-box key"><h4>Mémo · ${_naEsc(m.code)}</h4>
        ${m.phrase ? `<p>${_nacIn(m.phrase)}</p>` : ''}
        <ul class="nac-mn">${m.items.map(x=>`<li><b>${_naEsc(x.l)}</b><span>${_nacIn(x.t)}</span></li>`).join('')}</ul></section>`;
}
function _nacAnnSection(s, i) {
    const styles = {key:'key',warn:'warn',tip:'tip',legal:'ch',info:'tip',comp:'key'};
    const notes = (s.callouts || []).filter(x=>styles[x.type] && !/\bCAS\b/i.test(x.label));
    return `<section class="nac-blk" id="nacB${i}"><h3>${_naEsc(s.titre)}</h3>
      ${_nacMd(s.body)}${_nacCompare(s.compare)}${_nacSchema(s.schema)}${_nacMemo(s.mnemo)}
      ${notes.map(x=>`<aside class="nac-co ${styles[x.type]}"><div><b>${_naEsc(x.label)}</b>${_nacMd(x.text)}</div></aside>`).join('')}</section>`;
}
function _nacBookEntry(id) {
    if (id.startsWith('nach-')) {
        return `<button class="na-btn" onclick="${_naOn('naLivresOpen','nach',id.slice(5))}">Résumé NA-CH</button>`;
    }
    const sec = NAC.data.byId[id].secs.find(k=>NA.data.secBy[k]?.[1]>=2);
    return sec ? `<button class="na-btn" onclick="${_nacChapterLink(sec)}">Résumé MSA</button>` : '';
}
function _nacChapterLink(sec) {
    const ch = _naSecChap(sec);
    return sec===ch ? _naOn('naLivresOpen','msa',ch) : _naOn('naLivresOpen','msa',ch,'s'+sec);
}
function _nacOpenTable(num) {
    naCoursRemember();
    NAC.restore = NAC.returnTo; NAC.returnTo = null;
    NAAtelier.openTable(num);
}
function _nacResources(l) {
    const extra = NAL.data?.extra.msa || {};
    const sections = _nacSections(NAC.data,l);
    const tabs = NA.data.msa.tab.filter(t=>_nacMsaLesson(NAC.data,t[3])===l);
    const intro = l.part === 'IV' ? `<p class="na-tip"><b>Audit de groupe</b> · Le MSA 2024 suit l’ancienne édition. Pour l’approche par les risques et les travaux sur les composants, consulte <button class="na-btn sm" onclick="naCoursOpenNorm('isa600')">ISA-CH 600 révisée</button>.</p>` : '';
    const row = s => {
        const key = s[0], x = extra[key];
        const ref = [key,_naPageTxt('msa',s[3]),s[5] ? 'Nm '+s[5]+(s[6] && s[5]!==s[6] ? '–'+s[6] : '') : ''].filter(Boolean).join(' · ');
        return `<div id="nac-sec-${key}" class="nac-pass${NAC.sec===key?' selected':''}">
            <button onclick="${_nacChapterLink(key)}"><b>${_naEsc(ref)}</b> ${_naEsc(s[2])} →</button>
            ${x ? `<p>${_naMd(x.text)}</p>${NALire.related(key)}` : ''}</div>`;
    };
    const count = sections.filter(s=>extra[s[0]]).length;
    const label = ['Repères du livre',count && count + (count === 1 ? ' fiche' : ' fiches'),
        tabs.length && tabs.length + (tabs.length === 1 ? ' tableau' : ' tableaux')].filter(Boolean).join(' · ');
    const tables = tabs.map(([id,title,p])=>`<button class="nal-tab" onclick="_nacOpenTable(${id})">Tableau ${id} · p. ${p} — ${_naEsc(title)}</button>`).join('');
    if (!sections.length && !tabs.length) return intro;
    return `${intro}<details class="nac-box msa nac-material" id="nac-resources"><summary>${label}</summary>
        <div class="nac-tables">${tables}</div>
        <p class="na-hint">Pages imprimées du MSA 2024. Sélectionne un titre pour ouvrir le passage dans « Livres résumés ».</p>
        ${sections.map(row).join('')}</details>`;
}
function _nacNote(n) {
    return NAL.data?.extra.nach[n.id] ? NALire.note(n.id) : '';
}
function _nacSwissGuide(n) {
    // Le cours international et le recueil suisse n’ont pas toujours les mêmes §.
    const special = n.id==='isa240' ? ' Pour la présomption sur les produits, utilise le § 27 du recueil suisse. Le cours international ci-dessous emploie le § 26.' : '';
    return `<details class="nac-box ch nac-material"${n.id==='isa240'?' open':''}><summary>Repères suisses · ${_naEsc(n.code)} · PDF p. ${n.p}–${n.e}</summary>
        ${_nacKeyList(n)}</details>
        <p class="na-tip"><b>Cours international · ${_naEsc(n.id.startsWith('isqm')?'ISQM':'ISA')} ${_naEsc(n.num)}</b><br>Les numéros de paragraphe et dates d’application peuvent différer dans l’édition suisse. Pour ton livre, utilise les repères suisses.${special}</p>`;
}
function _nacKeyList(n) {
    return `<ul class="nac-l">${n.keys.map(([par,label])=>{
        const section = /^[IVX]+–/.test(par);
        const page = _naParLoc(n,par)[0];
        return `<li><button class="nac-par" onclick="${_naOn('naOpenPar',n.id,par)}">${section?'Sections':'§'} ${_naEsc(par)} · PDF p. ${page}</button> ${_naMd(label)}</li>`;
    }).join('')}</ul>`;
}

function _nacAnnHtml(n, a) {
    // Les références libres du cours international peuvent aussi viser une autre ISA.
    // Seules les références suisses contrôlées donnent accès au PDF.
    const ctx = null;
    const meta = `⏱ ${_naEsc(a.duree || '')} · ${_naEsc(a.niveau || '')} · PDF p. ${n.p}–${n.e} de la NA-CH`;
    const btns = `<button class="na-btn" onclick="${_naOn('naQcm', n.id)}">❓ QCM sur cette norme</button><button class="na-btn" onclick="${_naOn('naShowNorm', n.id)}">🗂️ Fiche</button><button class="na-btn" onclick="naOpenPdf('nach',${n.p},0)">📍 Ouvrir la norme</button>`;
    const stats = (a.stats || []).length ? `<div class="nac-stats">${a.stats.map(s => `<div><b>${_nacIn(s.value, ctx)}</b><span>${_naEsc(s.label)}</span><small>${_naEsc(s.sub || '')}</small></div>`).join('')}</div>` : '';
    const secs = a.sections || [];
    const toc = secs.length > 2 ? `<nav class="nac-toc">${secs.map((s, i) => `<a href="#" onclick="document.getElementById('nacB${i}').scrollIntoView({behavior:'smooth',block:'start'});return false;">${_naEsc(s.titre)}</a>`).join('')}</nav>` : '';
    return `<div class="nac">${_nacHead('📘 NA-CH · ' + _naEsc(NA.data.blocs[n.b].t), _naShort(n) + ' — ' + n.t, meta, 'nach-' + n.id, btns)}
      <section class="nac-tldr"><h3>⚡ L'essentiel</h3>${_nacMd(a.tldr, ctx)}</section>
      ${_nacNote(n)}${_nacSwissGuide(n)}
      ${stats}${a.intro ? `<div class="nac-intro">${_nacMd(a.intro, ctx)}</div>` : ''}
      ${toc}
      ${secs.map(_nacAnnSection).join('')}
      ${_nacSchema(a.schema, ctx)}${_nacMemo(a.mnemo)}
      ${_nacSwissHtml(n,false)}
      ${_nacList('📌 Synthèse', 'key', a.synthese, ctx)}
      ${_nacList('⚠️ Pièges d’examen', 'warn', a.pieges, ctx)}
      ${_nacQuiz((a.quiz || []).map(q => [q.q, q.a]), ctx)}
      ${_nacNormNav(n)}</div>`;
}
function _nacNormFallback(n) {
    const btns = `<button class="na-btn" onclick="${_naOn('naShowNorm', n.id)}">🗂️ Fiche</button>`;
    return `<div class="nac">${_nacHead('📘 NA-CH', _naShort(n) + ' — ' + n.t, `p. ${n.p}–${n.e}`, 'nach-' + n.id, btns)}
      <section class="nac-tldr"><h3>⚡ L'essentiel</h3><p>${_naMd(n.ess || '')}</p>${n.mn ? `<p>🧠 ${_naMd(n.mn)}</p>` : ''}</section>
      <p class="na-tip">Le cours détaillé n’a pas pu être chargé. Les repères suisses restent disponibles.
        <button class="na-btn sm" onclick="naCoursRetry()">Réessayer</button></p>
      ${_nacNote(n)}${_nacSwissHtml(n)}${_nacNormNav(n)}</div>`;
}

// ── Export PDF du cours affiché ──────────────────────────────────────
async function naCoursPdf(id) {
    const root = document.querySelector('#naBody .nac');
    if (!root) return;
    const clone = root.cloneNode(true);
    clone.querySelectorAll('.na-back, .na-actions, .na-prevnext, .nac-toc, .nal-source').forEach(e => e.remove());
    clone.querySelectorAll('details').forEach(dt => dt.setAttribute('open',''));
    clone.querySelectorAll('button').forEach(b => { const s = document.createElement('span'); s.innerHTML = b.innerHTML; b.replaceWith(s); });
    clone.querySelectorAll('.nac-q').forEach(q => q.classList.add('on'));
    const title = (clone.querySelector('h2') || {}).textContent || 'Cours';
    const html = clone.innerHTML;
    if (window.swisscpaPdf && window.swisscpaPdf.make) {
        try { await window.swisscpaPdf.make({ title, html, filename: 'cours-' + id }); return; }
        catch (e) { console.warn('PDF', e); }
    }
    const w = window.open('', '_blank');
    if (w) { w.document.write('<meta charset="utf-8"><title>' + _naEsc(title) + '</title>' + html); w.document.close(); w.print(); }
}

// ── Styles ───────────────────────────────────────────────────────────
(function _nacStyles() {
    if (document.getElementById('nacStyles')) return;
    const s = document.createElement('style');
    s.id = 'nacStyles';
    s.textContent = `
.nac-resume { display:flex; align-items:center; gap:10px; width:100%; margin:0 0 12px; padding:12px 16px; border-radius:14px; border:1px solid color-mix(in srgb, var(--na-acc) 45%, transparent); background:color-mix(in srgb, var(--na-acc) 12%, var(--na-card)); color:var(--na-tx); font:inherit; text-align:left; cursor:pointer; }
.nac-resume span { width:30px; height:30px; flex:0 0 30px; display:grid; place-items:center; border-radius:50%; background:var(--na-acc); color:#fff; font-size:13px; }
.nac-prog { display:flex; align-items:center; gap:12px; margin:4px 0 14px; font-size:13px; color:var(--na-mut); }
.nac-prog i { flex:1; height:8px; border-radius:99px; background:var(--na-card2); border:1px solid var(--na-bd); position:relative; overflow:hidden; }
.nac-prog i::after { content:''; position:absolute; inset:0 auto 0 0; width:var(--p); background:linear-gradient(90deg, var(--na-acc), var(--na-ok)); border-radius:99px; }
.nac-part { margin:0 0 14px; padding:14px; border-radius:18px; border:1px solid var(--na-bd); background:var(--na-card); }
.nac-part-h { display:flex; align-items:flex-start; gap:12px; margin-bottom:10px; }
.nac-part-h h3 { margin:0; font-size:16px; color:var(--na-tx); }
.nac-part-h p { margin:2px 0 0; font-size:12.5px; color:var(--na-mut); line-height:1.45; }
.nac-part-h > div { flex:1; min-width:0; }
.nac-pn { flex:0 0 38px; height:38px; display:grid; place-items:center; border-radius:12px; font-weight:850; color:#fff; background:linear-gradient(135deg, #16a34a, #0d9488); }
.nac-pc { font-size:12px; font-weight:800; color:var(--na-mut); white-space:nowrap; }
.nac-dot { flex:0 0 14px; height:14px; margin-top:4px; border-radius:50%; background:var(--c); }
.nac-rows { display:grid; gap:6px; }
.nac-row { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:12px; border:1px solid var(--na-bd); background:var(--na-card2); color:var(--na-tx); font:inherit; text-align:left; cursor:pointer; }
.nac-row:hover { border-color:var(--na-acc); }
.nac-row.done { border-color:color-mix(in srgb, var(--na-ok) 45%, var(--na-bd)); }
.nac-ck { flex:0 0 22px; height:22px; display:grid; place-items:center; border-radius:50%; font-size:12px; font-weight:800; color:var(--na-mut); border:1.5px solid var(--na-bd); }
.nac-row.done .nac-ck { background:var(--na-ok); border-color:var(--na-ok); color:#fff; }
.nac-row-t { flex:1; min-width:0; font-size:14px; line-height:1.4; }
.nac-row-t b { color:var(--na-acc); margin-right:4px; font-size:12.5px; }
.nac-row-m { font-size:12px; color:var(--na-mut); white-space:nowrap; }
.nac { max-width:860px; margin:0 auto; }
.nac-h { padding:16px 18px; margin:6px 0 12px; border-radius:18px; border:1px solid var(--na-bd); background:linear-gradient(135deg, color-mix(in srgb, var(--na-acc) 14%, var(--na-card)), var(--na-card)); }
.nac-kick { font-size:12px; font-weight:800; letter-spacing:.04em; text-transform:uppercase; color:var(--na-acc); }
.nac-h h2 { margin:4px 0 8px; font-size:23px; line-height:1.25; color:var(--na-tx); letter-spacing:-.01em; }
.nac-meta { display:flex; flex-wrap:wrap; gap:6px; align-items:center; font-size:13px; color:var(--na-mut); margin-bottom:10px; }
.nac-h .na-actions { margin:0; }
.na-btn.nac-read.on { background:var(--na-ok); border-color:var(--na-ok); color:#fff; }
.nac-loc { display:inline-flex; align-items:center; gap:4px; padding:3px 9px; border-radius:99px; border:1px solid color-mix(in srgb, var(--na-msa) 45%, var(--na-bd)); background:color-mix(in srgb, var(--na-msa) 10%, transparent); color:var(--na-msa); font:inherit; font-size:12px; font-weight:700; cursor:pointer; white-space:nowrap; }
.nac-tldr { padding:14px 16px; margin:0 0 12px; border-radius:16px; border:1px solid color-mix(in srgb, #f59e0b 45%, var(--na-bd)); background:color-mix(in srgb, #f59e0b 10%, var(--na-card)); }
.nac-tldr h3, .nac-box h3 { margin:0 0 8px; font-size:15px; color:var(--na-tx); }
.nac-box h3 small { font-weight:500; color:var(--na-mut); font-size:12px; margin-left:6px; }
.nac-tldr p, .nac-blk p, .nac-intro p { margin:0 0 10px; line-height:1.65; font-size:15px; color:var(--na-soft); }
.nac-tldr p:last-child, .nac-blk p:last-child { margin-bottom:0; }
.nac-toc { display:flex; flex-wrap:wrap; gap:6px; margin:0 0 12px; }
.nac-toc a { padding:5px 10px; border-radius:99px; border:1px solid var(--na-bd); background:var(--na-card2); color:var(--na-soft); font-size:12.5px; text-decoration:none; }
.nac-toc a:hover { border-color:var(--na-acc); color:var(--na-tx); }
.nac-blk { margin:0 0 12px; padding:16px 18px; border-radius:16px; border:1px solid var(--na-bd); background:var(--na-card); scroll-margin-top:120px; }
.nac-blk h3 { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin:0 0 10px; font-size:17px; color:var(--na-tx); }
.nac-blk strong, .nac-box strong, .nac-tldr strong { color:var(--na-tx); }
.nac-l { margin:4px 0 10px; padding-left:22px; }
.nac-l li { margin:5px 0; line-height:1.6; font-size:14.5px; color:var(--na-soft); }
.nac-tw { overflow-x:auto; margin:8px 0 12px; border-radius:12px; border:1px solid var(--na-bd); -webkit-overflow-scrolling:touch; }
.nac-t { width:100%; border-collapse:collapse; font-size:13.5px; min-width:520px; }
.nac-t th { position:sticky; top:0; background:color-mix(in srgb, var(--na-acc) 16%, var(--na-card)); color:var(--na-tx); text-align:left; padding:9px 10px; font-weight:800; border-bottom:1px solid var(--na-bd); }
.nac-t td { padding:8px 10px; border-top:1px solid var(--na-bd); color:var(--na-soft); vertical-align:top; line-height:1.5; }
.nac-t tr:nth-child(even) td { background:var(--na-card2); }
.nac-t td.nac-t0 { font-weight:700; color:var(--na-tx); }
.nac-t td.v-ok { box-shadow:inset 3px 0 var(--na-ok); } .nac-t td.v-warn { box-shadow:inset 3px 0 #f59e0b; } .nac-t td.v-danger { box-shadow:inset 3px 0 var(--na-ko); }
.nac-co { display:flex; gap:10px; margin:10px 0; padding:10px 12px; border-radius:12px; border:1px solid var(--na-bd); font-size:14.5px; line-height:1.6; color:var(--na-soft); }
.nac-co-i { flex:0 0 auto; font-size:16px; line-height:1.5; }
.nac-co.warn { background:color-mix(in srgb, var(--na-ko) 9%, transparent); border-color:color-mix(in srgb, var(--na-ko) 35%, var(--na-bd)); }
.nac-co.tip { background:color-mix(in srgb, #0ea5e9 9%, transparent); border-color:color-mix(in srgb, #0ea5e9 35%, var(--na-bd)); }
.nac-co.key { background:color-mix(in srgb, var(--na-acc) 10%, transparent); border-color:color-mix(in srgb, var(--na-acc) 35%, var(--na-bd)); }
.nac-co.ex { background:color-mix(in srgb, #f59e0b 9%, transparent); border-color:color-mix(in srgb, #f59e0b 35%, var(--na-bd)); }
.nac-ref, .nac-par { display:inline; padding:1px 7px; margin:0 1px; border-radius:7px; border:1px solid color-mix(in srgb, var(--na-acc) 40%, var(--na-bd)); background:color-mix(in srgb, var(--na-acc) 9%, transparent); color:var(--na-acc); font:inherit; font-size:.92em; font-weight:700; cursor:pointer; }
.nac-ref.msa { border-color:color-mix(in srgb, var(--na-msa) 45%, var(--na-bd)); background:color-mix(in srgb, var(--na-msa) 9%, transparent); color:var(--na-msa); }
.nac-ref small { font-weight:500; opacity:.85; }
.nac-par { padding:0 5px; }
.nac-box { margin:0 0 12px; padding:14px 16px; border-radius:16px; border:1px solid var(--na-bd); background:var(--na-card); }
.nac-box.warn { border-color:color-mix(in srgb, var(--na-ko) 40%, var(--na-bd)); }
.nac-box.key { border-color:color-mix(in srgb, var(--na-acc) 40%, var(--na-bd)); }
.nac-box.num { border-color:color-mix(in srgb, #f59e0b 45%, var(--na-bd)); }
.nac-box.ch { border-color:color-mix(in srgb, var(--na-ch) 40%, var(--na-bd)); }
.nac-box.msa { border-color:color-mix(in srgb, var(--na-msa) 40%, var(--na-bd)); }
.nac-q { display:block; box-sizing:border-box; width:100%; text-align:left; margin:6px 0; padding:10px 12px; border-radius:12px; border:1px dashed var(--na-bd); background:var(--na-card2); color:var(--na-tx); font:inherit; font-size:14.5px; line-height:1.5; cursor:pointer; }
.nac-qq { display:block; font-weight:700; }
.nac-qq::before { content:'❓ '; }
.nac-qa { display:none; margin-top:6px; color:var(--na-soft); }
.nac-q.on { border-style:solid; border-color:color-mix(in srgb, var(--na-ok) 45%, var(--na-bd)); }
.nac-q.on .nac-qa { display:block; }
.nac-q.on .nac-qa::before { content:'✅ '; }
.nac-stats { display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:8px; margin:0 0 12px; }
.nac-stats div { padding:10px 12px; border-radius:14px; border:1px solid var(--na-bd); background:var(--na-card); display:flex; flex-direction:column; gap:2px; }
.nac-stats b { font-size:18px; color:var(--na-acc); }
.nac-stats span { font-size:13px; font-weight:700; color:var(--na-tx); }
.nac-stats small { font-size:12px; color:var(--na-mut); }
.nac-intro { margin:0 0 12px; padding:0 4px; }
.nac-pyr, .nac-flow { list-style:none; margin:0; padding:0; display:grid; gap:6px; counter-reset:s; }
.nac-pyr li, .nac-flow li { counter-increment:s; display:flex; flex-direction:column; gap:2px; padding:9px 12px 9px 44px; position:relative; border-radius:12px; border:1px solid var(--na-bd); background:var(--na-card2); font-size:14px; color:var(--na-soft); }
.nac-pyr li::before, .nac-flow li::before { content:counter(s); position:absolute; left:10px; top:9px; width:24px; height:24px; border-radius:50%; display:grid; place-items:center; background:var(--na-acc); color:#fff; font-size:12px; font-weight:800; }
.nac-pyr li b, .nac-flow li b { color:var(--na-tx); }
.nac-mn { list-style:none; margin:0; padding:0; display:grid; gap:6px; }
.nac-mn li { display:flex; gap:10px; align-items:flex-start; font-size:14px; color:var(--na-soft); line-height:1.5; }
.nac-mn li b { flex:0 0 28px; height:28px; display:grid; place-items:center; border-radius:8px; background:var(--na-acc); color:#fff; font-size:15px; }
.nac-home { max-width:980px; margin:0 auto; }
.nac-home .nal-search { margin-top:12px; }
.nac-home .na-seg { margin:0; max-width:100%; flex-wrap:wrap; }
.nac-home .na-seg button { padding:9px 12px; flex:1 1 auto; }
.nac-home .nac-row-t small { display:block; color:var(--na-soft); margin-top:4px; font-size:13px; }
.nac-home .nac-resume { text-align:left; font-size:14px; }
.nac .nac-blk, .nac .nac-box, .nac-home .nac-row, .nac .nac-co > div { min-width:0; overflow-wrap:anywhere; }
.nac-t th, .nac-t td { overflow-wrap:break-word; word-break:normal; }
.nac-t td.nac-t0, .nac-t th.nac-t0 { min-width:7.5em; }
.nac h4 { margin:8px 0; font-size:15px; color:var(--na-tx); }
.nac-co > div > b { display:block; font-size:12px; margin-bottom:4px; }
.nac-co.ch { border-color:color-mix(in srgb,var(--na-ch) 40%,var(--na-bd)); background:color-mix(in srgb,var(--na-ch) 6%,var(--na-card)); }
.nac-blk .nac-co p, .nac-box.key p { font-size:14px; margin:0; color:var(--na-soft); line-height:1.55; }
.nac-box.key p + .nac-mn { margin-top:9px; }
.nac .nac-blk .nac-box { background:var(--na-card2); margin-top:12px; }
.nac .nac-blk .nac-box h3 { font-size:15px; }
.nac .nac-t th[scope="row"] { position:static; font-weight:650; background:transparent; border-top:1px solid var(--na-bd); border-bottom:0; }
.nac .nac-mn li b { flex:0 1 auto; height:auto; min-width:26px; padding:3px 5px; max-width:42%; text-align:center; font-size:13px; }
.nac .nac-mn li span { flex:1; min-width:0; }
.nac-material > summary { cursor:pointer; color:var(--na-tx); font-weight:750; line-height:1.5; font-size:14px; }
.nac-material[open] > summary { margin-bottom:12px; }
.nac-tables .nal-tab { display:block; text-align:left; width:100%; }
.nac-pass { padding:12px 0; border-top:1px solid var(--na-bd); }
.nac-pass button:first-child:not(.nal-target) { font:inherit; font-size:14px; color:var(--na-tx); text-align:left; background:transparent; border:0; padding:0; cursor:pointer; }
.nac-pass > button b { color:var(--na-msa); font-size:13px; }
.nac-pass > button:hover { text-decoration:underline; }
.nac-pass p { font-size:14px; line-height:1.55; margin:7px 0; color:var(--na-soft); }
.nac-pass.selected { background:color-mix(in srgb,var(--na-msa) 8%,var(--na-card)); padding:10px; border-left:3px solid var(--na-msa); }
@media(max-width:540px) {
  .nac-home .na-seg button { padding:9px 6px; font-size:12px; }
  .nac-home .nac-resume { flex-wrap:wrap; }
  .nac .nac-blk .nac-box { padding:9px; }
  .nac .nac-blk .nac-tw { max-width:100%; }
}

@media (max-width: 640px) {
  .nac-h { padding:14px; } .nac-h h2 { font-size:19px; }
  .nac-blk { padding:14px 13px; } .nac-blk h3 { font-size:16px; }
  .nac-tldr p, .nac-blk p { font-size:14.5px; }
  .nac-t { font-size:12.5px; min-width:460px; }
  /* Téléphone : chaque ligne devient une fiche (titre = 1re colonne, puis « intitulé : valeur »), sans défilement horizontal */
  .nac-tw:has(> .nac-stk) { overflow:visible; border:0; border-radius:0; }
  .nac-t.nac-stk { min-width:0; font-size:13.5px; display:block; }
  .nac-t.nac-stk thead { display:none; }
  .nac-t.nac-stk tbody { display:grid; gap:8px; }
  .nac-t.nac-stk tr { display:block; border:1px solid var(--na-bd); border-radius:12px; overflow:hidden; background:var(--na-card); }
  .nac-t.nac-stk td, .nac-t.nac-stk th[scope="row"] { display:block; width:auto; min-width:0; border:0; border-top:1px solid var(--na-bd); padding:8px 12px; background:transparent; }
  .nac-t.nac-stk tr:nth-child(even) td { background:transparent; }
  .nac-t.nac-stk tr > :first-child { border-top:0; }
  .nac-t.nac-stk .nac-t0 { background:color-mix(in srgb, var(--na-acc) 12%, var(--na-card)) !important; color:var(--na-tx); font-weight:800; font-size:14px; }
  .nac-t.nac-stk td[data-l]:not(.nac-t0)::before { content:attr(data-l); display:block; margin-bottom:2px; font-size:11px; font-weight:800; letter-spacing:.02em; text-transform:uppercase; color:var(--na-acc); }
  .nac-t.nac-stk td:not(.nac-t0):empty { display:none; }
  .nac-row-t { font-size:13.5px; }
  .nac-part { padding:12px 10px; }
}`;
    document.head.appendChild(s);
})();
