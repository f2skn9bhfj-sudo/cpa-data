// node tools/test_atelier.js — données et navigation sans PDF ni réseau.
'use strict';
const assert = require('node:assert/strict');
const vm = require('node:vm'), fs = require('node:fs'), path = require('node:path');
const read = file => fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
const json = file => JSON.parse(read(file));
const store = new Map(), nodes = {}, cells = Array.from({length:50},()=>({}));
const noop = ()=>{};
for (const id of ['naBody','naRoot','natResults','natContent','nrGroup','nrFilter','nrResults','nrQuery']) {
    nodes[id]={isConnected:true,innerHTML:'',querySelectorAll:()=>cells,getBoundingClientRect:()=>({top:0})};
}
const ctx=vm.createContext({
    console,window:{addEventListener:noop,scrollTo:noop,scrollY:0},requestAnimationFrame:noop,
    document:{head:{appendChild:noop},createElement:()=>({}),getElementById:id=>nodes[id],addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null},
    fetch:async file=>({ok:true,json:async()=>json(file.split('?')[0])}),
    localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},
    setInterval:noop,clearInterval:noop,navigate:noop
});
const run=code=>vm.runInContext(code,ctx);
for (const name of ['normes','normes_cours','normes_livres','normes_reperes','normes_atelier']) run(read('js/'+name+'.js'));
const html=()=>nodes.natContent.innerHTML;
const results=()=>nodes.natResults.innerHTML;
const num=(str,match)=>(str.split(match).length-1);
const data=json('data/normes_atelier.json');
async function test() {
    const app=await run('_naLoad()'), tool=run('NAAtelier');
    await run('_nalLoad()');
    assert.equal(data.tables.length,82);
    assert.equal(data.balance.length,25);
    assert.equal(data.trees.length,6);
    assert.equal(data.pairs.length,18);
    function validateRefs(item) {
        assert(item.refs.length);
        for (const ref of item.refs) {
            const [id,par]=ref.split(':');
            assert(app.byId[id].pm[par]?.[1]>0,ref);
        }
    }
    assert(tool.route('#tableau-77'));
    assert.equal(run('NA.pending.view'),'atelier');
    assert(!tool.route('#tableau-83'));
    run("NA.view='atelier'");
    await tool.render(nodes.naBody);
    assert(html().includes('MSA p. 479'));
    run("naMsaSub('tab')");
    assert.equal(num(html(),'class="nat-item"'),82);
    for (const [i,t] of data.tables.entries()) {
        const [id,title,page,section]=app.msa.tab[i];
        assert.equal(t.id,i+1);
        assert.equal(t.id,id);
        assert(app.secBy[section]);
        assert(t.start<=page && page<=t.end && t.end<=617);
        assert.equal(t.cols.length,3);
        assert(t.tip && t.rows.length>=3 && t.rows.every(row=>row.length===3 && row.every(Boolean)));
        validateRefs(t);
        tool.openTable(id);
        assert(html().includes(run('_naEsc('+JSON.stringify(title)+')')));
        assert.equal(num(html(),'<th scope="row">'),t.rows.length);
        assert.equal(num(html(),'naOpenPdf('),t.end-t.start+1);
        for (let p=t.start;p<=t.end;p++) assert(html().includes(','+(p+37)+',0,'),id+' p. '+p);
        assert(!html().includes('undefined'));
    }
    tool.openTable(77);
    tool.toggle();
    assert.equal(num(html(),'NAAtelier.reveal('),5);
    tool.reveal(1);
    assert.equal(cells[1].textContent,'Défavorable.');
    tool.toggle();
    tool.mark('review');
    tool.go('tableaux');
    tool.filter('f','review');
    assert.equal(num(results(),'class="nat-item"'),1);
    assert(results().includes('T77'));
    tool.clear();
    for (const [query,id] of [['p. 540',79],['T77',77],['Tableau 77',77],['surendettement',53],['extrapoler',48],['p. 250',43],['p. 435',65]]) {
        tool.filter('q',query);
        assert(results().includes('>T'+id+'<'),query);
    }
    tool.clear();
    tool.go('bilan');
    assert.equal(num(html(),'class="nat-item"'),25);
    assert.equal(new Set(data.balance.map(x=>x.sec)).size,25);
    for (const x of data.balance) {
        assert(/^III\.4\.9\.[123]\.\d+$/.test(x.sec) && app.secBy[x.sec]?.[5]);
        assert(x.risk && x.assertions && x.tip && x.rows.length>=2 && x.rows.every(r=>r.length===2 && r.every(Boolean)));
        validateRefs(x);
        tool.show(x.id);
        assert(html().includes('Nm '+app.secBy[x.sec][5]));
        assert(!html().includes('undefined'));
    }
    tool.show('1.11');
    tool.openTable(71);
    tool.back();
    assert(html().includes('Fiche 1.11'));
    tool.go('decision');
    let paths=0;
    for (const tree of data.trees) {
        const visited=new Set();
        tree.tables.forEach(i=>assert(data.tables[i-1]));
        tool.start(tree.id);
        function walk(key,parents) {
            assert(!parents.includes(key),key);
            visited.add(key);
            const n=tree.nodes[key];
            assert(n,key);
            if (n.options) {
                assert(html().includes(run('_naEsc('+JSON.stringify(n.q)+')')),key);
                n.options.forEach(([,to],i)=>{
                    tool.choose(i);
                    walk(to,parents.concat(key));
                    tool.undo(parents.length);
                });
            } else {
                assert(n.result && n.reason);
                validateRefs(n);
                assert(html().includes(run('_naEsc('+JSON.stringify(n.result)+')')));
                paths++;
            }
        }
        walk('start',[]);
        assert.equal(visited.size,Object.keys(tree.nodes).length,tree.id);
    }
    tool.go('comparateur');
    for (const [i,p] of data.pairs.entries()) {
        tool.preset(String(i));
        assert(html().includes(p.title));
        assert(p.ids.length===2 && p.ids[0]!==p.ids[1] && p.focus.length===2 && p.example);
        p.tables.forEach(n=>assert(data.tables[n-1]));
    }
    let comparisons=0;
    for (const [i,a] of app.norms.entries()) {
        tool.pick(0,a.id);
        for (const b of app.norms.slice(i+1)) {
            tool.pick(1,b.id);
            assert(!html().includes('undefined'));
            assert(html().includes('PDF pp. '+a.p+'–'+a.e));
            assert(html().includes('PDF pp. '+b.p+'–'+b.e));
            comparisons++;
        }
    }
    const tasks=json('data/normes_cas_livre.json');
    const journal=()=>JSON.parse(store.get('swisscpa_na_cas_livre')||'{}');
    const manual=store.get('swisscpa_na_atelier');
    assert.equal(Object.keys(tasks).length,107);
    assert.equal(new Set(Object.values(tasks).map(t=>t.q)).size,107);
    assert(!tool.route('#poste-3.7'));
    assert(!tool.route('#poste-1.12'));
    assert(!tool.route('#poste-2.9'));
    nodes.natAlert={textContent:''};
    const direct=async hash=>{
        assert(tool.route(hash),hash);
        run("NA.view='atelier'");
        await tool.render(nodes.naBody);
    };
    const submit=(i,page='')=>{
        tool.selectAnswer(i);
        tool.guess(String(page));
        tool.answer();
    };
    // Tester les 107 liens de l’index, les trois choix et toutes les pages admissibles.
    let pageCount=0;
    for (const item of [...data.tables,...data.balance]) {
        const k=item.id, t=tasks[k], b=!!item.sec;
        const start=b?app.secBy[item.sec][3]-app.meta.msa.offset:item.start;
        const end=b?t.end:item.end;
        assert(t.q && t.topic && t.why && t.ref);
        assert(t.choices.length===3 && new Set(t.choices).size===3);
        assert(start<=end && start>0);
        if (t.ref.includes(':')) validateRefs({refs:[t.ref]});
        await direct(b?'#poste-'+k:'#tableau-'+k);
        assert(html().includes('Cas pratique'));
        assert.equal(num(html(),'naOpenPdf('),end-start+1);
        for (let page=start;page<=end;page++) {
            tool.train('one');
            assert.equal(num(html(),'name="natChoice"'),3);
            assert(!html().includes('nat-feedback-box'));
            assert(html().includes(run('_naEsc('+JSON.stringify(t.q)+')')));
            submit(0,page);
            assert(html().includes('Bonne réponse') && html().includes('Page trouvée'));
            const log=journal()[k];
            assert(log.ok && log.found);
            tool.answer();
            assert.equal(journal()[k].tries,log.tries);
            tool.next();
            assert(html().includes('Bilan de la série'));
            tool.leaveTraining();
            pageCount++;
        }
        for (const wrong of [1,2]) {
            tool.train('one');
            submit(wrong);
            assert(html().includes('Réponse à revoir') && html().includes('Page non testée'));
            assert.equal(journal()[k].ok,false);
            assert.equal(journal()[k].found,true);
            tool.leaveTraining();
        }
    }
    await direct('#poste-1.4');
    assert(html().includes('301–304'));
    tool.train('one');
    tool.answer();
    assert(nodes.natAlert.textContent.includes('Choisis une réponse'));
    submit(0,'-1');
    assert(nodes.natAlert.textContent.includes('numéro de page'));
    submit(0,338);
    assert(html().includes('Retire 37') && html().includes('Bonne réponse'));
    tool.next();
    assert(html().includes('Rechercher les pages manquées (1)'));
    assert(!html().includes('Reprendre les réponses fausses'));
    tool.retryMisses('found');
    submit(1,303);
    assert(html().includes('Réponse à revoir') && html().includes('Page trouvée'));
    tool.next();
    tool.retryMisses('ok');
    submit(0);
    tool.next();
    assert(html().includes('page non testée'));
    tool.consult(0);
    assert(html().includes('Fiche 1.4'));
    tool.resumeTraining();
    assert(html().includes('Bilan de la série'));
    tool.leaveTraining();
    // L’erreur de page survit à un essai sans livre, puis disparaît après correction.
    tool.go('tableaux');
    tool.filter('q','T79');
    tool.train('list');
    assert(html().includes('Cas 1 sur 1'));
    submit(0,528);
    tool.leaveTraining();
    tool.train('list');
    submit(0);
    tool.leaveTraining();
    assert.equal(journal()['79'].found,false);
    tool.train('pages');
    submit(0,540);
    assert.equal(journal()['79'].found,true);
    tool.leaveTraining();
    tool.clear();
    tool.train('list');
    assert(html().includes('Cas 1 sur 5'));
    tool.selectAnswer(2);
    tool.guess('123');
    tool.leaveTraining();
    assert(html().includes('Reprendre ma série'));
    tool.resumeTraining();
    assert(html().includes('value="123"') && html().includes('checked'));
    tool.leaveTraining();
    tool.go('decision');
    tool.start('opinion');
    tool.choose(0); tool.choose(0); tool.choose(0);
    assert(html().includes('Tester les 2 tableaux'));
    tool.relatedRound(77,76);
    assert(html().includes('Cas 1 sur 2'));
    tool.leaveTraining();
    assert(html().includes('Opinion défavorable'));
    await direct('#cas-livre');
    const seen=new Set();
    let accounts=0;
    for (let i=0;i<10;i++) {
        assert(html().includes('Cas '+(i+1)+' sur 10'));
        if (html().includes('· Poste du bilan')) accounts++;
        seen.add(html().match(/<h2>(.*?)<\/h2>/)[1]);
        submit(i%3);
        tool.next();
    }
    assert.equal(seen.size,10);
    assert.equal(accounts,4);
    assert(html().includes('4 / 10') && html().includes('10 cas corrigés'));
    assert.equal(manual,store.get('swisscpa_na_atelier'));
    assert.equal(Object.keys(journal()).length,107);
    assert(!store.get('swisscpa_na_cas_livre').includes('choices'));
    console.log('OK · 107 cas, '+pageCount+' pages acceptées, liens directs, scores, pauses, reprises et filtres');
    const books=app.chapters.map(s=>run("_nalMsaHtml('"+s[0]+"')")).join('');
    assert.equal(num(books,'NAAtelier.openTable('),82);
    run("NA.view='reperes'");
    await run('NARep.render(document.getElementById("naBody"))');
    run('NARep.example("Tableau 77")');
    assert(nodes.nrResults.innerHTML.includes('NAAtelier.openTable(77)'));
    console.log('OK · 82 tableaux, 25 postes, '+paths+' chemins, '+comparisons+' comparaisons, repères, filtres et autoévaluation');
}
test().catch(e=>{console.error(e);process.exitCode=1;});
