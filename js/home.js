/* ============================================================
   home.js — ZAHAA Hotels: index.html
   Theme: Cream & Olive
   Features: Data & Display, Logic, State & Memory, Interaction
   ============================================================ */
'use strict';

/* ----------------------------------------------------------------
   DATA — Pakistani cities with their famous landmarks
   ---------------------------------------------------------------- */
const TOP_DESTINATIONS = [
  {
    id: 'islamabad',
    city: 'Islamabad',
    landmark: 'Faisal Mosque',
    rating: 4.8,
    hotels: 18,
    img: 'images/islamabad.jpg',
    alt: 'Faisal Mosque Islamabad surrounded by Margalla Hills'
  },
  {
    id: 'lahore',
    city: 'Lahore',
    landmark: 'Badshahi Mosque',
    rating: 4.7,
    hotels: 24,
    img: 'images/lahore.jpg',
    alt: 'Badshahi Mosque Lahore illuminated at dusk'
  },
  {
    id: 'karachi',
    city: 'Karachi',
    landmark: 'Mazar-e-Quaid',
    rating: 4.6,
    hotels: 31,
    img: 'images/karachi.jpg',
    alt: 'Mazar-e-Quaid in Karachi'
  },
  {
    id: 'murree',
    city: 'Murree',
    landmark: 'Murree Hills',
    rating: 4.5,
    hotels: 12,
    img: 'images/murree.jpg',
    alt: 'Green pine-covered hills of Murree'
  },
  {
    id: 'hunza',
    city: 'Hunza',
    landmark: 'Attabad Lake',
    rating: 4.9,
    hotels: 8,
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Attabad_Lake,_Hunza_Pakistan.jpg?width=800',
    fallback: 'images/swat.jpg',
    alt: 'Turquoise Attabad Lake in Hunza Valley'
  },
  {
    id: 'swat',
    city: 'Swat',
    landmark: 'Swat Valley',
    rating: 4.6,
    hotels: 11,
    img: 'images/swat.jpg',
    alt: 'Lush green Swat Valley with river'
  }
];

/* ---- RENDER DESTINATION CARDS ---- */
function renderDestCards() {
  const container = document.getElementById('dest-cards-container');
  if (!container) return;

  container.innerHTML = TOP_DESTINATIONS.map(d => `
    <div class="col-6 col-md-4 col-lg-2">
      <div class="dest-card"
           onclick="goToCity('${d.id}')"
           role="link" tabindex="0"
           aria-label="Explore ${d.city} - ${d.landmark}"
           onkeydown="if(event.key==='Enter')goToCity('${d.id}')">
        <div style="overflow:hidden;border-radius:12px 12px 0 0;height:160px;">
          <img class="dest-card-img" src="${d.img}" alt="${d.alt}"
               ${d.fallback ? `onerror="this.src='${d.fallback}'"` : ''}
               style="width:100%;height:160px;object-fit:cover;transition:transform 0.4s;" />
        </div>
        <div class="dest-card-body">
          <div class="dest-city">
            <i class="bi bi-geo-alt-fill me-1" style="color:var(--olive-light)" aria-hidden="true"></i>${d.city}
          </div>
          <div class="dest-landmark">${d.landmark}</div>
          <div class="dest-rating">${renderStars(d.rating)}
            <small style="color:var(--text-muted)">(${d.rating})</small>
          </div>
          <div class="dest-hotels">${d.hotels} hotels</div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < full; i++) s += '<i class="bi bi-star-fill" aria-hidden="true"></i>';
  if (half) s += '<i class="bi bi-star-half" aria-hidden="true"></i>';
  return s;
}

function goToCity(cityId) {
  localStorage.setItem('zahaa_last_dest', cityId);
  window.location.href = `pages/destinations.html?city=${cityId}`;
}

/* ---- SEARCH with localStorage ---- */
function handleSearch() {
  const city     = document.getElementById('searchCity').value.trim();
  const checkin  = document.getElementById('searchCheckin').value;
  const checkout = document.getElementById('searchCheckout').value;
  const errEl    = document.getElementById('search-error');
  errEl.style.display = 'none';

  if (!city)     { errEl.textContent = 'Please select a city.'; errEl.style.display = 'block'; document.getElementById('searchCity').focus(); return; }
  if (!checkin)  { errEl.textContent = 'Please select a check-in date.'; errEl.style.display = 'block'; return; }
  if (!checkout) { errEl.textContent = 'Please select a check-out date.'; errEl.style.display = 'block'; return; }
  if (new Date(checkout) <= new Date(checkin)) { errEl.textContent = 'Check-out must be after check-in.'; errEl.style.display = 'block'; return; }

  localStorage.setItem('zahaa_last_search', JSON.stringify({ city, checkin, checkout }));
  window.location.href = `pages/destinations.html?city=${encodeURIComponent(city)}&checkin=${checkin}&checkout=${checkout}`;
}

/* ---- RESTORE last search ---- */
function restoreLastSearch() {
  const saved = localStorage.getItem('zahaa_last_search');
  if (!saved) return;
  try {
    const { city, checkin, checkout } = JSON.parse(saved);
    const ce = document.getElementById('searchCity');
    const ci = document.getElementById('searchCheckin');
    const co = document.getElementById('searchCheckout');
    if (ce && city)     ce.value = city;
    if (ci && checkin)  ci.value = checkin;
    if (co && checkout) co.value = checkout;
  } catch (_) {}
}

/* ---- NIGHT CALCULATOR ---- */
function calculateNights() {
  const checkin  = document.getElementById('calcCheckin').value;
  const checkout = document.getElementById('calcCheckout').value;
  const price    = parseFloat(document.getElementById('calcPrice').value);
  const resultEl = document.getElementById('calc-result');

  if (!checkin || !checkout || isNaN(price)) {
    showToast('⚠️ Please fill in all calculator fields.'); return;
  }
  const nights = Math.round((new Date(checkout) - new Date(checkin)) / 86400000);
  if (nights <= 0) { showToast('❌ Check-out must be after check-in.'); return; }
  if (price < 0)   { showToast('❌ Enter a valid price per night.'); return; }

  const total = nights * price;
  resultEl.textContent = `${nights} night${nights !== 1 ? 's' : ''} = PKR ${total.toLocaleString()}`;
  resultEl.style.display = 'block';
}

/* ---- TOAST ---- */
function showToast(message) {
  const c = document.getElementById('toast-container');
  if (!c) return;
  const t = document.createElement('div');
  t.className = 'toast-msg';
  t.setAttribute('role', 'alert');
  t.innerHTML = message;
  c.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = '0.4s'; setTimeout(() => t.remove(), 400); }, 3000);
}

/* ---- Set min dates ---- */
function setDateDefaults() {
  const today = new Date().toISOString().split('T')[0];
  ['searchCheckin','searchCheckout','calcCheckin','calcCheckout'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.min = today;
  });
}

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  renderDestCards();
  restoreLastSearch();
  setDateDefaults();
});
