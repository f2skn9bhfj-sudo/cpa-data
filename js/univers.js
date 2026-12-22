/* Recherche, lecture parallèle et revue des signalements. */
const Univers=(()=>{
    'use strict';
    const E=id=>document.getElementById(id);
    const esc=v=>String(v??'').replace(/[&<>"']/g,t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t]));
    const num=v=>v.toLocaleString('fr-CH');
    const ic=(k,w=17)=>Design.icon(k,w);
    const wrap=(s,n=130)=>s.length>n?s.slice(0,n).trim()+'…':s;
    const format=t=>String(t).replace(/\[\[(?:nach|msa):([^\]]+)]]/g,'$1').replace(/\n{3,}/g,'\n\n');
    const btn=(label,k,n='',cls='')=>`<button type="button" data-u="${k}" data-v="${esc(n)}" class="uBtn ${cls}">${label}</button>`;
    const quick=['Goodwill','Stocks','ISA-CH 600','Impôts différés','Opting-out','TVA','Going concern'];
    const chips=()=>quick.map(t=>btn(esc(t),'ask',t,'chip')).join('');
    const filter=(title,id,rows,value)=>`<label class="uSelect">${title}<select id="${id}"><option value="">Tout</option>${rows.map(([k,l])=>`<option value="${esc(k)}"${value===k?' selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
    function counts(rows,k){
        const map=new Map();
        for(const row of rows)if(row[k])map.set(row[k],1+(map.get(row[k])||0));
        return [...map].sort(([a],[b])=>a.localeCompare(b,'fr')).map(([v,n])=>[v,v+' ('+num(n)+')']);
    }
    let db,report,personal=[],serial=0,page='',query='',timer,result,pin,reviewed=new Set(),resume=0;
    let opts={},ctl={status:'open',limit:16};
    const reset=()=>opts={area:'',kind:'',m:'',limit:14};
    reset();
    const reviewedKey='swisscpa_coherence_v1';
    try{reviewed=new Set(JSON.parse(localStorage.getItem(reviewedKey)||'[]'));}catch(_){}
    const total=()=>db.docs.filter(d=>!d.mirror).length;
    const doc=i=>db.docs[+i]||personal[+i-db.docs.length];
    const pretty=d=>[d.area,d.kind,d.ref].filter(Boolean).join(' · ');
    const source=d=>({notion_lessons:'Catalogue de notes',unified_modules:'Modules',livres:'Livres et analyses',qcm_catalog:'QCM',qcm_normes:'QCM des livres',carnet:'Carnet local'}[d.src]||d.src.replaceAll('_',' '));
    function mark(text,short=false){
        let s=format(text||''),at=-1;
        const terms=page==='recherche'?result?.terms||[]:[];
        const candidates=[...new Set(terms.flatMap(t=>[t,...t.split(' ').filter(w=>w.length>=4)]))].filter(t=>/^[a-z0-9 ]{2,}$/.test(t)).sort((a,b)=>b.length-a.length).slice(0,24);
        const re=candidates.length?new RegExp('\\b(?:'+candidates.map(t=>t.replaceAll(' ','[^a-z0-9]{1,5}')).join('|')+')\\b','g'):null;
        const normalize=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
        if(short){
            s=s.replace(/\s+/g,' ').trim();
            at=re?normalize(s).search(re):-1;
            const start=Math.max(0,at-65);
            s=(start?'…':'')+wrap(s.slice(start),228);
        }
        if(!re)return esc(s);
        let html='',pos=0;
        for(const hit of normalize(s).matchAll(re)){
            html+=esc(s.slice(pos,hit.index))+'<mark>'+esc(s.slice(hit.index,hit.index+hit[0].length))+'</mark>';
            pos=hit.index+hit[0].length;
        }
        return html+esc(s.slice(pos));
    }
    function goLabel(d){
        if(d.go[0]==='tab')return 'Ouvrir '+(TAB_META[d.go[1]]?.label||'la rubrique');
        return ({map:'Explorer la carte',account:'Voir le compte',compare:'Voir le comparatif',mod:'Voir dans le module',atelier:'Voir dans l’atelier',book:'Lire dans le livre',books:'Recherche d’audit',dates:'Voir les dates'})[d.go[0]]||'Ouvrir la source';
    }
    function openSource(d){
        if(!d)return;
        close();
        const [k,a,b,c]=d.go;
        const origin=page,y=window.scrollY;
        switch(k){
            case 'mod':modOpenLessonAt(a,b,c);break;
            case 'map':Carte.route('#carte/'+a);break;
            case 'account':plancomptaOpen(a);break;
            case 'compare':navigate('compare',a);break;
            case 'nach':naCoursOpenNorm(a);break;
            case 'msa':naCoursOpenMsa(a);break;
            case 'course':naCoursOpen(a);break;
            case 'book':naLivresOpen(a,b,c===''?null:c);break;
            case 'books':normesOpenView('chercher',a);break;
            case 'dates':NAAnalyse.route('#analyses/dates');break;
            case 'atelier':NAAtelier.route('#'+a);break;
            case 'tab':if(TAB_META[a])navigate(a);break;
        }
        if(page==='')returnLink(origin,y);
    }
    function returnLink(origin,y){
        E('uReturn')?.remove();
        const b=document.createElement('div');
        b.id='uReturn';
        b.innerHTML=`<button type="button">${ic('back')} ${origin==='recherche'?'Résultats':'Contrôles'}</button><button type="button" aria-label="Masquer le retour">×</button>`;
        b.firstElementChild.onclick=()=>{resume=y;navigate(origin);};
        b.lastElementChild.onclick=()=>b.remove();
        const nav=E('pageNav');
        if(nav){nav.prepend(b);Design.size();}
    }
    function close(){const d=E('uDialog');if(d){d.close?.();d.remove();}}
    function read(d,paired=false){
        const variant=d.variant==null?null:doc(d.variant);
        const context=report?.issuesByDoc.get(d.i)||[];
        const action=paired?'':variant?btn('Voir les deux versions','variants',d.i,'attention'):context.length?btn('Voir le signalement','issue',context[0].id,'attention'):'';
        const label=d.q?.id||d.card?.id;
        return `<article class="uRead"><div class="uOver">${esc(source(d))}${label?' · '+esc(label):''}</div>
            <h3>${mark(d.title)}</h3><div class="uMeta">${esc(pretty(d))}</div>
            <div class="uLine">${btn(esc(goLabel(d))+' '+ic('out'),'go',d.i,'solid')}${action}</div>
            ${d.q?.options?`<ol class="uOptions">${d.q.options.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`:''}
            <div class="uBody">${mark(d.text)||'Consulte le passage dans sa rubrique.'}</div></article>`;
    }
    function dialog(title,docs,message=''){
        close();
        const modal=document.createElement('dialog');
        modal.id='uDialog';modal.className='uni'+(docs.length===2?' double':'');
        modal.setAttribute('aria-labelledby','uDialogTitle');
        modal.innerHTML=`<div class="uHead"><h2 id="uDialogTitle">${esc(title)}</h2>${btn('Fermer ×','close')}</div>${message?`<p class="uNotice">${esc(message)}</p>`:''}<div class="uPane">${docs.map(d=>read(d,docs.length>1||!!message)).join('')}</div>`;
        modal.addEventListener('click',evt=>{if(evt.target===modal)close();else click(evt);});
        modal.addEventListener('close',()=>modal.remove());
        document.body.appendChild(modal);modal.showModal();
    }
    function card(d){
        const alert=d.variant!=null||report?.issuesByDoc.get(d.i)?.some(it=>!reviewed.has(it.id));
        return `<article class="uHit">
          <div class="uMeta"><b>${esc(d.area)}</b><span>${esc(d.kind)}</span>${esc(wrap(d.ref,125))}</div>
          <h3><button data-u="read" data-v="${d.i}">${mark(wrap(d.title,220))}</button></h3>
          ${d.text?`<p>${mark(d.text,true)}</p>`:''}
          <div class="uLine">${btn('Lire','read',d.i,'main') }
          ${btn(pin===d?'Retirer':pin?'Comparer les deux':ic('compare')+' Comparer','pin',d.i)}
          ${btn(esc(goLabel(d))+' '+ic('out',14),'go',d.i,'link')}
          ${alert?btn(ic('coherence',15)+(d.variant!=null?' Deux versions':' À relire'),'warning',d.i,'attention'):''}</div>
        </article>`;
    }
    function recentTopics(){
        const samples=db.themes.filter(t=>['goodwill','stocks','differes','groupe','continuite','tva'].includes(t.key));
        return `<div class="uSplit"><h2>Explorer par notion</h2>${btn('Les '+db.themes.length+' thèmes '+ic('out'),'map','stocks','link')}</div>
        <div class="uTileGrid">${samples.map(t=>`<button class="uTile" data-u="ask" data-v="${esc(t.title)}"><small>${esc(t.area)}</small><b>${esc(t.title)} ${ic('arrow')}</b><span>${esc(t.guide)}</span></button>`).join('')}</div>`;
    }
    function draw(){
        const box=E('uResults');
        if(page!=='recherche'||!box||!db||!result)return;
        if(!result.raw){box.innerHTML=recentTopics();return;}
        const {found,topics,linked}=result;
        const relevant=found.filter(d=>(!opts.area||d.area===opts.area)&&(!opts.kind||d.kind===opts.kind)&&(!opts.m||d.m===opts.m));
        const top=topics[0],used=new Set(),first=found.filter(d=>d.kind!=='Carte'&&!used.has(d.area)&&used.add(d.area));
        const topic=top?`<aside class="uRelated">
            <div class="uOver">${ic('carte')} Parcours associé</div><h3>${esc(top.title)}</h3>
            <p>${esc(top.guide)}</p>
            ${btn('Explorer la carte '+ic('arrow'),'map',top.key,'solid')}
            <div class="uStack">${linked.slice(0,9).map(d=>`<button data-u="read" data-v="${d.i}"><small>${esc(d.kind)}</small>${esc(wrap(d.title,70))}</button>`).join('')}</div>
            ${topics.length>1?`<h4>Autres notions</h4><div class="uLine">${topics.slice(1).map(t=>btn(esc(t.title),'ask',t.title,'chip')).join('')}</div>`:''}
        </aside>`:'';
        const order=['Comparaisons','IFRS','Swiss GAAP RPC','Code des obligations','Consolidation','NA-CH et MSA','Audit','Fiscalité','TVA','Comptabilité','Fusions'];
        const priority=d=>order.includes(d.area)?order.indexOf(d.area):order.length;
        // Faire remonter les matières situées sur le parcours pédagogique.
        const areas=new Set(linked.map(d=>d.area));
        first.sort((a,b)=>Number(areas.has(b.area))-Number(areas.has(a.area))||
            (areas.has(a.area)?priority(a)-priority(b):0));
        const bridge=first.length>1?`<div class="uSplit"><h2>La notion par matière</h2><span class="uMeta">${first.length} matières</span></div>
            <div class="uRail">${first.map(d=>`<button data-u="area" data-v="${esc(d.area)}" class="uSubject ${opts.area===d.area?'on':''}"><b>${esc(d.area)} ${ic('arrow',15)}</b><span>${esc(wrap(d.title,74))}</span></button>`).join('')}</div>`:'';
        box.innerHTML=`${bridge}
          <div class="uLine uFilters" id="uControls">${filter('Matière','uArea',counts(found,'area'),opts.area)}
          ${filter('Support','uKind',counts(found,'kind'),opts.kind)}${filter('Module','uModule',counts(found,'m'),opts.m)}
          ${opts.area||opts.kind||opts.m?btn('Tout afficher','reset') :''}</div>
          ${pin?`<div class="uPinned">${ic('compare')}<span>À comparer avec <b>${esc(wrap(pin.title,90))}</b></span>${btn('Retirer','unpin')}</div>`:''}
          <div class="uColumns${topic?'':' single'}"><section><div class="uSplit"><h2 aria-live="polite">${num(relevant.length)} résultat${relevant.length===1?'':'s'}</h2>
          ${btn('Chercher dans les livres '+ic('out',14),'books','','link')}</div>
          ${relevant.length?relevant.slice(0,opts.limit).map(card).join(''):`<div class="uEmpty"><h3>Aucun passage avec ces critères</h3><p>Essaie un terme plus court ou une référence comme « IAS 36 ».</p>${found.length?btn('Retirer les filtres','reset'):chips()}</div>`}
          ${relevant.length>opts.limit?btn('Afficher la suite · '+num(relevant.length-opts.limit)+' restants','next','','more'):''}</section>${topic}</div>`;
    }
    function search(value,clear=true){
        query=String(value||'').trim().slice(0,180);if(clear)reset();
        if(page!=='recherche'||!db)return;
        result=Transversal.run(db,query,personal);draw();
    }
    function field(title,id,placeholder,value=''){
        return `<form class="uField" role="search">${ic('recherche',22)}<input aria-label="${esc(title)}" type="search" autocomplete="off" maxlength="180" id="${id}" placeholder="${esc(placeholder)}" value="${esc(value)}"><button type="submit" aria-label="Rechercher">${ic('arrow',21)}</button></form>`;
    }
    function layout(){
        const check=page==='coherence';
        return `<header class="uIntro">
          <div class="uSplit"><div class="uOver">${ic(check?'coherence':'recherche',19)} ${check?'Qualité des contenus':'Toutes les matières'}</div>
          <div class="uLine">${check?btn(ic('refresh')+' Relancer','reload'):btn('Recherche classique','classic','','link')}${btn(check?'Rechercher':'Contrôler les contenus','switch','','link')}</div></div>
          <h1>${check?'Détecteur d’incohérences':'Recherche universelle'}</h1>
          ${check?'<p>Compare les versions, les réponses et les renvois. Un écart peut venir d’une édition, d’un arrondi ou du contexte. Rien n’est corrigé automatiquement.</p>':
            field('Recherche universelle','uQuery','Notion, norme, compte ou mot anglais…',query)+`<div class="uLine">${chips()}</div>`}
        </header><div id="uProgress" role="status"></div><div id="uResults"></div>`;
    }
    function progress(s){
        const el=E('uProgress');if(!el)return;
        el.innerHTML=`<div class="uLoading">${s.done===s.total?'Vérification des liens…':'Lecture des sources'} <b>${s.done} / ${s.total}</b><progress max="${s.total}" value="${s.done}"></progress></div>`;
    }
    function coverage(){
        return `<div class="uCoverage">${db.failed.length?`<div class="uNotice">Chargement partiel · ${esc(db.failed.join(', '))} ${btn('Réessayer','reload')}</div>`:''}
        <details><summary>${num(total())} entrées · ${db.modules.size} modules · ${db.total-db.failed.length}/${db.total} sources chargées</summary>
        <p>Répertoire local des contenus structurés. Les documents PDF personnels, les pistes audio, les vidéos et les simulations ne sont pas transcrits. Les résultats incluent les titres des podcasts. Les miroirs identiques ne sont comptés qu’une fois.</p>
        <div class="uLine">${Object.entries(db.counts).sort().map(([k,n])=>`<span>${esc(k.replaceAll('_',' '))} · ${num(n)}</span>`).join('')}</div></details></div>`;
    }

    function visible(it){
        if(ctl.status==='open'&&reviewed.has(it.id)||ctl.status==='done'&&!reviewed.has(it.id))return false;
        if(ctl.cat&&it.cat!==ctl.cat||ctl.area&&!it.docs.some(d=>d.area===ctl.area))return false;
        if(ctl.level&&Coherence.levels[it.level]!==ctl.level)return false;
        const q=Catalogue.norm(ctl.q);
        return !q||Catalogue.norm([it.title,it.why,it.left,it.right,...it.docs.map(d=>pretty(d)+' '+d.title+' '+d.text)].join(' ')).includes(q);
    }
    function alertCard(it){
        const done=reviewed.has(it.id);
        return `<article class="uAlert" id="u-${it.id}">
          <div class="uMeta"><b class="lvl${it.level}">${Coherence.levels[it.level]}</b>${esc(it.cat)}${done?' · Relu ✓':''}</div>
          <h3>${esc(it.title)}</h3><p>${esc(it.why)}</p>
          <div class="uEvidence">${it.docs.map((d,i)=>`<div>
            <div class="uOver">${esc(source(d))} · ${esc(d.kind)}</div><small>${esc(wrap(d.ref,135))}</small>
            ${it.left!==d.title&&it.right!==d.title?`<h4>${esc(wrap(d.title,190))}</h4>`:''}
            <blockquote>${esc(wrap(String((i?it.right:it.left)||d.text||d.title),480))}</blockquote>
            <div class="uLine">${btn('Lire','read',d.i,'main')}${btn(esc(goLabel(d))+' '+ic('out',14),'go',d.i,'link')}</div>
          </div>`).join('')}</div>
          <div class="uLine">${it.docs.length===2?btn(ic('compare')+' Lire en parallèle','issue',it.id):''}
          ${btn(done?'Rouvrir':ic('check')+' Marquer comme relu','review',it.id,'link')}</div>
        </article>`;
    }
    function checks(){
        const box=E('uResults');if(!box||!report||page!=='coherence')return;
        const {stats,items}=report;
        const n=items.filter(it=>!reviewed.has(it.id)).length;
        const dates=db.docs.find(d=>d.go[0]==='dates');
        const statuses=[['open','À relire ('+n+')'],['done','Relus ('+(items.length-n)+')']];
        box.innerHTML=`<div class="uStats">
          ${[[n,'À relire'],[stats.renvois,'Renvois testés'],[stats.reponses,'Réponses examinées'],[stats.calculs,'Égalités vérifiées']].map(([n,t])=>`<div><b>${num(n)}</b><span>${t}</span></div>`).join('')}</div>
          <details class="uMethods"><summary>Ce que le détecteur vérifie</summary>
          <p>Les contrôles de structure portent sur les identifiants, les liens internes pris en charge, les tableaux et les réponses manquantes. Les pistes de relecture comparent les questions identiques, les versions de notes et les seuils portant le même libellé. Les résultats chiffrés concernent les égalités simples à une opération.</p>
          <p>${num(stats.seuils)} mentions de seuils et ${num(stats.versions)} paires de fiches ou de QCM ont été examinées. Des écarts de date, de définition ou de contexte restent possibles. Ce contrôle interne ne vérifie pas la validité juridique des textes ni les pages web externes.</p>
          ${dates?btn('Écart d’édition expliqué · ISA-CH 600','read',dates.i,'link'):''}</details>
          <div class="uLine uFilters">${filter('État','uStatus',statuses,ctl.status)}
            ${filter('Type','uCat',counts(items,'cat'),ctl.cat)}
            ${filter('Priorité','uLevel',Coherence.levels.map(k=>[k,k]),ctl.level)}
            ${filter('Matière','uWhere',[...new Set(items.flatMap(i=>i.docs.map(d=>d.area)))].sort().map(k=>[k,k]),ctl.area)}
            ${btn('Tout voir','clearChecks','','link')}</div>
          <div class="uLine uFind">${field('Filtrer les signalements','uScan','Chercher dans les signalements…',ctl.q)}
          ${btn(ic('download')+' Exporter en CSV','csv')}</div><div id="uList"></div>`;
        list();
    }
    function list(){
        const box=E('uList');if(!box||!report)return;
        const rows=report.items.filter(visible);
        box.innerHTML=`<div class="uSplit"><h2 role="status">${num(rows.length)} signalement${rows.length===1?'':'s'}</h2><span class="uMeta">Relecture enregistrée sur cet appareil</span></div>
          ${rows.length?rows.slice(0,ctl.limit).map(alertCard).join(''):`<div class="uEmpty">Aucun signalement pour cette sélection. ${btn('Tout afficher','clearChecks')}</div>`}
          ${rows.length>ctl.limit?btn('Afficher la suite','moreChecks','','more'):''}`;
    }
    function exportCSV(){
        const safe=x=>{
            const s=String(x??'').replace(/[\r\n]+/g,' ');
            return '"'+(/^\s*[=+\-@]/.test(s)?"'":'')+s.replaceAll('"','""')+'"';
        };
        const rows=[['État','Priorité','Type','Titre','Détail','Source 1','Extrait 1','Source 2','Extrait 2']];
        for(const it of report.items.filter(visible)){
            const row=[reviewed.has(it.id)?'Relu':'À relire',Coherence.levels[it.level],it.cat,it.title,it.why];
            for(let j=0;j<2;j++){
                const d=it.docs[j];
                row.push(d?source(d)+' · '+pretty(d)+' · '+d.title:'',(j?it.right:it.left)||d?.text?.slice(0,650)||'');
            }
            rows.push(row);
        }
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(safe).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
        a.download='coherence-swiss-cpa.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
    }
    function click(evt){
        const b=evt.target.closest('[data-u]');if(!b)return;
        const k=b.dataset.u,v=b.dataset.v;
        if(k==='close'){close();return;}
        if(k==='reload'){render(E('mainContent'),page,true);return;}
        if(k==='switch'){navigate(page==='recherche'?'coherence':'recherche');return;}
        if(k==='classic'){
            _stQuery=query;
            const box=E('mainContent');beforeNavigate('classic');renderRechercheTab(box);returnLink('recherche',0);
            return;
        }
        if(k==='ask'){clearTimeout(timer);E('uQuery').value=v;search(v);return;}
        if(!db)return;
        const d=v===''?null:doc(v);
        switch(k){
            case 'read':if(d)dialog('Lecture du passage',[d]);return;
            case 'go':openSource(d);return;
            case 'books':openSource({go:['books',query]});return;
            case 'map':openSource({go:['map',v]});return;
            case 'area':reset();opts.area=v;draw();E('uControls')?.scrollIntoView({block:'start'});return;
            case 'reset':reset();draw();return;
            case 'next':opts.limit+=20;draw();return;
            case 'pin':
                if(pin&&pin!==d){dialog('Lecture en parallèle',[pin,d]);return;}
                pin=d===pin?null:d;draw();return;
            case 'unpin':pin=null;draw();return;
            case 'variants':case 'warning':case 'issue':{
                if(d?.variant!=null){dialog('Deux versions de la note',[d,doc(d.variant)],'Le module et le catalogue de notes diffèrent. Vérifie le référentiel et l’édition.');return;}
                const it=k==='issue'?report?.items.find(t=>t.id===v):report?.issuesByDoc.get(d.i)?.find(t=>!reviewed.has(t.id));
                if(it)dialog(it.title,it.docs,it.why);return;
            }
            case 'clearChecks':ctl={status:'',limit:16};checks();return;
            case 'moreChecks':ctl.limit+=16;list();return;
            case 'csv':exportCSV();return;
            case 'review':
                if(reviewed.has(v))reviewed.delete(v);else reviewed.add(v);
                try{localStorage.setItem(reviewedKey,JSON.stringify([...reviewed]));}catch(_){E('uProgress').textContent='Stockage indisponible. Ton suivi restera valable pendant cette session.';}
                checks();return;
        }
    }
    function change(evt){
        const {id,value}=evt.target;
        const prop=({uArea:'area',uKind:'kind',uModule:'m'})[id];
        if(prop){opts[prop]=value;opts.limit=14;draw();E(id)?.focus({preventScroll:true});return;}
        const type=({uStatus:'status',uCat:'cat',uWhere:'area',uLevel:'level'})[id];
        if(type){ctl[type]=value;ctl.limit=16;list();}
    }
    function input(evt){
        const {id,value}=evt.target;
        if(id==='uQuery'){query=value;clearTimeout(timer);timer=setTimeout(()=>search(value),190);}
        if(id==='uScan'){ctl.q=value;ctl.limit=16;list();}
    }
    async function render(main,tab,renew=false){
        const token=++serial,y=resume;resume=0;page=tab;
        if(renew){db=null;report=null;pin=null;personal=[];}
        main.innerHTML=`<section class="uni" id="uRoot">${layout()}</section>`;
        const root=E('uRoot');
        root.addEventListener('click',click);
        root.addEventListener('submit',evt=>{evt.preventDefault();clearTimeout(timer);if(page==='recherche')search(E('uQuery').value);else list();});
        root.addEventListener('change',change);root.addEventListener('input',input);
        if(!query&&tab==='recherche'&&!y)E('uQuery')?.focus({preventScroll:true});
        try{
            const next=await Catalogue.load(s=>{if(token===serial)progress(s);},renew);
            if(token!==serial)return;
            if(db!==next){report=null;pin=null;}
            db=next;
            if(tab==='recherche'){
                const errors=await Catalogue.personal(db);
                if(token!==serial)return;
                personal=errors;if(pin?.src==='carnet')pin=null;
                search(query,false);
            }else{
                if(!report)report=Coherence.scan(db);
                checks();
            }
            E('uProgress').innerHTML=coverage();
            if(y)requestAnimationFrame(()=>{if(token===serial)window.scrollTo(0,y);});
        }catch(err){
            if(token!==serial)return;
            console.warn('Bibliothèque',err);
            E('uProgress').innerHTML='Lecture interrompue. '+btn('Réessayer','reload');
        }
    }
    function beforeNavigate(next){
        clearTimeout(timer);serial++;page='';close();E('uReturn')?.remove();
        if(/^#(?:coherence|recherche)(?:\/|$)/.test(location.hash)&&!location.hash.startsWith('#'+next+'/')&&location.hash!=='#'+next)
            history.replaceState(null,'',location.pathname+location.search);
    }
    function open(q){
        query=String(q||'').trim().slice(0,180);
        reset();navigate('recherche');
    }
    function route(hash){
        if(hash==='#coherence'){navigate('coherence');return true;}
        const m=/^#recherche(?:\/([^#]*))?$/.exec(hash);
        if(!m)return false;
        let value='';
        try{value=decodeURIComponent(m[1]||'');}catch(_){return false;}
        open(value);return true;
    }
    return {render,route,beforeNavigate,open,quick,esc,mark};
})();
