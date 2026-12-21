// node tools/test_analyses.js — références papier, dates et navigation dans les deux ouvrages.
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
    console, navigate:noop, requestAnimationFrame:fn=>fn(),
    window:{addEventListener:noop,scrollY:112,scrollTo:noop},
    document:{getElementById:el,querySelector:()=>null,querySelectorAll:()=>[],
        addEventListener:noop,createElement:()=>({}),head:{appendChild:noop}},
    localStorage:{ getItem:k=>store.get(k), setItem:(k,v)=>store.set(k,v) },
    fetch:async p=>({ok:!failures.has(p), status:503, json:async()=>json(p.split('?')[0])})
});
const run = src=>vm.runInContext(src,env);
for (const mod of ['normes','normes_analyse','normes_cours','normes_livres','normes_reperes','normes_qcm']) run(read('js/'+mod+'.js'));
const view=run('NAAnalyse'), root=el('naBody');
const count=(s,t)=>s.split(t).length-1;
const render=path=>{
    assert(view.route('#analyses'+(path?'/'+path:'')));
    run("NA.view=NA.pending.view; NA.pending=null;_naRenderBody()");
    return root.innerHTML;
};
async function test(){
    const audit=await run('_naLoad()'), books=await run('_nalLoad()');
    const initial=render('');
    assert.equal(count(initial,'<details class="nan-card"'),74);
    assert(!view.route('#analyses/isa999'));
    assert(!view.route('#analyses/IV.9'));
    assert(!view.route('#cours'));
    const chips=render('suisse');
    assert.equal(count(chips,'<article class="nan-card"'),144);
    assert.equal(audit.norms.reduce((a,n)=>a+n.par.length,0),3870);
    for (const [id,q,page] of [['isa320','A5-1',510],['isa300','6-1',378],['isa330','A50-1',531],
        ['isa330','A52-1',531],['isqm1','A204-1',140]]){
        assert.equal(audit.byId[id].pm[q][1],page);
        assert(chips.includes(audit.byId[id].code+' § '+q+' · p. '+page));
        assert(env._nalNormHtml(id).includes('§ '+q));
    }
    for(const id of books.nachList.concat(books.msaList)){
        const norm=audit.byId[id];
        assert(view.mini(id).includes('nan-mini'),id);
        assert((norm?env._nalNormHtml(id):env._nalMsaHtml(id)).includes('nan-mini'),id);
        assert(render(id).includes('nan-card'),id);
        if (norm) assert(env._nacCourseHtml('nach-'+id).includes('nan-mini'),id);
    }
    const dates=render('dates');
    assert.equal(count(dates,'<article class="nan-card"'),40);
    assert.equal(count(dates,'Périodes clôturées dès le 15 décembre 2022'),32);
    assert.equal(count(dates,'Périodes ouvertes dès le 15 décembre 2024'),2);
    assert.equal(count(dates,'Périodes ouvertes dès le 15 décembre 2023'),1);
    assert.equal(count(dates,'Périodes clôturées dès le 15 décembre 2026'),3);
    assert(render('isa600').includes('MSA IV.1 Nm 17 · p. 549'));
    assert(render('isa600').includes('ISA-CH 600 § 12 · p. 770'));
    render('');
    const area=elements.nanResults={innerHTML:''};
    for (const [term,expected] of [['isa 320','Seuil et réserves'],['III Nm 1270','MSA III.4 Nm 1270 · p. 392'],
        ['NAS-CH 290','Base protégée'],['A5-1','réserves latentes'],['t20','Tableau 20'],['sans résultat 0000','0 résultat']]){
        view.search(term);
        assert(area.innerHTML.includes(expected),term);
    }
    for(const term of ['a5-1','A5‑1','ISA-CH 320 § A5-1','paragraphe A5–1']){
        view.search(term);
        assert(area.innerHTML.includes('2 résultats'),term);
        assert(!area.innerHTML.includes('ISA-CH 540'),term);
    }
    render('suisse');
    view.search('A5-1');
    assert(area.innerHTML.includes('2 résultats'));
    view.search('ISA 320 § A5-1');
    assert(area.innerHTML.includes('1 résultat'));
    assert(area.innerHTML.includes('ISA-CH 320 § A5-1 · p. 510'));
    view.search('§ 6-1');
    assert(area.innerHTML.includes('ISA-CH 300 § 6-1 · p. 378'));
    view.search('§ A5');
    assert(!area.innerHTML.includes('§ A5-1 ·'));
    render('');
    view.search('<script>');
    assert(!area.innerHTML.includes('<script>'));
    view.search('');view.select('msa');
    assert.equal(count(area.innerHTML,'<details class="nan-card"'),26);
    for (const [_,s] of (initial+dates+chips).matchAll(/onclick="([^"]*)"/g)){
        new vm.Script(s.replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&'));
    }
    console.log('OK · 74 analyses, 67 résumés, 144 ajouts suisses, 40 clauses, pages et recherche');
}
test().catch(e=>{console.error(e);process.exitCode=1;});
