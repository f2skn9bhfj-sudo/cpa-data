// Repérage dans les livres papier. Les pages, paragraphes et Nm sont résolus
// depuis le même index que le lecteur. Aucune lecture des PDF personnels.
const NARep = (() => {
    'use strict';
    const esc = _naEsc, key = 'swisscpa_na_reperes';
    const el = id => document.getElementById(id);
    let cases, loading, index, stats, run, origin, timer, expanded = '', query = '', group = '', filter = '';
    let limit = 6;
    const norm = s => _naN(s).replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
    const words = q => norm(q).split(' ').filter(t => !/^(de|du|des|les?|la|un|une|et|en|sur|au|aux|d|l|a|dans|pour|quels?|quelle|est|il|fait|que)$/.test(t) && t);
    const plain = s => String(s || '').replace(/\[\[(?:msa|nach):(.+?)\]\]/g, '$1').replace(/[*|#]/g, '').replace(/\s+/g, ' ').replace(/^[•-] /, '').trim();
    const match = (text, tokens) => tokens.every(t => text.includes(t) || (t.length > 4 && t.endsWith('s') && text.includes(t.slice(0, -1))));
    const num = (a, b) => a == null ? '' : a + (b && b !== a ? '–' + b : '');
    const nms = s => s[5] ? 'Nm ' + num(s[5], s[6]) : '';
    const buttons = (fn, label, cls = '') => `<button class="na-btn ${cls}" onclick="NARep.${fn}">${label}</button>`;
    const lookup = id => cases.find(c => c.id === id);
    const table = id => NA.data.msa.tab.find(t => t[0] === id);
    const stat = id => stats[id] || {};
    function read() {
        try {
            const v = JSON.parse(localStorage.getItem(key));
            if (v && typeof v === 'object' && !Array.isArray(v)) return v;
        } catch (_) {}
        return {};
    }
    function save() {
        try { localStorage.setItem(key, JSON.stringify(stats)); }
        catch (_) { _naToast('Sauvegarde indisponible sur cet appareil.'); }
    }
    function load() {
        if (cases) return Promise.resolve();
        if (!loading) loading = fetch('data/normes_reperes.json' + (NA_VER ? '?v=' + NA_VER : ''))
            .then(r => { if (!r.ok) throw Error(r.status); return r.json(); })
            .then(data => {
                cases = data.map(c => {
                    const n = NA.data.byId[c.norm], s = NA.data.secBy[c.sec];
                    const terms = [c.title, c.tags, n.code, c.par, c.sec, s[2], c.table && 'tableau ' + c.table].join(' ');
                    return { ...c, titleKey: norm(c.title), terms: norm(terms), text: norm([terms, c.q, c.answer, c.trap].join(' ')) };
                });
                stats = read();
            }).finally(() => { loading = null; });
        return loading;
    }

    // La position dans le livre évite d'interpréter « 45-1 » comme une plage.
    function anchor(n, hit) {
        let at = null;
        n.h.forEach((h, i) => {
            if (h[2] < hit[1] || (h[2] === hit[1] && h[3] <= hit[2] + 1)) at = i;
        });
        if (/^Ann\d+\./.test(hit[0])) return 'ann' + hit[0].split('.')[0].slice(3);
        return at;
    }
    function section(part, number) {
        return NA.data.msa.sec.filter(s => s[0].startsWith(part + '.') && s[5] && s[5] <= number && s[6] >= number).pop();
    }
    function reference(doc, id, at, ref, p, y, caption, snippet = '') {
        const isM = doc === 'msa';
        const label = isM ? `MSA · p. ${_naPP(p)}` : 'NA-CH';
        const pdf = `PDF p. ${p}`;
        return `<div class="nr-ref ${isM ? 'ms' : ''}">
            <div class="nr-loc"><b>${label}</b><button class="nr-pdf" onclick="${_naOn('naOpenPdf', doc, p, y, ref)}" aria-label="Ouvrir ${esc(ref)} · ${pdf}">${pdf} ↗</button></div>
            <button class="nr-open" onclick="${_naOn('NARep.open', doc, id, at == null ? '' : at)}">
              <strong>${esc(ref)}</strong><span>${esc(caption)}</span>${snippet ? `<span class="nr-snip">${esc(snippet)}</span>` : ''}
              <b>Lire le résumé →</b>
            </button></div>`;
    }
    function naRef(n, par) {
        if (!par) return reference('nach', n.id, null, _naShort(n), n.p, 0, n.t, n.ess);
        const hit = n.pm[par];
        if (!hit) return '';
        const at = anchor(n, hit);
        return reference('nach', n.id, at, _naShort(n) + ' § ' + par, hit[1], hit[2], n.h[at]?.[1] || n.t);
    }
    function msRef(s, nm, t) {
        const id = _naSecChap(s[0]);
        const ref = t ? 'Tableau ' + t[0] + ' · ' + s[0] : [s[0], nm ? 'Nm ' + nm[0] : nms(s)].filter(Boolean).join(' · ');
        const card = reference('msa', id, id === s[0] ? null : 's' + s[0], ref,
            t ? t[2] + _naOff() : nm ? nm[1] : s[3], t ? 0 : nm ? nm[2] : s[4], t ? t[1] : s[2]);
        return t ? `<div>${card}<button class="na-btn sm primary" onclick="${_naOn('NAAtelier.openTable',t[0])}">Étudier le tableau ${t[0]}</button></div>` : card;
    }
    function direct(raw) {
        const d = NA.data, out = [];
        const q = _naN(raw).trim().replace(/[‑–]/g, '-').replace(/^msa\s+/, '');
        let m = q.match(/^(?:nm\.?\s*)?(i{1,3}|iv|v)?\s*(?:nm\.?\s*)?(\d{1,4})$/);
        if (m && (m[1] || q.includes('nm'))) {
            for (const [pt, list] of Object.entries(d.msa.nm)) {
                if (m[1] && m[1].toUpperCase() !== pt) continue;
                const x = list.find(x => x[0] === +m[2]);
                const s = x && section(pt, x[0]);
                if (s) out.push(msRef(s, x));
            }
        }
        const sec = d.secBy[q.toUpperCase().replace(/^V\.1$/, 'V.I')];
        if (sec && sec[1] >= 2) out.push(msRef(sec));
        m = q.match(/^(?:tab(?:leau)?\.?)\s*(\d+)$/);
        if (m && table(+m[1])) {
            const t = table(+m[1]);
            out.push(msRef(d.secBy[t[3]], null, t));
        }
        m = q.match(/^(?:(isa|nas|isqm|na)(?:[ -]?ch)?\s*)?(\d{1,3})(?:(?:\s*(?:[§./,:]|par\.?)\s*|\s+)(a?\d+(?:-\d+)?))?$/);
        if (m) {
            const types = m[1] && m[1] !== 'na' ? [m[1]] : ['isa','nas','isqm'];
            for (const prefix of types) {
                const n = d.byId[prefix + m[2]];
                if (n) out.push(naRef(n, (m[3] || '').toUpperCase()));
            }
        }
        m = q.match(/^(?:p\.?|page)\s*(\d+)$/);
        if (m && +m[1] > 0) {
            const p = +m[1], n = _naNormOfPage(p), pdf = p + _naOff();
            if (n && !/^msa/i.test(raw)) out.push(reference('nach', n.id, anchor(n, ['', p, 800]), _naShort(n), p, 0, n.t));
            const s = d.msa.sec.filter(s => s[3] <= pdf).pop();
            if (s && s[0] && s[1] >= 2 && pdf <= d.meta.msa.pages) {
                out.push(reference('msa', _naSecChap(s[0]), s[1] === 2 ? null : 's' + s[0], s[0], pdf, 0, s[2]));
            }
        }
        return out.filter(Boolean).join('');
    }

    // Index local des résumés et des titres. Les livres restent consultables
    // sans charger ni indexer les exemplaires personnels.
    function buildIndex() {
        if (index) return index;
        const a = NA.data, l = NAL.data, all = [];
        function add(doc, id, at, ref, p, y, title, body) {
            const text = plain(body);
            all.push({ doc, id, at, ref, p, y, title, text, head: norm(ref + ' ' + title), full: norm(ref + ' ' + title + ' ' + text) });
        }
        a.norms.forEach(n => {
            const r = l.nach[n.id];
            add('nach', n.id, null, _naShort(n), n.p, 0, n.t, [n.ess, ...(r.x?.retenir || [])].join(' '));
            const x = l.extra.nach[n.id];
            if (x) {
                const [,p,y] = n.pm[x.par];
                add('nach', n.id, 'lecture', _naShort(n) + ' § ' + x.par, p, y, x.title, x.text);
            }
            n.h.forEach((h, i) => {
                const ref = _naShort(n) + (r.r[i] ? ' § ' + r.r[i] : '');
                const sw = (r.w?.[i] || []).map(j => n.sw[j]?.join(' ')).join(' ');
                add('nach', n.id, i, ref, h[2], h[3], h[1], (r.m[i] || '') + ' ' + sw);
            });
            n.ann.forEach(([k,t,p,y]) => add('nach',n.id,'ann'+k,_naShort(n)+' · Annexe '+k,p,y,t,r.a?.[k]));
        });
        a.msa.sec.filter(s => s[0] && s[1] >= 2).forEach(s => {
            const k = s[0], ch = _naSecChap(k);
            const body = [a.msa.chap[k], l.msa[k], ...(l.bySec[k] || []).flatMap(b => [b.h,b.md]),
                ...(l.msaTab[k] || []).map(t => 'Tableau ' + t[0] + ' ' + t[1])].join(' ');
            add('msa',ch,k === ch ? null : 's' + k,[k,nms(s)].filter(Boolean).join(' · '),s[3],s[4],s[2],body);
        });
        index = all;
        return all;
    }
    function score(item, ts, q) {
        return (item.head.includes(q) ? 8 : 0) + (match(item.head, ts) ? 4 : 0)
            + ts.filter(t => item.head.includes(t)).length + (item.full.includes(q) ? 2 : 0) + (item.text ? 1 : 0);
    }
    function findBooks(raw, doc, max) {
        const q = norm(raw), ts = words(raw);
        if (!ts.length) return [];
        return buildIndex().filter(x => x.doc === doc && match(x.full, ts))
            .map(x => ({ x, rank: score(x,ts,q) })).sort((a,b) => b.rank - a.rank)
            .slice(0,max).map(({x}) => x);
    }
    function clip(text, q) {
        if (text.length < 176) return text;
        const hits = words(q).map(t => _naN(text).indexOf(t)).filter(i => i >= 0);
        const start = Math.max(0, (hits.length ? Math.min(...hits) : 0) - 42);
        return (start ? '…' : '') + text.slice(start,start + 172).trim() + (start + 172 < text.length ? '…' : '');
    }
    function booksHtml() {
        if (!words(query).length || query.length < 2) return '';
        const sets = ['nach','msa'].map(doc => findBooks(query,doc,limit + 1));
        if (!sets.some(set => set.length)) return '';
        return `<section class="nr-books"><h3>Dans les deux livres résumés</h3><div class="nr-pair">${sets.map((set,i) =>
            `<div class="nr-stack">${set.slice(0,limit).map(x => reference(x.doc,x.id,x.at,x.ref,x.p,x.y,x.title,clip(x.text,query))).join('') ||
                `<p class="na-hint">Aucun passage ${i ? 'MSA' : 'NA-CH'} pour ces mots.</p>`}</div>`).join('')}</div>
            ${sets.some(s => s.length > limit) ? buttons('more()', 'Afficher plus de passages') : ''}</section>`;
    }

    // Un même cas sert d'exemple dans les deux résumés. Les titres sans
    // texte propre reçoivent aussi une synthèse visible sous le titre.
    async function annotate(root, doc, id) {
        if (!root) return;
        if (!cases) {
            try { await load(); } catch (_) { return; }
        }
        if (!root.isConnected) return;
        const byAnchor = new Map();
        for (const c of cases) {
            if (doc === 'nach' ? c.norm !== id : _naSecChap(c.sec) !== id) continue;
            const n = NA.data.byId[c.norm], s = NA.data.secBy[c.sec];
            const k = doc === 'nach' ? anchor(n,n.pm[c.par]) : 's' + c.sec;
            const node = el('nal-a-' + k);
            if (!node || !root.contains(node)) continue;
            const label = doc === 'nach' ? 'MSA ' + c.sec + ' · p. ' + _naPP(s[3]) : n.code + ' § ' + c.par;
            const cross = doc === 'nach' ? _naOn('naLivresOpen','msa',_naSecChap(c.sec),'s'+c.sec) :
                _naOn('naLivresOpen','nach',n.id,anchor(n,n.pm[c.par]));
            const brief = node.classList.contains('nal-line');
            const part = `<div class="nr-related">
                ${brief ? `<p><b>${esc(c.title)}.</b> ${esc(c.answer)}</p>` : ''}
                <details><summary>Cas pratique · ${esc(c.title)}</summary><p><strong>${esc(c.q)}</strong></p>
                ${brief ? '' : `<p>${esc(c.answer)}</p>`}<p><b>Piège</b> ${esc(c.trap)}</p>
                <button class="na-btn sm" onclick="${cross}">Comparer avec ${esc(label)} →</button></details></div>`;
            byAnchor.set(node, (byAnchor.get(node) || '') + part);
        }
        for (const [node,html] of byAnchor) node.insertAdjacentHTML('afterend',html);
    }

    function list() {
        const ts = words(query), q = norm(query);
        if (query && !ts.length) return [];
        return cases.filter(c => (!group || group === c.group) &&
            (!filter || (filter === 'review' ? stat(c.id).ok === false : filter === 'new' ? !stat(c.id).tries : stat(c.id).star)) &&
            match(c.text,ts)).sort((a,b) => weight(b) - weight(a));
        function weight(c) {
            return Number(c.titleKey.includes(q)) * 8 + Number(match(c.titleKey,ts)) * 4 +
                Number(c.terms.includes(q)) * 2 + Number(match(c.terms,ts));
        }
    }
    function bookmark(c) {
        const star = !!stat(c.id).star;
        return `<button class="nr-star" aria-label="Favori · ${esc(c.title)}" aria-pressed="${star}" onclick="NARep.star('${c.id}',this)">${star ? '★' : '☆'}</button>`;
    }
    function star(id, btn) {
        stats[id] = { ...stat(id), star: !stat(id).star };
        save();
        btn.textContent = stat(id).star ? '★' : '☆';
        btn.setAttribute('aria-pressed', String(stat(id).star));
        if (filter === 'stars' && !run) results();
    }
    function solution(c) {
        const a = NA.data, t = table(c.table);
        return `<div class="nr-pair">${naRef(a.byId[c.norm],c.par)}${msRef(a.secBy[c.sec])}</div>
          <div class="nr-solution"><h4>Démarche</h4><p>${esc(c.answer)}</p>
          <p class="nr-trap"><b>Piège</b> ${esc(c.trap)}</p></div>
          <div class="na-actions">${t ? `<button class="na-btn sm" onclick="${_naOn('NAAtelier.openTable',t[0])}">Tableau ${t[0]} · MSA p. ${t[2]} ↗</button>` : ''}
          ${run ? '' : `<button class="na-btn sm" onclick="${_naOn('naQcm',c.norm)}">QCM · ${esc(a.byId[c.norm].code)}</button>`}</div>`;
    }
    function card(c) {
        const n = NA.data.byId[c.norm], s = NA.data.secBy[c.sec], active = expanded === c.id;
        const state = stat(c.id);
        return `<article class="nr-row" id="nr-${c.id}">
          <div class="nr-line">${bookmark(c)}
            <button class="nr-case" onclick="NARep.toggle('${c.id}',this)" aria-expanded="${active}" aria-controls="nr-body-${c.id}">
              <span class="nr-title">${esc(c.title)}${state.tries ? `<small class="${state.ok ? 'nr-good' : 'nr-weak'}">${state.ok ? '✓ Retrouvé' : 'À revoir'}</small>` : ''}</span>
              <span class="nr-na">${esc(n.code)} § ${esc(c.par)}</span>
              <span class="nr-ms">MSA p. ${_naPP(s[3])}</span><span class="nr-chevron" aria-hidden="true">⌄</span>
            </button></div>
          <div class="nr-body" id="nr-body-${c.id}" ${active ? '' : 'hidden'}>${active ? detail(c) : ''}</div>
        </article>`;
    }
    function detail(c) {
        return `<p class="nr-question">${esc(c.q)}</p>${solution(c)}`;
    }
    function toggle(id, btn) {
        if (expanded && expanded !== id) {
            const prev = el('nr-' + expanded);
            if (prev) {
                prev.querySelector('.nr-case').setAttribute('aria-expanded','false');
                prev.querySelector('.nr-body').hidden = true;
            }
        }
        const panel = el('nr-body-' + id);
        expanded = expanded === id ? '' : id;
        btn.setAttribute('aria-expanded', String(!!expanded));
        panel.hidden = !expanded;
        if (expanded) {
            panel.innerHTML = detail(lookup(id));
            if (btn.getBoundingClientRect().top < 116) btn.scrollIntoView({block:'start'});
        }
    }
    function results() {
        if (!el('nrResults')) return;
        const selected = list(), count = selected.length, exact = direct(query), hits = booksHtml();
        const buckets = [...new Set(selected.map(c => c.group))];
        const status = count ? `${count} cas${filter || group ? ' dans ta sélection' : ''}` : 'Aucun cas';
        const items = query ? selected.map(card).join('') : buckets.map(g =>
            `<section class="nr-group"><h3>${esc(g)}</h3>${selected.filter(c => c.group === g).map(card).join('')}</section>`).join('');
        el('nrResults').innerHTML = `${exact ? `<h3>Accès direct</h3><div class="nr-pair">${exact}</div>` : ''}
          <div class="nr-count"><span role="status">${status}</span>
          ${(filter || group || query) ? buttons('clear()', 'Tout afficher','sm') : ''}
          ${count ? buttons('start()', '▶ Défi papier · ' + Math.min(5,count) + ' cas','primary') : ''}</div>
          ${items || (exact || hits ? '' : `<p class="na-tip">${filter === 'review' ? 'Les cas que tu notes « À revoir » seront réunis ici.' :
            filter === 'stars' ? 'Touche une étoile pour garder un cas ici.' :
            'Essaie un mot plus court, un numéro de norme ou une section du MSA.'}</p>`)}
          ${hits}`;
    }
    function home() {
        const done = cases.filter(c => stat(c.id).ok).length;
        const review = cases.filter(c => stat(c.id).ok === false).length;
        const groups = [...new Set(cases.map(c => c.group))];
        const options = choices => choices.map(([v,t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('');
        return `<div class="nr">
            ${typeof NAAtelier !== 'undefined' ? NAAtelier.shortcuts() : ''}
            <section class="nr-toolbar">
              <div class="nr-head"><h2>Repères papier</h2>
              <div class="na-actions"><a href="data/reperes-audit.pdf?v=${NA_VER}" class="na-btn sm" target="_blank" rel="noopener">48 situations · A4 ↗</a>
              <a href="data/guide-tableaux-bilan.pdf?v=${NA_VER}" class="na-btn sm" target="_blank" rel="noopener">Index tableaux et bilan · A4 ↗</a></div></div>
              <p>Repère la norme et le § dans la <b class="nr-na">NA-CH</b>. Dans le <b class="nr-ms">MSA</b>, suis la page imprimée et le numéro en marge (Nm). Les PDF sont facultatifs.</p>
              <div class="nr-inputs">
              <label class="nr-search"><span aria-hidden="true">⌕</span><input id="nrQuery" maxlength="150" type="search" value="${esc(query)}" placeholder="Cas, mot-clé, norme, Nm…" aria-label="Chercher dans les cas et les deux livres" oninput="NARep.search(this.value)" autocomplete="off"></label>
              <select id="nrGroup" aria-label="Thème des cas" onchange="NARep.select(this.value,'group')">${options([['','Tous les thèmes'], ...groups.map(g => [g,g])])}</select>
              <select id="nrFilter" aria-label="Filtrer les cas" onchange="NARep.select(this.value,'filter')">${options([['','Tous les cas'],['review','À revoir ('+review+')'],['new','Jamais tentés'],['stars','★ Favoris']])}</select></div>
              <div class="nr-examples">${['Surendettement','Continuité','Stocks','505 § 12','III 1195','Tableau 77'].map(t =>
                `<button onclick="${_naOn('NARep.example',t)}">${esc(t)}</button>`).join('')}</div>
            </section>
            <div class="nr-progress"><span><strong>${done}/${cases.length}</strong> retrouvés</span><progress value="${done}" max="${cases.length}" aria-label="Cas retrouvés"></progress>
                <button onclick="NARep.review()">${review} à revoir</button></div>
            <p class="na-hint">Ouvre un cas pour le corrigé ou lance le défi pour chercher sans indices. Les filtres et le défi portent sur les cas. La recherche parcourt aussi les deux résumés.</p>
            <div id="nrResults"></div></div>`;
    }

    function search(q) {
        query = q.trim().slice(0,150);
        expanded = '';
        limit = 6;
        results();
    }
    function select(value, kind) {
        if (kind === 'group') group = value;
        else filter = value;
        expanded = '';
        results();
    }
    function example(q, f = '') {
        group = ''; filter = f;
        el('nrGroup').value = '';
        el('nrFilter').value = f;
        el('nrQuery').value = q;
        search(q);
    }
    function open(doc,id,at) {
        origin = { y: window.scrollY };
        naLivresOpen(doc,id,at === '' ? null : at);
    }
    function back() {
        const y = origin?.y;
        origin = null;
        naSetView('reperes');
        if (y != null) requestAnimationFrame(() => { if (NA.view === 'reperes') window.scrollTo(0,y); });
    }

    // Une tentative n'est enregistrée qu'après auto-évaluation. Les brouillons
    // et la série en cours restent en mémoire, jamais dans la sauvegarde.
    function start(ids) {
        const pool = ids ? ids.map(lookup) : _naShuffle(list()).sort((a,b) => priority(a) - priority(b));
        function priority(c) { const s = stat(c.id); return s.ok === false ? 0 : s.tries ? 2 : 1; }
        if (!pool.length) return;
        run = { queue: pool.slice(0,5), log: [], begin: Date.now(), draft: '' };
        show();
    }
    function show() {
        render(el('naBody'));
        _naScrollTop();
        el('nrStage')?.focus({ preventScroll:true });
    }
    function clock() {
        const e = el('nrClock');
        if (!e || !run || run.time != null) { clearInterval(timer); return; }
        const t = Math.max(0,Math.floor((Date.now() - run.begin)/1000));
        e.textContent = Math.floor(t/60) + ' min ' + String(t % 60).padStart(2,'0') + ' s';
    }
    function exercise() {
        const { queue, log, time, draft } = run, c = queue[log.length];
        if (!c) {
            const retry = log.filter(a => !a.ok);
            return `<section class="nr nr-stage" id="nrStage" tabindex="-1"><h2>${log.length - retry.length} / ${log.length} retrouvés</h2>
                <p>Temps moyen de recherche et de réponse · ${Math.round(log.reduce((v,a) => v + a.time,0)/log.length)} s par cas</p>
                <div class="na-actions">${retry.length ? buttons('retry()','Refaire les cas à revoir','primary') : ''}${buttons('leave()','Retour aux repères')}</div>
                ${log.map(a => `<div class="nr-result"><span>${a.ok ? '✓' : '↻'} ${esc(lookup(a.id).title)}</span><b>${a.time} s</b></div>`).join('')}</section>`;
        }
        return `<section class="nr nr-stage" id="nrStage" tabindex="-1">
            <div class="nr-head"><strong>Défi papier · ${log.length + 1}/${queue.length}</strong>
            <span id="nrClock">${time == null ? '' : time+' s'}</span>${buttons('leave()', 'Quitter','sm')}</div>
            <h2>${esc(c.q)}</h2>
            ${time == null ? `<p>Retrouve dans tes livres la norme et le paragraphe, puis une page utile du MSA. Formule ta réponse en justifiant la décision.</p>
            <textarea rows="4" aria-label="Brouillon facultatif" placeholder="Mon raisonnement, mes références… (facultatif)" oninput="NARep.draft(this.value)">${esc(draft)}</textarea>
            ${buttons('reveal()','Afficher le corrigé et arrêter le chrono','primary')}` :
            `${draft ? `<p class="nr-draft">${esc(draft)}</p>` : ''}${solution(c)}
            <p>As-tu retrouvé les passages utiles et expliqué la bonne démarche ? Une autre référence pertinente peut convenir.</p>
            <div class="na-actions">${buttons('rate(false)','↻ À revoir')+buttons('rate(true)','✓ Retrouvé et expliqué','primary')}${bookmark(c)}</div>`}
            </section>`;
    }
    function reveal() {
        if (!run || run.time != null) return;
        run.time = Math.max(0,Math.round((Date.now() - run.begin)/1000));
        show();
    }
    function rate(ok) {
        if (!run || run.time == null) return;
        const c = run.queue[run.log.length], s = stat(c.id);
        stats[c.id] = { ...s, tries: (s.tries || 0) + 1, ok, seconds: run.time };
        save();
        run.log.push({id:c.id, ok, time:run.time});
        run.time = null; run.begin = Date.now(); run.draft = '';
        show();
    }
    async function render(container) {
        if (!container) return;
        clearInterval(timer);
        if (!cases || !NAL.data) {
            container.innerHTML = '<div class="na-loading">Préparation des deux livres…</div>';
            try { await Promise.all([load(), _nalLoad()]); }
            catch (_) {
                if (NA.view === 'reperes' && container.isConnected) container.innerHTML = `<p class="na-tip">Chargement des repères impossible. ${buttons('reload()','Réessayer','sm')}</p>`;
                return;
            }
        }
        if (!container.isConnected || NA.view !== 'reperes') return;
        container.innerHTML = run ? exercise() : home();
        if (!run) {
            el('nrGroup').value = group;
            el('nrFilter').value = filter;
            results();
        } else if (run.time == null && el('nrClock')) {
            timer = setInterval(clock,1000);
            clock();
        }
    }
    return { render, annotate, anchor, section, buildIndex, search, select, example, toggle, star, start, rate, reveal, open, back,
        clear: () => example(''), review: () => example('', 'review'), more: () => { limit += 8; results(); },
        draft: value => { if (run) run.draft = value; }, leave: () => { run = null; show(); },
        retry: () => start(run.log.filter(a => !a.ok).map(a => a.id)),
        reload: () => render(el('naBody')), returning: () => !!origin,
        fromSearch: q => {
            if (run) {
                naSetView('reperes');
                _naToast('Termine ou quitte ton défi pour chercher dans les livres.');
                return;
            }
            query = String(q || ''); group = filter = expanded = ''; limit = 6; naSetView('reperes');
        }
    };
})();
