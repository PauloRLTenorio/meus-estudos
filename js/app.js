// Lê estudos.json e monta os cartões. Para adicionar um estudo novo, edite só o estudos.json.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lista = document.getElementById('lista');
try {
  const r = await fetch('estudos.json', { cache: 'no-cache' });
  const { estudos } = await r.json();
  lista.innerHTML = estudos.map((e) => `
    <a class="card estudo" href="${esc(e.url)}" rel="noopener noreferrer" aria-label="Abrir ${esc(e.titulo)}">
      <div class="topo"><span class="ico" aria-hidden="true">${esc(e.icone || '📘')}</span><span class="tipo">${esc(e.tipo || 'Estudo')}</span></div>
      <h2>${esc(e.titulo)}</h2>
      <p>${esc(e.descricao)}</p>
      <ul class="tags">${(e.tags || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      ${e.nota ? `<p class="nota">${esc(e.nota)}</p>` : ''}
      <span class="abrir">Abrir →</span>
    </a>`).join('');
} catch (err) {
  lista.innerHTML = '<p class="aviso">Não consegui carregar a lista agora. Tente recarregar a página.</p>';
}
