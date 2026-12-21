// Graphe non orienté. Les arêtes expriment un voisinage de lecture,
// sans déduire d'équivalence entre référentiels ou d'obligation d'audit.
const CarteGraphe = (() => {
    const clean = s => String(s ?? '').toLowerCase().normalize('NFD')
        .replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim();
    const groups = {
        cadre:['Comptabilité','book'], audit:['Audit','shield'], livre:['Manuel suisse','paper'],
        cours:['Cours et modules','layers'], comptes:['Comptes','grid'], themes:['Thèmes liés','network'],
        valeur:['Évaluation','scale'], rapport:['Rapport','paper']
    };
    const byType = {
        theme:'themes', norme:'cadre', comparaison:'cadre', nach:'audit', bilan:'audit',
        partie:'livre', msa:'livre', tableau:'livre', cours:'cours', module:'cours', lecon:'cours',
        notion:'cours', espace:'cours', compte:'comptes', classe:'comptes'
    };
    const spaces = {
        audit:'Audit', conso:'Consolidation', fusion:'Fusions', social:'Social et paie',
        hec:'HEC · Finance', english:'Anglais', podcasts:'Podcasts', fs:'États financiers'
    };
    function build({audit, lessons, atelier, accounts, comparisons, modules, topics}) {
        const nodes = new Map(), domains = new Map(), pending = [];
        function add(id,type,code,title,extra={}) {
            if (nodes.has(id) || !/^[a-z0-9._-]+$/i.test(id)) throw Error('Identifiant de carte invalide '+id);
            const n = {id,type,code,title,group:byType[type],links:new Map(),...extra};
            n.search=clean([code,title,id,n.meta,n.alias].join(' '));
            n.name=clean(title);
            nodes.set(id,n);
            return n;
        }
        function connect(a,b,how) {
            if (a===b) return;
            if (!nodes.has(a) || !nodes.has(b)) throw Error('Renvoi manquant '+a+' → '+b);
            if (!nodes.get(a).links.has(b)) {
                nodes.get(a).links.set(b,how);
                nodes.get(b).links.set(a,how);
            }
        }
        for (const [domain,rows] of Object.entries(topics)) {
            domains.set(domain,[]);
            for (const row of rows.trim().split('\n')) {
                const [id,title,guide,ids,alias]=row.split('|');
                const n=add(id,'theme',domain,title,{guide,alias});
                domains.get(domain).push(n);
                ids.split(' ').forEach(to=>pending.push([id,to,'À rapprocher']));
            }
        }
        for (const [tab,title] of Object.entries(spaces)) add('app-'+tab,'espace','Espace',title,{tab});
        for (const n of audit.norms) {
            add(n.id,'nach',n.num?n.code:'NA-CH',n.t,{
                meta:'PDF p. '+n.p+'–'+n.e,alias:n.keys.map(k=>k[1]).join(' '), keys:n.keys
            });
        }
        for (const l of lessons.msa) {
            add(l.id,'cours','Cours MSA',l.t,{meta:l.secs.join(' · ')});
        }
        const sections = audit.msa.sec.filter(s=>s[0]);
        for (const [id,level,title,p,,from,to,codes] of sections) {
            const page=p-audit.meta.msa.offset;
            const meta='p. '+page+(from?' · Nm '+from+(to&&to!==from?'–'+to:''):'');
            add(id,level===1?'partie':'msa','MSA '+id,title,{meta,page,from,to,level});
            if (level>1) connect(id,id.slice(0,id.lastIndexOf('.')),'Plan du MSA');
            for (const code of codes) connect(id,audit.byCode[code].id,'Norme citée dans le MSA');
            if (level>2) {
                const lesson=_nacMsaLesson(lessons,id);
                if (lesson) connect(id,lesson.id,'Leçon associée');
            }
        }
        for (const l of lessons.msa) {
            for (const key of l.secs) if (nodes.has(key)) connect(l.id,key,'Partie de la leçon');
        }
        for (const t of atelier.tables) {
            const [,title,,section]=audit.msa.tab.find(row=>row[0]===t.id);
            const id='T'+t.id;
            add(id,'tableau','Tableau '+t.id,title,{meta:'MSA p. '+t.start+(t.end>t.start?'–'+t.end:''),ref:t.id,guide:t.tip});
            connect(id,section,'Tableau de la rubrique');
            for (const ref of t.refs) connect(id,ref.split(':')[0],'Renvoi du tableau');
        }
        for (const b of atelier.balance) {
            const id='b'+b.id;
            add(id,'bilan','Bilan '+b.id,b.title,{ref:b.id,meta:'MSA p. '+nodes.get(b.sec).page,guide:b.risk,alias:b.assertions});
            connect(id,b.sec,'Fiche du poste');
            for (const ref of b.refs) connect(id,ref.split(':')[0],'Travaux sur le poste');
        }
        for (const c of accounts.classes) add('classe'+c.num,'classe','Classe '+c.num,c.title);
        for (const a of accounts.accounts) {
            add(a.num,'compte','Compte '+a.num,a.fr,{alias:a.en,meta:'Classe '+a.cls});
            connect(a.num,'classe'+a.cls,'Plan comptable');
        }
        // Identifiants du recueil suisse et des normes des modules distincts (ISQM 1).
        const modId=id=>id==='isqm1'?'mod-isqm1':id;
        for (const m of modules) {
            add(m.id,'module',m.id,m.name,{owner:m.id});
            for (const [ref,code,title] of m.norms) {
                const id=modId(ref);
                add(id,'norme',code,title.startsWith(code+' — ')?title.slice(code.length+3):title,
                    {ref,owner:m.id,meta:m.id,group:m.id==='M2'?'audit':'cadre'});
                connect(m.id,id,'Norme du module');
            }
            for (const [id,title,,keywords] of m.lessons) {
                const code=id.replace('_',' · ').toUpperCase();
                add(id,'lecon',code,title.replace(/^L\d+ — /,''),{owner:m.id,ref:id,alias:keywords.join(' ')});
                connect(m.id,id,'Leçon du module');
            }
            m.notes.forEach((title,i)=>{
                const id=m.id+'-note-'+i;
                add(id,'notion',m.id+' · Notion',title,{owner:m.id,ref:'note-'+i});
                connect(m.id,id,'Notion du module');
            });
        }
        for (const t of comparisons.themes) {
            const id='cmp-'+t.id;
            add(id,'comparaison','Comparatif',t.title,{ref:t.id,meta:[t.norms.ifrs,t.norms.rpc,t.norms.co].filter(Boolean).join(' · ')});
        }
        for (const [a,b,how] of pending) connect(a,b,how);
        // Une référence reconnue doit être complète et avoir une destination réelle.
        function refs(source,text,reason) {
            for (const m of String(text).matchAll(/\b(ISA|IAS|ISQM|NAS|IFRS|RPC)(?:-CH)?\s*(\d+)\b/gi)) {
                const to=m[1].toLowerCase()+m[2];
                if (nodes.has(to)) connect(source,to,reason);
            }
        }
        for (const m of modules) {
            for (const [id,,,links] of m.norms) for (const s of links) refs(modId(id),s,'Renvoi de la fiche');
            for (const [id,title,links] of m.lessons) {
                refs(id,title,'Référence du cours');
                for (const s of links) {
                    const hit=/^M(\d+)-L(\d+)$/i.exec(s);
                    const target=hit&&'m'+hit[1]+'_L'+hit[2];
                    if (target&&nodes.has(target)) connect(id,target,'Renvoi du cours');
                    refs(id,s,'Référence du cours');
                }
            }
            m.notes.forEach((title,i)=>refs(m.id+'-note-'+i,title,'Référence de la notion'));
        }
        for (const t of comparisons.themes) refs('cmp-'+t.id,Object.values(t.norms).join(' '),'Référentiel comparé');
        connect('mod-isqm1','isqm1','Édition suisse');
        for (const pair of atelier.pairs) connect(...pair.ids,'Normes à comparer');
        // Une branche rend visible un seul lien par destination, même quand
        // plusieurs sources le citent. Le zoom change le centre, sans perdre les voisins.
        const stockBranches = {
            cadre:'cmp-stocks rpc17 ias2 co_evaluation m1_L14 1200 1260 1280',
            audit:'isa501 b1.4 inventaire T41',
            valeur:'depreciation isa540',
            rapport:'isa705 T77',
            livre:'III.4.3.2.1 III.4.9.1.4 III.4.11.1'
        };
        function branches(n) {
            const result=new Map(), seen=new Set();
            function push(key,id) {
                if (!result.has(key)) result.set(key,[]);
                if (!seen.has(id)) result.get(key).push(nodes.get(id));
                seen.add(id);
            }
            if (n.id==='stocks') {
                for (const [g,ids] of Object.entries(stockBranches)) ids.split(' ').forEach(id=>push(g,id));
            }
            for (const id of n.links.keys()) if (!seen.has(id)) push(nodes.get(id).group,id);
            return [...result].map(([key,items])=>({key,items,label:groups[key][0],icon:groups[key][1]}));
        }
        function search(input) {
            const q=clean(input);
            if (!q) return [];
            const compact=q.replace(/ /g,'').replace(/^(isa|nas|isqm)ch(?=\d)/,'$1');
            const words=q.split(' ');
            const page=/^(?:msa)?p(?:age)?(\d+)$/.exec(compact);
            const marginal=/^(?:msa)?([ivx]+)?nm(\d+)$/.exec(compact);
            if (page||marginal) {
                const res=sections.map(s=>nodes.get(s[0])).filter(n=>page?n.page===+page[1]:
                    (!marginal[1]||n.id.startsWith(marginal[1].toUpperCase()+'.')) &&
                    n.level>1 && n.from && n.from<=+marginal[2] && +marginal[2]<=(n.to||n.from));
                if (page&&!res.length && +page[1]>=1 && +page[1]<=Math.max(...Object.values(audit.msa.nm).map(list=>list.at(-1)[1]))-audit.meta.msa.offset) {
                    const prev=sections.filter(s=>s[3]-audit.meta.msa.offset<+page[1]).pop();
                    if (prev) res.push(nodes.get(prev[0]));
                }
                if (page) atelier.tables.filter(t=>t.start<=+page[1]&&t.end>=+page[1]).forEach(t=>res.push(nodes.get('T'+t.id)));
                return res.sort((a,b)=>(b.level||0)-(a.level||0));
            }
            const hits=[];
            for (const n of nodes.values()) {
                const same=n.id.toLowerCase()===input.trim().toLowerCase() || n.id.toLowerCase()===compact ||
                    clean(n.code).replace(/ /g,'')===compact;
                if (!same && !words.every(w=>n.search.includes(w)||(w.length>4&&w.endsWith('s')&&n.search.includes(w.slice(0,-1))))) continue;
                let score=same?100:n.name===q?90:n.name.startsWith(q)?60:n.name.includes(q)?45:10;
                if (n.type==='theme') score+=30;
                if (n.type==='notion') score-=5;
                hits.push([n,score]);
            }
            return hits.sort((a,b)=>b[1]-a[1]).map(h=>h[0]);
        }
        // Chemin de lecture le plus court. Préférer les thèmes à longueur égale.
        function path(a,b) {
            if (!nodes.has(a)||!nodes.has(b)) return [];
            const queue=[a], parent=new Map([[a,null]]);
            for (let i=0;i<queue.length&&!parent.has(b);i++) {
                const id=queue[i];
                const neighbours=[...nodes.get(id).links.keys()].sort((x,y)=>
                    Number(nodes.get(y).type==='theme')-Number(nodes.get(x).type==='theme'));
                for (const next of neighbours) if (!parent.has(next)) {
                    queue.push(next); parent.set(next,id);
                }
            }
            const out=[];
            if (parent.has(b)) for (let id=b;id;id=parent.get(id)) out.unshift(nodes.get(id));
            return out;
        }
        return {nodes,domains,branches,search,path};
    }
    return {build,clean};
})();
if (typeof module!=='undefined') module.exports=CarteGraphe;
