const grid = document.querySelector('#mod-grid');
const search = document.querySelector('#search');
const count = document.querySelector('#mod-count');
const empty = document.querySelector('#empty');
const toast = document.querySelector('#version-toast');
let mods = [];
let siteVersionInfo = {};
let toastTimer;

const isVersion = value => /^\d+\.\d+\.\d+\.\d+$/.test(String(value || ''));
const isGameVersion = value => /^\d+(?:\.\d+){1,3}$/.test(String(value || ''));

function showNotice(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 6000);
}

function checkCompatibility(release) {
  return release.gameVersion === siteVersionInfo.gameVersion && release.syrupVersion === siteVersionInfo.syrupVersion;
}

function applyRelease(card, release, notify) {
  const link = card.querySelector('.download');
  const status = card.querySelector('.release-status');
  if (!checkCompatibility(release)) {
    link.removeAttribute('href');
    link.setAttribute('aria-disabled', 'true');
    link.classList.add('disabled');
    status.textContent = 'Incompatible';
    status.classList.add('bad');
    if (notify) showNotice(`Versión ${release.version} incompatible. Requiere juego ${release.gameVersion} y Syrup ${release.syrupVersion}.`);
    return;
  }
  link.href = release.file;
  link.setAttribute('aria-disabled', 'false');
  link.classList.remove('disabled');
  status.textContent = `Juego ${release.gameVersion} · Syrup ${release.syrupVersion}`;
  status.classList.remove('bad');
}

function render() {
  const query = search.value.trim().toLocaleLowerCase('es');
  const visible = mods.filter(mod => `${mod.name} ${mod.description} ${mod.category} ${mod.author}`.toLocaleLowerCase('es').includes(query));
  grid.innerHTML = visible.map(mod => {
    const releases = (siteVersionInfo.mods[mod.id] || []).filter(release => isVersion(release.version) && isGameVersion(release.gameVersion) && isVersion(release.syrupVersion) && release.file);
    const selected = releases.find(release => release.version === mod.version) || releases[0];
    if (!selected) return '';
    const options = releases.map(release => `<option value="${escapeHtml(release.version)}" ${release.version === selected.version ? 'selected' : ''}>v${escapeHtml(release.version)}${checkCompatibility(release) ? '' : ' · incompatible'}</option>`).join('');
    return `
    <article class="mod-card" data-mod-id="${escapeHtml(mod.id)}">
      <div class="card-top"><img class="mod-icon" src="${escapeHtml(mod.icon)}" alt="Icono de ${escapeHtml(mod.name)}"><span class="tag">${escapeHtml(mod.category)}</span></div>
      <h3>${escapeHtml(mod.name)}</h3><p>${escapeHtml(mod.description)}</p>
      <div class="release-status"></div>
      <div class="card-bottom"><label class="version-control"><span>Versión del mod</span><select class="version-select" aria-label="Versión de ${escapeHtml(mod.name)}">${options}</select></label><a class="download" download>Descargar ↓</a></div>
    </article>`;
  }).join('');

  grid.querySelectorAll('.mod-card').forEach(card => {
    const mod = mods.find(item => item.id === card.dataset.modId);
    const releases = siteVersionInfo.mods[mod.id];
    const select = card.querySelector('.version-select');
    let active = releases.find(release => release.version === select.value);
    applyRelease(card, active, !checkCompatibility(active));
    select.addEventListener('change', () => {
      active = releases.find(release => release.version === select.value);
      applyRelease(card, active, true);
    });
  });
  count.textContent = `${visible.length} ${visible.length === 1 ? 'MOD' : 'MODS'}`;
  empty.classList.toggle('hidden', visible.length !== 0);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

search.addEventListener('input', render);
Promise.all([
  fetch('mods.json').then(response => { if (!response.ok) throw new Error('mods.json'); return response.json(); }),
  fetch('versions.json').then(response => { if (!response.ok) throw new Error('versions.json'); return response.json(); })
]).then(([catalog, versionData]) => {
  siteVersionInfo = versionData;
  if (!isGameVersion(versionData.current?.gameVersion) || !isVersion(versionData.current?.syrupVersion) || !versionData.mods) throw new Error('version format');
  mods = Array.isArray(catalog) ? catalog.filter(mod => isVersion(mod.version) && typeof mod.icon === 'string' && versionData.mods[mod.id]?.some(release => release.version === mod.version && isVersion(release.version) && isGameVersion(release.gameVersion) && isVersion(release.syrupVersion) && release.file)) : [];
  render();
}).catch(() => {
  count.textContent = 'ERROR';
  empty.textContent = 'No se pudo cargar el catálogo de versiones.';
  empty.classList.remove('hidden');
});
