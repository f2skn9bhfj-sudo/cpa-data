/* ═══════════════════════════════════════════════════════════════
   Générateur de PDF côté navigateur — window.swisscpaPdf.make(opts)
   Produit un vrai fichier .pdf (texte sélectionnable) à partir du HTML d'une
   fiche, sans serveur : pdfmake + html-to-pdfmake + DejaVu Sans (vendor/pdf/,
   chargés au premier export seulement — tools/build_pdf_vendor.sh).
   Ensuite : panneau « Ton PDF est prêt » → Télécharger / Enregistrer ou partager
   (feuille de partage de l'iPhone → « Enregistrer dans Fichiers ») / Ouvrir.

   opts = { title, html, filename?, subtitle?, cover?: {title, subtitle, lines[]},
            toc?: bool (sommaire des h1), breakBeforeH1?: bool }
   Utilisé par : modules.js (fiches de normes et leçons), pdf_export.js (export
   groupé), sous-app Audit (cours ISA, fiches, méga-fiche, manuel) via window.parent.
   ═══════════════════════════════════════════════════════════════ */
(function () {
    'use strict';
    const VER = (() => {
        try { const m = (document.currentScript && document.currentScript.src || '').match(/[?&]v=(\d+)/); return m ? m[1] : ''; }
        catch (e) { return ''; }
    })();
    let loading = null;

    function loadScript(src) {
        return new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = src + (VER ? '?v=' + VER : '');
            s.onload = resolve;
            s.onerror = () => reject(new Error('impossible de charger ' + src));
            document.head.appendChild(s);
        });
    }
    function ensureLibs() {
        if (window.pdfMake && window.htmlToPdfmake && window.pdfMake.fonts && window.pdfMake.fonts.DejaVu) return Promise.resolve();
        if (!loading) {
            loading = loadScript('vendor/pdf/pdfmake.min.js')
                .then(() => Promise.all([loadScript('vendor/pdf/vfs_dejavu.js'), loadScript('vendor/pdf/html-to-pdfmake.js')]))
                .then(() => {
                    // html-to-pdfmake écrit <pre>/<code> en « CourierNew » et pdfmake connaît « Roboto » :
                    // tout passe par DejaVu (seule police embarquée).
                    const f = window.pdfMake.fonts || {};
                    if (!f.DejaVu) throw new Error('police DejaVu non chargée');
                    f.CourierNew = f.DejaVu; f.Roboto = f.DejaVu;
                    window.pdfMake.fonts = f;
                })
                .catch((e) => { loading = null; throw e; });
        }
        return loading;
    }

    // ── Nettoyage du texte : émojis absents de la police, marqueurs invisibles ──
    const CHAR_MAP = { '✅': '✔', '❌': '✘', '⭐': '★', '🟢': '●', '🔴': '●', '🟡': '●', '🟠': '●', '⚪': '○', '⬆': '↑', '⬇': '↓', '➡': '→' };
    function cleanText(s) {
        return String(s || '')
            .replace(/\u2063\u2063/g, '<br><b>— Solution —</b><br>')
            .replace(/[\u2063\uFE0F\u200D\u20E3]/g, '')
            .replace(/[\u246A-\u2473]/g, (c) => '(' + (c.charCodeAt(0) - 0x2460 + 1) + ')')
            .replace(/[✅❌⭐🟢🔴🟡🟠⚪⬆⬇➡]/gu, (c) => CHAR_MAP[c] || '')
            .replace(/[\u{1F000}-\u{1FAFF}\u{1F1E6}-\u{1F1FF}\u23E9-\u23FA\u24B6-\u24E9\u29CA\u2476-\u2487]/gu, '')
            .replace(/[ \t]{2,}/g, ' ');
    }

    // ── Encadrés : une cellule de tableau colorée (pdfmake ne colore pas les blocs) ──
    const BOX = {
        info: ['#eff6ff', '#bfdbfe'], legal: ['#f5f3ff', '#ddd6fe'], example: ['#ecfdf5', '#a7f3d0'], comp: ['#eef2ff', '#c7d2fe'],
        key: ['#fef2f2', '#fecaca'], tip: ['#f7fee7', '#d9f99d'], warn: ['#fffbeb', '#fde68a'], neutral: ['#f8fafc', '#e2e8f0'],
    };
    function boxify(doc, el, variant) {
        const c = BOX[variant] || BOX.neutral;
        const t = doc.createElement('table');
        t.setAttribute('data-pdfmake', JSON.stringify({ layout: 'pdfBox', _box: c[1] }));
        const tr = doc.createElement('tr'), td = doc.createElement('td');
        td.setAttribute('style', 'background-color:' + c[0]);
        while (el.firstChild) td.appendChild(el.firstChild);
        tr.appendChild(td); t.appendChild(tr);
        el.replaceWith(t);
    }
    function prepareHtml(html) {
        const doc = new DOMParser().parseFromString('<div id="r">' + cleanText(html) + '</div>', 'text/html');
        const root = doc.getElementById('r');
        root.querySelectorAll('script,style,button,svg,figure,.no-pdf,.mod-try').forEach((n) => n.remove());
        root.querySelectorAll('.pdf-callout').forEach((el) => {
            const v = ((el.className.match(/pdf-callout--(\w+)/) || [])[1]) || 'neutral';
            boxify(doc, el, v);
        });
        root.querySelectorAll('.callout, blockquote, .cr-note').forEach((el) => {
            const cls = el.className || '';
            boxify(doc, el, /warn|⚠/.test(cls + el.textContent.slice(0, 3)) ? 'warn' : /legal/.test(cls) ? 'legal' : 'neutral');
        });
        // Listes numérotées : formatAnswer écrit déjà « 1. » dans un <span> → pdfmake numérote lui-même
        root.querySelectorAll('ol > li > span.cr-num:first-child').forEach((n) => n.remove());
        // Texte « en vrac » (texte + <strong> + <br> mêlés à des listes) : regroupé en paragraphes,
        // sinon pdfmake met chaque morceau (et chaque mot en gras) sur sa propre ligne.
        [root, ...root.querySelectorAll('div,section,article,aside,header,blockquote,td,th,li')].forEach((el) => wrapInline(doc, el));
        return root.innerHTML;
    }

    const INLINE = new Set(['STRONG', 'B', 'EM', 'I', 'U', 'SPAN', 'A', 'CODE', 'SUB', 'SUP', 'SMALL', 'MARK', 'S', 'DEL', 'INS', 'ABBR', 'Q', 'LABEL', 'TIME', 'FONT']);
    function wrapInline(doc, el) {
        const kids = Array.from(el.childNodes);
        const isInline = (k) => k.nodeType === 3 || (k.nodeType === 1 && INLINE.has(k.nodeName));
        const hasBlock = kids.some((k) => k.nodeType === 1 && !INLINE.has(k.nodeName) && k.nodeName !== 'BR');
        const hasBr = kids.some((k) => k.nodeName === 'BR');
        if (!kids.some((k) => isInline(k) && (k.nodeType === 1 || k.textContent.trim()))) return;
        if (!hasBlock && (!hasBr || el.nodeName === 'LI')) return;   // déjà un seul bloc de texte
        const frag = doc.createDocumentFragment();
        let p = null;
        for (const k of kids) {
            if (k.nodeName === 'BR') { p = null; continue; }
            if (isInline(k)) {
                if (k.nodeType === 3 && !k.textContent.trim() && !p) continue;
                if (!p) { p = doc.createElement('p'); frag.appendChild(p); }
                p.appendChild(k);
            } else { p = null; frag.appendChild(k); }
        }
        el.textContent = '';
        el.appendChild(frag);
    }

    // ── Ajustements de la structure pdfmake ──
    function walk(nodes, fn) {
        (Array.isArray(nodes) ? nodes : [nodes]).forEach((n) => {
            if (!n || typeof n !== 'object') return;
            fn(n);
            ['stack', 'ul', 'ol', 'columns'].forEach((k) => { if (Array.isArray(n[k])) walk(n[k], fn); });
            if (Array.isArray(n.text)) walk(n.text, fn);
            if (n.table && Array.isArray(n.table.body)) n.table.body.forEach((row) => walk(row, fn));
        });
    }
    function tune(content, opts) {
        let firstH1 = true;
        walk(content, (n) => {
            const st = Array.isArray(n.style) ? n.style : (n.style ? [n.style] : []);
            if (n.table && n.table.body && n.table.body.length) {
                const cols = n.table.body[0].reduce((a, cell) => a + ((cell && cell.colSpan) || 1), 0);
                n.table.widths = Array.from({ length: cols }, () => '*');
                n.table.dontBreakRows = true;
                if (n._box) { n.layout = boxLayout(n._box); delete n._box; n.margin = [0, 3, 0, 6]; }
                else if (n.layout === 'pdfBox') n.layout = boxLayout('#e2e8f0');
                else { n.layout = gridLayout; n.fontSize = 8.5; }
            }
            if (st.includes('html-h1')) {
                if (opts.toc) n.tocItem = true;
                if (opts.breakBeforeH1 && !firstH1) n.pageBreak = 'before';
                firstH1 = false;
            }
            if (st.some((s) => /^html-h[1-4]$/.test(s))) n.headlineLevel = 1;
        });
        return content;
    }
    const gridLayout = {
        hLineWidth: () => 0.5, vLineWidth: () => 0.5,
        hLineColor: () => '#cbd5e1', vLineColor: () => '#cbd5e1',
        paddingLeft: () => 4, paddingRight: () => 4, paddingTop: () => 2, paddingBottom: () => 2,
    };
    function boxLayout(border) {
        return {
            hLineWidth: () => 0.8, vLineWidth: () => 0.8,
            hLineColor: () => border, vLineColor: () => border,
            paddingLeft: () => 8, paddingRight: () => 8, paddingTop: () => 5, paddingBottom: () => 5,
        };
    }

    // Certains navigateurs ignorent l'attribut download si le nom contient des accents.
    function asciiName(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x20-\x7e]/g, '').replace(/\s+/g, ' ').trim(); }
    function safeName(s) {
        return String(s || 'fiche').replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D]/gu, '').replace(/[—–]/g, '-').replace(/[’‘]/g, "'").replace(/[«»“”]/g, '')
            .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 90) || 'fiche';
    }

    // ── Interface : progression et panneau « PDF prêt » ──
    function injectStyles() {
        if (document.getElementById('pdfMakerStyles')) return;
        const st = document.createElement('style');
        st.id = 'pdfMakerStyles';
        st.textContent = `
.pdfr { position:fixed; inset:0; z-index:5000; display:flex; align-items:center; justify-content:center; padding:16px; background:rgba(2,6,23,.55); }
.pdfr-card { width:min(420px, 100%); border-radius:18px; padding:20px; text-align:center; background:#1e293b; color:#e2e8f0; border:1px solid #334155; box-shadow:0 20px 60px rgba(0,0,0,.4); }
body.light-mode .pdfr-card { background:#fff; color:#0f172a; border-color:#e2e8f0; }
.pdfr-ic { font-size:40px; line-height:1; }
.pdfr-t { font-size:18px; font-weight:800; margin:8px 0 2px; }
.pdfr-s { font-size:13px; color:#94a3b8; margin-bottom:14px; word-break:break-word; }
body.light-mode .pdfr-s { color:#64748b; }
.pdfr-btns { display:flex; flex-direction:column; gap:8px; }
.pdfr-btn { display:block; width:100%; box-sizing:border-box; padding:12px 14px; border-radius:12px; font-size:15px; font-weight:700; text-decoration:none; cursor:pointer; border:1px solid #334155; background:transparent; color:inherit; }
body.light-mode .pdfr-btn { border-color:#cbd5e1; }
.pdfr-btn.primary { background:linear-gradient(135deg,#4f46e5,#7c3aed); border-color:transparent; color:#fff; }
.pdfr-close { margin-top:10px; background:none; border:0; color:#94a3b8; font-size:13px; cursor:pointer; text-decoration:underline; }
.pdfr-spin { width:34px; height:34px; margin:4px auto 10px; border-radius:50%; border:4px solid rgba(99,102,241,.25); border-top-color:#6366f1; animation:pdfrspin .8s linear infinite; }
@keyframes pdfrspin { to { transform:rotate(360deg); } }
.pdfr-err { color:#f87171; font-size:13px; margin-top:8px; }
`;
        document.head.appendChild(st);
    }
    function overlay(html) {
        injectStyles();
        let el = document.getElementById('pdfReady');
        if (!el) { el = document.createElement('div'); el.id = 'pdfReady'; el.className = 'pdfr'; document.body.appendChild(el); }
        el.innerHTML = '<div class="pdfr-card" role="dialog" aria-modal="true">' + html + '</div>';
        return el;
    }
    function closeOverlay() {
        const el = document.getElementById('pdfReady');
        if (!el) return;
        if (el._url) setTimeout(() => URL.revokeObjectURL(el._url), 60000);
        el.remove();
    }
    function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

    async function make(opts) {
        opts = opts || {};
        const title = String(opts.title || 'Fiche').replace(/[\u{1F000}-\u{1FAFF}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim() || 'Fiche';
        const filename = safeName(opts.filename || title).replace(/\.pdf$/i, '') + '.pdf';
        const first = !(window.pdfMake && window.htmlToPdfmake);
        overlay(`<div class="pdfr-spin"></div><div class="pdfr-t">Préparation du PDF…</div><div class="pdfr-s">${esc(title)}${first ? '<br>Premier export : chargement de l\'outil (quelques secondes).' : ''}</div>`);
        try {
            await ensureLibs();
            await new Promise((r) => setTimeout(r, 30));   // laisse s'afficher l'indicateur
            const html = prepareHtml(opts.html || '');
            const content = tune(window.htmlToPdfmake(html, {
                removeExtraBlanks: true,
                defaultStyles: {
                    h1: { fontSize: 17, bold: true, color: '#1e1b4b', margin: [0, 4, 0, 6] },
                    h2: { fontSize: 12.5, bold: true, color: '#4338ca', margin: [0, 10, 0, 4] },
                    h3: { fontSize: 11, bold: true, color: '#0f172a', margin: [0, 8, 0, 3] },
                    h4: { fontSize: 10.5, bold: true, margin: [0, 6, 0, 2] },
                    p: { margin: [0, 2, 0, 4] },
                    ul: { margin: [0, 2, 0, 4], marginLeft: 6 },
                    ol: { margin: [0, 2, 0, 4], marginLeft: 6 },
                    li: { margin: [0, 0, 0, 1] },
                    a: { color: '#2563eb' },
                    th: { bold: true, fillColor: '#eef2ff' },
                    table: { margin: [0, 3, 0, 6] },
                    code: { background: '#f1f5f9' },
                },
            }), opts);

            const docContent = [];
            if (opts.cover) {
                docContent.push(
                    { text: 'Swiss CPA', color: '#6366f1', bold: true, fontSize: 12, margin: [0, 160, 0, 8] },
                    { text: opts.cover.title || title, fontSize: 28, bold: true, color: '#1e1b4b' },
                    opts.cover.subtitle ? { text: opts.cover.subtitle, fontSize: 13, color: '#475569', margin: [0, 8, 0, 0] } : null,
                    ...(opts.cover.lines || []).map((l) => ({ text: l, fontSize: 10.5, color: '#64748b', margin: [0, 4, 0, 0] })),
                );
            }
            if (opts.toc) {
                docContent.push({ toc: { title: { text: 'Sommaire', fontSize: 17, bold: true, color: '#1e1b4b', margin: [0, 0, 0, 10] }, numberStyle: { bold: true } }, pageBreak: opts.cover ? 'before' : undefined });
                docContent.push({ text: '', pageBreak: 'after' });
            } else if (opts.cover) {
                docContent.push({ text: '', pageBreak: 'after' });
            }
            docContent.push(...content);
            let pages = 0;
            const dd = {
                pageSize: 'A4',
                pageMargins: [42, 46, 42, 46],
                info: { title, author: 'Swiss CPA', subject: opts.subtitle || 'Fiche de révision' },
                defaultStyle: { font: 'DejaVu', fontSize: 9.5, lineHeight: 1.22, color: '#1e293b' },
                content: docContent.filter(Boolean),
                footer: (currentPage, pageCount) => {
                    pages = pageCount;
                    if (opts.cover && currentPage === 1) return null;
                    return { columns: [
                        { text: 'Swiss CPA · ' + (title.length > 70 ? title.slice(0, 68) + '…' : title), fontSize: 7.5, color: '#94a3b8', margin: [42, 14, 0, 0] },
                        { text: currentPage + ' / ' + pageCount, alignment: 'right', fontSize: 7.5, color: '#94a3b8', margin: [0, 14, 42, 0] },
                    ] };
                },
                pageBreakBefore: (node, following) => node.headlineLevel === 1 && following.length === 0,
            };
            const blob = await new Promise((resolve, reject) => {
                // pdfmake lève certaines erreurs hors de la promesse : on les attrape ici.
                const onErr = (ev) => { done(); reject(ev.error || new Error(ev.message || 'erreur pdfmake')); };
                const done = () => { window.removeEventListener('error', onErr); clearTimeout(timer); };
                const timer = setTimeout(() => { done(); reject(new Error('délai dépassé (document trop long ?)')); }, 180000);
                window.addEventListener('error', onErr);
                try { window.pdfMake.createPdf(dd).getBlob((b) => { done(); resolve(b); }); } catch (e) { done(); reject(e); }
            });
            showReady(blob, filename, pages, title);
            return { ok: true, filename, pages };
        } catch (e) {
            console.error('[pdf]', e);
            overlay(`<div class="pdfr-ic">⚠️</div><div class="pdfr-t">Le PDF n'a pas pu être créé</div><div class="pdfr-err">${esc(e && e.message || e)}</div><button class="pdfr-close" onclick="swisscpaPdf.close()">Fermer</button>`);
            return { ok: false, error: String(e && e.message || e) };
        }
    }

    function showReady(blob, filename, pages, title) {
        const url = URL.createObjectURL(blob);
        const ko = Math.max(1, Math.round(blob.size / 1024));
        let file = null, canShare = false;
        try { file = new File([blob], filename, { type: 'application/pdf' }); canShare = !!(navigator.canShare && navigator.canShare({ files: [file] })); } catch (e) {}
        const el = overlay(`
            <div class="pdfr-ic">📄</div>
            <div class="pdfr-t">Ton PDF est prêt</div>
            <div class="pdfr-s">${esc(filename)}<br>${pages ? pages + ' page' + (pages > 1 ? 's' : '') + ' · ' : ''}${ko} Ko</div>
            <div class="pdfr-btns">
                ${canShare ? '<button class="pdfr-btn primary" id="pdfrShare">📤 Enregistrer dans Fichiers / Partager</button>' : ''}
                <a class="pdfr-btn ${canShare ? '' : 'primary'}" id="pdfrDl" href="${url}" download="${esc(asciiName(filename))}">⬇️ Télécharger</a>
                <a class="pdfr-btn" href="${url}" target="_blank" rel="noopener">👁 Ouvrir</a>
            </div>
            <button class="pdfr-close" onclick="swisscpaPdf.close()">Fermer</button>`);
        el._url = url;
        el.onclick = (ev) => { if (ev.target === el) closeOverlay(); };
        const sh = document.getElementById('pdfrShare');
        if (sh) sh.onclick = async () => {
            try { await navigator.share({ files: [file], title }); }
            catch (e) { if (e && e.name !== 'AbortError') document.getElementById('pdfrDl').click(); }
        };
        // Sur ordinateur, le téléchargement part tout seul.
        const touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
        if (!touch) { try { document.getElementById('pdfrDl').click(); } catch (e) {} }
    }

    window.swisscpaPdf = { make, close: closeOverlay, _clean: cleanText };
})();
