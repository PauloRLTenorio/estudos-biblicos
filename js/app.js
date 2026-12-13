// Lê estudos.json e monta a página: primeiro os grupos (Livros, Para os pequeninos, Estudos bíblicos);
// ao tocar num grupo (endereço #id), aparecem os itens dele. Para incluir algo novo, edite só o estudos.json.
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lista = document.getElementById('lista');
const titulo = document.getElementById('titulo');
const sub = document.getElementById('sub');
const voltar = document.getElementById('voltar');
const TITULO = titulo.textContent, SUB = sub.textContent;
let grupos = [];

const cartaoItem = (e) => `
    <a class="card" href="${esc(e.url)}">
      <img class="capa" src="${esc(e.capa)}" alt="" width="900" height="473">
      <div class="corpo">
        <span class="tipo">${esc(e.tipo || 'Estudo')}</span>
        <h2>${esc(e.titulo)}</h2>
        <p>${esc(e.descricao)}</p>
        <span class="abrir">Abrir →</span>
      </div>
    </a>`;

const cartaoGrupo = (g) => {
  const capas = g.itens.slice(0, 3).map((e) => `<img src="${esc(e.capa)}" alt="" width="900" height="473">`).join('');
  const n = g.itens.length;
  return `
    <a class="card grupo" href="#${esc(g.id)}">
      <div class="mosaico m${Math.min(n, 3)}">${capas}</div>
      <div class="corpo">
        <span class="tipo">${n} ${n === 1 ? 'item' : 'itens'}</span>
        <h2>${esc(g.titulo)}</h2>
        <p>${esc(g.descricao)}</p>
        <span class="abrir">${n === 1 ? 'Ver' : `Ver os ${n}`} →</span>
      </div>
    </a>`;
};

function mostrar() {
  const g = grupos.find((x) => x.id === decodeURIComponent(location.hash.slice(1)));
  if (g) {
    titulo.textContent = g.titulo; sub.textContent = g.descricao; voltar.hidden = false;
    lista.innerHTML = g.itens.map(cartaoItem).join('');
    document.title = `${g.titulo} · Estudos bíblicos`;
  } else {
    titulo.textContent = TITULO; sub.textContent = SUB; voltar.hidden = true;
    lista.innerHTML = grupos.map(cartaoGrupo).join('');
    document.title = TITULO;
  }
  scrollTo(0, 0);
}

try {
  const r = await fetch('estudos.json', { cache: 'no-cache' });
  ({ grupos } = await r.json());
  addEventListener('hashchange', mostrar);
  mostrar();
} catch (err) {
  lista.innerHTML = '<p class="aviso">Não consegui carregar a lista agora. Tente recarregar a página.</p>';
}
