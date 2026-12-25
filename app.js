const grid = document.querySelector('#mod-grid');
const search = document.querySelector('#search');
const count = document.querySelector('#mod-count');
const empty = document.querySelector('#empty');
let mods = [];

function render() {
  const query = search.value.trim().toLocaleLowerCase('es');
  const visible = mods.filter(mod => `${mod.name} ${mod.description} ${mod.category} ${mod.author}`.toLocaleLowerCase('es').includes(query));
  grid.innerHTML = visible.map(mod => `
    <article class="mod-card">
      <div class="card-top"><div class="mod-icon">${escapeHtml(mod.name.slice(0, 1).toUpperCase())}</div><span class="tag">${escapeHtml(mod.category)}</span></div>
      <h3>${escapeHtml(mod.name)}</h3><p>${escapeHtml(mod.description)}</p>
      <div class="card-bottom"><span class="mod-meta">v${escapeHtml(mod.version)} · ${escapeHtml(mod.author)}</span><a class="download" href="${escapeHtml(mod.file)}" download>Descargar ↓</a></div>
    </article>`).join('');
  count.textContent = `${visible.length} ${visible.length === 1 ? 'MOD' : 'MODS'}`;
  empty.classList.toggle('hidden', visible.length !== 0);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

search.addEventListener('input', render);
fetch('mods.json').then(response => {
  if (!response.ok) throw new Error('No se pudo leer mods.json');
  return response.json();
}).then(data => { mods = Array.isArray(data) ? data : []; render(); }).catch(() => {
  count.textContent = 'ERROR';
  empty.textContent = 'No se pudo cargar el catálogo.';
  empty.classList.remove('hidden');
});
