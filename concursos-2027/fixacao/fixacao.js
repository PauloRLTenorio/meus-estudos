// Endereços: #  = matérias · #2 = assuntos da matéria 2 · #2.5 = itens do assunto 5
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lista=document.getElementById('lista'),voltar=document.getElementById('voltar'),h1=document.querySelector('h1'),sub=document.querySelector('header p');
const n=q=>q?q+(q>1?' itens':' item'):'nada ainda';
const card=(href,titulo,texto,cheio)=>'<a class="c '+(cheio?'fx':'')+'" href="'+esc(href)+'"'+(cheio?'':' style="opacity:.65"')+'><div><b>'+esc(titulo)+'</b><span>'+esc(texto)+'</span></div></a>';
fetch('indice.json',{cache:'no-cache'}).then(r=>r.json()).then(({materias})=>{
  const soma=m=>m.assuntos.reduce((s,a)=>s+a.itens.length,0);
  const mostrar=()=>{
    const [i,j]=location.hash.slice(1).split('.').map(x=>x===''?NaN:+x),m=materias[i],a=m&&m.assuntos[j];
    h1.textContent=a?a.nome:m?m.nome:'Fixação';
    sub.textContent=a?m.nome:m?'Escolha o assunto':'Receita Federal: matéria, assunto e o que já criamos para gravar';
    voltar.href=a?'#'+i:m?'#':'../receita.html';
    voltar.textContent='‹ '+(a?m.nome:m?'Fixação':'Receita Federal');
    // o que tem conteúdo vem primeiro
    const ordenar=(v,q)=>v.map((x,k)=>[x,k]).sort((p,s)=>(q(s[0])>0)-(q(p[0])>0));
    if(a)lista.innerHTML=a.itens.length?a.itens.map(t=>card(t.url,t.titulo,t.descricao,1)).join(''):'<p class="ob">Ainda não criamos nada para este assunto. É só pedir no chat.</p>';
    else if(m)lista.innerHTML=ordenar(m.assuntos,x=>x.itens.length).map(([x,k])=>card('#'+i+'.'+k,x.nome,n(x.itens.length),x.itens.length)).join('');
    else lista.innerHTML=ordenar(materias,soma).map(([x,k])=>card('#'+k,x.nome,x.assuntos.length+' assuntos · '+n(soma(x)),soma(x))).join('');
  };
  addEventListener('hashchange',()=>{mostrar();scrollTo(0,0)});mostrar();
}).catch(()=>{lista.textContent='Não consegui carregar agora. Tente recarregar.'});
