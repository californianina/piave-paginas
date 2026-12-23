/* Navegação do site de apresentação: liga os links dos protótipos entre as páginas. */
(()=>{
const I='institucional.html#',M={
'home':'home.html','sapatos':'catalogo.html','shop all':'catalogo.html','ver produtos':'catalogo.html','ver todos os produtos':'catalogo.html','ver tudo':'catalogo.html','descobrir':'catalogo.html','explorar':'catalogo.html','comprar':'catalogo.html','edições':'catalogo.html','new arrivals':'catalogo.html','best sellers':'catalogo.html','mules':'catalogo.html','flats':'catalogo.html','scarpin':'catalogo.html','sandálias':'catalogo.html','botas':'catalogo.html','materiais e detalhes':'catalogo.html','aplicações e bordados':'catalogo.html','cetim':'catalogo.html','couro':'catalogo.html','texturas':'catalogo.html','noite':'catalogo.html','essentials':'catalogo.html','prelude':'catalogo.html','coleção / prelude':'catalogo.html','edição prelude':'catalogo.html',
'pré-venda':'produto-pre-venda.html','sobre a piave':'sobre.html','todos os resultados':'pesquisa.html',
'trocas e devoluções':I+'trocas-e-devolucoes','rastrear pedido':I+'rastrear-pedido','perguntas frequentes':I+'perguntas-frequentes','como comprar':I+'como-comprar','fale conosco':I+'fale-conosco','contato':I+'fale-conosco','política de privacidade':I+'privacidade','termos de uso':I+'termos-de-uso'};
const inst=/institucional/.test(location.pathname);
addEventListener('click',e=>{
 const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||a.closest('.cx')||a.id==='dCartBtn')return;
 const h=a.getAttribute('href');
 if(inst&&h.length>1)return;
 let u='';
 if(a.classList.contains('lg'))u='home.html';
 else if(h==='#produto'||a.matches('.rc,.jc a')||a.closest('.jc'))u='produto.html';
 else if(/^(mule|sandália|papete|rasteira) \S/i.test(a.textContent.trim()))u='produto.html';
 else{const t=[a.textContent,...[...a.querySelectorAll('span,b')].map(x=>x.textContent)].map(x=>x.trim().toLowerCase());u=t.map(x=>M[x]).find(Boolean)||''}
 if(u){e.preventDefault();e.stopImmediatePropagation();location.href=u}
 else if(h==='#')e.preventDefault();
},true);
/* Enter na busca do cabeçalho abre a página de pesquisa */
const q=document.getElementById('dQ');if(q)q.addEventListener('keydown',e=>{if(e.key==='Enter'&&q.value.trim()){e.preventDefault();location.href='pesquisa.html'}});
})();
