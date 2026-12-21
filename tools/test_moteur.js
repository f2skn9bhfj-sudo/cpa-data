// node tools/test_moteur.js — classements et navigation hors PDF.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const read = p => fs.readFileSync(path.resolve(__dirname, '..', p),'utf8');
const json = p => JSON.parse(read(p));
const noop = () => {}, store = new Map(), elements = {}, failures = new Set();
const el = id => elements[id] || null;
for (const id of ['naRoot','naBody','nacMatches']) {
    elements[id] = { innerHTML:'', isConnected:true, getBoundingClientRect:()=>({top:10}) };
}
const env = vm.createContext({
    console, clearTimeout, setTimeout, navigate:noop, requestAnimationFrame:fn=>fn(),
    window:{addEventListener:noop,scrollY:112,scrollTo:noop},
    document:{getElementById:el,querySelector:()=>null,querySelectorAll:()=>[],
        addEventListener:noop,createElement:()=>({}),head:{appendChild:noop}},
    localStorage:{ getItem:k=>store.get(k), setItem:(k,v)=>store.set(k,v) },
    fetch:async p=>({ok:!failures.has(p), status:503, json:async()=>json(p.split('?')[0])})
});
const run = src=>vm.runInContext(src,env);
for(const mod of ['normes','normes_moteur','normes_analyse','normes_cours','normes_livres','normes_reperes','normes_atelier'])run(read('js/'+mod+'.js'));
const engine=run('NAMoteur');
async function test(){
    const index=await run('_naLoad()');
    const box=elements.namResults={innerHTML:''};
    elements.naQ={focus:noop,value:''};
    elements.namClassic={open:false};
    elements.naRes={innerHTML:''};
    assert(engine.route('#recherche-audit/stock%20chez%20un%20tiers'));
    assert.equal(run('NA.pending.q'),'stock chez un tiers');
    assert(!engine.route('#recherche-audit/%zz'));
    assert(!engine.route('#cours'));
    run("NA.view='chercher';NA.pending=null;");
    failures.add('data/normes_moteur.json');
    await assert.rejects(engine.load());
    failures.clear();
    const db=await engine.load();
    const guides=db.docs.filter(d=>d.type==='guide');
    assert.equal(guides.length,91);
    assert.equal(db.docs.filter(d=>d.type==='table').length,82);
    assert.equal(db.docs.filter(d=>d.type==='bilan').length,25);
    assert.equal(db.docs.filter(d=>d.sw).length,144);
    for(const d of guides){
        assert(d.items.some(r=>r.type==='nach'),d.id);
        assert(d.items.some(r=>r.type==='msa'),d.id);
        for(const r of d.items)assert(r.label&&r.page>0&&r.open,JSON.stringify(r));
    }
    const checks={
        tiers:['stock chez un tiers','Les marchandises sont chez un logisticien','stocks en consignation','stock entreposé à l’extérieur','third party inventory'],
        inventaire:['inventiare','je ne peux pas assister à l’inventaire'], decote:['dépréciation des stocks','stock obsolète'],
        silence:['le client ne répond pas à la circularisation','confirmation sans réponse'], refus:['la direction refuse la circularisation'],
        banque:['confirmation bancaire'], dettes:['dettes non enregistrées','fournisseurs non comptabilisés'],
        ventes:['cut off des ventes','chiffre d’affaires fictif'], creances:['créances douteuses','ducroire'],
        litige:['avocat ne répond pas'], capitaux:['perte de capital','art. 725a CO'],
        alerte:['surendetement','avis au juge','capitaux propres négatifs','725b CO'],
        insolvabilite:['menace d’insolvabilité'], limitation:['preuves insuffisantes'], erreur:['anomalie non corrigée'],
        abandon:['abandon de créance'], negatives:['confirmation négative'],
        'nas290:18':['90 jours','Surendettement et délai de 90 jours'], 'isa570:13':['going concern','Continuité d’exploitation'],
        'isa320:10':['materiality','Wesentlichkeit'], 'isa240:27':['fraude sur le chiffre d’affaires'],
        'isa580:9':['lettre d’affirmation'],'isa701:9':['KAM','key audit matters'],'isa705:7':['opinion avec réserve'],
        'nas890:33':['SCI','contrôle interne'],'V:6':['dividende intermédiaire'],'II:55':['rotation du réviseur']
    };
    let n=0;
    for(const [id,queries] of Object.entries(checks))for(const q of queries){
        const result=engine.rank(q);
        assert.equal(result.docs[0]?.id,id,q+' → '+result.docs[0]?.title);n++;
    }
    const runQuery=async(q,phrase)=>{
        await engine.ask(q);
        assert(box.innerHTML.includes(phrase),q+' → '+phrase);
        assert(!box.innerHTML.includes('undefined'),q);
        for(const [,s] of box.innerHTML.matchAll(/onclick="([^"]+)"/g)){
            new vm.Script(s.replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&'));
        }
    };
    await runQuery('stock chez un tiers','ISA-CH 501 § 8 · PDF p. 593');
    for(const text of ['MSA III · Nm 901 · p. 301','Tableau 41','Bilan 1.4','ISA-CH 705','Ajouts suisses liés','Assertions','Procédures']){
        assert(box.innerHTML.includes(text),text);
    }
    for(const [k,t] of [['msa','Nm 901'],['nach','ISA-CH 501'],['table','Tableau 41'],['bilan','Stocks et prestations']]){
        engine.filter(k);assert(box.innerHTML.includes(t),k);
    }
    engine.filter('all');
    await runQuery('III Nm 901','MSA III · Nm 901 · p. 301');
    await runQuery('MSA III.4.9.1.4','MSA III.4.9.1.4');
    await runQuery('ISA-CH 320 § A5‑1','PDF p. 510');
    await runQuery('NAS 700 45-7','PDF p. 918');
    await runQuery('ISA 501 § 8888','introuvable');
    await runQuery('p 507','MSA · p. 507');
    await runQuery('tableau 41','Systématique des assertions');
    await runQuery('poste 1.4','Bilan 1.4');
    await runQuery('unknownwordzzzz','Aucune correspondance');
    await runQuery('<img src=x onerror=confirm(1)>','Aucune correspondance');
    assert(!box.innerHTML.includes('<img'));
    assert.equal(engine.rank('700').cards.length,2);
    assert.equal(engine.rank('MSA page 301').cards[0].pdf[2],338);
    for(const no of [1,41,82])assert.equal(engine.rank('T'+no).cards[0].page,index.msa.tab[no-1][2]);
    for (const n of index.norms.filter(o=>o.num)){
        for (const [q,p] of n.par.filter(v=>/^[A]?\d+(?:-\d+)?$/.test(v[0]))){
            assert.equal(engine.rank(n.code+' § '+q).cards[0]?.page,p,n.code+' § '+q);
        }
    }
    for(const [pt,rows]of Object.entries(index.msa.nm))for(const [nm,p]of rows){
        assert.equal(engine.rank(pt+' Nm '+nm).cards[0].page,p-37,pt+nm);
    }
    await runQuery('90 jours','Nm 1270');
    run("NA.q='stock'; NA.files={msa:{indexed:true}}; NA.text={msa:['stockage externe']};");
    await run('_naLiteralSearch()');
    assert(el('naRes').innerHTML.includes('<mark>stock</mark>'));
    console.log('OK ·',n,'requêtes,',guides.length,'synthèses,',db.docs.length,'entrées, références NA-CH, 2 592 Nm, filtres et texte local');
}
test().catch(e=>{console.error(e);process.exitCode=1;});
