// node tools/test_reperes.js — vérifications sans réseau ni PDF personnels.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.resolve(__dirname, '..', name), 'utf8');
const json = name => JSON.parse(read(name));
const store = new Map(), nodes = {};
for (const name of ['naBody','nrResults','nrGroup','nrFilter','nrQuery','nrClock','naRoot']) {
    nodes[name] = { isConnected:true, innerHTML:'', value:'', getBoundingClientRect:() => ({top:0}) };
}
const noop = () => {};
const ctx = vm.createContext({
    document: { getElementById:id => nodes[id], createElement:() => ({}), head:{appendChild:noop},
        querySelector:()=>null, querySelectorAll:()=>[], addEventListener:noop },
    window:{addEventListener:noop,scrollY:0,scrollTo:noop},
    fetch:async path => ({ok:true, json:async () => json(path.split('?')[0])}),
    localStorage:{getItem:k => store.get(k), setItem:(k,v) => store.set(k,v)},
    setInterval:noop,clearInterval:noop, requestAnimationFrame:noop, console
});
const evaluate = src => vm.runInContext(src,ctx);
for (const mod of ['normes','normes_cours','normes_livres','normes_reperes']) evaluate(read('js/'+mod+'.js'));
async function test() {
    const a = await evaluate('_naLoad()');
    const rep = evaluate('NARep'), cases = json('data/normes_reperes.json');
    await rep.render(nodes.naBody);
    const results = () => nodes.nrResults.innerHTML;
    const stage = () => nodes.naBody.innerHTML;
    assert.equal(a.chapters.length,23);
    assert.equal(a.norms.length,44);
    assert.equal(new Set(cases.map(c => c.id)).size,48);
    assert.equal((results().match(/class="nr-row"/g)||[]).length,48);
    assert.equal(a.msa.tab.length,82);
    a.msa.tab.forEach(([n,t,p,s],i) => {
        assert(n === i+1 && p > 0 && p <= 617 && a.secBy[s]);
    });
    let count = 0;
    for (const [pt,list] of Object.entries(a.msa.nm)) {
        const previous = [0,0,0];
        for (const [nm,p,y] of list) {
            assert.equal(nm, ++previous[0]);
            assert(p > previous[1] || (p === previous[1] && y > previous[2]));
            previous[1] = p; previous[2] = y;
            assert(a.chapters.some(s => s[0].startsWith(pt+'.') && s[5]<=nm && s[6]>=nm));
            count++;
        }
    }
    assert.equal(count,2592);
    const pages = new Map();
    for (const n of a.norms) {
        const html = evaluate(`NAL.book='nach';NAL.cur='${n.id}';_nalNormHtml(NAL.cur)`);
        n.h.forEach((_,i) => assert(html.includes('id="nal-a-'+i+'"')));
        pages.set(n.id,html);
    }
    for (const s of a.chapters) {
        const html = evaluate(`NAL.book='msa';NAL.cur='${s[0]}';_nalMsaHtml(NAL.cur)`);
        pages.set(s[0],html);
    }
    for (const s of a.msa.sec) {
        if (s[0] && s[1] > 2) assert(pages.get(s[0].split('.').slice(0,2).join('.')).includes('id="nal-a-s'+s[0]+'"'),s[0]);
    }
    let inserts = 0;
    for (const [id,html] of pages) {
        const root = { isConnected: true, contains: n => n.owner === id };
        for (const [,anchor] of html.matchAll(/id="(nal-a-[^"]+)"/g)) {
            nodes[anchor] = { owner: id, classList:{contains:()=>false}, insertAdjacentHTML:(pos,value) => {
                inserts += (value.match(/class="nr-related"/g) || []).length;
            }};
        }
        await rep.annotate(root, a.byId[id] ? 'nach' : 'msa', id);
    }
    assert.equal(inserts,96);
    for (const c of cases) {
        const n = a.byId[c.norm], s = a.secBy[c.sec], hit = n.pm[c.par];
        assert(hit && s && s[5] && (!c.table || a.msa.tab[c.table-1]));
        rep.search(c.title);
        assert(results().includes('id="nr-'+c.id+'"'), c.id);
        const panel = nodes['nr-body-'+c.id] = {hidden:true};
        rep.toggle(c.id,{ setAttribute:noop, getBoundingClientRect:()=>({top:200}) });
        const detail = panel.innerHTML.replace(/&#39;/g,"'");
        assert(detail.includes('PDF p. '+hit[1]) && detail.includes('MSA · p. '+(s[3]-37)),c.id);
        const links = [...detail.matchAll(/NARep.open\('(\w+)','([\w.]+)',([^)]+)\)/g)];
        assert.equal(links.length,2);
        for (const [,doc,id,at] of links) {
            const anchor = at.replace(/'/g,'');
            assert(!anchor || pages.get(id).includes('id="nal-a-'+anchor+'"'),doc+id+anchor);
        }
    }
    for (const [q,result] of Object.entries({
        '505 § 12':'ISA-CH 505 § 12','NAS-CH 700 45-7':'PDF p. 918','III 1195':'MSA · p. 375',
        'IV Nm 220':'MSA · p. 588','Nm 1':'V.I · Nm 1','III.3.5.1.2':'Nm 137–140',
        'tableau 77':'MSA · p. 479','surendettement':'nr-tribunal','continuite':'nr-continuite',
        'p. 392':'MSA · p. 392','seuil planification':'nr-planification','stocks':'nr-stocks',
        'actifs de régularisation':'Dans les deux livres résumés'
    })) {
        rep.search(q);
        assert(results().includes(result), q+' → '+result);
    }
    rep.example('stocks');
    rep.star('stocks',{setAttribute:noop});
    rep.example('', 'stars');
    assert.equal((results().match(/class="nr-row"/g)||[]).length,1);
    rep.example('avis subsidiaire');
    rep.start();
    assert(stage().includes('1/1') && !stage().includes('NAS-CH 290'));
    rep.draft('<em>test</em>');
    rep.reveal();
    assert(stage().includes('NAS-CH 290 § 25') && stage().includes('&lt;em&gt;test'));
    rep.rate(false);
    assert(stage().includes('0 / 1'));
    rep.retry();
    rep.reveal();
    rep.rate(true);
    assert(stage().includes('1 / 1'));
    rep.leave();
    rep.review();
    assert(!results().includes('nr-tribunal'));
    assert.equal(JSON.parse(store.get('swisscpa_na_reperes')).tribunal.tries,2);
    assert(!store.get('swisscpa_na_reperes').includes('test'));
    rep.clear();
    rep.start();
    for (let i=1;i<=5;i++) {
        assert(stage().includes(i+'/5'));
        rep.reveal();
        rep.rate(i%2 === 1);
    }
    assert(stage().includes('3 / 5'));
    rep.leave();
    rep.review();
    assert.equal((results().match(/class="nr-row"/g)||[]).length,2);
    console.log('OK · 48 cas, 96 liens, 67 résumés, 82 tableaux, 2 592 Nm, recherche, défi et reprise');
}
test().catch(e => { console.error(e); process.exitCode = 1; });
