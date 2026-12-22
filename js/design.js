/* Composants partagés du bureau de révision. */
const Design=(()=>{
    const paths={
        down:'m6 9 6 6 6-6',
        table:'M3 4h18v16H3ZM3 10h18M3 15h18M11 10v10',
        bookmark:'M6 4h12v17l-6-4-6 4Z',
        settings:'M3 7h3m4 0h11M3 17h10m4 0h4M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm7 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
        accueil:'M3 10 12 3l9 7v10h-6v-7H9v7H3Z',
        cours:'M3 4h5q4 0 4 3 0-3 4-3h5v15h-5q-4 0-4 2-1-2-4-2H3ZM12 7v14',
        entrainement:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m0 0h-5m5 0v5',
        ressources:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
        recherche:'M17.5 10A7.5 7.5 0 1 1 2.5 10a7.5 7.5 0 1 1 15 0ZM16 16l5 5',
        coherence:'M12 2 3.8 5v6q0 6 8.2 11 8.2-5 8.2-11V5ZM8.5 11.5l2.4 2.5 5-5',
        pdf:'M5 3h9l5 5v13H5ZM14 3v6h5M9 13h6M9 17h4',
        theme:'M21 14A9 9 0 0 1 10 3a9.1 9.1 0 1 0 11 11Z',
        sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2M2 12h2m16 0h2M12 20v2M4 4l1.5 1.5M18.5 18.5 20 20M4 20l1.5-1.5M18.5 5.5 20 4',
        carte:'M7 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm14 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm-7 11a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM7 7h9M6 9l4 7m7-7-4 7',
        modules:'M12 3 2 8l10 5 10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
        normes:'M4 4h16v17H4zM8 4v17M12 4v8l2.5-2L17 12V4',
        audit:'M20 12V4H4v16h8M8 8h6M8 12h2m9 4a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm-1 2 3 3',
        conso:'M3 3v18h18M7 16v-4m5 4V6m5 10V9',
        fusion:'M5 21v-4c0-4 7-4 7-8V3m7 18v-4c0-4-7-4-7-8M8 7l4-4 4 4',
        social:'M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm10 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM2 20v-2a5 5 0 0 1 10 0v2m0 0v-2a5 5 0 0 1 10 0v2',
        hec:'M2 9 12 4l10 5-10 5ZM6 11v7l6 3 6-3v-7m4-2v7',
        english:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM3 12h18M12 3q-8 9 0 18 8-9 0-18Z',
        podcasts:'M3 15v-3a9 9 0 1 1 18 0v3M3 14h4v7H5q-2 0-2-2Zm18 0h-4v7h2q2 0 2-2Z',
        trainer:'M14 2 4 14h7l-1 8 10-12h-8Z',
        qcm:'M9 6h11M9 12h11M9 18h11M3 6l1 1 2-2m-3 7 1 1 2-2m-3 7 1 1 2-2',
        carnet:'M6 3h13v18H6ZM3 7h5m-5 5h5m-5 5h5m5-10v5m0 4v.2',
        fcdb:'M3 7h14v13H3zM7 3h14v13M7 11h6m-6 4h3',
        oral:'M15 6a3 3 0 1 0-6 0v6a3 3 0 1 0 6 0Zm4 5a7 7 0 1 1-14 0m7 7v3m-4 0h8',
        progress:'M3 18l6-7 4 3 8-9m-6 0h6v6',
        compare:'M3 5h18v14H3ZM12 5v14M6 9h3m6 0h3M6 13h3m6 0h3',
        plancompta:'M4 3h16v18H4ZM4 9h16M10 9v12m4-8h2m-2 4h2',
        check:'M4 12l5 5L20 6',arrow:'M4 12h16m-7-7 7 7-7 7',out:'M6 18 18 6M7 6h11v11',back:'M20 12H4m7 7-7-7 7-7',
        download:'M12 3v11m-4-4 4 4 4-4M4 16v5h16v-5',
        refresh:'M20 8a9 9 0 1 0 .5 7M20 3v6h-6',
        timer:'M20 13a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM9 2h6M12 5V2m0 7v5l3 1',
        memo:'M3 4h18v13H9l-6 4ZM7 9h10M7 13h6'
    };
    const alias={practice:'entrainement',references:'cours',fs:'pdf'};
    const icon=(k,w=18)=>`<svg class="scIcon" width="${w}" height="${w}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[alias[k]||k]||paths.cours}"/></svg>`;
    const alps=()=>`<svg class="scAlps" viewBox="0 0 720 324" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <defs><linearGradient id="scSky" x2="1" y2=".7"><stop stop-color="#153e3d"/><stop offset="1" stop-color="#427569"/></linearGradient>
        <linearGradient id="scFade"><stop stop-color="#153e3d"/><stop offset="1" stop-color="#153e3d" stop-opacity="0"/></linearGradient>
        <pattern id="scLines" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M1 0V4" stroke="#cde6cd" stroke-width=".65"/></pattern></defs>
        <path fill="url(#scSky)" d="M0 0H720V324H0z"/>
        <g fill="none" stroke="#d3e4c6" opacity=".17">
        ${Array.from({length:11},(_,i)=>`<circle cx="524" cy="124" r="${74+i*17}"/>`).join('')}
        </g>
        <circle cx="524" cy="124" r="59" fill="#ffb078"/>
        <path fill="#82aa93" d="M0 243 128 158 181 192 267 121 364 198 447 168 538 201 633 110 657 135 720 74V324H0Z"/>
        <path fill="#d6e5c9" d="m599 144 34-34 24 25 63-61v31l-20 15 6-17-42 53-33-31 11 25-13-11-21 13 12-19Z"/>
        <path fill="#589082" d="M80 324 241 221 277 216 307 172 344 149 378 89 405 69 424 36 445 54 466 113 486 125 502 164 521 183 549 187 586 235 720 283V324Z"/>
        <path fill="#32665b" d="m424 36 21 18 21 59 20 12 16 39 19 19 28 4 37 48 134 48v41H372l68-145-10-28 11-37-19-54Z"/>
        <path fill="#f0efd9" d="m275 220 32-48 37-23 34-60 27-20 19-33 21 18 21 59 20 12 16 39-28-30-15-1-8-20-8-8-7-26-11-22-6 37-21 15 8-20-22 16-14 32-30 24-16 24-23 6Z"/>
        <path fill="#c2dcc5" d="m421 70-11 62-23 25-9 31-61 57 25-43 33-40 4-20 25-27Zm24 19 10 50 30 36-11-31 33 36-21-40-17-2Z"/>
        <path fill="url(#scLines)" d="m392 159-17 51-65 70-70 8 109-84zm49-38 31 70 51 54-67-38-25-24z"/>
        <path fill="#245549" d="M0 290 174 180 258 194 348 245 436 220 512 261 579 205 655 177 720 122V324H0Z"/>
        <path fill="#173e38" d="M0 324 210 227 289 246 372 279 470 265 599 234 720 192V324Z"/>
        <path fill="#102e2d" d="M354 324 521 297 655 258 720 228V324Z"/>
        <path fill="url(#scFade)" d="M0 0H345V324H0Z"/>
    </svg>`;
    function hero(){
        const jump=(id,title,sub)=>`<button type="button" class="scJump" onclick="navigate('${id}')"><span class="scBadge">${icon(id,23)}</span><span><b>${title}</b><small>${sub}</small></span>${icon('out')}</button>`;
        return `<section class="scCover">
            ${alps()}<div class="scCopy">
            <div class="scKicker">Diplôme fédéral d’expert-comptable</div>
            <h1>Que veux-tu réviser ?</h1>
            <form role="search" onsubmit="event.preventDefault();openFullSearch(this.elements.term.value)">
                ${icon('recherche',22)}<input name="term" aria-label="Rechercher dans toutes les matières" autocomplete="off" maxlength="180" placeholder="Une notion, une norme, un compte…"><button type="submit" aria-label="Chercher">${icon('arrow',22)}</button>
            </form>
            <div class="scTry">${['Goodwill','Stocks','ISA-CH 600','TVA'].map(t=>`<button type="button" onclick="openFullSearch('${t}')">${t}</button>`).join('')}</div></div>
        </section>
        <div class="scJumps">${jump('carte','Carte des connaissances','Relier les 16 modules')}${jump('normes','NA-CH et MSA','Retrouver une page du livre')}${jump('coherence','Détecteur d’incohérences','Comparer les sources')}</div>`;
    }
    const theme=()=>document.body.classList.contains('light-mode')?'theme':'sun';
    function sync(frame){
        try{
            const url=new URL(frame.src,location.href);
            if(url.origin!==location.origin||! /\/(?:conso|audit|fusion|social|hec|english|podcasts|oral|references|fs)\/(?:index\.html)?$/.test(url.pathname))return;
            const d=frame.contentDocument;
            if(!d?.head||d.URL==='about:blank')return;
            d.documentElement.dataset.scSpace=url.pathname.split('/').at(-2);
            const root=d.documentElement;
            root.classList.add('scChanging');
            const reveal=()=>requestAnimationFrame(()=>{
                frame.classList.remove('scWaiting');
                requestAnimationFrame(()=>root.classList.remove('scChanging'));
            });
            if(!d.getElementById('scFrameCss')){
                const link=d.createElement('link');
                link.id='scFrameCss';link.rel='stylesheet';
                link.href=new URL('css/espaces.css?v='+NA_VER,document.baseURI).href;
                link.onload=link.onerror=reveal;
                d.head.appendChild(link);
                d.addEventListener('keydown',e=>{
                    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();focusSearch();}
                });
            }else if(d.getElementById('scFrameCss').sheet)reveal();
            root.classList.toggle('scDark',theme()==='sun');
        }catch(_){}
    }
    function focusSearch(){
        const s=document.getElementById('globalSearch');
        if(!s)return;
        if(!s.offsetWidth)toggleNavMenu();
        s.focus();s.select();
    }
    function initLayout(){
        const el=id=>document.getElementById(id);
        const nav=el('tabBar'),pages=el('pageNav'),list=el('subTabBar');
        const prev=el('scPrev'),next=el('scNext'),tools=el('scTools');
        const level=document.documentElement;
        for(const [item,name] of [[prev,'back'],[next,'arrow'],[tools.querySelector('summary'),'settings'],[el('mindDumpBtn'),'memo'],[el('pomoBtn'),'timer']]){
            item.insertAdjacentHTML('afterbegin',icon(name));
        }
        // Le menu doit aussi pouvoir se refermer en cliquant dans une matière intégrée.
        function dismiss(e){if(!tools.contains(e.target))tools.open=false;}
        document.addEventListener('pointerdown',dismiss);
        document.addEventListener('focusin',dismiss);
        window.addEventListener('blur',()=>{if(document.activeElement?.tagName==='IFRAME')closeNavMenu();});
        tools.addEventListener('keydown',e=>{
            if(e.key==='Escape'){tools.open=false;tools.querySelector('summary').focus();}
        });
        const select=el('scCurrentPage');
        const compact=()=>select.offsetWidth>0;
        function arrows(){
            const small=compact(),index=select.selectedIndex;
            prev.disabled=small ? index<=0 : list.scrollLeft<=1;
            next.disabled=small ? index>=select.length-1 : list.scrollWidth-list.clientWidth-list.scrollLeft<=1;
            prev.setAttribute('aria-label',small?'Page précédente':'Afficher les pages précédentes');
            next.setAttribute('aria-label',small?'Page suivante':'Afficher les pages suivantes');
        }
        function size(){
            // Mesurer avec l'espace rendu par les deux flèches. Leur apparition
            // ne doit pas entretenir artificiellement le débordement.
            const available=list.clientWidth+prev.offsetWidth+next.offsetWidth;
            const overflow=compact()||(list.offsetHeight>0&&list.scrollWidth>available+1);
            if(prev.hidden===overflow)prev.hidden=next.hidden=!overflow;
            const h=nav.offsetHeight;
            level.style.setProperty('--tabbar-h',h+'px');
            level.style.setProperty('--sc-nav-height',h+pages.offsetHeight+'px');
            arrows();
        }
        function center(){
            size();
            const current=list.querySelector('.active');if(!current||compact())return;
            const rect=current.getBoundingClientRect(),box=list.getBoundingClientRect();
            if(rect.left<box.left||rect.right>box.right)
                list.scrollLeft+=rect.left-box.left+(rect.width-box.width)/2;
            arrows();
        }
        function move(step){
            if(compact()){
                const option=select.options[select.selectedIndex+step];
                if(option)navigate(option.value);
                return;
            }
            list.scrollBy({left:step*Math.max(120,list.clientWidth*.8),behavior:'smooth'});
        }
        prev.onclick=()=>move(-1);
        next.onclick=()=>move(1);
        list.addEventListener('scroll',arrows,{passive:true});
        const updates=new MutationObserver(center);
        updates.observe(pages,{childList:true});
        updates.observe(list,{childList:true});
        if(typeof ResizeObserver!=='undefined'){
            const ro=new ResizeObserver(center);
            for(const box of [nav,pages])ro.observe(box);
        }
        window.addEventListener('resize',center);
        document.fonts?.ready.then(center);
        center();
        return center;
    }
    let size=()=>{};

    function init(){
        size=initLayout();
        const bar=document.getElementById('tabBar');
        bar.querySelectorAll('[data-group]').forEach(b=>b.querySelector('span').innerHTML=icon(b.dataset.group,17));
        const input=document.getElementById('globalSearch');
        input.insertAdjacentHTML('beforebegin',icon('recherche',17));
        input.insertAdjacentHTML('afterend','<kbd>⌘ K</kbd>');
        input.nextElementSibling.textContent=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K';
        const ids=['pdfExportBtn','themeToggle'];
        ids.forEach((id,i)=>document.getElementById(id).innerHTML=icon(i?theme():'pdf',19));
        const seen=new WeakSet();
        const frames=()=>document.querySelectorAll('#mainContent iframe,#podcastHost iframe').forEach(f=>{
            if(seen.has(f))return;
            seen.add(f);
            if(f.id.endsWith('Frame')){
                // Ne pas afficher la palette claire avant l'arrivée des styles du cours.
                f.classList.add('scWaiting');
                setTimeout(()=>f.classList.remove('scWaiting'),3200);
            }
            f.addEventListener('load',()=>sync(f));sync(f);
        });
        const obs=new MutationObserver(rows=>{if(rows.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('iframe')||n.querySelector('iframe')))))frames();});
        for(const id of ['mainContent','podcastHost'])obs.observe(document.getElementById(id),{childList:true,subtree:true});
        frames();
        function applyTheme(){
            const dark=theme()==='sun';
            document.documentElement.style.colorScheme=dark?'dark':'light';
            document.querySelector('meta[name=theme-color]').content=dark?'#192a29':'#ffffff';
            document.querySelectorAll('#mainContent iframe,#podcastHost iframe').forEach(sync);
        }
        applyTheme();
        new MutationObserver(applyTheme).observe(document.body,{attributes:true,attributeFilter:['class']});
    }
    document.addEventListener('DOMContentLoaded',init);
    return {icon,hero,focusSearch,theme,size:()=>size()};
})();
