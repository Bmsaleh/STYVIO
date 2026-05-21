// Header shadow on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// Search overlay
const searchToggle = document.getElementById('searchToggle');
const searchClose  = document.getElementById('searchClose');
const searchOverlay = document.getElementById('searchOverlay');
const searchInput  = document.getElementById('searchInput');

searchToggle.addEventListener('click', () => {
  searchOverlay.classList.add('open');
  setTimeout(() => searchInput.focus(), 50);
});

searchClose.addEventListener('click', () => {
  searchOverlay.classList.remove('open');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') searchOverlay.classList.remove('open');
});

// Mobile menu
const menuToggle  = document.getElementById('menuToggle');
const mobileMenu  = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  document.body.style.overflow = open ? 'hidden' : '';
});

// Wishlist toggle
document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const icon = btn.querySelector('svg');
    const active = btn.dataset.active === 'true';
    btn.dataset.active = !active;
    icon.style.fill = active ? 'none' : '#c0392b';
    icon.style.stroke = active ? 'currentColor' : '#c0392b';
  });
});

// Newsletter form
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const btn   = e.target.querySelector('button');
  btn.textContent = '✓ Subscribed!';
  btn.style.background = '#2d7a3a';
  input.value = '';
  input.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Subscribe';
    btn.style.background = '';
    input.disabled = false;
  }, 3000);
});

// Intersection observer for fade-in
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .category-card, .editorial-card, .feature-item, .newin-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

document.head.insertAdjacentHTML('beforeend', `
  <style>
    .visible { opacity: 1 !important; transform: translateY(0) !important; }
  </style>
`);
