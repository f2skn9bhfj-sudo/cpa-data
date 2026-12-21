// node tools/test_carte.js — catalogues réels et navigation sans accès réseau
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f),'utf8');
const json=f=>JSON.parse(read(f));
const noop=()=>{};
const env=vm.createContext({
    console, window:{addEventListener:noop}, localStorage:{getItem:noop},
    document:{createElement:()=>({}),head:{appendChild:noop},addEventListener:noop,getElementById:noop},
    fetch:async f=>({ok:true,json:async()=>json(f.split('?')[0])})
});
const run=src=>vm.runInContext(src,env);
for (const name of ['normes','normes_cours','carte_themes','carte_graphe']) run(read('js/'+name+'.js'));
async function test(){
    const modules=json('data/carte_modules.json');
    assert.deepEqual(modules,require('./index_carte.js')(json('data/unified_modules.json').modules),
        'Régénérer avec node tools/index_carte.js');
    env.input={
        audit:await run('_naLoad()'), lessons:await run('_nacLoad()'), modules,
        topics:run('CarteThemes'),comparisons:json('data/comparisons.json'),atelier:json('data/normes_atelier.json'),
        accounts:json('data/plan_comptable.json')
    };
    const g=run('CarteGraphe.build(input)');
    const all=[...g.nodes.values()];
    const count=type=>all.filter(n=>n.type===type).length;
    const queue=['stocks'],seen=new Set(queue);
    for(const id of queue) for(const neighbour of g.nodes.get(id).links.keys()) {
        if(!seen.has(neighbour)){seen.add(neighbour);queue.push(neighbour);}
    }
    const unreachable=all.filter(n=>!seen.has(n.id));
    console.log(Object.fromEntries([...new Set(all.map(n=>n.type))].map(t=>[t,count(t)])));
    console.log('Inaccessibles',unreachable.length,unreachable.slice(0,20).map(n=>n.id));
    assert.equal(unreachable.length,0);
    for(const n of all){
        const groups=g.branches(n);
        assert(groups.length>0&&groups.length<=6,n.id);
        const ids=groups.flatMap(b=>b.items.map(x=>x.id));
        assert.deepEqual([...ids].sort(),[...n.links.keys()].sort(),n.id);
        for(const [id,what] of n.links) assert.equal(g.nodes.get(id).links.get(n.id),what);
        assert(n.title&&n.code,n.id);
        if(n.type==='msa'&&n.level>=3) assert(env._nacMsaLesson(env.input.lessons,n.id));
    }
    for(const [q,expected] of Object.entries({
        'stocks':'stocks','ISA-CH 501':'isa501','ISA 501':'isa501','ias 2':'ias2','RPC17':'rpc17',
        'tableau 77':'T77','III.4.14.5.4':'III.4.14.5.4','1200':'1200','M11':'M11','tva':'tva',
        'III Nm 1256':'III.4.14.5.4','depreciation':'depreciation','postposition':'postposition'
    })) assert.equal(g.search(q)[0]?.id,expected,q);
    assert(g.search('p. 389').some(n=>n.id==='III.4.14.5.4'));
    for(let i=1;i<=617;i++) assert(g.search('p. '+i).length,'Page '+i);
    for(const n of all.filter(n=>n.type==='tableau')) assert.equal(g.search('tableau '+n.ref)[0].id,n.id);
    for(const n of all.filter(n=>n.type==='nach'&&n.id!=='pp'&&n.id!=='cadre')) assert.equal(g.search(n.code)[0].id,n.id,n.code);
    assert.equal(g.search('existepas987654').length,0);
    for(const [from,to] of [['stocks','opinion'],['paie','tva'],['M16','M4'],['isa501','rpc17'],['T77','III.4.11.1']]){
        const route=g.path(from,to);
        assert.equal(route[0].id,from);
        assert.equal(route.at(-1).id,to);
        for(let i=1;i<route.length;i++) assert(route[i-1].links.has(route[i].id));
    }
    // Tester le rendu de chaque centre et les actions avec une façade DOM minimale.
    run(read('js/plancompta.js'));
    run(read('js/carte.js'));
    const elements={};
    for (const id of ['kmRoot','kmTrail','kmQuery','kmCanvas','kmTitle','kmBody','kmPanel','kmFind','subTabBar']){
        elements[id]={innerHTML:'',value:'',focus:noop,querySelectorAll:()=>[],after:noop};
    }
    const route=[];
    Object.assign(env,{
        location:{hash:'#carte/stocks'},
        history:{pushState:(_a,_b,h)=>route.push(h),replaceState:(_a,_b,h)=>route.push(h)},
        matchMedia:()=>({matches:false})
    });
    env.window.scrollTo=noop;
    env.document.getElementById=id=>elements[id];
    const main={};
    const view=run('Carte');
    const activate=dataset=>elements.kmRoot.onclick({target:{closest:()=>({dataset})}});
    for(const n of all){
        await view.render(main,{id:n.id});
        assert(elements.kmBody.innerHTML.includes('kmTitle'),n.id);
        for(const group of g.branches(n)){
            activate({key:group.key});
            const html=elements.kmPanel.innerHTML;
            for(const item of group.items) assert(html.includes('data-focus="'+item.id+'"'),item.id);
        }
    }
    await view.render(main,{id:'stocks'});
    activate({act:'path'});
    activate({pick:'opinion'});
    assert(elements.kmTrail.innerHTML.includes('Parcours de lecture'));
    activate({focus:'isa501'});
    assert(elements.kmBody.innerHTML.includes('ISA-CH 501'));
    activate({act:'index'});
    assert(elements.kmFind.innerHTML.includes('data-pick="M16"'));
    const destination=[];
    env.navigate=(...params)=>destination.push(params);
    assert(view.route('#carte/stocks/rapport/via/stocks/opinion/lire/T77'));
    assert.equal(destination.at(-1)[1].read,'T77');
    assert(!view.route('#cours/isa501'));
    assert(!view.route('#carte/<img>'));
    assert.equal(count('theme'),70);
    assert.equal(count('msa'),682);
    assert.equal(count('nach'),44);
    assert.equal(count('module'),16);
    console.log('OK',all.length,'nœuds,',all.reduce((a,n)=>a+n.links.size,0)/2,'liens');
}
test().catch(e=>{console.error(e);process.exitCode=1;});
