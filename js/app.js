// Lê estudos.json e monta os cartões. Para adicionar um estudo novo, edite só o estudos.json.
// Um estudo com "pasta" aparece dentro daquela pasta (endereço #id-da-pasta).
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lista = document.getElementById('lista');
const titulo = document.querySelector('.cab h1');
const sub = document.querySelector('.cab .sub');
const voltar = document.getElementById('voltar');
const inicio = { titulo: titulo.textContent, sub: sub.textContent };

const cartao = (e, { href = e.url, extra = '', classe = '' } = {}) => `
    <a class="card estudo ${classe}" href="${esc(href)}" rel="noopener noreferrer" aria-label="Abrir ${esc(e.titulo)}">
      <div class="topo"><span class="ico" aria-hidden="true">${esc(e.icone || '📘')}</span><span class="tipo">${esc(e.rotulo || e.tipo || 'Estudo')}</span></div>
      <h2>${esc(e.titulo)}</h2>
      <p>${esc(e.descricao)}</p>
      <ul class="tags">${(e.tags || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      ${e.nota ? `<p class="nota">${esc(e.nota)}</p>` : ''}
      ${extra}
      <span class="abrir">Abrir →</span>
    </a>`;

try {
  const r = await fetch('estudos.json', { cache: 'no-cache' });
  const { estudos, pastas = [] } = await r.json();
  const dentro = (id) => estudos.filter((e) => e.pasta === id);

  const mostrar = () => {
    const pasta = pastas.find((p) => `#${p.id}` === location.hash);
    titulo.textContent = pasta ? `📂 ${pasta.titulo}` : inicio.titulo;
    sub.textContent = pasta ? 'Escolha um dos estudos desta pasta.' : inicio.sub;
    voltar.hidden = !pasta;
    document.title = pasta ? `${pasta.titulo} · Meus estudos` : 'Meus estudos';
    if (pasta) {
      lista.innerHTML = dentro(pasta.id).map((e) => cartao(e)).join('');
    } else {
      // primeiro as pastas, depois o que não está em pasta nenhuma
      lista.innerHTML = pastas.map((p) => cartao(p, {
        href: `#${p.id}`,
        classe: 'pasta',
        extra: `<ul class="itens">${dentro(p.id).map((e) => `<li>${esc(e.icone)} ${esc(e.titulo)}</li>`).join('')}</ul>`,
      })).join('') + estudos.filter((e) => !e.topo && !pastas.some((p) => p.id === e.pasta)).map((e) => cartao(e)).join('');
      // quem tem "topo" no estudos.json vem antes de tudo
      lista.innerHTML = estudos.filter((e) => e.topo).map((e) => cartao(e)).join('') + lista.innerHTML;
    }
  };
  addEventListener('hashchange', () => { mostrar(); scrollTo(0, 0); });
  mostrar();
} catch (err) {
  lista.innerHTML = '<p class="aviso">Não consegui carregar a lista agora. Tente recarregar a página.</p>';
}
