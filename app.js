(() => {
  'use strict';
  const PLUTO_HOME = 'https://pluto.tv/br/';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const favoritesKey = 'zupi-tv-favorites-v1';
  const historyKey = 'zupi-tv-history-v1';
  let catalog = [];
  let favorites = readStore(favoritesKey);
  let history = readStore(historyKey);

  function readStore(key) { try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } }
  function writeStore(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* armazenamento indisponível */ } }
  function escapeHTML(value='') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function posterCard(item) {
    const isFavorite = favorites.includes(item.id);
    return `<article class="poster-card" data-id="${escapeHTML(item.id)}">
      <a class="poster-link" href="${PLUTO_HOME}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${escapeHTML(item.title)} na plataforma oficial">
        <img class="poster-image" src="${escapeHTML(item.poster)}" alt="Pôster de ${escapeHTML(item.title)}" loading="lazy" referrerpolicy="no-referrer">
        <div class="poster-info"><div class="poster-title">${escapeHTML(item.title)}</div><div class="poster-meta">${escapeHTML(item.type || item.category || '')}${item.year?` · ${escapeHTML(item.year)}`:''}</div></div>
      </a>
      <button class="favorite-btn ${isFavorite?'is-favorite':''}" data-favorite="${escapeHTML(item.id)}" aria-label="${isFavorite?'Remover dos favoritos':'Adicionar aos favoritos'}" aria-pressed="${isFavorite}">${isFavorite?'♥':'♡'}</button>
      <button class="details-btn" data-details="${escapeHTML(item.id)}" aria-label="Detalhes de ${escapeHTML(item.title)}">i</button>
    </article>`;
  }
  function attachImageFallback(root=document) {
    $$('img.poster-image', root).forEach(img => img.addEventListener('error', () => {
      const card = img.closest('.poster-card');
      if (card) card.remove();
      updateEmptyRows();
    }, {once:true}));
  }
  function updateEmptyRows() { $$('.catalog-row').forEach(row => { if (!row.querySelector('.poster-card')) row.hidden = true; }); }
  function renderRows() {
    $$('.catalog-row').forEach(row => { row.hidden = false; });
    ['em-alta','filmes','series','animacao','documentarios'].forEach(group => {
      const track = $(`[data-track="${group}"]`);
      const items = catalog.filter(item => (item.groups || []).includes(group));
      track.innerHTML = items.map(posterCard).join('');
    });
    attachImageFallback();
    updateEmptyRows();
  }
  function renderFavorites() {
    const root = $('#favoriteGrid');
    const items = catalog.filter(item => favorites.includes(item.id));
    root.innerHTML = items.length ? items.map(posterCard).join('') : '<p class="muted">Toque no ícone de coração de um título para salvá-lo aqui.</p>';
    attachImageFallback(root);
  }
  function toggleFavorite(id) {
    favorites = favorites.includes(id) ? favorites.filter(value => value !== id) : [...favorites, id];
    writeStore(favoritesKey, favorites); renderRows(); renderFavorites();
    if ($('#searchInput').value.trim()) search($('#searchInput').value);
  }
  function showDetails(id) {
    const item = catalog.find(entry => entry.id === id); if (!item) return;
    history = [id, ...history.filter(value => value !== id)].slice(0,30); writeStore(historyKey, history);
    $('#detailContent').innerHTML = `<div class="detail-layout"><img src="${escapeHTML(item.poster)}" alt="Pôster de ${escapeHTML(item.title)}"><div class="detail-copy"><span class="detail-tag">${escapeHTML(item.type || 'CONTEÚDO')}</span><h2>${escapeHTML(item.title)}</h2><p>${escapeHTML(item.description || 'Consulte a plataforma oficial para verificar detalhes e disponibilidade.')}</p><p class="detail-notice">A disponibilidade pode variar por região e data. O botão abaixo abre a página inicial oficial para localizar o título.</p><div class="detail-actions"><a href="${PLUTO_HOME}" target="_blank" rel="noopener noreferrer">Abrir para assistir ↗</a><button id="detailFavorite" type="button">${favorites.includes(id)?'♥ Na minha lista':'♡ Adicionar à lista'}</button></div></div></div>`;
    $('#detailFavorite').addEventListener('click', () => { toggleFavorite(id); $('#detailFavorite').textContent = favorites.includes(id) ? '♥ Na minha lista' : '♡ Adicionar à lista'; });
    const dialog = $('#detailDialog'); if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open','');
  }
  function search(query) {
    const term = query.trim().toLocaleLowerCase('pt-BR');
    const results = $('#searchResults'); const rows = $('#catalogRows');
    if (!term) { results.hidden = true; rows.hidden = false; $('#resultCount').textContent=''; $('#emptyState').hidden=true; return; }
    const matches = catalog.filter(item => [item.title,item.type,item.category,item.description,...(item.groups||[])].join(' ').toLocaleLowerCase('pt-BR').includes(term));
    results.innerHTML = matches.map(posterCard).join(''); results.hidden = false; rows.hidden = true;
    $('#resultCount').textContent = `${matches.length} resultado(s)`; $('#emptyState').hidden = matches.length > 0;
    attachImageFallback(results);
  }
  function onCatalogClick(event) {
    const favorite = event.target.closest('[data-favorite]');
    if (favorite) { event.stopPropagation(); toggleFavorite(favorite.dataset.favorite); return; }
    const details = event.target.closest('[data-details]'); if (details) { event.preventDefault(); showDetails(details.dataset.details); }
  }
  async function init() {
    try {
      const response = await fetch('./data/catalog.json', {cache:'no-store'});
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json(); catalog = Array.isArray(data.items) ? data.items : [];
      renderRows(); renderFavorites();
    } catch (error) {
      console.error('Não foi possível carregar o catálogo:', error);
      $('#catalogRows').innerHTML = '<div class="empty-state"><h3>Catálogo indisponível</h3><p>Confira se o arquivo data/catalog.json foi publicado junto com o site.</p></div>';
    }
  }
  document.addEventListener('click', onCatalogClick);
  document.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.details-btn')) { event.preventDefault(); showDetails(event.target.dataset.details); } });
  $('#searchInput').addEventListener('input', event => search(event.target.value));
  $('#clearSearch').addEventListener('click', () => { $('#searchInput').value=''; search(''); $('#searchInput').focus(); });
  $('#closeDialog').addEventListener('click', () => $('#detailDialog').close());
  $('#detailDialog').addEventListener('click', event => { if (event.target === $('#detailDialog')) $('#detailDialog').close(); });
  $$('[data-scroll]').forEach(button => button.addEventListener('click', () => {
    const track = $(`[data-track="${button.dataset.scroll}"]`); track.scrollBy({left:Number(button.dataset.dir)*track.clientWidth*.8,behavior:'smooth'});
  }));
  init();
})();
