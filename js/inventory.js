/* ============================================
   EURO LUXE MOTORS — Inventory JavaScript
   ============================================ */

function applyFilters() {
  const make  = document.getElementById('filter-make').value;
  const type  = document.getElementById('filter-type').value;
  const price = parseInt(document.getElementById('filter-price').value) || Infinity;

  const cards = Array.from(document.querySelectorAll('#inventory-grid .car-card'));
  let visible = 0;

  cards.forEach(card => {
    const matchMake  = !make  || card.dataset.brand === make;
    const matchType  = !type  || card.dataset.type  === type;
    const matchPrice = parseInt(card.dataset.price) <= price;

    if (matchMake && matchType && matchPrice) {
      card.style.display = '';
      visible++;
    } else {
      card.style.display = 'none';
    }
  });

  document.getElementById('count').textContent = visible;
  document.getElementById('no-results').style.display = visible === 0 ? 'block' : 'none';
}

function setView(mode) {
  const grid = document.getElementById('inventory-grid');
  document.getElementById('btn-grid').classList.toggle('active', mode === 'grid');
  document.getElementById('btn-list').classList.toggle('active', mode === 'list');
  grid.classList.toggle('list-view', mode === 'list');
}
