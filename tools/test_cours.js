// node tools/test_cours.js — test du lecteur avec les vraies données, sans PDF ni réseau.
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
for (const mod of ['normes','normes_cours','normes_livres','normes_reperes','normes_qcm']) run(read('js/'+mod+'.js'));
const count = (s,token)=>s.split(token).length-1;
const decode = s=>s.replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&');
async function test() {
    const a = await run('_naLoad()');
    const n = run('NAC'), b = el('naBody');
    const render = async hash => {
        assert(env.naCoursRoute(hash),hash);
        run("NA.view=NA.pending.view; NA.pending=null");
        await env.naCoursRender(b);
        return b.innerHTML;
    };
    assert(!env.naCoursRoute('#tableaux'));
    assert.equal(count(await render('#cours'),'class="nac-row"'),42);
    assert.equal(count(await render('#cours/nach'),'class="nac-row"'),44);
    assert.equal(n.ann,null);
    failures.add('data/audit.json');
    assert((await render('#cours/isa315')).includes('Réessayer'));
    assert(!n.ann);
    failures.clear();
    const sample = await render('#cours/isa315');
    assert(sample.includes('Définitions ISA 315 (R2019)') && sample.includes('Facteurs de risque inhérent'));
    assert(sample.includes('Les 5 composantes du SCI'));
    assert(n.ann);
    const all = [], books = run('NAL.data'), sections = new Set(), tables = new Set();
    let comparisons=0, schemes=0, notes=0, topics=0;
    for (const item of a.norms) {
        const id = 'nach-'+item.id, html = await render('#cours/'+item.id);
        all.push({id,html});
        assert(html.includes('id="nal-a-lecture"') && html.includes(books.extra.nach[item.id].title),id);
        if (n.data.nach[item.id]) continue;
        const ann=n.ann[env._nacAnnKey(item)];
        assert(ann && !html.includes('Réessayer'),id);
        assert(html.includes('Repères suisses · '+item.code));
        for (const [i,s] of ann.sections.entries()) {
            const section = env._nacAnnSection(s,i);
            assert(html.includes(section),id+' '+i);
            assert(section.split('</h3>')[1].replace(/<[^>]+>/g,'').trim().length>10,id+' '+i);
            topics++;
            if (s.compare) {
                assert(section.includes('class="nac-compare"'));
                for (const row of s.compare.rows) for (const cell of row) assert(section.includes(env._nacIn(cell)));
                comparisons++;
            }
            if (s.schema) {
                assert(section.includes(env._nacSchema(s.schema)));
                schemes++;
            }
            if (s.mnemo) assert(section.includes(env._nacMemo(s.mnemo)));
            assert(!section.includes('naOpenPar('),'renvoi automatique ISA vers NA-CH '+id);
            notes+=count(section,'<aside ');
        }
    }
    assert.equal(topics,557);
    assert.equal(comparisons,131);
    assert.equal(schemes,126);
    assert.equal(notes,569);
    assert.equal(env._naParLoc(a.byId.nas890,'III–VII')[0],1060);
    const fraud=all.find(r=>r.id==='nach-isa240').html;
    assert(fraud.includes('§ 27 · PDF p. 273') && fraud.includes('le § 26'));
    for (const l of n.data.msa) {
        const html=env._nacCourseHtml(l.id);
        all.push({id:l.id,html});
        for (const [,key] of html.matchAll(/id="nac-sec-([^"]+)"/g)) {
            assert(!sections.has(key),key);
            sections.add(key);
            assert.equal(env._nacMsaLesson(n.data,key),l);
            const x = books.extra.msa[key];
            if (x) assert(html.includes(env._naMd(x.text)),key);
        }
        for (const [,num] of html.matchAll(/onclick="_nacOpenTable\((\d+)\)"/g)) {
            const ref=a.msa.tab[+num-1];
            assert.equal(env._nacMsaLesson(n.data,ref[3]),l);
            assert(!tables.has(num),num);
            tables.add(num);
        }
    }
    assert.equal(all.length,86);
    assert.equal(sections.size,659);
    assert.equal(tables.size,82);
    for (const [i,,,sec] of a.msa.tab) {
        assert.equal(env._nacMsaLocations('tableau '+i)[0][0],sec);
    }
    for (let p=1;p<=617;p++) {
        const result=env._nacMsaLocations('p. '+p);
        assert(result.length>0 && result.every(s=>env._nacMsaLesson(n.data,s[0])),p);
    }
    assert.equal(env._nacMsaLocations('p. 619').length,0);
    for (const [part,list] of Object.entries(a.msa.nm)) {
        for (const [nm] of list) {
            const [s] = env._nacMsaLocations(part+' Nm '+nm);
            assert(s && s[5]<=nm && s[6]>=nm && env._nacMsaLesson(n.data,s[0]),part+' '+nm);
        }
    }
    for (const {id,html} of all) {
        assert(!/undefined|\[object Object\]|\[\[(nach|msa):/.test(html),id);
        assert(html.includes('naCoursToggleRead(') && html.includes('naCoursPdf(') && html.includes('naLivresOpen('),id);
        for (const [,target] of html.matchAll(/getElementById\('(nacB\d+)'\)/g)) assert(html.includes('id="'+target+'"'),target);
        for (const [,table] of html.matchAll(/<table[^>]*>([\s\S]*?)<\/table>/g)) {
            const sizes = [...table.matchAll(/<tr>(.*?)<\/tr>/gs)].map(r=>(r[1].match(/<t[hd][ >]/g)||[]).length);
            assert.equal(new Set(sizes).size,1,id+' '+sizes.join(','));
        }
        for (const [,act] of html.matchAll(/onclick="([^"]+)"/g)) {
            const src=decode(act);
            new vm.Script('(function(){'+src+'})');
            let m;
            if ((m=/^naOpenSec\('([^']+)'/.exec(src))) assert(a.secBy[m[1]],src);
            if ((m=/^naOpenPar\('([^']+)','([^']+)'/.exec(src))) {
                const norm=a.byId[m[1]], par=m[2].split('–')[0].split('(')[0];
                assert(norm.pm[par] || (norm.id==='nas890' && par==='III'),src);
            }
        }
    }
    const qs = json('data/qcm_catalog.json').questions.filter(x=>x.id.startsWith('na_'));
    assert.equal(qs.length,629);
    for (const q of qs) {
        const [key,ref]=q.na;
        if (key!=='msa') {
            assert(a.byId[key] && (!ref || a.byId[key].pm[ref.split('–')[0].split('(')[0]]),q.id);
            continue;
        }
        const lesson = env._nacMsaLesson(n.data,ref);
        assert(lesson && a.secBy[ref],q.id);
        const longest = Math.max(...n.data.msa.flatMap(l=>l.secs).filter(k=>k===ref || ref.startsWith(k+'.')).map(k=>k.length));
        if (Number.isFinite(longest)) assert(lesson.secs.some(k=>k.length===longest && (k===ref || ref.startsWith(k+'.'))),ref);
    }
    for (const [key,id] of Object.entries({'IV.6.4':'msa-IV.6','IV.3.3.2':'msa-IV.3','III.7.7':'msa-III.7-b',
        'III.4.14.5.4':'msa-III.4.14-b','III.4.9.2':'msa-III.4.9-b','III.5.5.6':'msa-III.5.5'})) {
        const html=await render('#cours/'+key);
        assert.equal(n.cur,id);
        assert(html.includes('nac-sec-'+key+'" class="nac-pass selected"'),key);
    }
    const search=q=>{env.naCoursSearch(q);return el('nacMatches').innerHTML;};
    for (const [q,out] of [['ISA 315','ISA-CH 315'],['postposition','NAS-CH 290'],['III Nm 1256','III.4.14.5.4'],['p. 389','III.4.14.5.4'],
        ['III.4.14.5.4','p. 389'],['contrôle interne','NAS-CH 890']]) assert(search(q).includes(out),q);
    assert(!search('<script>').includes('<script>'));
    await render('#cours/isa315');
    run('_naToast=()=>{}');
    env.naCoursToggleRead(n.cur);
    assert(env._nacHomeHtml().includes('1/44 cours lus'));
    assert(env._nacHomeHtml().includes('Reprendre'));
    env.naCoursRemember();
    run("NA.view='livres'");
    assert(env._nalNormHtml('isa315').includes('naCoursBack()'));
    env.naCoursBack();
    await env.naCoursRender(b);
    assert(n.cur==='nach-isa315' && n.tab==='nach' && b.innerHTML.includes('✓ Lu'));
    env.naCoursToggleRead(n.cur);
    assert(env._nacHomeHtml().includes('0/44 cours lus'));
    console.log('OK · 86 cours, 557 sections ISA/ISQM, 131 comparatifs, 126 schémas de section, 569 encadrés');
    console.log('OK · 659 rubriques MSA, 82 tableaux, 629 renvois de QCM, recherche, reprise et récupération réseau');
}
test().catch(e=>{console.error(e);process.exitCode=1;});
