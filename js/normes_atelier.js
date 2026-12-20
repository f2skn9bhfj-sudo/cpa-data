// Outils de révision. Les contenus pédagogiques et les repères papier
// s’affichent sans PDF. Les originaux s’ouvrent uniquement dans le lecteur local.
const NAAtelier = (() => {
    const esc = _naEsc, el = id => document.getElementById(id);
    const names = { tableaux:'Tableaux', decision:'Arbres de décision', comparateur:'Comparateur de normes', bilan:'Fiches du bilan' };
    const storage = 'swisscpa_na_atelier';
    let data, loading, bookOrigin = false, section = 'tableaux', detail = null, source = null;
    const queries = { tableaux:'', bilan:'' }, groups = { tableaux:'', bilan:'' }, filters = { tableaux:'', bilan:'' };
    let saved = {}, pair = ['isa705','isa706'], branch = 'opinion', steps = [], practice = false;
    const shown = new Set();
    const button = (label,fn,args=[],style='') =>
        `<button type="button" class="na-btn sm ${style}" onclick="${_naOn('NAAtelier.'+fn,...args)}">${esc(label)}</button>`;
    const action = (label,fn,...args) =>
        `<button type="button" class="na-btn sm" onclick="${_naOn(fn,...args)}">${esc(label)}</button>`;
    const option = (value,label,current) =>
        `<option value="${esc(value)}"${value === current ? ' selected' : ''}>${esc(label)}</option>`;
    const norm = text => _naN(text).replace(/[^a-z0-9]+/g,' ').trim();
    const code = id => _naShort(NA.data.byId[id]);
    const groupsB = { 1:'Actif', 2:'Dettes et provisions', 3:'Capitaux propres' };
    const groupsT = [[5,'Mandats'],[15,'Indépendance et qualité'],[36,'Planification et risques'],
        [51,'Exécution et sondages'],[62,'Continuité et clôture'],[74,'SCI et affectation'],
        [79,'Rapport et rémunération'],[82,'Audit de groupe']];
    const tableById = id => data.tables[id-1];
    function prepare(d) {
        for (const t of d.tables) {
            const [,title,,sec] = NA.data.msa.tab[t.id-1];
            Object.assign(t,{ title, p:t.start, sec, group:groupsT.find(([last])=>t.id<=last)[1] });
        }
        for (const b of d.balance) {
            const s = NA.data.secBy[b.sec];
            Object.assign(b,{ p:_naPP(s[3]), end:b.id==='3.6'?317:_naPP(s[3]), group:groupsB[b.id[0]], full:s[2] });
        }
        for (const row of d.tables.concat(d.balance)) {
            row.index = norm([row.id,row.title,row.sec,row.group,row.full,row.risk,row.assertions,row.cols,
                row.rows,row.tip,row.refs.map(r=>code(r.split(':')[0]))].join(' '));
        }
        try {
            const parsed = JSON.parse(localStorage.getItem(storage) || '{}');
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) saved = parsed;
        } catch (_) {}
        data = d;
    }
    function load() {
        if (data) return Promise.resolve();
        if (!loading) loading = fetch('data/normes_atelier.json' + (NA_VER ? '?v='+NA_VER : ''))
            .then(r=>{ if (!r.ok) throw Error(r.status); return r.json(); })
            .then(prepare).finally(()=>{ loading = null; });
        return loading;
    }
    function shortcuts(active='') {
        return `<nav class="nat-nav" aria-label="Outils d’examen">${Object.entries(names).map(([key,title],i)=>
            `<button type="button" ${active===key?'aria-current="page"':''} onclick="${_naOn('NAAtelier.go',key)}"><span>${['82','06','⇄','25'][i]}</span>${title}</button>`).join('')}</nav>`;
    }
    function resetDetail(id=null) {
        detail = id;
        shown.clear();
    }
    // Les liens directs servent aussi d’entrées depuis l’extérieur de l’application.
    function route(hash) {
        const match = /^#(tableaux|tableau-([1-9]\d?)|decision|comparateur|bilan)$/.exec(hash);
        if (!match || +match[2]>82) return false;
        section = match[2] ? 'tableaux' : match[1];
        source = null;
        resetDetail(match[2] ? +match[2] : null);
        normesOpenView('atelier');
        return true;
    }
    function go(key) {
        section = key;
        source = null;
        resetDetail();
        naSetView('atelier');
    }
    function openTable(id) {
        if (NA.view !== 'atelier') source = {view:NA.view,y:window.scrollY};
        else if (section !== 'tableaux') source = {view:'atelier',section,detail};
        section = 'tableaux';
        resetDetail(id);
        naSetView('atelier');
    }
    function back() {
        const prev = source;
        source = null;
        if (!prev) return go('tableaux');
        if (prev.section) { section = prev.section; resetDetail(prev.detail); }
        naSetView(prev.view);
        if (prev.y!=null) requestAnimationFrame(()=>{ if (NA.view===prev.view) window.scrollTo(0,prev.y); });
    }
    function book(doc,id) {
        bookOrigin = true;
        if (doc==='msa') naLivresOpen(doc,_naSecChap(id),id===_naSecChap(id) ? null : 's'+id);
        else naLivresOpen(doc,id);
    }
    function refs(list) {
        return `<div class="nat-refset">${list.map(ref=>{
            const [id,par] = ref.split(':'), n=NA.data.byId[id], p=_naParLoc(n,par)[0];
            return `<span>${button(code(id),'book',['nach',id])}${action('§ '+par+' · PDF p. '+p+' ↗','naOpenPar',id,par)}</span>`;
        }).join('')}</div>`;
    }
    function pages(x) {
        return x.p===x.end ? 'p. '+x.p : 'pp. '+x.p+'–'+x.end;
    }
    function paper(x) {
        const s = NA.data.secBy[x.sec], isB = !!x.risk;
        const nm = isB ? ' · Nm '+s[5]+(s[5]!==s[6]?'–'+s[6]:'') : '';
        const range = Array.from({length:x.end-x.p+1},(_,i)=>x.p+i);
        return `<div class="nat-paper">
            <div class="nat-flex"><strong>MSA 2024 · ${pages(x)} · ${esc(x.sec+nm)}</strong>${button('Lire le résumé','book',['msa',x.sec])}</div>
            <div class="nat-flex"><small>Mon PDF · page imprimée</small>${range.map(p=>action('p. '+p+' ↗','naOpenPdf','msa',p+_naOff(),isB&&p===x.p?s[4]:0,'MSA · '+x.title)).join('')}</div>
            </div>`;
    }
    function related(ids) {
        return `<div class="nat-related">${ids.map(i=>button('T'+i+' · '+tableById(i).title,'openTable',[i])).join('')}</div>`;
    }
    const currentList = () => section==='tableaux' ? data.tables : data.balance;
    const status = row => saved[section+'-'+row.id] || '';
    function matches() {
        const raw = _naN(queries[section]).trim(), query = norm(raw);
        const number = section==='tableaux' && /^(?:(?:tab(?:leau)?|t)\.?\s*#?|#)?(\d+)$/.exec(raw);
        const page = /^(?:p(?:age)?\.?\s*)(\d+)$/.exec(raw);
        return currentList().filter(row=>{
            if (groups[section] && row.group!==groups[section]) return false;
            const f=filters[section];
            if (f && (f==='new' ? !!status(row) : status(row)!==f)) return false;
            if (page) return row.p<=+page[1] && +page[1]<=row.end;
            if (number) return row.id===+number[1];
            return query.split(' ').every(t=>row.index.includes(t));
        });
    }
    function results() {
        const list = matches(), t = section==='tableaux';
        return `<div class="nat-result-count" role="status">${list.length} sur ${currentList().length}${queries[section]||groups[section]||filters[section]?button('Tout afficher','clear'):''}</div>
          ${!list.length?'<p>Aucun résultat. Essaie un mot plus court ou enlève un filtre.</p>':''}
          <div class="nat-list">${list.map(row=>`<button type="button" class="nat-item" onclick="${_naOn('NAAtelier.show',row.id)}">
            <span class="nat-id">${t?'T':''}${row.id}</span>
            <span><b>${esc(row.title)}</b><small>${esc(row.group)} · ${pages(row)} · ${row.rows.length} ${t?'lignes':'tests'}${status(row)==='ok'?' · ✓ Acquis':status(row)==='review'?' · À revoir':''}</small></span>
            <span aria-hidden="true">›</span></button>`).join('')}</div>`;
    }
    function catalog() {
        const t=section==='tableaux', list=currentList(), done=list.filter(x=>status(x)==='ok').length;
        const cat=[...new Set(list.map(x=>x.group))];
        const html = `<section class="nat-card">
            <div class="nat-flex nat-split"><h2>${t?'Les 82 tableaux du MSA':'Les 25 postes du bilan'}</h2>
            <span class="nat-score">${done} / ${list.length} acquis</span></div>
            <p>${t?'Tableaux de révision reformulés et illustrés. Cherche par numéro, par page imprimée ou dans le contenu des lignes.':'Actif, dettes et capitaux propres. Pour chaque poste, passe du risque à l’assertion, puis du test à la pièce justificative.'}</p>
            <div class="nat-controls"><input type="search" aria-label="Rechercher" value="${esc(queries[section])}" oninput="NAAtelier.filter('q',this.value)" placeholder="${t?'Ex. 77, p. 479, réserve, MUS…':'Ex. stocks, prêt, provisions…'}">
            <select aria-label="Thème" onchange="NAAtelier.filter('g',this.value)">${option('',t?'Tous les thèmes':'Tout le bilan',groups[section])}${cat.map(c=>option(c,c,groups[section])).join('')}</select>
            <select aria-label="Progression" onchange="NAAtelier.filter('f',this.value)">${[['','Tous les statuts'],['new','À étudier'],['review','À revoir'],['ok','Acquis']].map(([k,v])=>option(k,v,filters[section])).join('')}</select></div>
          </section><div id="natResults">${results()}</div>`;
        return html;
    }
    function filter(kind,value) {
        ({q:queries,g:groups,f:filters})[kind][section]=value;
        el('natResults').innerHTML=results();
    }
    function clear() {
        groups[section]=filters[section]=queries[section]='';
        redraw();
    }
    function grid(cols,rows,title) {
        return `<div class="nat-scroll" tabindex="0" role="region" aria-label="${esc(title)}"><table class="nat-grid">
            <thead><tr>${cols.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
            <tbody>${rows.map((r,i)=>`<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c,j)=>
                `<td>${practice && j===r.length-2 && !shown.has(i) ? button('Révéler '+(i+1),'reveal',[i]) : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    function reveal(i) {
        const row=currentList().find(x=>x.id===detail);
        if (!row) return;
        shown.add(i);
        const cells=el('natContent').querySelectorAll('tbody tr td:last-child');
        cells[i].textContent=row.rows[i][row.rows[i].length-1];
    }
    const associated = { '1.1':[44], '1.2':[37,38], '1.4':[46,47], '1.11':[71,72,73,74],
        '2.1':[44], '2.5':[52], '2.7':[41], '2.8':[55,56], '3.1':[3], '3.2':[66,71], '3.3':[66,67],
        '3.4':[64,65,68,69],'3.5':[71], '3.6':[53] };
    function study() {
        const all=currentList(), x=all.find(row=>row.id===detail), t=section==='tableaux';
        if (!x) return catalog();
        const filtered=matches(), list=filtered.includes(x)?filtered:all, at=list.indexOf(x);
        const near = (dir,title) => list[at+dir]?button(title,'show',[list[at+dir].id]):'';
        const label = t?'Tableau '+x.id:'Fiche '+x.id+' · '+x.group;
        return `<div class="nat-flex nat-split"><div class="nat-flex">
            ${t&&source?button('← Retour','back'):''}${button(t?'← Liste des tableaux':'← Liste des postes','go',[section])}</div>
            <div class="nat-flex">${near(-1,'← Précédent')}${near(1,'Suivant →')}</div></div>
            <article class="nat-card">
            <div class="nat-eyebrow">${label} · MSA ${pages(x)}</div><h2>${esc(x.title)}</h2>
            ${t?'':`<p>${esc(x.full)}</p><div class="nat-note"><b>Risque</b> ${esc(x.risk)}<br><b>Assertions</b> ${esc(x.assertions)}</div>`}
            <div class="nat-flex nat-split"><p>${t?'Synthèse de révision · '+x.rows.length+' lignes':'Programme de travail · '+x.rows.length+' tests'}</p>
            ${button(practice?'Afficher les réponses':t?'Masquer la dernière colonne':'Masquer les preuves','toggle',[],practice?'primary':'')}</div>
            ${grid(t?x.cols:['Procédure à réaliser','Preuve à obtenir'],x.rows,x.title)}
            <details class="nat-note"${practice?'':' open'}><summary>${t?'À retenir pour l’examen':'Conclusion à documenter'}</summary><p>${esc(x.tip)}</p></details>
            <div class="nat-flex"><b>Mon suivi</b>${['review','ok'].map((k,i)=>button((status(x)===k?'✓ ':'')+(i?'Acquis':'À revoir'),'mark',[k],status(x)===k?'primary':'')).join('')}
            ${near(1,'Suivant →')}</div>
            ${paper(x)}<h3>Repères NA-CH</h3>${refs(x.refs)}
            ${!t&&associated[x.id]?'<h3>Tableaux liés</h3>'+related(associated[x.id]):''}
            </article>`;
    }
    function mark(value) {
        const key=section+'-'+detail;
        if (saved[key]===value) delete saved[key];
        else saved[key]=value;
        try { localStorage.setItem(storage,JSON.stringify(saved)); }
        catch (_) { _naToast('Impossible de conserver ce suivi sur l’appareil.'); }
        redraw(false);
    }
    function decisions() {
        const tree=data.trees.find(t=>t.id===branch);
        let node=tree.nodes.start, path='';
        steps.forEach((index,i)=>{
            const [label,id]=node.options[index];
            path+=`<li><span>${esc(node.q)}</span>${button(label+' · Modifier','undo',[i])}</li>`;
            node=tree.nodes[id];
        });
        return `<section class="nat-card"><h2>Arbres de décision</h2>
          <p>Choisis un cas et réponds d’après l’énoncé. Tu peux modifier chaque réponse pour voir son effet sur la conclusion.</p>
          <div class="nat-branches">${data.trees.map(t=>button(t.title,'start',[t.id],branch===t.id?'primary':'')).join('')}</div>
          </section><section class="nat-card">
          <div class="nat-flex nat-split"><span class="nat-eyebrow">${esc(tree.title)}</span>${steps.length?button('Recommencer','start',[branch]):''}</div>
          ${path?`<details class="nat-path"><summary>Mon raisonnement · ${steps.length} réponse${steps.length>1?'s':''}</summary><ol>${path}</ol></details>`:''}
          ${node.options?`<h3>${steps.length+1}. ${esc(node.q)}</h3>
            <div class="nat-options">${node.options.map(([label],i)=>button(label+' →','choose',[i])).join('')}</div>`:
            `<div class="nat-note" role="status"><b>${esc(node.result)}</b><p>${esc(node.reason)}</p></div>
              <h3>À justifier avec le recueil</h3>${refs(node.refs)}
              <h3>Dans le MSA</h3>${related(tree.tables)}`}
          ${steps.length?button('← Question précédente','undo',[steps.length-1]):''}
          </section>`;
    }
    function compare() {
        const [a,b]=pair.map(id=>NA.data.byId[id]);
        const preset=data.pairs.find(p=>pair.every(id=>p.ids.includes(id)));
        const focus = id => preset && preset.focus[preset.ids.indexOf(id)];
        const cell = (n,key) => {
            const extras=NAL.data.nach[n.id].x;
            switch (key) {
                case 'Question':return esc(focus(n.id));
                case 'Objet':return _naMd(n.ess);
                case 'Repères':return n.keys.map(([p,desc])=>{
                    const first=p.split('–')[0];
                    const h=!n.pm[first] && n.h.find(row=>row[1].startsWith(first+'. '));
                    const link=h ? action(p+' · p. '+h[2]+' ↗','naOpenPdf','nach',h[2],h[3],n.code+' · '+p)
                        : action('§ '+p+' · p. '+_naParLoc(n,p)[0]+' ↗','naOpenPar',n.id,p);
                    return `<div class="nat-key">${link} ${esc(desc)}</div>`;
                }).join('');
                case 'À retenir':return _naMd(extras.retenir[0]);
                case 'Piège':return _naMd(extras.pieges[0]);
                case 'Suisse':return n.ch?'Norme suisse propre.':(n.sw.length?
                    `<b>${n.sw.length} ajout(s)</b>${n.sw.slice(0,2).map(([p,desc])=>`<div class="nat-key">${action('§ '+p,'naOpenPar',n.id,p)} ${esc(desc)}</div>`).join('')}`:
                    'Pas d’ajout suisse indexé.');
                case 'Réviser':return `<div class="nat-flex">${button('Résumé','book',['nach',n.id])}${action('QCM','naQcm',n.id)}</div>`;
            }
        };
        const header=n=>`<th scope="col"><b>${esc(code(n.id))}</b><small>${esc(n.t)}</small>${action('PDF pp. '+n.p+'–'+n.e+' ↗','naOpenPdf','nach',n.p,0,n.code)}</th>`;
        const rows=[...(preset?['Question']:[]),'Objet','À retenir','Piège','Repères','Suisse','Réviser'];
        return `<section class="nat-card"><h2>Comparateur de normes</h2>
            <p>Choisis deux références du recueil NA-CH 09/2026 ou l’un des ${data.pairs.length} cas guidés.</p>
            <label class="nat-field">Cas guidé<select onchange="NAAtelier.preset(this.value)">
              ${'<option disabled value=""'+(preset?'':' selected')+'>Comparaison libre</option>'}
              ${data.pairs.map((p,i)=>option(i,p.ids.map(code).join(' / ')+' · '+p.title,p===preset?i:-1)).join('')}</select></label>
            <div class="nat-pair">${pair.map((id,i)=>`<label class="nat-field">Référence ${i+1}
              <select onchange="NAAtelier.pick(${i},this.value)">${NA.data.norms.map(n=>option(n.id,code(n.id)+' · '+n.t,id)).join('')}</select></label>`).join('')}</div>
            ${preset?`<div class="nat-note"><b>${esc(preset.title)}</b><p>${esc(preset.example)}</p></div>`:''}
            <div class="nat-scroll" tabindex="0" role="region" aria-label="Comparaison des deux normes"><table class="nat-grid nat-compare">
            <thead><tr><th scope="col">Critère</th>${header(a)}${header(b)}</tr></thead>
            <tbody>${rows.map(r=>`<tr><th scope="row">${r}</th><td>${cell(a,r)}</td><td>${cell(b,r)}</td></tr>`).join('')}</tbody>
            </table></div>${preset?'<h3>Tableaux du MSA</h3>'+related(preset.tables):''}</section>`;
    }
    function redraw(top=true) {
        const area=el('natContent');
        if (!area || NA.view!=='atelier') return;
        area.innerHTML=section==='decision'?decisions():section==='comparateur'?compare():detail?study():catalog();
        if (top) _naScrollTop();
    }
    async function render(container) {
        bookOrigin = false;
        if (!data || (section==='comparateur' && !NAL.data)) {
            container.innerHTML='<div class="na-loading">Chargement des outils…</div>';
            try { await Promise.all([load(),section==='comparateur'?_nalLoad():null]); }
            catch (_) {
                if (container.isConnected && NA.view==='atelier') container.innerHTML=`<p class="na-tip">Chargement impossible. ${button('Réessayer','retry')}</p>`;
                return;
            }
        }
        if (!container.isConnected || NA.view!=='atelier' || (section==='comparateur'&&!NAL.data)) return;
        container.innerHTML=`<div class="nat">${shortcuts(section)}<div id="natContent"></div></div>`;
        redraw(false);
    }
    return {render,shortcuts,route,go,openTable,back,book,filter,clear,reveal,mark,
        returning:()=>bookOrigin, resume:()=>naSetView('atelier'), retry:()=>render(el('naBody')),
        show:id=>{ resetDetail(id); redraw(); },
        toggle:()=>{ practice=!practice; shown.clear(); redraw(false); },
        start:id=>{ branch=id; steps=[]; redraw(); },
        choose:index=>{ steps.push(index); redraw(); },
        undo:len=>{ steps=steps.slice(0,len); redraw(); },
        pick:(i,id)=>{ if (id===pair[1-i]) pair.reverse(); else pair[i]=id; redraw(false); },
        preset:i=>{ if (i!=='') pair=data.pairs[i].ids.slice(); redraw(false); }
    };
})();
