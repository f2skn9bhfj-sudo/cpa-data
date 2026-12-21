// ════════════════════════════════════════════════════════════════════
// 📕 Livres résumés — la NA-CH et le MSA résumés dans l'ordre du livre,
// chapitre par chapitre ; chaque titre garde ses paragraphes (§) / numéros
// marginaux et un bouton 📍 qui ouvre le PDF de l'utilisateur à la page.
// Données : data/normes_livres.json (résumés NA-CH par titre du sommaire,
// sections MSA non couvertes) + leçons MSA de data/normes_cours.json.
// data/normes_complements.json : rubriques détaillées et lectures croisées.
// ════════════════════════════════════════════════════════════════════
const NAL = { data: null, loading: null, book: null, cur: null, q: '', anchor: null };

function _nalState() { try { const s = JSON.parse(localStorage.getItem('swisscpa_na_livres') || '{}') || {}; s.r = s.r || {}; s.last = s.last || {}; return s; } catch (e) { return { r: {}, last: {} }; } }
function _nalSave(s) { try { localStorage.setItem('swisscpa_na_livres', JSON.stringify(s)); } catch (e) {} }

async function _nalLoad() {
    if (NAL.data) return NAL.data;
    if (!NAL.loading) NAL.loading = (async () => {
        const get = async name => {
            const r = await fetch('data/normes_' + name + '.json' + (NA_VER ? '?v=' + NA_VER : ''));
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.json();
        };
        const [d, c, extra] = await Promise.all([get('livres'), _nacLoad(), get('complements')]);
        d.extra = extra;
        // blocs des leçons MSA, rangés par section
        d.bySec = {};
        c.msa.forEach(l => l.blocks.forEach(b => { if (b.sec) (d.bySec[b.sec] = d.bySec[b.sec] || []).push({ h: b.h, md: b.md, l: l.id }); }));
        const A = NA.data;
        for (const [sec, x] of Object.entries(extra.msa)) {
            if (!d.msa[sec] && !d.bySec[sec]) d.msa[sec] = x.text;
        }
        d.nachList = A.blocs.flatMap(b => b.n);
        d.msaList = A.msa.sec.filter(s => s[0] && s[1] === 2).map(s => s[0]);
        d.msaTab = {};
        A.msa.tab.forEach(t => { if (t[3]) (d.msaTab[t[3]] = d.msaTab[t[3]] || []).push(t); });
        NAL.data = d;
        return d;
    })();
    try { return await NAL.loading; } catch (e) { NAL.loading = null; throw e; }
}

// ── Utilitaires ──────────────────────────────────────────────────────
function _nalPBtn(doc, page, y, label) {
    return `<button class="nal-p" onclick="${_naOn('naOpenPdf', doc, page, y || 0, label || '')}" title="Ouvrir ton PDF à cette page">📍 ${_naEsc(_naPageTxt(doc, page))}</button>`;
}
function _nalBloc(id) { return NA.data.blocs.find(b => b.n.includes(id)); }
function _nalMsaEnd(num) {
    const S = NA.data.msa.sec, i = S.findIndex(s => s[0] === num);
    if (i < 0) return null;
    const lv = S[i][1];
    const j = S.findIndex((s, k) => k > i && s[1] <= lv && (s[0] || s[1] === 1));
    return j > 0 ? S[j][3] - 1 : NA.data.meta.msa.pages;
}
function _nalKind(t) {
    if (/^Introduction/.test(t)) return 'intro';
    if (/^Objectif/.test(t)) return 'obj';
    if (/^Définition/.test(t)) return 'def';
    if (/^(Diligences|Exigences)/.test(t)) return 'req';
    if (/^Modalités/.test(t)) return 'app';
    if (/^Annexe/.test(t)) return 'ann';
    return 'other';
}
function _nalRead(key) { return !!_nalState().r[key]; }

// ── Rendu principal ──────────────────────────────────────────────────
async function naLivresRender(b) {
    if (!NAL.data) {
        b.innerHTML = '<div class="na-loading">Chargement des livres résumés…</div>';
        try { await _nalLoad(); } catch (e) { b.innerHTML = '<div class="na-loading">Résumés indisponibles (connexion ?).</div>'; return; }
        if (NA.view !== 'livres') return;
    }
    if (!NAL.book) NAL.book = _nalState().book || 'nach';
    b.innerHTML = NAL.cur ? (NAL.book === 'msa' ? _nalMsaHtml(NAL.cur) : _nalNormHtml(NAL.cur)) : _nalHomeHtml();
    if (NAL.cur) {
        NARep.annotate(b.querySelector('.nal-body'), NAL.book, NAL.cur);
        const jump = b.querySelector('.nr-jump');
        const entries = b.querySelectorAll('.nal-body .nal-l1, .nal-body .nal-sec, .nal-body .nal-line');
        if (jump) {
            for (const node of entries) {
                const title = node.querySelector('span')?.textContent;
                if (!title) continue;
                const ref = node.querySelector('small')?.textContent || '';
                const page = node.querySelector('.nal-p')?.textContent.replace('📍', '').trim() || '';
                const option = new Option([page,ref,title].filter(Boolean).join(' · '),node.id);
                jump.add(option);
            }
            if (!jump.options[1]) jump.hidden = true;
        }
    }
    if (NAL.anchor != null) {
        const el = document.getElementById('nal-a-' + NAL.anchor);
        NAL.anchor = null;
        if (el) naLivreJump(el.id);
    }
}
function naLivreJump(id) {
    const node = document.getElementById(id);
    if (!node) return;
    const plan = node.closest('details');
    if (plan) plan.open = true;
    requestAnimationFrame(() => {
        if (!node.isConnected) return;
        node.scrollIntoView({ block: 'start' });
        node.classList.add('nal-flash');
        setTimeout(() => node.classList.remove('nal-flash'), 1800);
    });
}
function naLivresOpen(book, key, anchor) {
    if (NA.view === 'cours') naCoursRemember();
    if (NA.view === 'complements' && key) NALire.remember();
    NAL.book = book; NAL.cur = key; NAL.anchor = anchor == null ? null : anchor;
    const st = _nalState(); st.book = book; if (key) st.last[book] = key; _nalSave(st);
    if (!NA.data || !document.getElementById('naRoot')) { NA.pending = { view: 'livres' }; navigate('normes'); return; }
    if (NA.view !== 'livres') { naSetView('livres'); return; }
    _naRenderBody(); if (anchor == null) _naScrollTop();
}
function naLivresHome() { NALire.forget(); NAL.cur = null; _naRenderBody(); _naScrollTop(); }
function naLivresBook(b) { NAL.book = b; NAL.cur = null; const st = _nalState(); st.book = b; _nalSave(st); _naRenderBody(); }
function naLivresSearch(q) {
    NAL.q = q;
    const box = document.getElementById('nalToc');
    if (box) box.innerHTML = _nalTocHtml();
}
function naLivresToggleRead() {
    const key = NAL.book + ':' + NAL.cur, st = _nalState();
    if (st.r[key]) delete st.r[key]; else st.r[key] = _naToday();
    _nalSave(st); _naRenderBody();
}
function naLivresStep(d) {
    const L = NAL.book === 'msa' ? NAL.data.msaList : NAL.data.nachList;
    const i = L.indexOf(NAL.cur) + d;
    if (i >= 0 && i < L.length) naLivresOpen(NAL.book, L[i]);
}

// ── Accueil : choix du livre + sommaire miroir ───────────────────────
function _nalHomeHtml() {
    const d = NAL.data, A = NA.data, st = _nalState();
    const nRead = d.nachList.filter(id => st.r['nach:' + id]).length, mRead = d.msaList.filter(id => st.r['msa:' + id]).length;
    const last = st.last[NAL.book];
    const lastLbl = last ? (NAL.book === 'msa' ? 'MSA ' + last + ' — ' + (A.secBy[last] || [])[2] : (A.byId[last] ? A.byId[last].code + ' — ' + A.byId[last].t : '')) : '';
    return `<div class="nal">
      <div class="nal-hero"><div><h2>📕 Les deux livres, résumés chapitre par chapitre</h2>
        <p>Le résumé suit <b>exactement le plan du livre</b> : chaque titre garde ses paragraphes (§) ou ses numéros marginaux, avec un bouton <b>📍 page</b> qui ouvre ton PDF au bon endroit. L'essentiel est gardé : les obligations (« doit »), les seuils et délais, les ajouts suisses.</p></div></div>
      <div class="nal-books">
        <button class="nal-book ${NAL.book === 'nach' ? 'on' : ''}" onclick="naLivresBook('nach')"><span class="nal-book-i">📘</span><span><b>NA-CH</b><small>${A.norms.length} normes · ${A.meta.nach.pages} pages · ${_naEsc(A.meta.nach.edition)}</small><i class="nal-pg"><i style="width:${Math.round(100 * nRead / d.nachList.length)}%"></i></i><small>${nRead}/${d.nachList.length} chapitres lus</small></span></button>
        <button class="nal-book msa ${NAL.book === 'msa' ? 'on' : ''}" onclick="naLivresBook('msa')"><span class="nal-book-i">📗</span><span><b>MSA</b><small>${A.msa.parts.length} parties · ${d.msaList.length} chapitres · ${A.meta.msa.pages} pages · ${_naEsc(A.meta.msa.edition)}</small><i class="nal-pg"><i style="width:${Math.round(100 * mRead / d.msaList.length)}%"></i></i><small>${mRead}/${d.msaList.length} chapitres lus</small></span></button>
      </div>
      ${last && lastLbl ? `<button class="nal-resume" onclick="${_naOn('naLivresOpen', NAL.book, last)}">▶ Reprendre : <b>${_naEsc(lastLbl)}</b></button>` : ''}
      <div class="nal-search"><input type="search" placeholder="${NAL.book === 'msa' ? 'Chercher un titre du MSA (ex. dividende, rotation, groupe)…' : 'Chercher un titre de la NA-CH (ex. seuil, confirmation, continuité)…'}" value="${_naEsc(NAL.q)}" oninput="naLivresSearch(this.value)" aria-label="Chercher dans le sommaire"></div>
      <div class="na-actions"><button class="na-btn sm primary" onclick="NALire.find(NAL.q)">Approfondissements · ${Object.keys(d.extra.msa).length} fiches MSA et ${Object.keys(d.extra.nach).length} lectures croisées</button>
        <button class="na-btn sm" onclick="NARep.fromSearch(NAL.q)">Chercher dans les deux livres →</button></div>
      <div id="nalToc">${_nalTocHtml()}</div>
    </div>`;
}
function _nalTocHtml() {
    const q = NAL.q.trim().toLowerCase();
    if (q.length >= 2) return _nalSearchHtml(q);
    return NAL.book === 'msa' ? _nalMsaToc() : _nalNachToc();
}
function _nalNachToc() {
    const A = NA.data, st = _nalState(), d = NAL.data;
    return A.blocs.map(b => {
        if (!b.n.length) return `<section class="nal-part" style="--c:${b.c}"><h3>${_naEsc(b.t)}</h3><div class="nal-rows">
            <button class="nal-row" onclick="naShowNorm('__gl')"><span class="nal-code">A–Z</span><span class="nal-t">Glossaire : ${A.gl.length} termes FR / EN / DE</span><span class="nal-pp">p. 1077–1099</span></button>
            <button class="nal-row" onclick="naShowNorm('__corr')"><span class="nal-code">FR·EN·DE</span><span class="nal-t">Tableau de correspondance</span><span class="nal-pp">p. 1100–1102</span></button></div></section>`;
        return `<section class="nal-part" style="--c:${b.c}"><h3>${_naEsc(b.t)}</h3><div class="nal-rows">${b.n.map(id => {
            const n = A.byId[id], ok = !!(d.nach[id] && Object.keys(d.nach[id].m).length);
            return `<button class="nal-row ${st.r['nach:' + id] ? 'read' : ''}" onclick="${_naOn('naLivresOpen', 'nach', id)}">
              <span class="nal-code">${_naEsc(_naShort(n))}</span><span class="nal-t">${_naEsc(n.t)}${ok ? '' : ' <em>(plan seul)</em>'}</span>
              <span class="nal-pp">PDF p. ${n.p}–${n.e}</span><span class="nal-ck">${st.r['nach:' + id] ? '✓' : ''}</span></button>`;
        }).join('')}</div></section>`;
    }).join('');
}
function _nalMsaToc() {
    const A = NA.data, st = _nalState();
    const S = A.msa.sec.filter(s => s[0] && s[1] <= 2);
    let html = '', open = false;
    S.forEach(s => {
        if (s[1] === 1) {
            if (open) html += '</div></section>';
            const part = A.msa.parts.find(p => p.n === s[0]);
            html += `<section class="nal-part msa"><h3>Partie ${_naEsc(s[0])} — ${_naEsc(s[2])} <small>${_naEsc(_naPageTxt('msa', s[3]))}</small></h3>${part && part.d ? `<p class="nal-pd">${_naEsc(part.d)}</p>` : ''}<div class="nal-rows">`;
            open = true;
        } else {
            const end = _nalMsaEnd(s[0]);
            html += `<button class="nal-row ${st.r['msa:' + s[0]] ? 'read' : ''}" onclick="${_naOn('naLivresOpen', 'msa', s[0])}">
              <span class="nal-code msa">${_naEsc(s[0])}</span><span class="nal-t">${_naEsc(s[2])}</span>
              <span class="nal-pp">${_naEsc(_naPageTxt('msa', s[3]))}${end && _naPP(end) && _naPP(end) > _naPP(s[3]) ? '–' + _naPP(end) : ''}</span><span class="nal-ck">${st.r['msa:' + s[0]] ? '✓' : ''}</span></button>`;
        }
    });
    if (open) html += '</div></section>';
    return html;
}
function _nalSearchHtml(q) {
    const A = NA.data, out = [];
    const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");
    const qq = norm(q);
    if (NAL.book === 'msa') {
        A.msa.sec.forEach((s, i) => {
            if (!s[0] || s[1] < 2 || !norm(s[2] + ' ' + s[0]).includes(qq)) return;
            const ch = s[0].split('.').slice(0, 2).join('.');
            if (!A.secBy[ch]) return;
            out.push(`<div class="nal-hit"><button class="nal-hit-m" onclick="${_naOn('naLivresOpen', 'msa', ch, s[1] === 2 ? null : 's' + s[0])}"><span class="nal-code msa">${_naEsc(s[0])}</span><span class="nal-t">${_naEsc(s[2])}<small>${_naEsc(A.secBy[ch][2])}</small></span></button>${_nalPBtn('msa', s[3], s[4], 'MSA ' + s[0])}</div>`);
        });
    } else {
        A.norms.forEach(n => {
            if (norm(n.code + ' ' + n.t).includes(qq)) out.push(`<div class="nal-hit"><button class="nal-hit-m" onclick="${_naOn('naLivresOpen', 'nach', n.id)}"><span class="nal-code">${_naEsc(_naShort(n))}</span><span class="nal-t">${_naEsc(n.t)}</span></button>${_nalPBtn('nach', n.p, 0, n.code)}</div>`);
            const r = (NAL.data.nach[n.id] || {}).r || [];
            n.h.forEach((h, i) => {
                if (!norm(h[1]).includes(qq)) return;
                out.push(`<div class="nal-hit"><button class="nal-hit-m" onclick="${_naOn('naLivresOpen', 'nach', n.id, i)}"><span class="nal-code">${_naEsc(_naShort(n))}</span><span class="nal-t">${_naEsc(h[1])}<small>${r[i] ? '§ ' + _naEsc(r[i]) : ''}</small></span></button>${_nalPBtn('nach', h[2], h[3], n.code)}</div>`);
            });
        });
    }
    if (!out.length) return '<div class="na-empty">Aucun titre ne correspond.</div>';
    return `<div class="nal-hits"><p class="nal-hits-n">${out.length > 80 ? '80 premiers titres sur ' + out.length : out.length + ' titre' + (out.length > 1 ? 's' : '')} — touche un titre pour lire son résumé, ou 📍 pour ouvrir le livre.</p>${out.slice(0, 80).join('')}</div>`;
}

// ── Lecture : une norme de la NA-CH ──────────────────────────────────
function _nalTop(label, i, L) {
    return `<div class="nal-top"><button class="na-btn sm" onclick="naLivresHome()">← Sommaire</button>${typeof NAMoteur !== 'undefined' && NAMoteur.returning() ? '<button class="na-btn sm primary" onclick="NAMoteur.back()">← Recherche</button>' : NAC.returnTo ? '<button class="na-btn sm primary" onclick="naCoursBack()">← Cours</button>' : NALire.returning() ? '<button class="na-btn sm primary" onclick="naSetView(&quot;complements&quot;)">← Fiches</button>' : typeof NAAtelier !== 'undefined' && NAAtelier.returning() ? '<button class="na-btn sm primary" onclick="NAAtelier.resume()">← Outils</button>' : NARep.returning() ? '<button class="na-btn sm primary" onclick="NARep.back()">← Repères</button>' : '<span class="nal-top-t">' + label + '</span>'}
      <select class="nr-jump" aria-label="Aller à une rubrique du chapitre" onchange="naLivreJump(this.value);this.selectedIndex=0"><option value="">Aller à une rubrique…</option></select>
      <span class="nal-top-n"><button class="na-btn sm" ${i <= 0 ? 'disabled' : ''} onclick="naLivresStep(-1)" aria-label="Chapitre précédent">‹</button><small>${i + 1}/${L.length}</small><button class="na-btn sm" ${i >= L.length - 1 ? 'disabled' : ''} onclick="naLivresStep(1)" aria-label="Chapitre suivant">›</button></span></div>`;
}
function _nalFoot(L, i, name) {
    const prev = L[i - 1], next = L[i + 1], key = NAL.book + ':' + NAL.cur, read = _nalRead(key);
    return `<div class="nal-foot">
      <button class="na-btn ${read ? '' : 'primary'}" onclick="naLivresToggleRead()">${read ? '✓ Chapitre lu (annuler)' : '✓ Marquer ce chapitre comme lu'}</button>
      <div class="nal-pn">${prev ? `<button class="nal-pnb" onclick="naLivresStep(-1)"><small>‹ Précédent</small>${_naEsc(name(prev))}</button>` : '<span></span>'}
      ${next ? `<button class="nal-pnb nx" onclick="naLivresStep(1)"><small>Suivant ›</small>${_naEsc(name(next))}</button>` : ''}</div></div>`;
}
function _nalNormHtml(id) {
    const A = NA.data, n = A.byId[id], L = NAL.data.nachList, i = L.indexOf(id);
    if (!n) { NAL.cur = null; return _nalHomeHtml(); }
    const R = NAL.data.nach[id] || { r: [], m: {}, w: {} }, bl = _nalBloc(id) || {}, X = R.x || {};
    const ctx = { norm: id };
    const nq = typeof NAQ !== 'undefined' && NAQ.byGroup && NAQ.byGroup[id] ? NAQ.byGroup[id].length : null;
    const rg = R.r || [];
    let html = '', kind = 'other', plan = [];
    const flush = () => {
        if (!plan.length) return;
        html += `<details class="nal-plan"><summary>🗺️ Plan détaillé de cette partie <small>${plan.length} titre${plan.length > 1 ? 's' : ''}</small></summary><div>${plan.join('')}</div></details>`;
        plan = [];
    };
    const line = (h, k) => `<div class="nal-line l${h[0]}" id="nal-a-${k}"><span>${_naEsc(h[1])}</span>${rg[k] ? `<small>§ ${_naEsc(rg[k])}</small>` : ''}${_nalPBtn('nach', h[2], h[3], n.code)}</div>`;
    const cited = (k, par) => new RegExp('§\\s?' + par.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\d-])').test(R.m[k] || '');
    const sw = k => ((R.w || {})[k] || []).map(si => { const s = n.sw[si]; return s && !cited(k, s[0]) ? `<div class="nac-co key nal-sw"><span class="nac-co-i" aria-hidden="true">🇨🇭</span><div><button class="nac-par" onclick="${_naOn('naOpenPar', id, s[0])}">§ ${_naEsc(s[0])}</button> ${_naEsc(s[1])}${s[2] ? ` <small>(${_naEsc(s[2])})</small>` : ''}</div></div>` : ''; }).join('');
    n.h.forEach((h, k) => {
        const md = R.m[k];
        if (h[0] === 1) {
            flush();
            kind = _nalKind(h[1]);
            html += `<h3 class="nal-l1 k-${kind}" id="nal-a-${k}"><span>${_naEsc(h[1])}</span>${rg[k] ? `<small>§ ${_naEsc(rg[k])}</small>` : ''}${_nalPBtn('nach', h[2], h[3], n.code)}</h3>`;
            if (md) html += `<div class="nal-md">${_nacMd(md, ctx)}</div>`;
            if (kind === 'def' && n.def && n.def.length) html += `<div class="nal-defs">${n.def.map(df => `<button class="nal-def" onclick="${_naOn('naOpenPar', id, String(df[1]).replace(/\(.*$/, ''))}">${_naEsc(df[0])} <small>§ ${_naEsc(df[1])}</small></button>`).join('')}</div>`;
            html += sw(k);
            return;
        }
        if (md || ((R.w || {})[k] || []).some(si => n.sw[si] && !cited(k, n.sw[si][0]))) {
            flush();
            html += `<div class="nal-sec l${h[0]}" id="nal-a-${k}"><h4><span>${_naEsc(h[1])}</span>${rg[k] ? `<small>§ ${_naEsc(rg[k])}</small>` : ''}${_nalPBtn('nach', h[2], h[3], n.code)}</h4>${md ? `<div class="nal-md">${_nacMd(md, ctx)}</div>` : ''}${sw(k)}</div>`;
            return;
        }
        if (kind === 'app' || kind === 'ann' || kind === 'other') plan.push(line(h, k));
        else html += line(h, k);
    });
    flush();
    if (n.ann && n.ann.length) {
        html += `<h3 class="nal-l1 k-ann" id="nal-a-ann"><span>Annexes</span><small>${n.ann.length} annexe${n.ann.length > 1 ? 's' : ''}</small>${_nalPBtn('nach', n.ann[0][2], n.ann[0][3], n.code)}</h3>`;
        n.ann.forEach(([k, t, p, y]) => {
            const md = (R.a || {})[String(k)];
            html += `<div class="nal-sec l2" id="nal-a-ann${k}"><h4><span>Annexe ${_naEsc(String(k))} — ${_naEsc(t)}</span>${_nalPBtn('nach', p, y, n.code)}</h4>${md ? `<div class="nal-md">${_nacMd(md, ctx)}</div>` : ''}</div>`;
        });
    }
    const pars = n.par.length;
    return `<div class="nal nal-read">${_nalTop('📘 NA-CH', i, L)}
      <header class="nal-h" style="--c:${bl.c || 'var(--na-acc)'}"><div class="nal-kick">📘 NA-CH · ${_naEsc(bl.t || '')}</div>
        <h2>${_naEsc(n.code || _naShort(n))} <span>${_naEsc(n.t)}</span></h2>
        <div class="nal-meta">PDF p. ${n.p}–${n.e} · ${n.e - n.p + 1} pages · ${pars} paragraphes${n.sw && n.sw.length ? ` · 🇨🇭 ${n.sw.length} ajout${n.sw.length > 1 ? 's' : ''} suisse${n.sw.length > 1 ? 's' : ''}` : ''}</div>
        ${n.ess ? `<p class="nal-ess">${_naEsc(n.ess)}</p>` : ''}${n.mn ? `<p class="nal-mn">🧠 ${_naEsc(n.mn)}</p>` : ''}
        <div class="na-actions">${_nalPBtn('nach', n.bp || n.p, 0, n.code).replace('class="nal-p"', 'class="na-btn primary"').replace('📍 p.', '📍 Ouvrir à la p.')}
          <button class="na-btn" onclick="${_naOn('naCoursOpenNorm', id)}">📖 Cours</button>
          ${nq ? `<button class="na-btn" onclick="${_naOn('naqStartGroup', id)}">❓ ${nq} QCM</button>` : `<button class="na-btn" onclick="${_naOn('naQcm', id)}">❓ QCM</button>`}
          <button class="na-btn" onclick="${_naOn('naShowNorm', id)}">🧭 Fiche</button>
          <button class="na-btn" onclick="naLivresPdf()">📄 PDF</button></div></header>
      ${Object.keys(R.m).length ? '' : '<div class="na-empty">Le résumé de cette norme arrive ; voici déjà son plan complet avec les pages.</div>'}
      ${typeof NAAnalyse === 'undefined' ? '' : NAAnalyse.mini(id)}
      ${NALire.note(id)}
      ${X.retenir ? _nacList('📌 L’essentiel à retenir', 'key', X.retenir, ctx) : ''}
      <div class="nal-body">${html}</div>
      ${_nalExamHtml(X, ctx)}
      ${_nalMsaLinks(n)}
      ${_nalFoot(L, i, x => { const m = A.byId[x]; return m ? (m.code || _naShort(m)) + ' — ' + m.t : x; })}
    </div>`;
}

// ── Couche examen et liens croisés ───────────────────────────────────
function _nalExamHtml(X, ctx) {
    if (!X) return '';
    return (X.pieges && X.pieges.length ? _nacList('⚠️ Pièges d’examen', 'warn', X.pieges, ctx) : '')
        + (X.chiffres && X.chiffres.length ? _nacList('🔢 Chiffres, seuils et délais', 'num', X.chiffres, ctx) : '')
        + (!ctx.norm && X.retenir && X.retenir.length ? _nacList('📌 À retenir', 'key', X.retenir, ctx) : '')
        + (X.quiz && X.quiz.length ? _nacQuiz(X.quiz, ctx) : '');
}
function _nalMsaLinks(n) {
    if (!n.num) return '';
    const S = NA.data.msa.sec.filter(s => s[0] && s[1] >= 3 && (s[7] || []).includes(n.code));
    if (!S.length) return '';
    const row = s => { const ch = s[0].split('.').slice(0, 2).join('.'); return `<div class="nal-hit"><button class="nal-hit-m" onclick="${_naOn('naLivresOpen', 'msa', ch, 's' + s[0])}"><span class="nal-code msa">${_naEsc(s[0])}</span><span class="nal-t">${_naEsc(s[2])}</span></button>${_nalPBtn('msa', s[3], s[4], 'MSA ' + s[0])}</div>`; };
    return `<section class="nac-box nal-links"><h3>📗 Où le MSA en parle <small>${S.length} section${S.length > 1 ? 's' : ''}</small></h3><div class="nal-hits">${S.slice(0, 10).map(row).join('')}</div>${S.length > 10 ? `<details class="nal-plan"><summary>Voir les ${S.length - 10} autres</summary><div class="nal-hits">${S.slice(10).map(row).join('')}</div></details>` : ''}</section>`;
}
function _nalNormLinks(num) {
    const A = NA.data, codes = new Set();
    A.msa.sec.forEach(s => { if (s[0] && (s[0] === num || s[0].startsWith(num + '.'))) (s[7] || []).forEach(c => codes.add(c)); });
    const ns = [...codes].map(c => A.byCode[c]).filter(Boolean).sort((a, b) => a.p - b.p);
    if (!ns.length) return '';
    return `<section class="nac-box nal-links"><h3>📘 Normes citées dans ce chapitre <small>touche pour lire leur résumé</small></h3><div class="nal-chips">${ns.map(n => `<button class="nal-chip" onclick="${_naOn('naLivresOpen', 'nach', n.id)}">${_naEsc(n.code)}</button>`).join('')}</div></section>`;
}
async function naLivresPdf() {
    const root = document.querySelector('#naBody .nal-read');
    if (!root) return;
    const clone = root.cloneNode(true);
    clone.querySelectorAll('.nal-top, .na-actions, .nal-foot, .nal-les, .nal-links, .nr-related button, .nal-source').forEach(e => e.remove());
    clone.querySelectorAll('details').forEach(dt => dt.setAttribute('open', ''));
    clone.querySelectorAll('button.nal-p').forEach(b => { const s = document.createElement('small'); s.textContent = ' (' + b.textContent.replace('📍', '').trim() + ')'; b.replaceWith(s); });
    clone.querySelectorAll('button').forEach(b => { const s = document.createElement('span'); s.innerHTML = b.innerHTML; b.replaceWith(s); });
    clone.querySelectorAll('.nac-q').forEach(q => q.classList.add('on'));
    const title = ((clone.querySelector('h2') || {}).textContent || 'Livre résumé').replace(/\s+/g, ' ').trim();
    const html = clone.innerHTML;
    if (window.swisscpaPdf && window.swisscpaPdf.make) {
        try { await window.swisscpaPdf.make({ title, html, filename: 'resume-' + NAL.book + '-' + String(NAL.cur).replace(/[^\w.-]/g, '') }); return; }
        catch (e) { console.warn('PDF', e); }
    }
    const w = window.open('', '_blank');
    if (w) { w.document.write('<meta charset="utf-8"><title>' + _naEsc(title) + '</title>' + html); w.document.close(); w.print(); }
}

// ── Lecture : un chapitre du MSA ─────────────────────────────────────
function _nalMsaHtml(num) {
    const A = NA.data, d = NAL.data, L = d.msaList, i = L.indexOf(num), S = A.msa.sec;
    const ch = A.secBy[num];
    if (!ch) { NAL.cur = null; return _nalHomeHtml(); }
    const partN = num.split('.')[0], part = A.msa.parts.find(p => p.n === partN) || {};
    const end = _nalMsaEnd(num);
    const nm = (s) => s[5] != null ? `<small>Nm ${s[5]}${s[6] != null && s[6] !== s[5] ? '–' + s[6] : ''}</small>` : '';
    const blocks = (sec) => (d.bySec[sec] || []).map(b => `<div class="nal-blk"><h5>${_naEsc(b.h)} <button class="nal-les" onclick="${_naOn('naCoursOpen', b.l)}" title="Ouvrir la leçon complète">📖 leçon</button></h5><div class="nal-md">${_nacMd(b.md)}</div></div>`).join('')
        + (d.msa[sec] ? `<div class="nal-blk"><div class="nal-md">${_nacMd(d.msa[sec])}</div>${NALire.related(sec)}</div>` : '')
        + (d.msaTab[sec] || []).map(t => `<button class="nal-tab" onclick="${_naOn('NAAtelier.openTable', t[0])}">📊 Tableau ${t[0]} — ${_naEsc(t[1])} <small>p. ${t[2]}</small></button>`).join('');
    let html = blocks(num);
    const idx = S.findIndex(s => s[0] === num);
    for (let k = idx + 1; k < S.length; k++) {
        const s = S[k];
        if (!s[0] || s[1] <= 2) break;
        const content = blocks(s[0]);
        if (s[1] === 3) html += `<h3 class="nal-l1" id="nal-a-s${s[0]}"><span><b>${_naEsc(s[0])}</b> ${_naEsc(s[2])}</span>${nm(s)}${_nalPBtn('msa', s[3], s[4], 'MSA ' + s[0])}</h3>${content}`;
        else if (content) html += `<div class="nal-sec l${s[1]}" id="nal-a-s${s[0]}"><h4><span><b>${_naEsc(s[0])}</b> ${_naEsc(s[2])}</span>${nm(s)}${_nalPBtn('msa', s[3], s[4], 'MSA ' + s[0])}</h4>${content}</div>`;
        else html += `<div class="nal-line l${s[1]}" id="nal-a-s${s[0]}"><span><b>${_naEsc(s[0])}</b> ${_naEsc(s[2])}</span>${nm(s)}${_nalPBtn('msa', s[3], s[4], 'MSA ' + s[0])}</div>`;
    }
    const pe = end && _naPP(end), ps = _naPP(ch[3]);
    // leçons du chapitre : l'essentiel en tête, chiffres / pièges / à retenir / quiz à la fin
    const lessons = (NAC.data ? NAC.data.msa : []).filter(l => l.secs.some(x => x === num || x.startsWith(num + '.')));
    const uniq = arr => [...new Set(arr)];
    const MX = { retenir: uniq(lessons.flatMap(l => l.retenir || [])), pieges: uniq(lessons.flatMap(l => l.pieges || [])), chiffres: uniq(lessons.flatMap(l => l.chiffres || [])), quiz: lessons.flatMap(l => l.quiz || []) };
    if (d.msaX && d.msaX[num]) { const e = d.msaX[num]; ['retenir', 'pieges', 'chiffres'].forEach(k => { MX[k] = uniq(MX[k].concat(e[k] || [])); }); MX.quiz = MX.quiz.concat(e.quiz || []); }
    const ess = lessons.length ? `<section class="nac-box key nal-ess-box"><h3>🎯 L'essentiel du chapitre</h3>${lessons.map(l => `<div class="nal-ess-l"><b>${_naEsc(l.t)}</b><div class="nal-md">${_nacMd(l.tldr)}</div><button class="nal-les" onclick="${_naOn('naCoursOpen', l.id)}">📖 leçon complète · ⏱ ${l.min} min</button></div>`).join('')}</section>` : '';
    return `<div class="nal nal-read">${_nalTop('📗 MSA', i, L)}
      <header class="nal-h msa"><div class="nal-kick">📗 MSA · Partie ${_naEsc(partN)} — ${_naEsc(part.t || '')}</div>
        <h2>${_naEsc(num)} <span>${_naEsc(ch[2])}</span></h2>
        <div class="nal-meta">${_naEsc(_naPageTxt('msa', ch[3]))}${pe && ps && pe > ps ? '–' + pe + ' · ' + (pe - ps + 1) + ' pages' : ''}${ch[5] != null ? ' · Nm ' + ch[5] + (ch[6] != null ? '–' + ch[6] : '') : ''}</div>
        ${A.msa.chap[num] ? `<p class="nal-ess">${_naEsc(A.msa.chap[num])}</p>` : ''}
        <div class="na-actions">${_nalPBtn('msa', ch[3], ch[4], 'MSA ' + num).replace('class="nal-p"', 'class="na-btn primary"').replace('📍 p.', '📍 Ouvrir à la p.')}
          <button class="na-btn" onclick="${_naOn('naCoursOpenMsa', num)}">📖 Cours</button>
          <button class="na-btn" onclick="${_naOn('naQcm', 'msa' + ({ I: 1, II: 2, III: 3, IV: 4, V: 5 }[partN] || ''))}">❓ QCM de la partie</button>
          <button class="na-btn" onclick="naLivresPdf()">📄 PDF</button></div></header>
      ${partN === 'IV' ? '<p class="na-tip"><b>Attention aux éditions.</b> Le MSA 2024 présente l’audit de groupe selon la NA-CH 2022 (IV.1.3, p. 549, Nm 17). Pour les diligences de la norme révisée, compare avec <button class="na-btn sm" onclick="naLivresOpen(&quot;nach&quot;,&quot;isa600&quot;)">ISA-CH 600 révisée</button>.</p>' : ''}
      ${typeof NAAnalyse === 'undefined' ? '' : NAAnalyse.mini(num)}
      ${ess}
      <div class="nal-body">${html}</div>
      ${_nalExamHtml(MX, {})}
      ${_nalNormLinks(num)}
      ${_nalFoot(L, i, x => 'MSA ' + x + ' — ' + ((A.secBy[x] || [])[2] || ''))}
    </div>`;
}

// ── Styles ───────────────────────────────────────────────────────────
// Compléments de lecture. Les renvois sont résolus depuis l'index des deux livres,
// sans recopier de pages ou de numéros marginaux dans le fichier rédactionnel.
const NALire = (() => {
    'use strict';
    const esc = _naEsc, byId = id => document.getElementById(id);
    const clean = s => _naN(s).replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim();
    const batch = 12;
    let q = '', group = '', limit = batch, origin = null, index;
    function chapter(sec) { return _naSecChap(sec); }
    function msaLabel(s) {
        const nm = s[5] == null ? '' : ' · Nm ' + s[5] + (s[6] && s[6] !== s[5] ? '–' + s[6] : '');
        return 'MSA ' + s[0] + ' · ' + _naPageTxt('msa',s[3]) + nm;
    }
    function normLabel(id, par) {
        const n = NA.data.byId[id];
        return _naShort(n) + ' § ' + par + ' · PDF p. ' + n.pm[par][1];
    }
    function links(sec, id, par, cross = false) {
        const n = NA.data.byId[id];
        const at = cross || !n ? 'lecture' : NARep.anchor(n,n.pm[par]) ?? 'lecture';
        const s = NA.data.secBy[sec];
        const msa = `<span><button class="nal-target msa" onclick="${_naOn('naLivresOpen','msa',chapter(sec),'s'+sec)}" title="Lire le passage du manuel">${esc(msaLabel(s))} →</button>
            <button class="nal-source" aria-label="Ouvrir mon PDF du MSA à cette page" onclick="${_naOn('naOpenSec',sec)}">PDF</button></span>`;
        const na = !id ? '' : `<span><button class="nal-target" onclick="${_naOn('naLivresOpen','nach',id,at)}" title="Lire la norme résumée">${esc(normLabel(id,par))} →</button>
            <button class="nal-source" aria-label="Ouvrir mon PDF des NA-CH à ce paragraphe" onclick="${_naOn('naOpenPar',id,par)}">PDF</button></span>`;
        return { msa, na };
    }
    function note(id) {
        const x = NAL.data.extra.nach[id];
        if (!x) return '';
        const ref = links(x.sec,id,x.par);
        return `<section class="nal-note" id="nal-a-lecture"><small>Lecture croisée · ${esc(NA.data.secBy[x.sec][2])}</small>
            <h3>${esc(x.title)}</h3><p>${_naMd(x.text)}</p><div class="nal-sources">${ref.msa}
            <button class="nal-target" onclick="${_naOn('naOpenPar',id,x.par)}">${esc(normLabel(id,x.par))}</button></div></section>`;
    }
    function related(sec) {
        const x = NAL.data.extra.msa[sec];
        if (!x || !x.norm) return '';
        return `<div class="nal-sources">${links(sec,x.norm,x.par).na}</div>`;
    }
    function rows() {
        if (index) return index;
        const data = NAL.data.extra;
        const build = (key, x, nach) => {
            const sec = nach ? x.sec : key, id = nach ? key : x.norm;
            const s = NA.data.secBy[sec], n = NA.data.byId[id];
            const title = nach ? x.title : s[2];
            const parent = NA.data.secBy[sec.slice(0,sec.lastIndexOf('.'))];
            const topic = nach ? _naShort(n) : parent[2];
            const code = nach ? 'NA-CH' : 'MSA ' + sec;
            const head = clean([code,title,topic,n && _naShort(n),x.par].join(' '));
            const full = clean([head,x.text,sec,s[2],n?.t,msaLabel(s),n && normLabel(id,x.par)].join(' '));
            return { key, id, par:x.par, sec, title, topic, text:x.text, nach, head, full, page:_naPP(s[3]) };
        };
        index = Object.entries(data.nach).map(([k,x]) => build(k,x,true))
            .concat(Object.entries(data.msa).map(([k,x]) => build(k,x,false)));
        return index;
    }
    function matches() {
        const phrase = clean(q);
        const page = /^(?:msa\s*)?(?:p(?:age)?\.?\s*)(\d+)$/i.exec(q.trim());
        const nm = /^(?:msa\s*)?(?:([ivx]+)\s+)?nm\.?\s*(\d+)$/i.exec(q.trim());
        const ref = /^(?:msa\s*)?([ivx]+(?:\.\d+)+)$/i.exec(q.trim());
        const norm = /^(isa|nas|isqm)(?:[ -]?ch)?\s*(\d{1,3})(?:(?:\s*[§.]\s*|\s+)(a?\d+(?:-\d+)?))?$/i.exec(q.trim());
        const parts = phrase.split(' ').filter(t => t && !/^(le|la|les|du|de|des|un|une|d|l|et|sur|au|en)$/.test(t));
        const found = rows().filter(r => {
            if (group && group !== (r.nach ? 'nach' : 'msa') && (r.nach || chapter(r.sec) !== group)) return false;
            if (norm) return r.id === norm[1].toLowerCase() + norm[2] && (!norm[3] || r.par === norm[3].toUpperCase());
            if (nm) {
                const s = NA.data.secBy[r.sec], value = Number(nm[2]);
                return (!nm[1] || r.sec.startsWith(nm[1].toUpperCase()+'.')) && s[5] != null && s[5] <= value && (s[6] ?? s[5]) >= value;
            }
            if (page) return r.page === Number(page[1]);
            if (ref) return r.sec === ref[1].toUpperCase() || r.sec.startsWith(ref[1].toUpperCase()+'.');
            return parts.every(t => r.full.includes(t) || (t.length > 4 && t.endsWith('s') && r.full.includes(t.slice(0,-1))));
        });
        if (nm) return found.sort((a,b) => b.sec.split('.').length - a.sec.split('.').length);
        if (phrase) {
            const rank = r => (norm && r.nach ? 16 : 0) + (clean(r.title).includes(phrase) ? 8 : 0) + (r.head.includes(phrase) ? 4 : 0)
                + (r.full.includes(phrase) ? 2 : 0) + parts.filter(t => r.head.includes(t)).length;
            found.sort((a,b) => rank(b)-rank(a));
        }
        return found;
    }
    function card(x) {
        const ref = links(x.sec,x.id,x.par,x.nach);
        return `<article class="nal-note${x.nach ? '' : ' ms'}"><small>${x.nach ? 'NA-CH' : 'MSA'} · ${esc(x.topic)}</small>
            <h3>${esc(x.title)}</h3><p>${_naMd(x.text)}</p>
            <div class="nal-sources">${x.nach ? ref.na + ref.msa : ref.msa + ref.na}</div></article>`;
    }
    function list() {
        const found = matches(), count = found.length;
        const more = count > limit ? `<button class="na-btn" onclick="NALire.more()">Afficher la suite · ${count-limit} autre${count-limit===1?'':'s'}</button>` : '';
        return `<p class="nal-meta" role="status">${count} fiche${count===1?'':'s'} · ${found.filter(r=>r.nach).length} NA-CH · ${found.filter(r=>!r.nach).length} MSA</p>
            ${count ? found.slice(0,limit).map(card).join('') : '<p class="na-tip">Aucune fiche pour ces critères. Essaie un mot plus court ou sélectionne les deux livres.</p>'}${more}`;
    }
    function update() {
        const box = byId('nal-more-results');
        if (box) box.innerHTML = list();
    }
    function filter(text, book) {
        q = text; group = book; limit = batch;
        byId('nal-more-query').value = q;
        byId('nal-more-filter').value = group;
        update();
    }
    function layout() {
        const chapters = new Set(rows().filter(r=>!r.nach).map(r=>chapter(r.sec)));
        const options = [['','Les deux livres'],['nach','NA-CH · lectures croisées'],['msa','MSA · toutes les fiches'],
            ...Array.from(chapters, key => [key, key + ' · ' + NA.data.secBy[key][2]])];
        const keys = ['Postposition','Contrôle interne','Stocks','Dividende','Opinion','Audit de groupe'];
        return `<div class="nal nal-more"><header class="nal-hero"><h2>Approfondissements</h2>
            <p>Lis une notion, puis touche sa référence pour la retrouver dans le résumé. Les pages du <b>MSA</b> suivent le livre imprimé. Pour les <b>NA-CH</b>, repère la norme et le paragraphe. Les boutons PDF ouvrent tes exemplaires personnels.</p>
            <div class="nal-tools nal-search">
              <input type="search" id="nal-more-query" placeholder="Thème, ISA 315, p. 389, III Nm 1256…" aria-label="Chercher dans les approfondissements" value="${esc(q)}" oninput="NALire.search(this.value)">
              <select aria-label="Filtrer par livre ou chapitre" id="nal-more-filter" onchange="NALire.group(this.value)">${options.map(([k,t])=>`<option value="${esc(k)}"${k===group?' selected':''}>${esc(t)}</option>`).join('')}</select>
              <button class="na-btn sm" onclick="NALire.filter('','')">Tout afficher</button>
            </div>
            <div class="na-actions">${keys.map(t=>`<button class="na-btn sm" onclick="${_naOn('NALire.filter',t,'')}">${esc(t)}</button>`).join('')}</div>
          </header><div id="nal-more-results">${list()}</div></div>`;
    }
    async function render(b) {
        if (!NAL.data) {
            b.innerHTML = '<div class="na-loading">Chargement des approfondissements…</div>';
            try { await _nalLoad(); }
            catch (_) {
                if (NA.view === 'complements') b.innerHTML = '<p class="na-tip">Lecture indisponible. <button class="na-btn sm" onclick="naSetView(\'complements\')">Réessayer</button></p>';
                return;
            }
        }
        if (NA.view !== 'complements' || !b.isConnected) return;
        b.innerHTML = layout();
        if (origin != null) {
            const y = origin; origin = null;
            requestAnimationFrame(() => { if (NA.view === 'complements' && b.isConnected) window.scrollTo(0,y); });
        }
    }
    function route(hash) {
        if (hash === '#livres') { origin = null; NAL.book = 'nach'; NAL.q = ''; NAL.cur = NAL.anchor = null; normesOpenView('livres'); return true; }
        const m = /^#approfondissements(?:\/([^/]+))?$/.exec(hash);
        if (!m) return false;
        try { q = decodeURIComponent(m[1] || '').slice(0,160); } catch (_) { q = ''; }
        group = ''; limit = batch; origin = null;
        normesOpenView('complements');
        return true;
    }
    return { render, route, filter, related, note,
        find(text) { q = text; group = ''; limit = batch; origin = null; naSetView('complements'); },
        search(text) { q = text; limit = batch; update(); },
        group(book) { group = book; limit = batch; update(); },
        more() { limit += batch; update(); },
        remember() { origin = window.scrollY; },
        returning: () => origin != null,
        forget() { origin = null; }
    };
})();

(function _nalStyles() {
    if (document.getElementById('nalStyles')) return;
    const s = document.createElement('style');
    s.id = 'nalStyles';
    s.textContent = `
.nal-more, .nal-note { min-width:0; overflow-wrap:anywhere; }
.nal-more .na-actions { margin:10px 0 0; gap:6px; }
.nal .nal-tools { display:grid; grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) auto; margin-top:14px; gap:8px; }
.nal .nal-tools input,.nal-tools select { margin:0; width:100%; min-width:0; padding:10px 12px; font:inherit; font-size:15px; color:var(--na-tx); border:1px solid var(--na-bd); border-radius:10px; background:var(--na-card); }
.nal-note { --nal-tint:var(--na-acc); padding:16px 18px; border-radius:14px; background:var(--na-card); margin:0 0 12px; border:1px solid var(--na-bd); border-left:4px solid var(--nal-tint); scroll-margin-top:calc(var(--tabbar-h,52px) + 152px); }
.nal-note.ms { --nal-tint:var(--na-msa); }
.nal-note small { font-size:12px; font-weight:700; color:var(--nal-tint); }
.nal-note h3 { font-size:17px; line-height:1.35; margin:5px 0; color:var(--na-tx); }
.nal-note p { font-size:15px; line-height:1.6; color:var(--na-soft); margin:6px 0; max-width:86ch; }
.nal-sources { display:flex; flex-wrap:wrap; gap:8px; margin-top:10px; }
.nal-sources span { display:flex; min-width:0; flex-wrap:nowrap; max-width:100%; }
.nal-target,.nal-source { font:inherit; font-size:12.5px; font-weight:700; padding:7px 9px; border-radius:9px; background:var(--na-card2); color:var(--na-acc); border:1px solid var(--na-bd); cursor:pointer; text-align:left; }
.nal-target.msa { color:var(--na-msa); }
span > .nal-target { border-radius:9px 0 0 9px; min-width:0; }
.nal-source { border-radius:0 9px 9px 0; color:var(--na-soft); margin-left:-1px; background:var(--na-card); }
.nal-sources button:hover { text-decoration:underline; }
@media(max-width:640px) {
  .nal .nal-tools { grid-template-columns:minmax(0,1fr) auto; }
  .nal .nal-tools input { grid-column:1/-1; font-size:16px; }
  .nal-note { padding:12px; }
  .nal-sources span { width:100%; }
  .nal-sources span > .nal-target { flex:1; }
  .nal-target,.nal-source { min-height:38px; }
}
.nal { max-width:980px; margin:0 auto; }
.nal-hero { padding:16px 18px; border-radius:18px; border:1px solid var(--na-bd); background:linear-gradient(135deg, color-mix(in srgb, var(--na-acc) 10%, var(--na-card)), var(--na-card)); margin-bottom:12px; }
.nal-hero h2 { margin:0 0 6px; font-size:20px; color:var(--na-tx); } .nal-hero p { margin:0; color:var(--na-soft); font-size:14px; line-height:1.55; }
.nal-books { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px; }
.nal-book { display:flex; gap:12px; align-items:center; text-align:left; padding:12px 14px; border-radius:16px; border:2px solid var(--na-bd); background:var(--na-card); color:var(--na-tx); font:inherit; cursor:pointer; }
.nal-book.on { border-color:var(--na-acc); background:color-mix(in srgb, var(--na-acc) 8%, var(--na-card)); }
.nal-book.msa.on { border-color:var(--na-msa); background:color-mix(in srgb, var(--na-msa) 8%, var(--na-card)); }
.nal-book > span:last-child { display:flex; flex-direction:column; gap:3px; flex:1; min-width:0; } .nal-book b { font-size:16px; } .nal-book small { color:var(--na-mut); font-size:12px; }
.nal-book-i { font-size:30px; }
.nal-pg { display:block; height:6px; border-radius:6px; background:var(--na-card2); overflow:hidden; } .nal-pg i { display:block; height:100%; background:var(--na-ok); }
.nal-resume { display:block; width:100%; text-align:left; margin:0 0 10px; padding:10px 14px; border-radius:14px; border:1px dashed var(--na-bd); background:var(--na-card); color:var(--na-soft); font:inherit; font-size:14px; cursor:pointer; }
.nal-resume b { color:var(--na-tx); }
.nal-search input { width:100%; box-sizing:border-box; padding:11px 14px; border-radius:14px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-tx); font:inherit; font-size:15px; margin-bottom:12px; }
.nal-part { margin:0 0 12px; padding:10px; border-radius:16px; border:1px solid var(--na-bd); background:var(--na-card); border-left:4px solid var(--c, var(--na-acc)); }
.nal-part.msa { --c:var(--na-msa); }
.nal-part h3 { margin:2px 4px 8px; font-size:15px; color:var(--na-tx); } .nal-part h3 small { font-weight:500; color:var(--na-mut); font-size:12px; margin-left:6px; }
.nal-pd { margin:-4px 4px 8px; font-size:12.5px; color:var(--na-mut); }
.nal-rows { display:flex; flex-direction:column; gap:5px; }
.nal-row { display:grid; grid-template-columns:auto minmax(0,1fr) auto 18px; align-items:center; gap:10px; padding:8px 10px; border-radius:12px; border:1px solid var(--na-bd); background:var(--na-card2); color:var(--na-tx); font:inherit; text-align:left; cursor:pointer; }
.nal-row:hover { border-color:var(--c, var(--na-acc)); } .nal-row.read { opacity:.78; } .nal-row.read .nal-ck { color:var(--na-ok); font-weight:800; }
.nal-code { padding:2px 8px; border-radius:8px; font-size:12px; font-weight:800; white-space:nowrap; background:color-mix(in srgb, var(--na-acc) 14%, transparent); color:var(--na-acc); }
.nal-code.msa { background:color-mix(in srgb, var(--na-msa) 14%, transparent); color:var(--na-msa); }
.nal-t { font-size:14px; line-height:1.35; } .nal-t em { color:var(--na-mut); font-size:12px; } .nal-t small { display:block; color:var(--na-mut); font-size:12px; }
.nal-pp { font-size:12px; color:var(--na-mut); white-space:nowrap; }
.nal-hits { display:flex; flex-direction:column; gap:5px; } .nal-hits-n { margin:0 0 6px; font-size:12.5px; color:var(--na-mut); }
.nal-hit { display:flex; gap:8px; align-items:center; padding:6px 8px; border-radius:12px; border:1px solid var(--na-bd); background:var(--na-card); }
.nal-hit-m { flex:1; min-width:0; display:flex; gap:10px; align-items:center; background:none; border:0; padding:0; color:var(--na-tx); font:inherit; text-align:left; cursor:pointer; }
.nal-p { flex:none; padding:3px 9px; border-radius:999px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-acc); font:inherit; font-size:12px; font-weight:700; cursor:pointer; white-space:nowrap; }
.nal-p:hover { border-color:var(--na-acc); }
.nal-top { position:sticky; top:var(--na-sticky, 0px); z-index:5; display:flex; align-items:center; gap:10px; padding:8px 0; background:var(--na-bg, transparent); backdrop-filter:blur(6px); }
.nal-top-t { flex:1; font-weight:700; color:var(--na-soft); font-size:13px; } .nal-top-n { display:flex; align-items:center; gap:6px; } .nal-top-n small { color:var(--na-mut); }
.nal-h { padding:16px 18px; border-radius:18px; border:1px solid var(--na-bd); border-top:5px solid var(--c, var(--na-acc)); background:var(--na-card); margin-bottom:14px; }
.nal-h.msa { --c:var(--na-msa); }
.nal-kick { font-size:12px; font-weight:800; letter-spacing:.02em; color:var(--c, var(--na-acc)); text-transform:uppercase; }
.nal-h h2 { margin:6px 0 4px; font-size:22px; color:var(--na-tx); } .nal-h h2 span { font-weight:600; color:var(--na-soft); font-size:18px; }
.nal-meta { font-size:12.5px; color:var(--na-mut); margin-bottom:8px; }
.nal-ess { margin:0 0 6px; font-size:14.5px; line-height:1.55; color:var(--na-tx); } .nal-mn { margin:0 0 8px; font-size:13.5px; color:var(--na-soft); }
.nal-body { display:flex; flex-direction:column; gap:8px; }
.nal-l1 { display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin:14px 0 2px; padding:10px 12px; border-radius:14px; background:color-mix(in srgb, var(--na-acc) 9%, var(--na-card)); color:var(--na-tx); font-size:16.5px; scroll-margin-top:140px; }
.nal-read .nal-h.msa ~ .nal-body .nal-l1 { background:color-mix(in srgb, var(--na-msa) 9%, var(--na-card)); }
.nal-l1 > span { flex:1; min-width:0; } .nal-l1 small, .nal-sec h4 small, .nal-line small { color:var(--na-mut); font-weight:600; font-size:12px; white-space:nowrap; }
.nal-l1.k-req { background:color-mix(in srgb, var(--na-ok) 12%, var(--na-card)); }
.nal-l1.k-app, .nal-l1.k-ann { background:var(--na-card2); }
.nal-sec { padding:10px 12px; border-radius:14px; border:1px solid var(--na-bd); background:var(--na-card); scroll-margin-top:140px; }
.nal-sec.l3, .nal-sec.l4, .nal-sec.l5 { margin-left:14px; }
.nal-sec h4 { display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin:0 0 4px; font-size:15px; color:var(--na-tx); } .nal-sec h4 > span { flex:1; min-width:0; }
.nal-md { font-size:14.5px; line-height:1.6; color:var(--na-tx); } .nal-md p { margin:6px 0; } .nal-md .nac-l { margin:6px 0; padding-left:20px; } .nal-md li { margin:3px 0; }
.nal-line { display:flex; align-items:center; gap:10px; padding:4px 10px; font-size:13.5px; color:var(--na-soft); border-left:2px solid var(--na-bd); scroll-margin-top:140px; }
.nal-line > span { flex:1; min-width:0; } .nal-line.l3 { margin-left:14px; } .nal-line.l4 { margin-left:28px; font-size:13px; } .nal-line.l5, .nal-line.l6 { margin-left:42px; font-size:12.5px; }
.nal-plan { border-radius:14px; border:1px dashed var(--na-bd); background:var(--na-card); }
.nal-plan summary { padding:9px 12px; cursor:pointer; font-weight:700; font-size:13.5px; color:var(--na-soft); } .nal-plan summary small { color:var(--na-mut); font-weight:500; }
.nal-plan > div { padding:0 8px 8px; display:flex; flex-direction:column; gap:2px; }
.nal-defs { display:flex; flex-wrap:wrap; gap:6px; } .nal-def { padding:5px 10px; border-radius:999px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-tx); font:inherit; font-size:12.5px; cursor:pointer; } .nal-def small { color:var(--na-mut); }
.nal-sw { margin-top:6px; }
.nal-blk { padding:10px 12px; border-radius:14px; border:1px solid var(--na-bd); background:var(--na-card); }
.nal-blk h5 { margin:0 0 4px; font-size:14.5px; color:var(--na-tx); display:flex; gap:8px; align-items:center; justify-content:space-between; }
.nal-les { flex:none; padding:2px 8px; border-radius:999px; border:1px solid var(--na-bd); background:var(--na-card2); color:var(--na-soft); font:inherit; font-size:11.5px; cursor:pointer; }
.nal-tab { align-self:flex-start; padding:6px 10px; border-radius:10px; border:1px solid var(--na-bd); background:var(--na-card2); color:var(--na-tx); font:inherit; font-size:13px; cursor:pointer; text-align:left; } .nal-tab small { color:var(--na-mut); }
.nal-ess-box .nal-ess-l { padding:8px 0; border-top:1px dashed var(--na-bd); } .nal-ess-box .nal-ess-l:first-of-type { border-top:0; }
.nal-ess-box .nal-les { margin-top:4px; }
.nal-links { margin-top:10px; } .nal-links h3 small { font-weight:500; color:var(--na-mut); font-size:12px; }
.nal-chips { display:flex; flex-wrap:wrap; gap:6px; }
.nal-chip { padding:5px 10px; border-radius:999px; border:1px solid var(--na-bd); background:var(--na-card2); color:var(--na-acc); font:inherit; font-size:12.5px; font-weight:700; cursor:pointer; }
.nal-read > .nac-box { margin:12px 0; }
.nal-flash { outline:3px solid color-mix(in srgb, #f59e0b 70%, transparent); outline-offset:2px; }
.nal-foot { margin:18px 0 8px; display:flex; flex-direction:column; gap:10px; align-items:stretch; }
.nal-pn { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.nal-pnb { display:flex; flex-direction:column; gap:3px; text-align:left; padding:10px 12px; border-radius:14px; border:1px solid var(--na-bd); background:var(--na-card); color:var(--na-tx); font:inherit; font-size:13.5px; cursor:pointer; } .nal-pnb.nx { text-align:right; grid-column:2; } .nal-pnb small { color:var(--na-mut); }
@media (max-width: 640px) {
  .nal-books { grid-template-columns:1fr; }
  .nal-row { grid-template-columns:minmax(0,1fr) auto 14px; grid-template-areas:'c pp ck' 't t t'; row-gap:3px; }
  .nal-row .nal-code { grid-area:c; justify-self:start; } .nal-row .nal-t { grid-area:t; } .nal-row .nal-pp { grid-area:pp; } .nal-row .nal-ck { grid-area:ck; }
  .nal-h h2 { font-size:19px; } .nal-h h2 span { display:block; font-size:15.5px; margin-top:2px; }
  .nal-l1 { font-size:15px; } .nal-sec.l3, .nal-sec.l4, .nal-sec.l5 { margin-left:6px; }
  .nal-line.l3 { margin-left:6px; } .nal-line.l4 { margin-left:12px; } .nal-line.l5, .nal-line.l6 { margin-left:18px; }
  .nal-md { font-size:14px; }
  .nal-pn { grid-template-columns:1fr; } .nal-pnb.nx { grid-column:1; }
  .nal-hit-m .nal-code { display:none; }
}`;
    document.head.appendChild(s);
})();
