// Lê estudos.json e monta os cartões. Para adicionar um estudo novo, edite só o estudos.json.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lista = document.getElementById('lista');
try {
  const r = await fetch('estudos.json', { cache: 'no-cache' });
  const { estudos } = await r.json();
  lista.innerHTML = estudos.map((e) => `
    <a class="card" href="${esc(e.url)}">
      <img class="capa" src="${esc(e.capa)}" alt="" width="900" height="473">
      <div class="corpo">
        <span class="tipo">${esc(e.tipo || 'Estudo')}</span>
        <h2>${esc(e.titulo)}</h2>
        <p>${esc(e.descricao)}</p>
        <span class="abrir">Abrir →</span>
      </div>
    </a>`).join('');
} catch (err) {
  lista.innerHTML = '<p class="aviso">Não consegui carregar a lista agora. Tente recarregar a página.</p>';
}
