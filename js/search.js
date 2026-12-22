/* Recherche rapide. Les thèmes sont disponibles dès le chargement de la page.
   Le catalogue complet n'est téléchargé qu'à l'ouverture d'un outil. */
function openFullSearch(query) {
    const q=String(query||'').trim();
    hideSearchResults();
    const input=document.getElementById('globalSearch');
    if(input){input.value='';input.blur();}
    if(typeof Univers!=='undefined')Univers.open(q);
    else {_stQuery=q;navigate('recherche');}
}
function handleSearch(value){
    const list=document.getElementById('searchResults');
    if(!list)return;
    const q=String(value||'').trim(),token=Catalogue.norm(q);
    const suggestions=token?Catalogue.make().themes.filter(t=>t.match.includes(token)).slice(0,4).map(t=>t.title):Univers.quick.slice(0,4);
    list.replaceChildren();
    function item(title,hint,action,ic){
        const button=document.createElement('button');
        button.type='button';button.className='search-result-item';button.setAttribute('role','option');
        button.innerHTML=Design.icon(ic,18)+'<span class="search-result-text"><b class="search-result-title"></b><small class="search-result-sub"></small></span>';
        button.querySelector('b').textContent=title;button.querySelector('small').textContent=hint;
        button.onclick=action;list.appendChild(button);
    }
    item(q?'Chercher « '+q+' »':'Recherche universelle','Toutes les matières · Entrée',()=>openFullSearch(q),'recherche');
    for(const title of suggestions)if(Catalogue.norm(title)!==token)item(title,'Explorer la notion',()=>openFullSearch(title),'carte');
    if(!q)item('Détecteur d’incohérences','Comparer les sources',()=>navigate('coherence'),'coherence');
    list.classList.add('visible');
}
function showSearchResults(){handleSearch(document.getElementById('globalSearch')?.value);}
function hideSearchResults(){document.getElementById('searchResults')?.classList.remove('visible');}
document.addEventListener('keydown',e=>{
    if(!e.target.closest?.('.search-box'))return;
    if(e.key==='Escape'){hideSearchResults();return;}
    if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
    e.preventDefault();
    if(!document.querySelector('#searchResults.visible'))showSearchResults();
    const rows=[document.getElementById('globalSearch'),...document.querySelectorAll('#searchResults button')];
    rows[(rows.indexOf(e.target)+(e.key==='ArrowDown'?1:rows.length-1))%rows.length]?.focus();
});
document.addEventListener('focusin',e=>{if(!e.target.closest?.('.search-box'))hideSearchResults();});
