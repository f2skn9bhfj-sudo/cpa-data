/* Les différences de formulation et de millésime sont des pistes de lecture.
   Seuls les contrôles de structure ont une conclusion mécanique. */
const Coherence=(()=>{
    'use strict';
    const {norm,plain,result}=Catalogue;
    const levels=['Structure','À vérifier','Doublon'];
    const categories=['Versions','Réponses','Seuils et dates','Calculs','Renvois','Contenu','Doublons'];
    const key=s=>plain(s).normalize('NFC').toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
    const sameNumber=s=>key(s).replace(/(\d)[’' ](?=\d{3}\b)/g,'$1').replace(/(\d),(\d)/g,'$1.$2').replace(/\s*%\s*/g,'%');
    const tag=text=>{
        let n=0;
        for(const ch of text)n=(Math.imul(31,n)+ch.codePointAt(0))|0;
        return (n>>>0).toString(36)+'-'+text.length;
    };
    
    // Une égalité isolée, une opération et des opérandes numériques explicites.
    // Pas d'interprétation de formule libre, de taux implicite ou d'arrondi grossier.
    function equations(s){
        const out=[];
        const re=/(?:^|[\n:;→])\s*(?:CHF\s*)?(\d[\d'’]*(?:[.,]\d+)?)\s*([×*+÷/−-])\s*(\d[\d'’]*(?:[.,]\d+)?)\s*(%?)\s*=\s*(?:CHF\s*)?(\d[\d'’]*(?:[.,]\d+)?)(?:\s*CHF)?(?=\s*(?:$|\n|;|[.)](?:\s|$)))/gi;
        for(const m of s.matchAll(re)){
            const number=t=>Number(t.replace(/['’]/g,'').replace(',','.'));
            const a=number(m[1]),b=number(m[3])/(m[4]?100:1),r=number(m[5]);
            if(m[4]&&!/[×*]/.test(m[2]))continue;
            if([m[1],m[3],m[5]].some(x=>/[,.]\d{3}$/.test(x)))continue;
            const v=/[×*]/.test(m[2])?a*b:/[÷/]/.test(m[2])?a/b:m[2]==='+'?a+b:a-b;
            const precision=x=>x.split(/[,.]/)[1]?.length||0;
            const roundB=precision(m[3])&&/[×*]/.test(m[2])?a*0.5*10**(-precision(m[3]))/(m[4]?100:1):0;
            const tolerance=0.5*10**(-precision(m[5]))+roundB;
            const prior=s.slice(Math.max(0,m.index-250),m.index);
            const scale=v!==0?r/v:0;
            if(Math.abs(scale-1000000)<0.01&&/\d\s*(?:M|Mio|millions?)\b/i.test(prior))continue;
            if(Math.abs(scale-1000)<0.01&&(/milliers|kCHF/i.test(prior)||prior.includes(m[1]+"'000")))continue;
            out.push({formula:m[0].trim().replace(/^[:;→]\s*/,''),value:v,ok:Math.abs(v-r)<=tolerance+1e-8});
        }
        return out;
    }
    function scan(db){
        const {data,docs}=db,items=[],seen=new Set(),issuesByDoc=new Map(),stats={renvois:0,calculs:0,seuils:0,reponses:0,versions:0};
        const funds=new Map(),ids=new Map(),bank=new Map(),values=new Map(),allKeys=new Map(),accounts=new Set(),cardIds=new Set();
        const bySrc=(s,select)=>docs.find(d=>d.src===s&&select(d));
        const audit=data.normes_audit,at=data.normes_atelier;
        function issue(level,cat,title,why,a,b,left='',right=''){
            if(!a)return;
            const docs=[a,b].filter(Boolean);
            const id=tag([cat,title,why,left,right,...docs.map(d=>[d.src,d.ref,d.title,d.q?.id,d.card?.id,d.text].join('|'))].join('~'));
            if(seen.has(id))return;
            seen.add(id);
            const it={id,level,cat,title,why,docs,left,right};
            items.push(it);
            for(const d of docs){
                if(!issuesByDoc.has(d.i))issuesByDoc.set(d.i,[]);
                issuesByDoc.get(d.i).push(it);
            }
        }
        function link(valid,d,why,target){
            stats.renvois++;
            if(!valid)issue(0,'Renvois','Cible introuvable',why+' · '+target,d,null,String(target));
        }
        function claim(group,value,d,excerpt,when=''){
            if(!group||!value||!d)return;
            stats.seuils++;
            const k=norm(group)+'|'+when;
            if(!values.has(k))values.set(k,new Map());
            const set=values.get(k),v=sameNumber(value);
            if(!set.has(v))set.set(v,{group,value,d,excerpt,when});
        }
        for(const d of docs){
            if(d.key)allKeys.set(d.key,d);
            if(d.card)cardIds.add(String(d.card.id));
            if(d.account)accounts.add(String(d.account.num));
            if(d.standard)funds.set(d.standard.id,d);
            if(d.q?.id&&d.src==='qcm_catalog')bank.set(d.q.id,d);
        }
        for(const d of docs){
            const {q,card,standard,rep}=d;
            if(d.variant!=null&&!d.mirror){
                const second=docs[d.variant];
                issue(1,'Versions','Deux formulations de la même note','Le module et le catalogue de notes diffèrent au même emplacement. Vérifie le texte applicable avant de le mémoriser.',second,d,second.title,d.title);
            }
            if(d.src==='qcm_normes'&&bank.has(q.id)){
                const a=bank.get(q.id);stats.versions++;
                if(a.title!==d.title||key(a.answer)!==key(d.answer)||a.text!==d.text)
                    issue(1,'Versions','Deux versions du QCM '+q.id,'Les deux catalogues donnent un intitulé, une réponse ou une explication différents.',a,d,a.text,d.text);
            }
            const uid=q?.id||card?.id||d.account?.num;
            if(uid!=null){
                const k=d.src+'|'+uid;
                if(ids.has(k))issue(0,'Doublons','Identifiant utilisé deux fois',String(uid),ids.get(k),d);
                else ids.set(k,d);
            }
            if(q||card){
                if(!d.mirror)stats.reponses++;
                if(!(q?.question||card?.q)?.trim()||d.answer==null||!String(d.answer).trim())
                    issue(0,'Réponses','Question ou réponse manquante','L’intitulé ou la réponse attendue est vide ou hors de la liste des choix.',d);
                else if(!d.mirror){
                    const k=key(d.title).replace(/[?.:]+$/,'').trim();
                    if(k.length>18){
                        const group='answer|'+k;
                        if(!ids.has(group))ids.set(group,d);
                        else {
                            const a=ids.get(group),same=sameNumber(a.answer)===sameNumber(d.answer);
                            const options=t=>(t.q?.options||[]).map(key).sort().join('|');
                            const identical=options(d)===options(a);
                            if(!same)issue(1,'Réponses','Même question, réponses différentes',
                                identical?'Compare les deux corrigés et leur référentiel.':'Les choix ou le contexte diffèrent. Vérifie si les deux réponses sont compatibles.',a,d,a.answer,d.answer);
                            else if(identical&&d.kind===a.kind&&d.src===a.src)
                                issue(2,'Doublons','Question répétée','Même énoncé, mêmes choix et même réponse.',a,d,a.answer,d.answer);
                        }
                    }
                }
                if(q?.options?.length>1&&new Set(q.options.map(key)).size!==q.options.length)
                    issue(0,'Réponses','Choix identiques','Plusieurs options de la question ont le même libellé.',d,null,q.options.join('\n'));
                if(q?.na&&audit){
                    const [book,where]=q.na;
                    if(book==='msa')link(audit.secBy[where],d,'Section MSA du QCM',where);
                    else link(audit.byId[book]?.pm[where],d,'Paragraphe du QCM',q.na.join(' § '));
                }
            }
            if(d.mirror)continue;
            if(d.kind==='Module'){
                const mod=data.unified_modules?.modules.find(m=>m.id===d.m);
                if(mod&&!mod.norms?.length&&!mod.lessons_ifp?.length&&!mod.lessons_notion?.length)
                    issue(0,'Contenu','Module vide','Aucun cours, aucune norme et aucune note.',d);
            }
            if(d.lesson&&!(d.lesson.content||[]).some(s=>Catalogue.words({...s,title:null})))
                issue(1,'Contenu','Leçon à compléter','La leçon contient un plan sans développement.',d);
            if(d.section&&!d.text)issue(1,'Contenu','Section sans texte','Cette rubrique peut être un intertitre. Vérifie sa place dans le chapitre.',d);
            if(standard){
                if(data.flashcards)for(const id of standard.flashcard_ids||[])link(cardIds.has(String(id)),d,'Carte citée',id);
                for(const ref of standard.cross_refs||[])if(/^m\d+_L\d+$/i.test(ref))link(allKeys.has(ref),d,'Leçon citée',ref);
                for(const t of standard.thresholds||[])if(t.label&&t.value)
                    claim(t.label,t.value,d,t.label+' · '+t.value);
            }
            if(d.account)for(const op of d.account.ops||[])for(const num of [...(op.c||[]),...(op.d||[])])
                if(/^\d{4}$/.test(num))link(accounts.has(String(num)),d,'Compte utilisé dans « '+op.t+' »',num);
            if(rep){
                if(audit){
                    link(audit.byId[rep.norm]?.pm[rep.par],d,'Paragraphe du repère',rep.norm+' § '+rep.par);
                    if(rep.sec)link(audit.secBy[rep.sec],d,'Section du MSA',rep.sec);
                }
                if(rep.table&&at)link(at.tables.some(t=>t.id===rep.table),d,'Tableau du MSA',rep.table);
            }
            if(audit)for(const [,kind,ref] of d.text.matchAll(/\[\[(msa|nach):([^\]]+)\]\]/g)){
                const [id,par]=ref.split(/[|:]/);
                if(kind==='nach')link(audit.byId[id]&&(!par||audit.byId[id].pm[par]),d,'Renvoi NA-CH',ref);
                else if(/^[IV]+\.\d/.test(id))link(audit.secBy[id],d,'Renvoi MSA',ref);
            }
            if(d.text.includes('='))for(const e of equations(d.text)){
                stats.calculs++;
                if(!e.ok)issue(1,'Calculs','Égalité numérique à relire','Résultat calculé avec les valeurs écrites '+(Number.isFinite(e.value)?e.value.toLocaleString('fr-CH',{maximumFractionDigits:5}):'indéfini'),d,null,e.formula);
            }
            // Une année ou un autre régime fiscal crée un groupe distinct.
            const body=d.title+'\n'+d.text;
            // Dates de prise d'effet explicitement rattachées à une norme et à sa révision.
            if(/en vigueur|applicable/i.test(body)&&!/^Deux dates pour/.test(d.title)){
                for(const m of body.matchAll(/\b((?:ISA[-‑]CH|ISQM[-‑]CH|IFRS|IAS|RPC)\s*\d{1,3}\b(?: révisée?)?)\s*(?:[·:–—-]\s*)?(?:entre en vigueur|entrée en vigueur|applicable)\s+(?:le |dès le |au |à partir du )?(\d{1,2}(?:er)? [a-zéû]+ (?:19|20)\d{2})/gi)){
                    claim(m[1].toUpperCase()+' · prise d’effet',m[2],d,m[0]);
                }
            }
            if(/TVA|taux normal/i.test(body)){
                for(const m of body.matchAll(/(?:TVA\s*(?:suisse\s*)?(?:au\s+)?(?:taux\s+)?(normal|réduit|spécial)|taux (normal|réduit|spécial)(?: de (?:la )?TVA)?)\s*(?:est (?:de |à )?|[:=·–-]\s*)?(\d{1,2}(?:[.,]\d+)?)\s*%/gi)){
                    const excerpt=body.slice(Math.max(0,m.index-70),m.index+m[0].length+62);
                    if(!/TVA/i.test(excerpt)||/au taux (normal|réduit|spécial) [0-9,.]+ ?% ?\(/i.test(excerpt)||/TVA (?:allemande|française|étrangère)|hors suisse/i.test(excerpt))continue;
                    const year=excerpt.match(/\b(?:19|20)\d{2}\b/g)||[];
                    if(year.length>1)continue;
                    claim('TVA · taux '+(m[1]||m[2]).toLowerCase(),m[3]+'%',d,excerpt,year[0]||'année non précisée');
                }
            }
            if(/contr[oô]le ordinaire/i.test(body))for(const m of body.matchAll(/contr[oô]le ordinaire[^\n]{0,54}?\b(\d{1,3})\s*(?:mio|m|millions)?\s*[/–-]\s*(\d{1,3})\s*(?:mio|m|millions)?\s*[/–-]\s*(\d{2,4})\s*(?:ETP|emplois|postes)\b/gi)){
                const years=m[0].match(/\b20\d\d\b/);
                claim('Contrôle ordinaire · bilan, chiffre d’affaires et emplois',m.slice(1).join(' / '),d,m[0],years?.[0]||'année non précisée');
            }
        }
        for(const n of data.norms_ifrs_rpc?.norms||[]){
            const d=funds.get(n.id);if(!d)continue;
            const t=d.standard;stats.versions++;
            for(const a of n.thresholds||[]){
                const b=t.thresholds?.find(x=>key(x.label)===key(a.label));
                if(b&&sameNumber(a.value)!==sameNumber(b.value))issue(1,'Seuils et dates',a.label,'La définition du seuil diffère entre la fiche et le module. Compare aussi la base de calcul.',d,null,'Fiche · '+a.value+'\nModule · '+b.value);
            }
        }
        for(const set of values.values())if(set.size>1){
            const [a,...other]=set.values();
            for(const b of other)issue(1,'Seuils et dates',a.group,'Valeurs distinctes'+(a.when?' · '+a.when:'')+'. Vérifie la période, la base et le référentiel.',a.d,b.d,a.excerpt,b.excerpt);
        }
        if(at&&audit){
            for(const t of [...at.tables,...at.balance]){
                const d=allKeys.get((t.cols?'T':'b')+t.id);if(!d)continue;
                if(t.cols&&t.rows.some(r=>r.length!==t.cols.length))issue(0,'Contenu','Tableau incomplet','Les lignes et l’en-tête n’ont pas la même largeur.',d);
                if(t.sec)link(audit.secBy[t.sec],d,'Section du bilan',t.sec);
                for(const ref of t.refs||[]){const [k,p]=ref.split(':');link(audit.byId[k]?.pm[p],d,'Référence du tableau ou de la fiche',ref);}
            }
            for(const tree of at.trees){
                const d=bySrc('normes_atelier',o=>o.title===tree.title);
                for(const node of Object.values(tree.nodes))for(const [,to] of node.options||[])link(tree.nodes[to],d,'Étape de l’arbre',to);
                for(const id of tree.tables)link(at.tables.some(t=>t.id===id),d,'Tableau de l’arbre',id);
            }
            for(const r of at.pairs)for(const id of r.ids)link(audit.byId[id],bySrc('normes_atelier',o=>o.title===r.title),'Norme du comparateur',id);
        }
        if(data.unified_modules&&data.plan_comptable&&data.comparisons&&audit&&at&&data.livres&&data.normes_cours){
            for(const t of db.themes)for(const to of t.ids){
                if(/^app-/.test(to)||/^classe\d/.test(to))continue;
                link(allKeys.has(to==='mod-isqm1'?'isqm1':to),allKeys.get(t.key),'Ressource de la carte',to);
            }
        }
        const count=items.length;
        items.sort((a,b)=>(a.cat==='Versions'?-1:a.level)-(b.cat==='Versions'?-1:b.level)||a.cat.localeCompare(b.cat,'fr'));
        return {items,issuesByDoc,stats,count};
    }
    return {scan,equations,levels,categories};
})();
