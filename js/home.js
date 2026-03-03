/* ============================================
   EURO LUXE MOTORS — Home Page JavaScript
   ============================================ */

function filterCars(brand, btn) {
  // Update active tab
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  // Show/hide cards
  document.querySelectorAll('.car-card').forEach(card => {
    if (brand === 'all' || card.dataset.brand === brand) {
      card.style.display = 'block';
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 50);
    } else {
      card.style.display = 'none';
    }
  });
}
