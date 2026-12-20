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
    navigate:noop,setInterval:noop,clearInterval:noop, requestAnimationFrame:noop, console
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
    // Chaque fiche doit déboucher sur le bon passage, même sans PDF chargé.
    const books = await evaluate('_nalLoad()'), extra = books.extra;
    const directory = evaluate('NALire'), distinct = new Set();
    assert.equal(Object.keys(extra.msa).length,276);
    assert.equal(Object.keys(extra.nach).length,44);
    const listed = a.msa.sec.filter(s => s[0] && s[1] >= 3);
    assert.equal(listed.length,659);
    for (const [sec] of listed) {
        assert(books.msa[sec]?.trim() || books.bySec[sec]?.some(b=>b.md.trim()), sec);
    }
    function checkBody(x, html) {
        assert(x.text.length > 120 && !distinct.has(x.text));
        distinct.add(x.text);
        assert(html.includes(evaluate('_naMd')(x.text)),x.text.slice(0,50));
    }
    for (const [id,x] of Object.entries(extra.nach)) {
        const html = pages.get(id);
        checkBody(x,html);
        assert(html.includes('id="nal-a-lecture"'));
        assert(html.includes('PDF p. '+a.byId[id].pm[x.par][1]));
        assert(html.includes('MSA '+x.sec+' · p. '+(a.secBy[x.sec][3]-37)));
        assert(pages.get(x.sec.split('.').slice(0,2).join('.')).includes('id="nal-a-s'+x.sec+'"'));
    }
    const previous = json('data/normes_livres.json');
    for (const [sec,x] of Object.entries(extra.msa)) {
        assert(!previous.msa[sec] && !books.bySec[sec],sec);
        const html = pages.get(sec.split('.').slice(0,2).join('.'));
        checkBody(x,html);
        if (!x.norm) continue;
        const n = a.byId[x.norm], hit = n.pm[x.par];
        assert(hit && hit[1] >= n.p && hit[1] <= n.e,sec);
        const at = rep.anchor(n,hit) ?? 'lecture';
        assert(pages.get(x.norm).includes('id="nal-a-'+at+'"'),sec);
        const ref = directory.related(sec).replace(/&#39;/g,"'");
        assert(ref.includes("naOpenPar('"+x.norm+"','"+x.par+"')"));
        assert(ref.includes("naLivresOpen('nach','"+x.norm+"',"+(typeof at === 'number'?at:"'lecture'")+")"));
    }
    for (const term of ['risque résiduel subsiste','réserve de réévaluation']) {
        rep.search(term);
        assert(results().includes('Dans les deux livres résumés'),term);
    }
    for (const id of ['nal-more-results','nal-more-query','nal-more-filter']) nodes[id] = {};
    const visible = () => nodes['nal-more-results'].innerHTML;
    evaluate("NA.view='complements'");
    assert(!directory.route('#reperes'));
    assert(directory.route('#approfondissements'));
    assert.equal(evaluate('NA.pending.view'),'complements');
    await directory.render(nodes.naBody);
    assert(stage().includes('320 fiches · 44 NA-CH · 276 MSA'));
    assert(!stage().includes('undefined') && !stage().includes('QCM'));
    for (const term of ['Stocks','Dividende','Contrôle interne','Postposition','Audit de groupe','Opinion']) {
        directory.filter(term,'');
        assert(visible().includes('<article'),term);
    }
    directory.filter('','nach');
    assert(visible().includes('44 fiches · 44 NA-CH · 0 MSA'));
    directory.filter('postposition','III.4');
    assert(visible().includes('MSA III.4.14.5.4 · p. 389'));
    directory.filter('p. 389','msa');
    assert(visible().includes('Montant de la postposition') && !visible().includes('· p. 390'));
    directory.filter('III Nm 1256','msa');
    assert(visible().includes('Montant de la postposition') && !visible().includes('Effet de la postposition'));
    directory.filter('NAS-CH 700 § 45-7','');
    assert(visible().includes('Opinion et recommandation') && !visible().includes('ISA-CH 700 §'));
    directory.filter('ISA 315','');
    assert(visible().includes('ISA-CH 315 § 34'));
    directory.filter('III.4.11.6.3','msa');
    assert(visible().includes('1 fiche · 0 NA-CH · 1 MSA'));
    directory.filter('','');
    for (let i=0; i<26; i++) directory.more();
    assert.equal((visible().match(/<article/g)||[]).length,320);
    directory.search('<svg onload=1>');
    assert(!visible().includes('<svg'));
    assert(directory.route('#approfondissements/continuit%C3%A9'));
    await directory.render(nodes.naBody);
    assert(stage().includes('value="continuité"') && stage().includes('ISA-CH 570'));
    console.log('OK · 659 rubriques du MSA, 320 compléments, liens de lecture, filtres et pages');
    console.log('OK · 48 cas, 96 liens, 67 résumés, 82 tableaux, 2 592 Nm, recherche, défi et reprise');
}
test().catch(e => { console.error(e); process.exitCode = 1; });
