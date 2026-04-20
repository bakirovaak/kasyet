// ============================================================
// KASYET — Main JS
// ============================================================

// Loader
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1200);
});

// Nav scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// Burger menu
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger?.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + tab)?.classList.add('active');
  });
});

// Scroll reveal
const revealEls = document.querySelectorAll('.section-label, .section-title, .about-text, .about-visual, .tab-panel, .place-card, .stat, .cta-inner > *');
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Active map dots on hover
document.querySelectorAll('.map-dot').forEach(dot => {
  dot.addEventListener('mouseenter', () => {
    document.querySelectorAll('.map-dot').forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
    const label = dot.querySelector('span');
    if (label) label.style.opacity = '1';
  });
  dot.addEventListener('mouseleave', () => {
    const label = dot.querySelector('span');
    if (label) label.style.opacity = '0';
  });
});

document.addEventListener('DOMContentLoaded', function () {
    // 1. Инициализация карты (центр — Киргизия)
    var map = L.map('map').setView([41.5, 75.0], 7);

    // 2. Добавляем слой карты
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
    }).addTo(map);

    // 3. Массив ваших точек (сакральные места)
    var places = [
        { name: "Саймалы-Таш", coords: [41.1811, 73.8689] },
        { name: "Манас Ордо", coords: [42.5253, 72.3811] },
        { name: "Иссык-Куль", coords: [42.4925, 77.1654] },
        { name: "Башня Бурана", coords: [42.7464, 75.2501] }
    ];

    // 4. Расставляем маркеры
    places.forEach(function (place) {
        L.marker(place.coords).addTo(map).bindPopup(place.name);
    });
});
