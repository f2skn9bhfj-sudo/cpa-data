/* Catalogue local partagé par la recherche et le contrôle éditorial.
   La lecture des modules autonomes ne lance aucun de leurs scripts. */
const Catalogue = (() => {
    'use strict';
    const plain = s => String(s ?? '').replace(/\*\*|__|\u00ad/g,'').replace(/(?:\uFFFD){3,}/g,'\n').replace(/\[([^\]]+)]\([^)]+\)/g,'$1').trim();
    const norm = s => plain(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
        .replace(/œ/g,'oe').replace(/(\d)['’](?=\d{3}\b)/g,'$1')
        .replace(/\b(isa|isqm|isae|nas|ias|ifrs|rpc)\s*[-‑–]?\s*(?:ch\s*)?(?=\d)/g,'$1 ')
        .replace(/[^a-z0-9]+/g,' ').trim();
    const skip=/^(?:id|_.*|icon|color|path|href|url|src|style|difficulty|answer|options|correct|quiz|questions|mcq|cas_examen|examen|simulator|exercises|scenarios|section_id|file_path|flashcard_ids|mindmap_md|na|cross_refs|duration_min|mime)$/i;
    function words(x) {
        if(x==null || typeof x==='boolean')return '';
        if(typeof x!=='object')return /^https?:|^data:/.test(x)?'':plain(x);
        return Object.entries(x).filter(([k])=>!skip.test(k)).map(([k,v])=>{
            const t=words(v);
            return t&&/^(co|rpc|ifrs|chf|fr|en|de)$/i.test(k)?k.toUpperCase()+' · '+t:t;
        }).filter(Boolean).join('\n');
    }
    const label=x=>[x?.title,x?.titre,x?.norm,x?.name,x?.label,x?.concept,x?.question,x?.term,x?.fr,x?.t,x?.en,x?.code,x?.topic,x?.heading,x?.acronym].find(s=>typeof s==='string'&&s.trim());
    const neat=s=>s.replaceAll('_',' ').replace(/\b(rpc|ifrs|co|isa|tva|hec)\b/gi,t=>t.toUpperCase()).replace(/^./,c=>c.toUpperCase());
    const files=['unified_modules','comparisons','flashcards','plan_comptable','notion_lessons','references','conso','social','fusion','hec','normes_audit','normes_cours','normes_complements','normes_atelier','normes_reperes','livres','audit_seuils','audit_annexes','audit_amortissements','fraude_postes','audit','financial_statements','english_module','english_audit_lab','english_meeting','english_toeic','trainer_courses','qcm_catalog','qcm_normes','oral','podcasts','podcasts_extra','norms_ifrs_rpc'];
    const frame={conso:'CONSO_LESSONS',social:'SOCIAL',fusion:'FUSION',hec:'HEC',podcasts:'PODCASTS'};
    const domain={M1:'Fondamentaux',M2:'Audit',M3:'CO et RPC',M4:'IFRS',M5:'Audit',M6:'Droit',M7:'Fiscalité',M8:'TVA',M9:'Informatique',M10:'Audit',M11:'Consolidation',M12:'Contrôle restreint',M13:'Pratique professionnelle',M14:'Assurance',M15:'Jugement professionnel',M16:'Audit',AUDIT:'Audit'};
    function subject(m,code=''){
        if(m==='IFRS / IAS')return 'IFRS';
        if(m==='Audit / ISA')return 'Audit';
        if(m==='Fiscal')return 'Fiscalité';
        if(/^RPC\b/i.test(code))return 'Swiss GAAP RPC';
        if(/^CO\b/i.test(code))return 'Code des obligations';
        if(/^(IAS|IFRS)\b/i.test(code))return 'IFRS';
        return domain[m]||m||'Cours';
    }
    function themes(){
        const list=[];
        for(const [area,block] of Object.entries(CarteThemes)){
            for(const line of block.trim().split('\n')){
                const [key,title,guide,ids,alias='']=line.split('|');
                list.push({key,title,area,guide,ids:ids.split(' '),alias,head:norm(title),match:norm(title+' '+alias)});
            }
        }
        return list;
    }
    function make(){return {docs:[],counts:{},failed:[],data:{},themes:themes(),modules:new Map(),done:0,total:files.length};}
    function append(db,src){
        return (area,kind,title,ref,body,go,extra={})=>{
            const text=words(body), name=plain(title||text.split('\n')[0]?.slice(0,120));
            if(!name)return;
            const d={i:db.docs.length,src,area,kind,title:name,ref:plain(ref),text,go,...extra};
            d.head=norm(d.title);d.tag=norm(d.ref+' '+(d.alias||''));d.body=norm(text);
            db.docs.push(d);return d;
        };
    }
    const result=q=>q.type==='vrai_faux'&&typeof q.answer==='boolean'?(q.answer?'Vrai':'Faux'):
        Array.isArray(q.options)&&Number.isInteger(q.answer)?q.options[q.answer]:null;
    function index(db,src,x){
        const add=append(db,src);
        const tab=(area,kind,name,ref,body,dest,extra)=>add(area,kind,name,ref,body,['tab',dest],extra);
        function questions(list,dest,base={}){
            for(const q of list||[]){
                const m=q.module||base.module, code=q.norm_code||base.norm_code;
                const answer=result(q), ref=[m,code,q.lesson_title||base.norm_title||q.norm_title].filter(Boolean).join(' · ');
                tab(src==='qcm_normes'?'NA-CH et MSA':subject(m,code),'QCM',q.question||'Question sans intitulé',ref,
                    [answer!=null?'Réponse retenue · '+answer:'Réponse manquante',q.explanation],dest,{q,answer,m,alias:q.id});
            }
        }
        function shelf(area,kind,items,ref,dest){
            const rows=Array.isArray(items)?items:Object.entries(items||{}).filter(([k])=>!skip.test(k)).map(([k,v])=>({title:neat(k),value:v}));
            for(const [i,o] of rows.entries()){
                const content=words(o);if(!content)continue;
                const title=label(o)||content.split('\n')[0].slice(0,92)||ref+' '+(i+1);
                tab(area,kind,title,ref,content,dest);
            }
        }
        switch(src){
        case 'unified_modules':
            for(const m of x.modules){
                const group=m.id+' · '+m.name;
                db.modules.set(m.id,m.name);
                add(subject(m.id),'Module',m.name,m.id,[m.norms.map(n=>n.code),m.lessons_ifp.map(l=>l.title)],['mod',m.id],{key:m.id,m:m.id});
                for(const n of m.norms){
                    const area=subject(m.id,n.code),name=(n.title||'').startsWith(n.code)?n.title:n.code+' · '+(n.title||'');
                    const go=['mod',m.id,n.id||n.code];
                    const main=add(area,'Norme',name,group,[n.summary,n.key_rules,n.thresholds,n.exam_tips,n.mnemonics,n.memo_items,n.sections?.length?null:n.mindmap_md],go,{m:m.id,key:n.id,standard:n,alias:n.code});
                    if(main&&!main.text){main.text=words(n.sections?.map(s=>s.title));main.body=norm(main.text);}
                    let seq=0;
                    for(const s of n.sections||[]){
                        if(!s||!(s.title?.trim()||s.content?.trim().length>20||s.info||s.legal_quote||s.example||s.comparison||s.key_point||s.tip||s.warning))continue;
                        const title=s.title||'Section '+(seq+1), content={...s,title:null};
                        seq++;const anchor=s.section_id||n.id+'_s'+seq;
                        add(area,'Cours',title,[m.id,name].join(' · '),content,[...go,anchor],{m:m.id,section:s,parent:n.id});
                    }
                }
                for(const l of m.lessons_ifp){
                    const go=['mod',m.id,l.id],ref=[group,l.code].filter(Boolean).join(' · ');
                    add(subject(m.id),'Leçon',l.title,ref,[l.topics,l.summary,l.key_points],go,{m:m.id,key:l.id,lesson:l});
                    for(const [i,b] of (l.content||[]).entries()){
                        add(subject(m.id),'Cours',b.title||l.title,m.id+' · '+l.title,{...b,title:null},[...go,b.section_id||null],{m:m.id,section:b,parent:l.id});
                    }
                }
            }
            break;
        case 'norms_ifrs_rpc':
            // Le même fonds alimente les modules et les fiches. Garder la seconde version pour la comparaison.
            for(const n of x.norms)if(!db.docs.some(d=>d.standard&&d.standard.id===n.id))
                add(subject(n.category,n.code),'Fiche',n.title,n.code,n,['tab','modules'],{key:n.id});
            break;
        case 'notion_lessons':{
            const notes=new Map((db.data.unified_modules?.modules||[]).map(m=>[m.id,m.lessons_notion]));
            const positions=new Map();
            for(const n of x){
                const m=n.module?.split(' ')[0],rows=notes.get(m)||[],pos=positions.get(m)||0;
                positions.set(m,pos+1);
                const exact=rows.findIndex(row=>row.concept===n.concept&&row.notes===n.notes);
                const row=rows[pos];
                // Une position seule ne prouve pas l'identité après un réordonnancement.
                const pair=exact<0&&row&&row.section===n.section&&row.notes===n.notes&&row.year===n.year&&
                    !rows.some(r=>r.concept===n.concept)&&[pos-1,pos+1].some(j=>rows[j]&&x.some(r=>r.module===n.module&&r.concept===rows[j].concept));
                const i=pair?pos:exact,go=['mod',m,i<0?null:'note-'+i];
                const ref=[m,n.section].filter(Boolean).join(' · ');
                const card=add(subject(m),'Note',n.concept,ref,n.notes,go,{m,key:i<0?null:m+'-note-'+i});
                if(pair){
                    const other=append(db,'unified_modules')(subject(m),'Note',row.concept,ref,row.notes,go,{m});
                    card.variant=other.i;other.variant=card.i;other.mirror=true;
                }
            }
            break;}
        case 'flashcards':
            for(const c of x)tab(subject(c.cat,c.sub),'Flashcard',c.q||'Carte sans question',c.cat+' · '+c.sub,c.a,'fcdb',{card:c,answer:c.a});
            break;
        case 'qcm_catalog':questions(x.questions,'qcm');break;
        case 'qcm_normes':for(const g of x.groups)questions(g.questions,'normes',g);break;
        case 'trainer_courses':
            for(const c of x.courses)for(const l of c.lessons)
                tab(subject(c.module_code||c.category,c.norm_code),'Révision active',l.title,[c.module_code,c.norm_code,c.norm_title].filter(Boolean).join(' · '),[l.content,l.key_points],'trainer',{m:c.module_code});
            break;
        case 'comparisons':
            for(const t of x.themes)add('Comparaisons','Comparatif',t.title,words(t.norms).replace(/\n/g,' · '),[t.key_takeaway,t.rows,t.exam_tip],['compare',t.id],{key:'cmp-'+t.id});
            break;
        case 'plan_comptable':
            for(const a of x.accounts)add('Comptabilité','Compte',a.num+' · '+a.fr,a.en,[a.note,a.ops,a.kind],['account',a.num],{key:a.num,account:a});
            break;
        case 'normes_audit':
            for(const n of x.norms)add('NA-CH et MSA','NA-CH',n.code+' · '+n.t,'PDF p. '+n.p+'–'+n.e,[n.ess,n.keys,n.mn,n.def],['nach',n.id],{key:n.id});
            for(const [key,level,t,p,,from,to] of x.msa.sec)if(key)
                add('NA-CH et MSA','MSA',t,'MSA '+key+' · p. '+(p-x.meta.msa.offset)+(from?' · Nm '+from+(to&&to!==from?'–'+to:''):''),'',['msa',key],{key});
            break;
        case 'normes_cours':
            for(const l of [...x.msa,...Object.values(x.nach)])add('NA-CH et MSA','Leçon',l.t,l.part||l.id,[l.tldr,l.blocks,l.retenir,l.pieges],['course',l.id],{key:l.id});
            break;
        case 'normes_complements':
            for(const [k,row] of Object.entries(x.msa))add('NA-CH et MSA','Synthèse',row.title||db.data.normes_audit?.secBy?.[k]?.[2]||'MSA '+k,'MSA '+k,row.text,['msa',k]);
            for(const [k,row] of Object.entries(x.nach))add('NA-CH et MSA','Synthèse',row.title,k,row.text,['nach',k]);
            break;
        case 'normes_reperes':
            for(const row of x)add('NA-CH et MSA','Repère',row.title,[row.group,row.norm,row.sec].join(' · '),[row.q,row.answer,row.trap],['nach',row.norm],{rep:row});
            break;
        case 'normes_atelier':
            for(const t of x.trees)add('NA-CH et MSA','Arbre de décision',t.title,'MSA',t.nodes,['atelier','decision']);
            for(const t of x.pairs)add('NA-CH et MSA','Comparatif',t.title,t.ids.join(' · '),[t.focus,t.example],['atelier','comparateur']);
            break;
        case 'livres':
            for(const d of x.docs){
                let go=['books',d.title],body=d.lines||d.text,key;
                if(d.type==='guide'&&d.id==='IV:17')go=['dates'];
                if(d.type==='table'){
                    key='T'+d.open[1];go=['atelier','tableau-'+d.open[1]];
                    const t=db.data.normes_atelier?.tables.find(t=>t.id===d.open[1]);
                    if(t)body=[t.tip,t.cols.join(' · '),t.rows.map(r=>r.join(' · '))];
                }else if(d.type==='bilan'){
                    key='b'+d.b.id;go=['atelier','poste-'+d.b.id];body=[d.text,d.b.tip,d.b.rows];
                }else if(d.open?.[0]==='NAMoteur.book')go=['book',...d.open.slice(1)];
                else if(d.type==='gl')go=['books',d.title];
                add('NA-CH et MSA',({guide:'Synthèse',table:'Tableau',bilan:'Bilan',nach:'NA-CH',msa:'MSA',gl:'Glossaire'})[d.type],d.title,d.ref,body,go,{key,alias:d.tags?.flat().join(' ')});
            }
            break;
        case 'references':
            for(const [k,v] of Object.entries(x))if(k!=='cas_chiffres')
                shelf('Références','Mémo',v,neat(k),'references');
            break;
        case 'financial_statements':
            for(const s of x.statements)shelf('États financiers','État financier',s.sections,s.title+' · '+s.subtitle,'fs');
            shelf('États financiers','Annexe',x.notes,'Notes annexes','fs');break;
        case 'conso':
            for(const [k,c] of Object.entries(x))shelf('Consolidation','Leçon',c.lessons,k==='ifrs'?'IFRS · Consolidation':'Swiss GAAP RPC · Consolidation','conso');
            break;
        case 'fusion':shelf('Fusions','Leçon',x.lessons,'Fusions et restructurations','fusion');shelf('Fusions','Méthode',x.methode,'Fusions','fusion');break;
        case 'social':shelf('Social et paie','Leçon',x.sections,'Social et paie','social');
            for(const [k,v] of Object.entries(x))if(k.startsWith('parametres_'))shelf('Social et paie','Seuil',v,neat(k),'social');
            break;
        case 'hec':
            for(const [path,raw] of Object.entries(x.files))if(path.endsWith('.json')){
                const v=typeof raw==='string'?JSON.parse(raw):raw;
                shelf('HEC','Leçon',v.sections||[v],[v.category,v.title].filter(Boolean).join(' · '),'hec');
            }
            break;
        case 'audit':
            for(const g of x.quiz?.decks||[])for(const o of g.questions||[]){
                if(!o.q||!Array.isArray(o.options)||!o.options.every(t=>t.t)||o.options.filter(t=>t.ok).length!==1)continue;
                questions([{question:o.q,type:'mcq',options:o.options.map(t=>t.t),answer:o.options.findIndex(t=>t.ok),explanation:o.options.find(t=>t.ok).x,module:'AUDIT',lesson_title:g.title}],'audit');
            }
            for(const [num,c] of Object.entries(x.annuaire_cours)){
                const name='ISA '+num;
                tab('Audit','Cours',name+' · '+(c.titre||'Annuaire'),name,[c.tldr,c.intro,c.mnemo,c.synthese,c.pieges,c.fiche_revision],'audit');
                shelf('Audit','Cours',c.sections,name,'audit');
            }
            for(const [key,obj] of Object.entries(x)){
                if(key.startsWith('_')||['annuaire_cours','cas_pratiques','examens_blancs','quiz'].includes(key))continue;
                for(const [k,rows] of Object.entries(obj))if(!k.startsWith('_')&&typeof rows==='object'){
                    if(key==='lexique')for(const g of rows)shelf('Audit','Glossaire',g.items,g.label,'audit');
                    else shelf('Audit','Audit',rows,obj._label||neat(key),'audit');
                }
            }
            break;
        case 'audit_seuils':
            for(const g of x.categories)tab('Audit','Seuil',g.label,'Seuils',g.aide_memoire,'audit');break;
        case 'audit_amortissements':case 'audit_annexes':case 'fraude_postes':
            for(const [k,rows] of Object.entries(x))if(!k.startsWith('_')&&typeof rows==='object')shelf('Audit','Fiche',rows,x._label+' · '+neat(k),'audit');break;
        case 'oral':for(const t of x.themes)shelf('Oral','Cours',t.courses,t.title,'oral');break;
        case 'podcasts':case 'podcasts_extra':
            for(const g of x.groups)for(const row of g.items)tab('Podcasts','Audio',row.title,g.name,row.description,'podcasts',{audio:row.id});break;
        default:if(src.startsWith('english_')){
            for(const [k,v] of Object.entries(x))if(!['meta','quiz','_meta'].includes(k)&&typeof v==='object')
                shelf('Anglais',k==='vocab'?'Vocabulaire':'Anglais',v,neat(src.slice(8))+' · '+neat(k),'english');
        }
        }
    }
    function embedded(text,key){
        const start=text.indexOf('window.__'+key+'__ = ');
        if(start<0)throw Error('Catalogue intégré introuvable');
        const line=text.slice(start,text.indexOf('\n',start)<0?text.length:text.indexOf('\n',start));
        return JSON.parse(line.slice(line.indexOf('=')+1).trim().replace(/;\s*(?:<\/script>)?\s*$/,''));
    }
    let cache,pending;
    const listeners=new Set();
    const pause=()=>new Promise(resolve=>setTimeout(resolve,0));
    async function read(src){
        if(src==='normes_audit')return _naLoad();
        if(src==='livres'){await _naLoad();return NAMoteur.load();}
        const url=frame[src]?src+'/index.html':'data/'+src+'.json';
        const r=await fetch(url+(NA_VER?'?v='+NA_VER:''),{signal:typeof AbortSignal!=='undefined'&&AbortSignal.timeout?AbortSignal.timeout(35000):undefined});
        if(!r.ok)throw Error('HTTP '+r.status);
        return frame[src]?embedded(await r.text(),frame[src]):r.json();
    }
    async function build(){
        const db=make(),queue=files.filter(k=>!['livres','norms_ifrs_rpc','notion_lessons','normes_complements'].includes(k));
        async function one(src){
            try{
                const raw=await read(src);
                db.data[src]=raw;
                const before=db.docs.length;
                try{index(db,src,raw);}
                catch(e){db.docs.length=before;delete db.data[src];throw e;}
                db.counts[src]=db.docs.length-before;
                if(!db.counts[src]&&src!=='norms_ifrs_rpc')throw Error('Aucun document lu');
            }catch(e){db.failed.push(src);console.warn('Catalogue',src,e.message);}
            db.done++;
            listeners.forEach(fn=>fn(db));await pause();
        }
        async function worker(){while(queue.length)await one(queue.shift());}
        await Promise.all([worker(),worker(),worker(),worker()]);
        await Promise.all(['norms_ifrs_rpc','livres','notion_lessons','normes_complements'].map(one));
        const master=new Map(db.docs.filter(d=>d.src==='qcm_catalog').map(d=>[d.q.id,d]));
        for(const d of db.docs)if(d.src==='qcm_normes'){
            const copy=master.get(d.q.id);
            if(copy&&d.title===copy.title&&d.text===copy.text){copy.na=d.q.na;copy.area='NA-CH et MSA';d.mirror=true;}
        }
        for(const t of db.themes)append(db,'carte')(t.area,'Carte',t.title,'Carte des connaissances',t.guide,['map',t.key],{key:t.key,alias:t.alias});
        return db;
    }
    async function load(fn,reload=false){
        if(reload&&!pending)cache=null;
        if(cache)return cache;
        if(fn)listeners.add(fn);
        try{
            if(!pending)pending=build().then(d=>cache=d).finally(()=>pending=null);
            return await pending;
        }finally{if(fn)listeners.delete(fn);}
    }
    async function personal(db){
        const local={docs:[]};
        try{
            const raw=JSON.parse(localStorage.getItem('swisscpa_static_error_book')||'null');
            const stats=raw?null:JSON.parse(localStorage.getItem('swisscpa_static_qcm_tracking')||'{}')?.stats;
            const active=raw?Object.values(raw).filter(e=>!e.mastered):stats?db.docs.filter(d=>d.src==='qcm_catalog'&&stats[d.q.id]?.last_was_correct===false).map(d=>({snap:d.q})):[];
            for(const e of active){
                const q=e.snap;
                if(q?.question)append(local,'carnet')('Mes erreurs','Carnet',q.question,q.module,[result(q),q.explanation],['tab','carnet'],{m:q.module});
            }
        }catch(_){}
        local.docs.forEach((d,i)=>d.i=db.docs.length+i);
        return local.docs;
    }
    return {load,personal,index,make,append,words,norm,plain,files,embedded,result,pause};
})();
