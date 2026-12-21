// Recherche locale. Les renvois sont résolus dans les index NA-CH et MSA déjà utilisés
// par les lecteurs. Les profils et les analyses sont rédigés, sans génération à la volée.
const NAMoteur=(()=>{
    'use strict';
    const esc=_naEsc, el=id=>document.getElementById(id);
    const btn=(t,act,...a)=>`<button type="button" class="na-btn sm" onclick="${_naOn(act,...a)}">${esc(t)}</button>`;
    const kinds={all:'Tout',guide:'Synthèses',nach:'NA-CH',msa:'MSA',table:'Tableaux',bilan:'Bilan',gl:'Glossaire'};
    let ready, corpus, current, selected='all', count=8, last='', serial=0, origin=null, restore=null;
    const code=t=>_naN(t).replace(/œ/g,'oe').replace(/[‐‑‒–−]/g,'-').replace(/\b(isa|nas|isqm|isae)[ -]?(?:ch)?\s*(\d+)/g,'$1$2')
        .replace(/\b(?:tableau|tab\.?|t)\s*(\d+)\b/g,'t$1').replace(/\bnm\.?\s*(\d+)/g,'nm$1')
        .replace(/\b(a?\d+)\s*-\s*(\d+)\b/g,'$1_$2').replace(/[^a-z0-9_]+/g,' ').trim();
    const phrases=[
        [/\b(?:ne (?:me |nous )?donne(?:nt)? pas|manque de)\b/g,'manque'],
        [/\b(?:chiffre d affaires|chiffres d affaires)\b/g,'vente'],
        [/\b(?:sous traitant|transporteur|external warehouse|third party|depositaires?)\b/g,'tiers'],
        [/\b(?:ne peux pas|ne peut pas|pas pu|n ai pu)\b/g,'impossible'],
        [/\b(?:continuer|poursuivre) (?:son |l )?exploitation\b/g,'continuite exploitation'],
        [/\b(?:90j|nonante jours|quatre vingt dix jours)\b/g,'90 jour'],
        [/\b(?:going concern|fortfuhrung der unternehmenstatigkeit|fortfuhrung|poursuite des? (?:l )?activites?)\b/g,'continuite'],
        [/\b(?:controle interne|internal control|systeme de controle interne|iks)\b/g,'sci'],
        [/\b(?:key audit matters?|points? cles? de l audit|elements? cles? de l audit)\b/g,'kam'],
        [/\b(?:chiffre d affaires|revenue recognition|revenue)\b/g,'vente'],
        [/\b(?:cut off|cutoff|separation des (?:periodes|exercices)|delimitation periodique|rattachement des charges)\b/g,'cutoff'],
        [/\b(?:conseil d administration|conseil administration)\b/g,'conseil'],
        [/\b(?:opting out|opt out|optingout)\b/g,'optingout'],
        [/\b(?:party related|related part(?:y|ies))\b/g,'partie liee'],
        [/\b(?:account[s]? receivable|debiteurs? commerciaux?)\b/g,'creance client'],
        [/\b(?:account[s]? payable|trade payables?)\b/g,'dette fournisseur'],
        [/\b(?:performance materiality|toleranzwesentlichkeit)\b/g,'seuil planification'],
        [/\b(?:a (?:un |des )?tiers|chez (?:un |des )?tiers|third party)\b/g,'tiers'],
        [/\b(?:sans reponse|pas de reponse|absence de reponse|non reponse|sans retour|pas repondu|ne repond(?:ent)? pas|non response)\b/g,'silence'],
        [/\b(?:elements? probants?|audit evidence)\b/g,'preuve']
    ];
    const equivalents=[
        'stock marchandise marchandises inventory inventorie vorrate ware waren',
        'tiers depositaire logisticien entrepositaire', 'externe exterieur external externalise',
        'entrepot entrepose entreposee depose deposee stockage garde gardee', 'consignation consigne consignment',
        'inventaire inventairephysique stocktaking inventur', 'absence absent absence rate loupe empeche',
        'obsolete obsolescence deprecie invendable endommage deteriorer perime dormant invendu',
        'depreciation decote devalorisation impairment', 'client debiteur receivable','creance forderung',
        'douteux douteuse irrecouvrable impaye insolvable', 'dette passif liability liabilitie verbindlichkeit',
        'omis omise oublie oubliee cache cachee manquant manquante manque absentede nonenregistre',
        'comptabiliser comptabilise comptabilisee enregistrer enregistre enregistree',
        'fournisseur creancier payable', 'exhaustive completude integralite exhaustivite completeness vollstandigkeit',
        'existence realite existencephysique bestand', 'evaluation valorisation valeur valuation bewertung',
        'confirmation circularisation circulariser confirmer bestatigung saldoabstimmung',
        'silence repond repondre repondu repondent nonreponse', 'refus refuse refuser refusent opposition interdit bloque',
        'direction management dirigeant patron', 'banque bancaire bank banken', 'litige contentieux proces lawsuit litigation',
        'avocat lawyer rechtsanwalt', 'vente produit revenue turnover chiffreaffaire umsatz',
        'fraude fraud frauduleux detournement betrug', 'anomalie erreur ecart misstatement difference',
        'corriger corrige corrigee correction rectifier', 'insuffisante insuffisant insuffisance',
        'preuve evidence', 'reserve qualified', 'opinion avisdaudit conclusion opinionaudit urteil',
        'continuite perennite', 'surendettement surendette surendettee uberschuldung', 'insolvabilite illiquidite zahlungsunfahigkeit',
        'postposition postpose postposee subordination rangrucktritt', 'seuil materialite materiality wesentlichkeit',
        'groupe group konzern', 'composant composante filiale component', 'sondage echantillonnage echantillon sampling',
        'estimation estimate schatzung', 'liee lie apparente apparentee', 'prestataire prestataires',
        'independance independant independance independence unabhangigkeit', 'jugement professionaljudgement',
        'archivage conserver conservation archiver retention', 'declaration', 'fictif fictive',
        'calcul calculer calcule', 'remuneration indemnite compensation', 'document justificatif piece',
        'cloture bouclement closing', 'tribunal juge', 'prevenir aviser annoncer avis informer signaler',
        'important significatif significative important material', 'continuer poursuivre', 'delai echeance',
        'optingout opting', 'controle verifier controler verification tester', 'compte comptes', 'planification planning'
    ];
    const stop=new Set(('a ai au aux ce ces cet cette chez ci comme comment concernant dans de des du d dois doit doivent est et en faire fais fait faut il ils elle elles je j la le l les leur lui ma mes mon me m mais ne nous on ou par pas peut plus pour puis qu que quelle quel quelles quels qui quand quoi se sa son ses si sont sur t tu un une vers vos votre vous y avoir aupres avec entre ete ai aussi trouvez trouver cherche chercher cherchee besoin savoir relatif concernant cas si art article peux voudrais doit va the is of to and for an der die das').split(' '));
    const singular=t=>t.length>3&&t.endsWith('s')&&!['tiers','fonds','proces','apres','tous','temps','biais','frais','cas'].includes(t)?t.slice(0,-1):t;
    const dict=new Map();
    for(const group of equivalents){
        const [root,...other]=_naN(group).split(' ');
        for(const t of [root,...other])dict.set(singular(t),singular(root));
    }
    const canonical=t=>dict.get(singular(t))||singular(t);
    function tokens(s){
        let x=code(s);
        for (const [re,r] of phrases) x=x.replace(re,r);
        return x.split(' ').filter(t=>t&&!stop.has(t)).map(canonical);
    }
    const unique=xs=>[...new Set(xs)];
    const split=s=>s.split(' ').filter(Boolean);
    function info(key){
        if(/^T\d+$/.test(key)){
            const t=NA.data.msa.tab[+key.slice(1)-1];
            return {type:'table',head:'Tableau '+t[0],label:t[1],page:t[2],open:['NAAtelier.openTable',t[0]]};
        }
        if(/^B\d/.test(key)){
            const b=corpus.balance.get(key.slice(1));
            return {type:'bilan',head:'Bilan '+b.id,label:b.title,page:b.p,open:['NAAtelier.openBalance',b.id]};
        }
        const [k,q]=key.split(':'),n=NA.data.byId[k];
        if(n){
            const hit=n.pm[q],at=NARep.anchor(n,hit),sw=n.sw.find(w=>w[0]===q);
            return {type:'nach',head:_naShort(n)+' § '+q,page:hit[1],label:sw?.[1]||n.h[at]?.[1]||n.t,sw,
                open:['NAMoteur.book','nach',k,at??''],pdf:['naOpenPar',k,q]};
        }
        const [,p,y]=NA.data.msa.nm[k].find(n=>n[0]===+q);
        const sec=NARep.section(k,+q),id=_naSecChap(sec[0]);
        return {type:'msa',head:'MSA '+k+' · Nm '+q,page:_naPP(p),label:sec[0]+' · '+sec[2],
            open:['NAMoteur.book','msa',id,id===sec[0]?'':'s'+sec[0]],pdf:['naOpenPdf','msa',p,y,'MSA '+k+' · Nm '+q]};
    }
    function build(data,atelier) {
        const docs=[],idx=new Map(),translations=new Map(),edges=new Map(),balance=new Map(atelier.balance.map(b=>[b.id,b]));
        corpus={docs,idx,balance,translations,edges};
        function add(d,context='',hints=''){
            const title=tokens(d.title), high=new Set([...title,...tokens(d.ref)]);
            const terms=new Set([...high,...tokens(context)]);
            d.tags=hints.split(',').filter(Boolean).map(t=>unique(tokens(t))).filter(v=>v.length);
            for(const tag of d.tags)for(const t of tag)terms.add(t);
            for (const term of terms){
                if(!idx.has(term))idx.set(term,[]);
                idx.get(term).push([d,high.has(term)?3:1]);
            }
            d.name=title.join(' ');
            docs.push(d);
        }
        function guide(id,title,tags,refs,lines,primary=refs){
            const keys=split(refs);
            const items=keys.map(info);
            const d={type:'guide',id,title,ref:items.map(t=>t.head).join(' '),items,keys,lines,text:lines[0][1]};
            add(d,lines.map(x=>x[1]).join(' '),tags);
            for(const key of split(primary)){
                if(!edges.has(key))edges.set(key,[]);
                edges.get(key).push(d);
            }
        }
        for (const [id,title,tags,refs,assertion,step,check,local,impact] of data.guides){
            const consequence=data.impacts[impact];
            const links=refs+(consequence?' '+consequence[1]:'');
            guide(id,title,tags,unique(split(links)).join(' '),[
                [id==='capitaux'||id==='alerte'||id==='insolvabilite'||id==='limitation'||id==='erreur'?'Enjeu':'Assertions',assertion],
                ['Procédures',step],['À vérifier',check],['Point de vigilance',local],['Rapport',consequence?consequence[0]:impact]],refs);
        }
        for (const [keys,title,a,b,c] of NAAnalyse.catalogue()){
            const id=split(keys)[0];
            guide(id,title,data.tags[id]||'',keys,[['Raisonnement',a],['Point de vigilance',b],['À vérifier',c]]);
        }
        for (const b of atelier.balance){
            add({type:'bilan',title:b.title,ref:'Bilan '+b.id+' · MSA p. '+b.p,text:b.risk+' '+b.assertions,
                open:['NAAtelier.openBalance',b.id],b},[b.risk,b.assertions,b.tip,...b.rows.flat()].join(' '),data.balance[b.id]||'');
        }
        for (const t of atelier.tables){
            add({type:'table',title:t.title,ref:'Tableau '+t.id+' · MSA p. '+t.p,text:t.tip,
                open:['NAAtelier.openTable',t.id]},[t.tip,...t.cols,...t.rows.flat()].join(' '));
        }
        const d=NA.data;
        for(const n of d.norms)for(const [q,t,law]of n.sw){
            const p=info(n.id+':'+q);
            add({type:'nach',title:t,ref:p.head+' · PDF p. '+p.page,text:law||'Ajout suisse',open:p.open,pdf:p.pdf,sw:true},law);
        }
        for(const v of NARep.buildIndex()){
            add({type:v.doc,title:v.title,ref:v.ref+(v.doc==='msa'?' · p. '+_naPP(v.p):' · PDF p. '+v.p),text:v.text,
                open:['NAMoteur.book',v.doc,v.id,v.at??''],pdf:['naOpenPdf',v.doc,v.p,v.y,v.ref]},v.text);
        }
        for(const [fr,en,de,refs,p] of d.gl.concat(d.corr)){
            const page=p||refs;
            for(const s of [en,de]) if(s&&code(s)!==code(fr)&&!translations.has(code(s)))translations.set(code(s),fr);
            add({type:'gl',title:fr,ref:'NA-CH · PDF p. '+page,text:en+' · '+de,
                pdf:['naOpenPdf','nach',page,0,fr],norms:Array.isArray(refs)?refs.map(x=>d.byCode[x]).filter(Boolean):[]},en+' '+de);
        }
        return corpus;
    }
    // Les filtres par livre gardent les renvois explicites de la meilleure synthèse,
    // y compris si son intitulé ne figure pas littéralement dans la rubrique du livre.
    function linked(doc){
        if(!doc?.items)return [];
        return doc.items.map((r,i)=>{
            const k=doc.keys[i];
            if(r.type==='table'||r.type==='bilan'){
                return corpus.docs.find(d=>d.type===r.type&&d.open[1]===r.open[1]);
            }
            return {type:r.type,title:r.label,ref:r.head+(r.type==='nach'?' · PDF p. ':' · p. ')+r.page,
                open:r.open,pdf:r.pdf,text:r.sw?.[2]||'',key:k};
        }).filter(Boolean);
    }
    async function load(){
        if(corpus)return corpus;
        if(!ready)ready=Promise.all([
            fetch('data/normes_moteur.json'+(NA_VER?'?v='+NA_VER:'')).then(r=>{if(!r.ok)throw Error(r.status);return r.json();}),
            NAAtelier.catalogue(),_nalLoad()
        ]).then(([d,a])=>build(d,a)).catch(err=>{corpus=null;throw err;}).finally(()=>{ready=null;});
        return ready;
    }
    // Une référence reconnue n’est jamais corrigée par ressemblance.
    function exact(raw){
        const q=_naN(raw).trim().replace(/[‐‑‒–−]/g,'-').replace(/^msa\s+/,'');
        let m=q.match(/^(?:(isa|nas|isqm|na|ps)(?:[ -]?ch)?\s*)?(\d{1,3})(?:(?:\s*(?:[§./,:]|par(?:agraphe)?\.?)\s*|\s+)(a?\d+(?:-\d+)?))?$/);
        const keys=[],cards=[],missing=[];
        if(m){
            const choices=m[1]&&m[1]!=='na'?[m[1]==='ps'?'nas':m[1]]:['isa','nas','isqm'];
            for(const name of choices){
                const n=NA.data.byId[name+m[2]];
                if(!n)continue;
                const par=m[3]?.toUpperCase();
                if(par){
                    if(n.pm[par])keys.push(n.id+':'+par);
                    else missing.push(n.code+' § '+par);
                } else cards.push({head:n.code,type:'nach',label:n.t,page:n.p,open:['NAMoteur.book','nach',n.id,''],pdf:['naOpenPdf','nach',n.p,0,n.code],norm:n.id});
            }
            if(!keys.length&&!cards.length&&!missing.length&&m[1])missing.push(raw);
        } else if((m=q.match(/^(?:nm\.?\s*)?(i{1,3}|iv|v)?\s*(?:nm\.?)?\s*(\d{1,4})$/))&&(m[1]||q.includes('nm'))){
            for(const [pt,list] of Object.entries(NA.data.msa.nm)){
                if(m[1]&&m[1].toUpperCase()!==pt)continue;
                if(list.some(x=>x[0]===+m[2]))keys.push(pt+':'+Number(m[2]));
            }
            if(!keys.length)missing.push(raw);
        }else if((m=q.match(/^(?:tableau|tab\.?|t)\s*(\d+)$/))){
            if(NA.data.msa.tab[+m[1]-1])keys.push('T'+Number(m[1]));else missing.push(raw);
        }else if((m=q.match(/^(?:bilan|poste)\s*(\d\.\d+)$/))){
            if(corpus.balance.has(m[1]))keys.push('B'+m[1]);else missing.push(raw);
        }else if((m=q.match(/^§?\s*(a?\d+-\d+)$/))){
            for(const n of NA.data.norms)if(n.pm[m[1].toUpperCase()])keys.push(n.id+':'+m[1].toUpperCase());
            if(!keys.length)missing.push(raw);
        }else if((m=q.match(/^(?:(na-ch|nach|pdf)\s+)?(?:p\.?|page)\s*(\d+)$/))){
            const page=+m[2],msa=/^msa/i.test(raw.trim());
            if(!msa&&page>0&&page<=NA.data.meta.nach.pages){
                const n=_naNormOfPage(page);
                cards.push({type:'nach',head:'NA-CH',page,label:_naWhere('nach',page),
                    open:n&&['NAMoteur.book','nach',n.id,NARep.anchor(n,['',page,799])??''],pdf:['naOpenPdf','nach',page,0]});
            }
            if(!m[1]&&page>0&&page<=617){
                const p=page+_naOff(),s=NA.data.msa.sec.filter(x=>x[0]&&x[1]>=2&&x[3]<=p).pop();
                cards.push({type:'msa',head:'MSA',page,label:_naWhere('msa',p)+' · PDF p. '+p,
                    open:s&&['NAMoteur.book','msa',_naSecChap(s[0]),s[1]===2?'':'s'+s[0]],pdf:['naOpenPdf','msa',p,0]});
            }
            if(!cards.length)missing.push(raw);
        }else{
            const s=NA.data.secBy[q.toUpperCase().replace(/^V\.1$/,'V.I')];
            if(s&&s[1]>=2)cards.push({type:'msa',head:'MSA '+s[0],label:s[2],page:_naPP(s[3]),
                open:['NAMoteur.book','msa',_naSecChap(s[0]),s[1]===2?'':'s'+s[0]],pdf:['naOpenSec',s[0]]});
        }
        cards.push(...keys.map(info));
        if(!cards.length&&!missing.length)return null;
        const matches=new Set();
        for(const k of keys){
            const groupName=k.split(':')[0];
            const priority=d=>(d.id===k?0:d.id.startsWith(groupName+':')?1:2)*100+d.keys.indexOf(k);
            for(const d of [...(corpus.edges.get(k)||[])].sort((a,b)=>priority(a)-priority(b)))matches.add(d);
        }
        for(const c of cards)if(c.norm){
            for(const d of corpus.docs)if(d.type==='guide'&&d.id.startsWith(c.norm+':'))matches.add(d);
            for(const d of corpus.docs)if(d.keys?.some(k=>k.startsWith(c.norm+':')))matches.add(d);
        }
        return {cards,missing,docs:[...matches],notes:[]};
    }
    // Une seule insertion, suppression, substitution ou permutation de lettres.
    function near(a,b){
        if(Math.abs(a.length-b.length)>1)return false;
        if(b.length>a.length)return near(b,a);
        let i=0;
        while(i<b.length&&a[i]===b[i])i++;
        if(a.length!==b.length)return a.slice(i+1)===b.slice(i);
        return a.slice(i+1)===b.slice(i+1)||
            (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
    }
    function rank(value) {
        const query=value.trim().slice(0,300);
        const direct=exact(query);
        if(direct)return direct;
        const {idx,docs,translations}=corpus,notes=[],scores=new Map();
        const translated=translations.get(code(query));
        if(translated)notes.push('Terme du glossaire · '+translated);
        const terms=unique(tokens(translated||query)).slice(0,18).map(t=>{
            if(idx.has(t)||!/^[a-z]{5,}$/.test(t))return t;
            const fixes=[];
            for(const v of idx.keys())if(v[0]===t[0]&&near(t,v))fixes.push(v);
            if(fixes.length===1){
                notes.push('Correction proposée · '+t+' → '+fixes[0]);
                return fixes[0];
            }
            return t;
        });
        const words=unique(terms), phrase=words.join(' ');
        for(const t of words){
            const matches=idx.get(t)||[];
            const weight=1+Math.log((docs.length+1)/(matches.length+1));
            for(const [d,f] of matches){
                let r=scores.get(d);
                if(!r){ r={d,n:0,total:0}; scores.set(d,r); }
                r.total+=weight*f; r.n++;
            }
        }
        const good=[];
        for(const r of scores.values()){
            const d=r.d;
            const tag=Math.max(0,...d.tags.map(tag=>tag.every(t=>words.includes(t))?tag.length:0));
            const proportion=r.n/Math.max(1,words.length);
            if(!tag&&proportion<0.5)continue;
            if(tag===1&&words.length>3&&r.n===1)continue;
            const exactTitle=d.name===phrase;
            const family=d.type==='guide'?10:d.type==='bilan'?8:d.type==='table'?3:0;
            const quality=tag?55+30*tag+(d.type==='guide'&&!d.id.includes(':')?14:0):0;
            const score=quality+family+proportion*32+r.total/Math.sqrt(words.length)+
                (exactTitle?25:d.name.includes(phrase)?9:0)+(d.sw?4:0);
            good.push({d,score,tag,n:r.n});
        }
        good.sort((a,b)=>b.score-a.score);
        const top=good[0];
        if(top&&top.n<words.length)notes.push('Correspondance partielle · '+top.n+' '+(top.n===1?'terme':'termes')+' sur '+words.length);
        return {docs:good.map(x=>x.d),notes,cards:[],missing:[],partial:top&&top.n<words.length};
    }
    const examples=[
        ['Stock chez un tiers','Inventaire et confirmations'],
        ['Le client ne répond pas à la circularisation','Preuves alternatives'],
        ['Surendettement et délai de 90 jours','Obligations suisses'],
        ['Going concern','Continuité d’exploitation'],
        ['ISA 320 § A5-1','Paragraphe suisse'],
        ['III Nm 901','Page du manuel']
    ];
    function layout(){
        return `<div class="nam">
          <header class="nam-head"><div class="nam-top"><h2>Recherche d’audit</h2><span>NA-CH 09-2026 · MSA 2024</span></div>
            <p>Décris la situation ou saisis une référence. Les fiches et les résumés sont disponibles sans PDF.</p>
            <form class="nam-bar" role="search" onsubmit="event.preventDefault();NAMoteur.submit()">
              <input id="naQ" type="search" aria-label="Rechercher dans les deux livres" maxlength="300" autocomplete="off"
                placeholder="Ex. stock chez un tiers, 725b CO, ISA 501 § 8…" value="${esc(NA.q)}" oninput="naSearch(this.value)">
              <button class="na-btn primary" type="submit">Chercher</button>
            </form>
            <div class="nam-meta"><span>Recherche locale · pages imprimées du MSA et pages PDF des NA-CH</span>
              <button type="button" onclick="NAMoteur.ask('')">Effacer</button></div>
          </header>
          <div id="namResults"></div>
          <details class="nam-classic" id="namClassic" ontoggle="if(this.open) _naLiteralSearch()">
            <summary>Recherche littérale et texte de mes PDF</summary>
            <p>Utilise les mots exacts de l’index ou de tes PDF personnels indexés dans « Mes PDF ».</p>
            <div class="nam-links">${btn('Mes PDF','naSetView','pdf')} ${btn('Approfondissements','NAMoteur.moreBooks')} ${btn('Repères papier','NAMoteur.paper')}</div>
            <div id="naRes" class="na-res"></div>
          </details>
        </div>`;
    }
    function home(){
        return `<div class="nam-home"><h3>Essaie une recherche</h3><div>${examples.map(([q,t])=>
            `<button type="button" onclick="${_naOn('NAMoteur.ask',q)}"><small>${esc(t)}</small>${esc(q)}</button>`).join('')}</div></div>`;
    }
    function actions(x){
        const a=x.type==='table'?'Ouvrir le tableau':x.type==='bilan'?'Voir le poste':'Lire le résumé';
        return `<div class="nam-links">${x.open?btn(a,...x.open):''}${x.pdf?btn('Ouvrir le PDF ↗',...x.pdf):''}
          ${(x.norms||[]).map(n=>btn(n.code,'NAMoteur.book','nach',n.id,'')).join('')}</div>`;
    }
    function place(x){
        return `<article class="nam-place ${x.type}"><b>${esc(x.head)} · ${x.type==='nach'?'PDF ':''}p. ${esc(x.page)}</b>
            <div>${esc(x.label)}</div>${actions(x)}</article>`;
    }
    const places=refs=>refs.length?`<div class="nam-places">${refs.map(place).join('')}</div>`:'';
    function guide(d){
        const lead=['nach','msa'].map(type=>d.items.find(r=>r.type===type)).filter(Boolean);
        const more=d.items.filter(r=>!lead.includes(r)&&r.pdf);
        const tools=d.items.filter(r=>!r.pdf);
        const swiss=d.items.filter(r=>r.sw);
        return `<div class="nam-guide">
          ${places(lead)}
          <dl>${d.lines.map(([name,body])=>`<div><dt>${esc(name)}</dt><dd>${esc(body)}</dd></div>`).join('')}</dl>
          ${swiss.length?`<details class="nam-swiss"><summary>Ajouts suisses liés · ${swiss.length}</summary>
            ${swiss.map(r=>`<p>${btn(r.head+' · p. '+r.page,...r.pdf)} ${esc(r.sw[1])} ${esc(r.sw[2])}</p>`).join('')}</details>`:''}
          ${tools.length?`<div class="nam-links nam-tools">${tools.map(t=>btn(t.head+' · p. '+t.page+' · '+t.label,...t.open)).join('')}</div>`:''}
          ${more.length?`<details class="nam-more"><summary>Autres paragraphes et pages · ${more.length}</summary>${places(more)}</details>`:''}
        </div>`;
    }
    function item(d,first=false){
        const label=d.type==='guide'?(d.id.includes(':')?'Lecture croisée':'Fiche pratique'):d.ref;
        const caption=`<small>${esc(label)}</small><strong>${esc(d.title)}</strong>`;
        if(d.type==='guide')return `<details class="nam-item nam-topic" ${first?'open':''}><summary>${caption}</summary>${guide(d)}</details>`;
        const snip=d.text?d.text.slice(0,240)+(d.text.length>240?'…':''):'';
        return `<article class="nam-item ${d.type}">${caption}${snip?`<p>${esc(snip)}</p>`:''}
          ${d.b?`<details class="nam-more"><summary>Procédures et pièces justificatives</summary>
             <ol>${d.b.rows.map(([proc,piece])=>`<li>${esc(proc)} <em>${esc(piece)}</em></li>`).join('')}</ol>
             <p>${esc(d.b.tip)}</p>${places(d.b.refs.map(info))}</details>`:''}
          ${actions(d)}</article>`;
    }
    function show(){
        const box=el('namResults');
        if(!current||!box)return;
        const {cards,missing,docs,notes}=current;
        const refs=cards.length?[]:linked(docs[0]);
        const merge=unique([...docs,...refs]);
        const group=selected==='all'?merge:unique([...refs,...docs]).filter(d=>d.type===selected);
        const counts={all:merge.length};
        for(const d of merge)counts[d.type]=(counts[d.type]||0)+1;
        const filters=Object.entries(kinds).filter(([k])=>counts[k]).map(([k,name])=>
            `<button type="button" class="na-btn sm" aria-pressed="${k===selected}" onclick="${_naOn('NAMoteur.filter',k)}">${name} · ${counts[k]}</button>`).join('');
        const empty=!cards.length&&!docs.length;
        box.innerHTML=`<div class="nam-feedback" role="status">${esc(notes.join(' · '))}${missing.length?esc('Référence introuvable dans ces éditions · '+missing.join(', ')):''}
          ${empty&&!missing.length?'Aucune correspondance précise. Essaie un mot du poste ou une référence.':''}</div>
          ${cards.length?`<section class="nam-direct"><h3>Accès direct</h3>${places(cards)}</section>`:''}
          ${docs.length?`<div class="nam-pills" role="group" aria-label="Filtrer les résultats">${filters}</div>
            <div class="nam-items">${group.slice(0,count).map((d,i)=>item(d,i===0)).join('')}</div>
            ${count<group.length?btn('Afficher la suite · '+(group.length-count)+' autres','NAMoteur.next'):''}`:''}
          ${empty?home():''}`;
    }
    async function run(){
        const n=++serial, q=String(NA.q||'').trim(),box=el('namResults');
        if(!box||NA.view!=='chercher')return;
        if(last!==q){selected='all';count=8;current=null;last=q;}
        if(el('namClassic')?.open)_naLiteralSearch();
        if(!q){box.innerHTML=home();return;}
        if(!current&&!corpus)box.innerHTML='<p role="status">Préparation de l’index des deux livres…</p>';
        try{
            if(!corpus)await load();
            if(serial!==n||q!==String(NA.q||'').trim()||NA.view!=='chercher'||el('namResults')!==box)return;
            if(!current)current=rank(q);
            show();
            if(restore!=null){
                const y=restore;restore=null;
                requestAnimationFrame(()=>{if(NA.view==='chercher'&&n===serial)window.scrollTo(0,y);});
            }
        }catch(err){
            if(n!==serial||NA.view!=='chercher')return;
            console.warn('Recherche audit',err);
            box.innerHTML=`<p role="alert">Index enrichi indisponible. La recherche littérale reste accessible. ${btn('Réessayer','NAMoteur.run')}</p>`;
            if(el('namClassic'))el('namClassic').open=true;
        }
    }
    function ask(q){
        clearTimeout(_naSearchT);
        NA.q=q;
        const input=el('naQ');
        if(input){input.value=q;input.focus({preventScroll:true});}
        return run();
    }
    function route(hash){
        const m=/^#recherche-audit(?:\/([^#]*))?$/.exec(hash);
        if(!m)return false;
        let q='';
        try{q=decodeURIComponent(m[1]||'').slice(0,300);}catch(_){return false;}
        normesOpenView('chercher',q);
        return true;
    }
    function book(doc,id,at){
        origin={y:window.scrollY};
        naLivresOpen(doc,id,at===''?null:at);
    }
    return {layout,run,ask,route,book,load,rank,
        filter(k){selected=k;count=8;show();},next(){count+=8;show();},
        paper(){NARep.fromSearch(NA.q);},moreBooks(){NALire.find(NA.q);},
        submit(){ask(el('naQ').value);},
        enter(q){NA.q=String(q||'').slice(0,300);naSetView('chercher');},
        returning:()=>!!origin,forget(){origin=null;},
        back(){restore=origin?.y;origin=null;naSetView('chercher');}
    };
})();
