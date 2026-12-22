// node tools/test_univers.js — recherche, lecture parallèle et contrôles sur les catalogues du dépôt.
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
    fetch:async p=>({ok:!failures.has(p), status:503, text:async()=>read(p.split('?')[0]),json:async()=>json(p.split('?')[0])})
});
const run = src=>vm.runInContext(src,env);
for(const mod of ['normes','normes_moteur','normes_analyse','normes_cours','normes_livres','normes_reperes','normes_atelier'])run(read('js/'+mod+'.js'));
for(const mod of ['carte_themes','catalogue','coherence','transversal','design','univers'])run(read('js/'+mod+'.js'));
const Cat=run('Catalogue'), Check=run('Coherence'), Search=run('Transversal'),UI=run('Univers');
async function test(){
    // Un seul chargement si les deux écrans sont demandés simultanément.
    const [db,copy]=await Promise.all([Cat.load(),Cat.load()]);
    assert.equal(copy,db);
    assert.deepEqual([...db.failed],[]);
    assert.equal(db.modules.size,16);
    assert.equal(db.themes.length,70);
    assert(db.docs.length>16000);
    assert(db.docs.every(d=>db.docs[d.i]===d&&d.go.length&&d.go.every(v=>v!==undefined)));
    for(const src of Cat.files)assert(Object.hasOwn(db.counts,src),src);
    const index=q=>Search.run(db,q);
    const gw=index('Goodwill');
    assert.equal(gw.topics[0].key,'goodwill');
    assert.deepEqual(new Set(index('écart d’acquisition').found),new Set(gw.found));
    for(const k of ['cmp-goodwill','ias36','ifrs3','rpc30','1770'])assert(gw.linked.some(d=>d.key===k),k);
    for(const k of ['conso','unified_modules','comparisons','flashcards','qcm_catalog','references','english_module','livres'])
        assert(gw.found.some(d=>d.src===k),k);
    assert(index('ISA-CH 600').found.some(d=>d.title.includes('Deux dates')));
    assert(index('RPC30').found.some(d=>d.key==='rpc30'));
    assert(index('1200').found.some(d=>d.account?.num==='1200'));
    assert(index('going concern').found.some(d=>d.kind==='NA-CH'));
    assert(index('contrôle restreint').found.some(d=>d.m==='M12'));
    assert(index('impôts différés').found.some(d=>d.area==='IFRS'));
    assert(index('stocks').found.some(d=>d.kind==='Tableau'));
    assert(!index('zzzintrouvable').found.length);
    assert(!index('ISA 50').found.some(d=>d.key==='isa500'));
    assert.equal(db.docs.filter(d=>d.src==='qcm_normes'&&d.mirror).length,629);
    assert(db.docs.filter(d=>d.kind==='Tableau').length>=82);
    const q={question:'Quelle valeur faut-il retenir pour cette rubrique ?',module:'M4',type:'mcq',options:['oui','non'],answer:0};
    store.set('swisscpa_static_error_book',JSON.stringify({a:{snap:q},b:{snap:q,mastered:'ok'}}));
    const local=await Cat.personal(db);
    assert.equal(local.length,1);assert(Search.run(db,'rubrique',local).found.includes(local[0]));
    assert(!db.docs.includes(local[0]));
    const out=Check.scan(db);
    assert(out.stats.renvois>3500&&out.stats.calculs>50&&out.stats.versions>=629);
    assert(!out.items.some(i=>i.level===0&&i.cat==='Renvois'),JSON.stringify(out.items.filter(i=>i.level===0).map(i=>i.why).slice(0,4)));
    assert(out.items.some(i=>i.cat==='Versions'));
    assert.equal(new Set(out.items.map(i=>i.id)).size,out.count);
    assert(Check.equations("100'000 × 2,5 % = 2'500")[0].ok);
    assert(!Check.equations("100 × 2 = 300")[0].ok);
    assert(Check.equations("50'000 × 4,3295 = 216'474")[0].ok);
    const fake=Cat.make();
    Cat.index(fake,'qcm_catalog',{questions:[q,{...q,options:['non','oui'],answer:1}]});
    assert.equal(Check.scan(fake).items.filter(i=>i.cat==='Réponses').length,0);
    Cat.index(fake,'qcm_catalog',{questions:[{...q,answer:1},{...q,answer:42}]});
    const add=Cat.append(fake,'unified_modules');
    add('TVA','Cours','Un','M8','TVA taux normal 2,1 %',['tab','modules']);
    add('TVA','Cours','Deux','M8','TVA taux normal 3,2 %',['tab','modules']);
    add('TVA','Cours','Trois','M8','TVA taux normal 3,7 % en 2010',['tab','modules']);
    add('Audit','Cours','Quatre','M2','20 × 2 = 80',['tab','modules'],{standard:{id:'qq',cross_refs:['m2_L999999']}});
    const alerts=Check.scan(fake).items;
    for(const k of ['Calculs','Réponses','Renvois','Doublons'])assert(alerts.some(i=>i.cat===k),k);
    assert.equal(alerts.filter(i=>i.cat==='Seuils et dates').length,1);
    assert(alerts.some(i=>i.level===0&&i.cat==='Réponses'));
    const events={};
    env.TAB_META={};env.location={hash:''};
    for(const k of ['mainContent','uQuery','uProgress','uResults','uList','uRoot'])elements[k]={focus:noop,addEventListener:(name,fn)=>events[name]=fn};
    const click=(u,v)=>events.click({target:{closest:()=>({dataset:{u,v}})}});
    const main=el('mainContent');
    await UI.render(main,'recherche');
    assert(main.innerHTML.includes('Recherche universelle'));
    click('ask','Goodwill');
    assert(el('uResults').innerHTML.includes('Comparer'));
    assert(el('uResults').innerHTML.includes('La notion par matière'));
    click('pin',String(gw.found[0].i));
    assert(el('uResults').innerHTML.includes('Comparer les deux'));
    assert(!UI.mark('<strong onclick="x">').includes('<strong'));
    assert(!UI.route('#recherche-audit/stocks'));assert(!UI.route('#recherche/%zz'));
    await UI.render(main,'coherence');
    assert(el('uResults').innerHTML.includes('Renvois testés'));
    assert(el('uList').innerHTML.includes('Lire en parallèle'));
    const id=out.items[0].id;
    click('review',id);
    assert(JSON.parse(store.get('swisscpa_coherence_v1')).includes(id));
    click('review',id);
    assert.equal(JSON.parse(store.get('swisscpa_coherence_v1')).length,0);
    console.log('OK ·',db.docs.filter(d=>!d.mirror).length,'entrées,',db.done,'sources,',gw.found.length,'résultats goodwill,',out.count,'points à relire',out.stats);
}
test().catch(error=>{console.error(error);process.exitCode=1;});
