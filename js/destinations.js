/* ============================================================
   destinations.js — ZAHAA Hotels: destinations.html
   Theme: Cream & Olive
   Pakistani destinations with famous landmark photos & highlights
   ============================================================ */
'use strict';

const DESTINATIONS = [
  {
    id: 'islamabad',
    city: 'Islamabad',
    category: 'plains',
    rating: 4.8,
    reviewCount: 1241,
    hotels: 18,
    desc: 'The modern capital set against the Margalla Hills — world-class hotels, serene green parks, and the iconic Faisal Mosque.',
    img: '../images/islamabad.jpg',
    alt: 'Faisal Mosque Islamabad with Margalla Hills backdrop',
    highlights: ['Faisal Mosque', 'Daman-e-Koh', 'Pakistan Monument']
  },
  {
    id: 'lahore',
    city: 'Lahore',
    category: 'heritage',
    rating: 4.7,
    reviewCount: 2108,
    hotels: 24,
    desc: 'The cultural heart of Pakistan — rich Mughal heritage, vibrant food streets, Minar-e-Pakistan, and the magnificent Badshahi Mosque.',
    img: '../images/lahore.jpg',
    alt: 'Badshahi Mosque Lahore illuminated at dusk',
    highlights: ['Badshahi Mosque', 'Lahore Fort', 'Minar-e-Pakistan']
  },
  {
    id: 'karachi',
    city: 'Karachi',
    category: 'coastal',
    rating: 4.6,
    reviewCount: 1876,
    hotels: 31,
    desc: 'Pakistan\'s vibrant port city — cosmopolitan, coastal, and home to the iconic Mazar-e-Quaid, Clifton Beach, and Mohatta Palace.',
    img: '../images/karachi.jpg',
    alt: 'Mazar-e-Quaid in Karachi',
    highlights: ['Mazar-e-Quaid', 'Clifton Beach', 'Mohatta Palace']
  },
  {
    id: 'murree',
    city: 'Murree',
    category: 'mountains',
    rating: 4.5,
    reviewCount: 934,
    hotels: 12,
    desc: 'A cool hill-station just an hour from Islamabad — cosy pine-covered retreats, Mall Road, and scenic winter escapes.',
    img: '../images/murree.jpg',
    alt: 'Green pine hills of Murree Pakistan',
    highlights: ['Mall Road', 'Pindi Point', 'Kashmir Point']
  },
  {
    id: 'peshawar',
    city: 'Peshawar',
    category: 'heritage',
    rating: 4.4,
    reviewCount: 611,
    hotels: 9,
    desc: 'One of South Asia\'s oldest living cities — gateway to the Khyber Pass with Bab-e-Khyber, Bala Hisar Fort, and Qissa Khawani Bazaar.',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Baab-E-Khyber_2.jpg?width=800',
    fallback: '../images/lahore.jpg',
    alt: 'Bab-e-Khyber historic monument in Peshawar',
    highlights: ['Bab-e-Khyber', 'Bala Hisar Fort', 'Qissa Khawani Bazaar']
  },
  {
    id: 'quetta',
    city: 'Quetta',
    category: 'mountains',
    rating: 4.3,
    reviewCount: 487,
    hotels: 7,
    desc: 'The "Fruit Garden of Pakistan" — surrounded by rugged mountains and home to the serene turquoise waters of Hanna Lake and Ziarat.',
    img: '../images/quetta.jpg',
    alt: 'Hanna Lake Quetta with mountain surroundings',
    highlights: ['Hanna Lake', 'Ziarat', 'Urak Valley']
  },
  {
    id: 'hunza',
    city: 'Hunza',
    category: 'mountains',
    rating: 4.9,
    reviewCount: 729,
    hotels: 8,
    desc: 'Pakistan\'s most scenic valley — towering Karakoram peaks, turquoise Attabad Lake, apricot blossoms, and ancient Baltit Fort.',
    img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Attabad_Lake,_Hunza_Pakistan.jpg?width=800',
    fallback: '../images/swat.jpg',
    alt: 'Turquoise Attabad Lake with mountains in Hunza',
    highlights: ['Attabad Lake', 'Baltit Fort', 'Rakaposhi View']
  },
  {
    id: 'swat',
    city: 'Swat',
    category: 'mountains',
    rating: 4.6,
    reviewCount: 812,
    hotels: 11,
    desc: 'The "Switzerland of Pakistan" — lush green valleys, roaring rivers, and scenic meadows in Kalam and Malam Jabba.',
    img: '../images/swat.jpg',
    alt: 'Lush Swat Valley with crystal river and green hills',
    highlights: ['Kalam Valley', 'Malam Jabba', 'Fizagat Park']
  }
];

/* ---- RENDER GRID ---- */
function renderDestGrid(filter) {
  const grid      = document.getElementById('dest-grid');
  const noResults = document.getElementById('no-results-msg');
  if (!grid) return;

  const list = filter === 'all' ? DESTINATIONS : DESTINATIONS.filter(d => d.category === filter);

  if (list.length === 0) {
    grid.innerHTML = '';
    if (noResults) noResults.style.display = 'block';
    return;
  }
  if (noResults) noResults.style.display = 'none';

  grid.innerHTML = list.map(d => `
    <div class="col-sm-6 col-lg-4" data-category="${d.category}">
      <div class="dest-grid-card h-100">
        <img class="dest-grid-img" src="${d.img}"
             alt="${d.alt}"
             ${d.fallback ? `onerror="this.src='${d.fallback}'"` : ''} />
        <div class="dest-grid-body">
          <span class="dest-category-badge">${categoryLabel(d.category)}</span>
          <div class="dest-grid-city">${d.city}</div>
          <div class="dest-grid-stars">
            ${renderStars(d.rating)}
            <span class="dest-grid-rating-num">(${d.reviewCount.toLocaleString()} reviews)</span>
          </div>
          <p class="dest-grid-desc">${d.desc}</p>
          <div class="dest-landmarks" aria-label="Famous places in ${d.city}">
            ${d.highlights.map(h => `<span class="dest-landmark-pill"><i class="bi bi-pin-map-fill me-1" aria-hidden="true"></i>${h}</span>`).join('')}
          </div>
          <div class="dest-grid-meta">
            <span><i class="bi bi-building me-1" aria-hidden="true"></i>${d.hotels} Properties</span>
          </div>
          <button class="btn-view-hotels" onclick="goToDestination('${d.id}')"
                  aria-label="Explore ${d.city}">
            Explore ${d.city} <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function categoryLabel(cat) {
  return { plains:'Plains', coastal:'Coastal', mountains:'Mountains', heritage:'Heritage City' }[cat] || cat;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < full; i++) s += '<i class="bi bi-star-fill" aria-hidden="true"></i>';
  if (half) s += '<i class="bi bi-star-half" aria-hidden="true"></i>';
  return s;
}

/* ---- FILTER ---- */
function filterDests(btn, filter) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderDestGrid(filter);
}

const CITY_SUITE_MAP = {
  islamabad: 'islamabad-margalla-weekend',
  lahore: 'lahore-heritage-weekend',
  murree: 'murree-pine-family',
  hunza: 'hunza-karimabad-honeymoon',
  swat: 'swat-malam-family',
  naran: 'naran-kunhar-honeymoon'
};

/* ---- NAVIGATE ---- */
function goToDestination(cityId) {
  localStorage.setItem('zahaa_last_dest', cityId);
  const suiteId = CITY_SUITE_MAP[cityId];
  const query = new URLSearchParams();

  if (suiteId) {
    localStorage.setItem('zahaaSelectedSuite', suiteId);
    query.set('suite', suiteId);
  } else {
    query.set('city', cityId);
  }

  const currentParams = new URLSearchParams(window.location.search);
  const checkin = currentParams.get('checkin');
  const checkout = currentParams.get('checkout');
  if (checkin) query.set('checkin', checkin);
  if (checkout) query.set('checkout', checkout);

  window.location.href = `booking.html?${query.toString()}`;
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

/* ---- INIT ---- */
document.addEventListener('DOMContentLoaded', () => {
  renderDestGrid('all');
});
