// Carte des connaissances — vue locale, sans librairie graphique ni service externe.
const Carte = (() => {
    'use strict';
    const esc=_naEsc, el=id=>document.getElementById(id);
    const icons={
        network:'M12 8v3m-7 5v-5h14v5M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6z',
        book:'M12 6C9 3 5 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2v15',
        paper:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6',
        shield:'M12 2l9 4v6q-1 7-9 10Q4 19 3 12V6zM8 12l3 3 5-6',
        grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
        scale:'M12 3v18m-5 0h10M3 7l18-2M6 7l-4 9q4 4 8 0zM18 6l-4 9q4 4 8 0z',
        layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
        search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
        focus:'M2 9V3h6m8 0h6v6m0 6v6h-6m-8 0H2v-6M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
        path:'M8 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M16 18a3 3 0 1 1 6 0 3 3 0 1 1-6 0M8 6h10a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h10',
        open:'M6 18L18 6M6 6h12v12', close:'M5 5l14 14M5 19L19 5',
        box:'M12 2l10 5v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10M7 4.5l10 5V13',
        arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6'
    };
    const icon=(name,size=18)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
    const labels={theme:'Thème',module:'Module',notion:'Notion',lecon:'Leçon',norme:'Norme',nach:'Recueil NA-CH',
        partie:'Partie du MSA',comparaison:'Comparatif',bilan:'Fiche du bilan',tableau:'Tableau',msa:'Manuel suisse d’audit',cours:'Leçon MSA',
        compte:'Plan comptable',classe:'Plan comptable',espace:'Espace de cours'};
    const actions={module:'Ouvrir le module',notion:'Voir la notion',lecon:'Lire la leçon',norme:'Lire la fiche',
        nach:'Lire le cours',msa:'Lire le passage',tableau:'Voir le tableau',bilan:'Voir le poste',
        cours:'Lire la leçon',espace:'Ouvrir cet espace',compte:'Voir le compte',comparaison:'Comparer'};
    const uid=id=>id==='isqm1'?'mod-isqm1':id;
    let g,loading,active,groups,branch,trail=[],moving=false,serial=0,mode='',previous=[];
    const last=()=>active?.id||'stocks';
    const short=n=>['theme','classe','espace','comparaison','cours'].includes(n.type)?n.title:n.code;
    const label=n=>['theme','espace'].includes(n.type)?n.title:n.code+' · '+n.title;
    const centreLabel=n=>['theme','espace','classe'].includes(n.type)?n.title:
        n.type==='notion'?n.owner+' · Notion':n.type==='cours'?'MSA '+n.meta.split(' · ')[0]:n.code;
    const idHash=()=> '#carte/'+last()+(branch?'/'+branch.key:'')+(trail.length?'/via/'+trail[0].id+'/'+trail.at(-1).id:'');
    const replace=()=>history.replaceState(null,'',idHash());
    function load(){
        if(g) return Promise.resolve(g);
        const json=async name=>{
            const r=await fetch('data/'+name+'.json'+(NA_VER?'?v='+NA_VER:''));
            if(!r.ok) throw Error(name+' · '+r.status);
            return r.json();
        };
        if(!loading) loading=Promise.all([_naLoad(),_nacLoad(),_pcLoad(),json('normes_atelier'),json('comparisons'),json('carte_modules')])
            .then(([audit,lessons,accounts,atelier,comparisons,modules])=>{
                g=CarteGraphe.build({audit,lessons,accounts,atelier,comparisons,modules,topics:CarteThemes});
                return g;
            }).finally(()=>{loading=null;});
        return loading;
    }
    function route(hash){
        const m=/^#carte(?:\/([\w.-]+)(?:\/([a-z]+)(?:\/via\/([\w.-]+)\/([\w.-]+))?)?)?(?:\/lire\/([\w.-]+))?$/.exec(hash);
        if(!m) return false;
        navigate('carte',{id:m[1]||'stocks',key:m[2],from:m[3],to:m[4],read:m[5]});
        return true;
    }
    function beforeNavigate(tab) {
        serial++;
        el('kmReturn')?.remove();
        if(tab!=='carte'&&!moving&&/^#carte(?:\/|$)/.test(location.hash))
            history.replaceState(null,'',location.pathname+location.search);
    }
    function open(id){
        const hash='#carte/'+(id||last());
        if(location.hash===hash) route(hash);
        else location.hash=hash;
    }
    function launch(n){
        switch(n.type){
            case 'theme': case 'classe': case 'partie': return center(n.id);
            case 'module': case 'lecon': case 'notion': case 'norme': return modOpenLessonAt(n.owner,n.ref||null);
            case 'nach': return naCoursOpenNorm(n.id);
            case 'cours': return naCoursOpen(n.id);
            case 'msa': return n.level===2?naLivresOpen('msa',n.id):naCoursOpenMsa(n.id);
            case 'tableau': return NAAtelier.route('#tableau-'+n.ref);
            case 'bilan': return NAAtelier.route('#poste-'+n.ref);
            case 'comparaison': return navigate('compare',n.ref);
            case 'compte': return plancomptaOpen(n.id);
            case 'espace': return navigate(n.tab);
        }
    }
    function read(n,restore=false){
        if(!actions[n.type]) return center(n.id);
        const url=idHash();
        if(!restore) history.pushState(null,'',url+'/lire/'+n.id);
        moving=true;
        try {
            launch(n);
        } finally { moving=false; }
        const back=document.createElement('a');
        back.id='kmReturn'; back.className='km-return'; back.href=url;
        back.textContent='← Retour à la carte · '+short(active);
        const bar=el('subTabBar');
        bar.after(back);
        // Le lien reste accessible sous les barres collantes, y compris si une
        // leçon défile automatiquement vers un paragraphe précis.
    }
    async function render(container,state){
        const ticket=serial;
        const requested=state?.id||last();
        container.innerHTML='<div class="km-loading" role="status">Préparation de la carte…</div>';
        try{await load();}catch(e){
            if(serial!==ticket) return;
            console.error('Carte',e);
            container.innerHTML='<div class="km-loading">Le chargement de la carte a été interrompu. <button class="btn" type="button">Réessayer</button></div>';
            container.querySelector('button').onclick=()=>render(container,state);
            return;
        }
        if(serial!==ticket) return;
        mode='';
        if(state) trail=state.from&&state.to?g.path(state.from,state.to):[];
        const target=g.nodes.get(requested);
        const keep=state?state.key:branch?.key;
        if(active&&target&&active!==target) {
            if(previous.at(-1)===target.id) previous.pop();
            else previous=[...previous.slice(-19),active.id];
        }
        active=target||g.nodes.get('stocks');
        groups=g.branches(active);
        branch=groups.find(b=>b.key===keep)||groups[0];
        if(state?.read&&g.nodes.has(state.read)&&(active.id===state.read||active.links.has(state.read))&&actions[g.nodes.get(state.read).type])
            return read(g.nodes.get(state.read),true);
        replace();
        container.innerHTML=`<section class="km" id="kmRoot" aria-label="Carte des connaissances">
            <header class="km-top">
                <h1>${icon('network',26)}Carte des connaissances</h1>
                <div class="km-tools">
                    <label class="km-search">${icon('search')}<input type="search" id="kmQuery" placeholder="Stocks, ISA 501, p. 389…" aria-label="Chercher une notion ou une référence" autocomplete="off" aria-controls="kmFind"></label>
                    <button class="km-tool" data-act="index" aria-expanded="false">${icon('grid')}Explorer</button>
                    <button class="km-tool" data-act="path" aria-expanded="false">${icon('path')}Relier</button>
                </div>
            </header>
            <div id="kmFind" hidden></div>
            ${target?'':'<p role="status">Référence introuvable. La carte revient aux stocks.</p>'}
            <div id="kmTrail"></div>
            <div id="kmBody"></div>
        </section>`;
        const root=el('kmRoot');
        root.onclick=handle;
        const q=el('kmQuery');
        q.oninput=()=>{if(mode!=='path')mode='';find();};
        q.onkeydown=e=>{
            if(e.key==='Enter'||e.key==='ArrowDown'){
                const first=el('kmFind').querySelector('[data-pick]');
                if(first){e.preventDefault(); if(e.key==='Enter') first.click(); else first.focus();}
            }
        };
        root.onkeydown=e=>{
            if(e.key==='Escape'&&!el('kmFind').hidden){cancel();q.focus();}
            if(e.target.dataset.pick&&['ArrowUp','ArrowDown'].includes(e.key)){
                const list=[...el('kmFind').querySelectorAll('[data-pick]')];
                (list[list.indexOf(e.target)+(e.key==='ArrowUp'?-1:1)]||q).focus();e.preventDefault();
            }
        };
        paint();
    }
    const pick=n=>`<button data-pick="${n.id}"><span>${esc(n.code)}${n.meta?' · '+esc(n.meta):''}</span><b>${esc(n.title)}</b></button>`;
    function cancel(){
        mode=''; el('kmQuery').value=''; find();
    }
    function find(limit=12){
        const q=el('kmQuery'),box=el('kmFind'),input=q.value.trim();
        q.placeholder=mode==='path'?'Destination du parcours…':'Stocks, ISA 501, p. 389…';
        for(const b of el('kmRoot').querySelectorAll('.km-tool')) b.setAttribute('aria-expanded',b.dataset.act===mode);
        box.hidden=!input&&!mode;
        if(box.hidden){box.innerHTML='';return;}
        const heading=mode==='index'?'Explorer les matières':mode==='path'?'Relier « '+short(active)+' » à…':'Résultats';
        let body='';
        if(mode==='index'){
            const section=(name,items,expanded=false)=>`<details ${expanded?'open':''}><summary>${esc(name)} <small>${items.length}</small></summary><div class="km-picks">${items.map(pick).join('')}</div></details>`;
            const ofType=key=>[...g.nodes.values()].filter(n=>n.type===key);
            body=[...g.domains].map(([d,items],i)=>section(d,items,i===0)).join('')+
                section('Les 16 modules',ofType('module'))+section('NA-CH',ofType('nach'))+
                section('MSA par chapitre',ofType('msa').filter(n=>n.level===2))+
                section('Postes du bilan',ofType('bilan'))+section('Tableaux du MSA',ofType('tableau'))+
                section('Comparatifs',ofType('comparaison'))+section('Plan comptable',ofType('classe'))+
                section('Espaces de cours',ofType('espace'));
        }else{
            const hits=(input?g.search(input):['opinion','stocks','isa501','tva','postposition','groupe','sci'].map(k=>g.nodes.get(k)))
                .filter(n=>mode!=='path'||n!==active);
            body=`<p role="status">${input?(hits.length===1?'1 résultat':hits.length+' résultats'):'Suggestions'}</p>
                <div class="km-picks">${hits.slice(0,limit).map(pick).join('')}</div>
                ${hits.length>limit?`<button class="km-mini" data-more="${limit+24}">Afficher la suite</button>`:''}
                ${hits.length?'':'<p>Essaie une autre notion, un numéro de compte ou une référence comme « III Nm 1256 ».</p>'}`;
        }
        box.innerHTML=`<div class="km-line"><h2>${esc(heading)}</h2><button class="km-close" data-act="close" aria-label="Fermer la recherche">${icon('close')}</button></div>${body}`;
    }
    function center(id,back=false){
        if(!g.nodes.has(id)) return;
        cancel();
        if(id===active.id){drawTrail();return;}
        if(!back)previous=[...previous.slice(-19),active.id];
        active=g.nodes.get(id);
        groups=g.branches(active);branch=groups[0];
        if(!trail.includes(active)) trail=[];
        else {
            const i=trail.indexOf(active);
            const next=trail[i+1]||trail[i-1];
            branch=groups.find(b=>b.items.includes(next))||branch;
        }
        history.pushState(null,'',idHash());
        paint();
        window.scrollTo(0,0);
        el('kmTitle').focus({preventScroll:true});
    }
    function handle(e){
        const btn=e.target.closest('button');
        if(!btn) return;
        const {act,pick,focus,read:target,key,more}=btn.dataset;
        if(act==='close'){cancel();el('kmQuery').focus();return;}
        if(act==='index'||act==='path'){
            mode=mode===act?'':act;
            el('kmQuery').value='';find();
            if(mode==='path') el('kmQuery').focus();
            return;
        }
        if(act==='back'){center(previous.pop(),true);return;}
        if(act==='clear'){trail=[];replace();drawTrail();return;}
        if(more){find(+more);return;}
        if(pick){
            if(mode!=='path'){trail=[];center(pick);replace();drawTrail();return;}
            trail=g.path(active.id,pick);
            cancel();
            branch=groups.find(b=>b.items.includes(trail[1]))||branch;
            replace();paint();window.scrollTo(0,0);
            return;
        }
        if(focus){center(focus);return;}
        if(target){read(g.nodes.get(target));return;}
        if(key){
            branch=groups.find(b=>b.key===key);
            replace();panel();
            if(matchMedia('(max-width: 900px)').matches) el('kmPanel').scrollIntoView({block:'start',behavior:'instant'});
        }
        if(act==='graph') el('kmCanvas').scrollIntoView({block:'start'});
    }
    function drawTrail(){
        const box=el('kmTrail');
        if(!trail.length){
            box.innerHTML=`<nav class="km-quick" aria-label="Accès rapides"><span>Accès rapides</span>${['stocks','postposition','sci','opinion','tva','consolidation'].map(k=>{
                const n=g.nodes.get(k);
                return `<button data-focus="${k}" ${n===active?'aria-current="true"':''}>${esc(n.title)}</button>`;
            }).join('')}</nav>`;
            return;
        }
        box.innerHTML=`<div class="km-route"><div class="km-line"><b>Parcours de lecture · ${trail.length-1} lien${trail.length>2?'s':''}</b>
            <button class="km-close" data-act="clear" aria-label="Fermer le parcours">${icon('close')}</button></div>
            <div>${trail.map((n,i)=>(i?`<span>${esc(n.links.get(trail[i-1].id))} ${icon('arrow',15)}</span>`:'')+
                `<button data-focus="${n.id}" ${active===n?'aria-current="step"':''}>${esc(short(n))}</button>`).join('')}</div></div>`;
    }
    function preview(b){
        if(active.id==='stocks')return {cadre:'CO · RPC 17 · IAS 2',audit:'ISA-CH 501 · Inventaire',valeur:'Décote · Estimations',
            rapport:'ISA-CH 705 · Tableau 77',livre:'MSA · p. '+g.nodes.get('III.4.9.1.4').page,themes:'Chiffre d’affaires'}[b.key];
        const n=b.items[0];
        return n.type==='msa'?'MSA '+n.id+' · p. '+n.page:short(n);
    }
    function diagram(){
        // Les coordonnées suivent une grille à trois colonnes. Les boutons
        // gardent leur taille et leur ordre clavier quelle que soit la largeur.
        const count=groups.length, rows=Math.ceil(count/2);
        const positions=groups.map((b,i)=>{
            const right=i%2!==0, len=right?Math.floor(count/2):rows;
            return {b,right,y:50+(Math.floor(i/2)-(len-1)/2)*33};
        });
        return `<div class="km-graph" data-rows="${rows}">
            <svg class="km-edges" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">${positions.map(({b,right,y})=>{
                const a=right?1:-1;
                return `<path data-edge="${b.key}" class="km-${b.key}" d="M500 180 C${500+a*175} 180 ${500+a*94} ${y*3.6} ${500+a*260} ${y*3.6}"/>`;
            }).join('')}</svg>
            <div class="km-hub">${icon(active.id==='stocks'?'box':'network',26)}<strong>${esc(centreLabel(active))}</strong><small>${active.links.size} lien${active.links.size>1?'s':''}</small></div>
            ${positions.map(({b,right,y})=>`<button class="km-node km-${b.key} ${right?'km-right':''}" style="--y:${y}%" data-key="${b.key}" aria-controls="kmPanel">
                <span>${icon(b.icon,17)}<b>${esc(b.label)}</b><small>${b.items.length}</small></span><em>${esc(preview(b))}</em></button>`).join('')}
        </div>`;
    }
    function paint(){
        drawTrail();
        const n=active,openLabel=actions[n.type];
        const desc=n.guide||(n.keys||[]).slice(0,2).map(([p,t])=>(/^[IVX]/.test(p)?'':'§ ')+p+' · '+t).join(' / ');
        el('kmBody').innerHTML=`<div class="km-layout">
          <div class="km-map" id="kmCanvas">
            <div class="km-intro">
                <div class="km-line"><span class="km-kicker">${esc(n.type==='theme'?n.code:labels[n.type]+' · '+n.code)}${n.meta?' · '+esc(n.meta):''}</span>
                ${previous.length?`<button class="km-mini" data-act="back">${icon('back',15)} Précédent</button>`:''}</div>
                <div class="km-line"><h2 id="kmTitle" tabindex="-1">${esc(n.title)}</h2>
                    ${openLabel?`<button class="km-open" data-read="${n.id}">${openLabel} ${icon('open',16)}</button>`:''}</div>
                ${desc?`<p>${esc(desc)}</p>`:''}
            </div>
            ${diagram()}
            <div class="km-hint">${icon('focus',16)} Choisis une branche. Utilise la cible pour recentrer la carte sur une référence.</div>
          </div>
          <section id="kmPanel" aria-label="Ressources de la branche"></section>
        </div>`;
        panel();
    }
    function panel(){
        const b=branch,box=el('kmPanel');
        el('kmCanvas').querySelectorAll('[data-key]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.key===b.key));
        el('kmCanvas').querySelectorAll('[data-edge]').forEach(x=>x.classList.toggle('chosen',x.dataset.edge===b.key));
        box.className='km-panel km-'+b.key;
        const row=n=>{
            const direct=!!actions[n.type];
            const reason=active.links.get(n.id);
            return `<div class="km-row">
                <button class="km-item" data-${direct?'read':'focus'}="${n.id}">
                    <span>${esc(n.code)}${n.meta?' · '+esc(n.meta):''}</span>
                    <b>${esc(n.title)} ${icon(direct?'open':'arrow',14)}</b>
                    ${reason==='À rapprocher'?'':'<em>'+esc(reason)+'</em>'}
                </button>
                ${direct?`<button title="Recentrer la carte" aria-label="Centrer sur ${esc(label(n))}" class="km-focus" data-focus="${n.id}">${icon('focus',17)}</button>`:''}
            </div>`;
        };
        box.innerHTML=`<div class="km-panelhead"><div class="km-line"><span>${icon(b.icon,21)} ${esc(b.label)}</span>
            <span class="km-total">${b.items.length}</span></div>
            <button class="km-mini km-up" data-act="graph">↑ Revoir la carte</button></div>
            <div class="km-list">${b.items.map(row).join('')}</div>`;
    }
    return {render,route,beforeNavigate,open,uid};
})();
