/* ============================================
   EURO LUXE MOTORS — Car Detail (Dynamic)
   يقرأ الصور مباشرة من cars-data.js
   ============================================ */

let currentIndex  = 0;
let galleryImages = [];

document.addEventListener('DOMContentLoaded', () => {

  const params = new URLSearchParams(window.location.search);
  const carId  = params.get('car');

  if (!carId || typeof CARS === 'undefined') {
    window.location.href = 'inventory.html';
    return;
  }

  const car = getCarById(carId);
  if (!car) {
    window.location.href = 'inventory.html';
    return;
  }

  /* ---- بيانات الصفحة ---- */
  document.title = car.name + ' — Euro Luxe Motors';
  document.getElementById('bc-car-name').textContent = car.name;

  const badge = document.getElementById('car-badge');
  if (badge) {
    badge.textContent = car.badge;
    badge.className   = 'car-badge ' + (car.badgeClass || '');
  }

  document.getElementById('car-brand-subtitle').textContent = car.subtitle;

  const nameParts = car.name.split(' ');
  const half = Math.ceil(nameParts.length / 2);
  document.getElementById('car-title').innerHTML =
    nameParts.slice(0, half).join(' ') + '<br><em>' + nameParts.slice(half).join(' ') + '</em>';

  document.getElementById('car-price').textContent = car.priceDisplay;

  /* ---- Quick Specs ---- */
  document.getElementById('qs-power').textContent   = car.power;
  document.getElementById('qs-accel').textContent   = car.acceleration;
  document.getElementById('qs-mileage').textContent = car.mileage;
  document.getElementById('qs-year').textContent    = car.year;

  /* ---- Specs Tables ---- */
  fillSpecsTable('specs-performance', car.specs.performance);
  fillSpecsTable('specs-details',     car.specs.details);
  fillSpecsTable('specs-options',     car.specs.options);

  /* ---- Finance ---- */
  document.getElementById('finance-price-display').textContent = car.priceDisplay;
  window._carPrice = car.price;
  calcFinance();

  /* ---- Gallery — يأخذ الصور من car.images مباشرة ---- */
  galleryImages = car.images || [];
  buildGallery();
  buildLightboxDots();
});

/* ================================================
   buildGallery
   ================================================ */
function buildGallery() {
  const mainWrap  = document.getElementById('main-img');
  const thumbsRow = document.getElementById('thumbs-row');
  if (!mainWrap || !thumbsRow || galleryImages.length === 0) return;

  /* الصورة الرئيسية — كاملة الكادر */
  mainWrap.innerHTML = `
    <img
      id="main-img-el"
      src="${galleryImages[0].src}"
      alt="${galleryImages[0].caption}"
    />
    <span class="car-badge" id="car-badge-rebuilt"></span>
    <div class="gallery-zoom-hint">🔍 Click to enlarge</div>
    <button class="gallery-arrow gallery-arrow-left"
            onclick="event.stopPropagation(); changeMain(-1)">&#8249;</button>
    <button class="gallery-arrow gallery-arrow-right"
            onclick="event.stopPropagation(); changeMain(1)">&#8250;</button>
    <div class="img-counter">
      <span id="img-current">1</span> / <span id="img-total">${galleryImages.length}</span>
    </div>
  `;
  mainWrap.style.cursor = 'zoom-in';
  mainWrap.onclick = () => openLightbox(currentIndex);

  /* Thumbnails */
  thumbsRow.innerHTML = '';
  galleryImages.forEach((img, i) => {
    const div     = document.createElement('div');
    div.className = 'thumb' + (i === 0 ? ' active' : '');
    div.onclick   = () => selectThumb(i);
    div.innerHTML = `<img src="${img.src}" alt="${img.caption}" loading="lazy" />`;
    thumbsRow.appendChild(div);
  });
}

/* ================================================
   selectThumb
   ================================================ */
function selectThumb(index) {
  currentIndex  = index;
  const mainImg = document.getElementById('main-img-el');
  const counter = document.getElementById('img-current');

  if (mainImg) {
    mainImg.style.opacity = '0';
    setTimeout(() => {
      mainImg.src           = galleryImages[index].src;
      mainImg.alt           = galleryImages[index].caption;
      mainImg.style.opacity = '1';
    }, 180);
  }

  if (counter) counter.textContent = index + 1;

  document.querySelectorAll('.thumb').forEach((t, i) => {
    t.classList.toggle('active', i === index);
    const img = t.querySelector('img');
    if (img) img.style.filter = i === index ? 'brightness(1)' : 'brightness(0.5)';
  });
}

function changeMain(dir) {
  let next = currentIndex + dir;
  if (next < 0) next = galleryImages.length - 1;
  if (next >= galleryImages.length) next = 0;
  selectThumb(next);
}

/* ================================================
   Lightbox
   ================================================ */
function buildLightboxDots() {
  const dotsWrap = document.getElementById('lightbox-dots');
  if (!dotsWrap) return;
  dotsWrap.innerHTML = '';
  galleryImages.forEach((_, i) => {
    const dot     = document.createElement('div');
    dot.className = 'lightbox-dot' + (i === 0 ? ' active' : '');
    dot.onclick   = (e) => { e.stopPropagation(); lightboxGoto(i); };
    dotsWrap.appendChild(dot);
  });
}

function openLightbox(index) {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.add('open');
  lightboxGoto(index);
  document.body.style.overflow = 'hidden';
  document.addEventListener('keydown', handleLightboxKey);
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('open');
  document.body.style.overflow = '';
  document.removeEventListener('keydown', handleLightboxKey);
}

function handleLightboxKey(e) {
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  lightboxNav(-1);
  if (e.key === 'ArrowRight') lightboxNav(1);
}

function lightboxNav(dir) {
  let next = currentIndex + dir;
  if (next < 0) next = galleryImages.length - 1;
  if (next >= galleryImages.length) next = 0;
  lightboxGoto(next);
}

function lightboxGoto(index) {
  currentIndex    = index;
  const lbImg     = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');

  if (lbImg) {
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src           = galleryImages[index].src;
      lbImg.style.opacity = '1';
    }, 150);
  }
  if (lbCaption) lbCaption.textContent = galleryImages[index].caption;

  document.querySelectorAll('.lightbox-dot')
    .forEach((d, i) => d.classList.toggle('active', i === index));

  selectThumb(index);
}

/* ================================================
   Specs Table
   ================================================ */
function fillSpecsTable(id, rows) {
  const el = document.getElementById(id);
  if (!el || !rows) return;
  el.innerHTML = rows.map(r =>
    `<div class="spec-row"><span>${r.label}</span><span>${r.value}</span></div>`
  ).join('');
}

/* ================================================
   Finance Calculator
   ================================================ */
function calcFinance() {
  const price      = window._carPrice || 100000;
  const down       = parseFloat(document.getElementById('down-payment')?.value) || 0;
  const months     = parseInt(document.getElementById('loan-term')?.value)       || 48;
  const annualRate = parseFloat(document.getElementById('interest')?.value)      || 4.9;
  const rate       = annualRate / 100 / 12;
  const principal  = Math.max(price - down, 0);

  const monthly = rate === 0
    ? principal / months
    : (principal * rate * Math.pow(1 + rate, months))
      / (Math.pow(1 + rate, months) - 1);

  const el = document.getElementById('monthly-payment');
  if (el) el.textContent = '$' + Math.round(monthly).toLocaleString('en-US');
}