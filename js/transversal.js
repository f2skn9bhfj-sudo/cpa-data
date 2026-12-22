/* Recherche bilingue et liens explicites de la carte. Une relation thématique
   n'est pas comptée comme une occurrence du texte recherché. */
const Transversal=(()=>{
    'use strict';
    const {norm}=Catalogue;
    const groups=[
        'goodwill|survaleur|ecart d acquisition|ecart acquisition|good will|geschafts oder firmenwert',
        'impairment|depreciation|perte de valeur|pertes de valeur|wertminderung',
        'impots differes|impot differe|deferred tax|deferred taxes|latente steuern',
        'tva|ltva|vat|taxe sur la valeur ajoutee|mwst','stocks|stock|inventory|inventories|vorrate',
        'loyer|loyers|leases|lease|leasing|contrats de location|contrat de location',
        'creances clients|debiteurs|trade receivables|accounts receivable|creances commerciales',
        'dettes fournisseurs|accounts payable|trade payables|creanciers',
        'provisions|provision|ruckstellungen','liquidites|tresorerie|cash and cash equivalents',
        'flux de tresorerie|cash flow|cash flows|tableau de financement',
        'chiffre d affaires|chiffre affaires|revenue|turnover|umsatz',
        'opting out|optingout|renonciation au controle restreint|opt out',
        'controle ordinaire|revision ordinaire|ordinary audit','controle restreint|revision restreinte|limited statutory examination',
        'continuite d exploitation|going concern|continuite exploitation|fortfuhrung',
        'controle interne|sci|internal control|iks','seuil de signification|materialite|materiality',
        'elements probants|preuves d audit|audit evidence','kam|key audit matters|points cles de l audit',
        'cloture|closing|bouclement','cut off|cutoff|separation des exercices|delimitation periodique',
        'fonds propres|capitaux propres|equity|eigenkapital','immobilisations corporelles|property plant and equipment|ppe',
        'fusion|fusions|merger','consolidation|comptes consolides|consolidated financial statements',
        'bilan|balance sheet|etat de la situation financiere','compte de resultat|income statement',
        'resultat par action|benefice par action|eps|earnings per share','amortissement|amortissements|amortisation',
        'fraude|fraud','assurances sociales|social insurance','salaires|salaire|paie|payroll',
        'litige|litiges|litigation','pensions|prevoyance professionnelle|lpp',
        'apparentes|parties liees|related parties','dividende|dividendes|dividends',
        'juste valeur|fair value','placements|investissements|investments',
        'code des obligations|co','code civil|cc','rpc|swiss gaap fer|swiss gaap rpc',
        'benefice|profit','actions propres|treasury shares','inventaire physique|stocktaking|inventory count'
    ].map(x=>x.split('|'));
    const synonyms=new Map(groups.flatMap(g=>g.map(k=>[k,g])));
    const stop=new Set('a au aux de des du la le les sur par pour en un une et a les dans mon mes est quels quel quelle quelles comment ou que qui d l je peux trouver trouve rechercher'.split(' '));
    function prepare(query){
        const raw=norm(query).slice(0,180);
        let tokens=raw.split(' ').filter(t=>t&&!stop.has(t));
        if(!tokens.length)tokens=raw?[raw]:[];
        const alt=synonyms.get(raw)||synonyms.get(tokens.join(' '));
        let sets=alt?[alt]:tokens.slice(0,10).map(t=>synonyms.get(t)||[t]);
        if(!alt){
            const compact=raw.match(/^(isa|ias|ifrs|nas|isqm|rpc|isae) (\d+)(.*)$/);
            if(compact)sets=[[compact[1]+' '+compact[2]],...compact[3].trim().split(' ').filter(t=>t&&!stop.has(t)).map(t=>[t])];
            const legal=raw.match(/^(?:art(?:icle)? )?(?:(co|ltva|lifd) )?(\d{3}[a-z]?)(?: (co|ltva|lifd))?$/);
            if(legal&&(legal[1]||legal[3]||raw.startsWith('art')))sets=[[legal[2]],...(legal[1]||legal[3]?[[legal[1]||legal[3]]]:[])];
        }
        return {raw,sets,terms:[...new Set([raw,...sets.flat()])].filter(Boolean)};
    }
    function has(text,token) {
        let p=text.indexOf(token);
        const strict=/\d/.test(token)||token.length<4||token.includes(' ');
        while(p!==-1){
            const end=p+token.length;
            if((!p||text[p-1]===' ')&&(!strict||end===text.length||text[end]===' '))return true;
            p=text.indexOf(token,p+1);
        }
        return false;
    }
    function match(text,opts){return opts.some(t=>has(text,t));}
    const weight={Comparatif:38,Norme:31,Synthèse:28,Cours:19,Leçon:22,Carte:17,MSA:14,'NA-CH':17,Tableau:23,Compte:20,Note:6,Mémo:15,QCM:-18,Flashcard:-10,Carnet:20};
    function run(db,query,personal=[]){
        const plan=prepare(query),{raw,sets}=plan,found=[],connected=new Set();
        if(!sets.length)return {...plan,found,topics:[],linked:[]};
        for(const d of db.docs.concat(personal)){
            if(d.mirror)continue;
            let score=0,pass=true;
            for(const set of sets){
                if(match(d.head,set))score+=38;
                else if(match(d.tag,set))score+=20;
                else if(match(d.body,set))score+=7;
                else{pass=false;break;}
            }
            if(!pass)continue;
            const hit=d.head===raw?145:has(d.head,raw)?66:has(d.tag,raw)?24:has(d.body,raw)?9:0;
            score+=hit+(weight[d.kind]||0)+(d.m&&norm(d.m)===raw?12:0);
            if(d.key&&hit>=24)connected.add(d.key);
            if(d.parent&&hit>=66)connected.add(d.parent);
            found.push({d,score});
        }
        found.sort((a,b)=>b.score-a.score||a.d.title.length-b.d.title.length||a.d.title.localeCompare(b.d.title,'fr'));
        const topics=db.themes.map(t=>({t,w:t.head===raw?5:sets.every(s=>match(t.head,s))?4:sets.every(s=>match(t.match,s))?3:t.ids.some(k=>connected.has(k))?1:0}))
            .filter(r=>r.w).sort((a,b)=>b.w-a.w).slice(0,5).map(r=>r.t);
        const ids=topics[0]?.ids||[];
        const linked=ids.map(k=>db.docs.find(d=>d.key===k)).filter(Boolean);
        return {...plan,found:found.map(x=>x.d),topics,linked};
    }
    return {run,prepare,has};
})();
