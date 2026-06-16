// Hero background slideshow
const slides = document.querySelectorAll('.hero-slide');
if (slides.length > 1) {
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
}

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const siteNav   = document.querySelector('.site-nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
    navToggle.textContent = open ? '✕' : '☰';
  });
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !siteNav.contains(e.target)) {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
      navToggle.textContent = '☰';
    }
  });
}

// Highlight active nav link
const links = document.querySelectorAll('.site-nav a');
const page  = location.pathname.split('/').pop() || 'index.html';
links.forEach(a => {
  const href = a.getAttribute('href');
  if (href === page || (page === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// News filter buttons
const filterBtns = document.querySelectorAll('.filter-btn');
const newsCards  = document.querySelectorAll('[data-category]');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    newsCards.forEach(card => {
      card.style.display =
        (cat === 'all' || card.dataset.category === cat) ? '' : 'none';
    });
  });
});

// Contact form submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      contactForm.innerHTML = `
        <div style="text-align:center;padding:40px 20px;">
          <div style="font-size:3rem;margin-bottom:16px;">✓</div>
          <h3 style="color:var(--navy);font-family:var(--font-serif);font-size:1.4rem;margin-bottom:10px;">
            Message Received
          </h3>
          <p style="color:var(--gray-500);">
            Thank you for reaching out to the Office of the Senior Presidential Envoy.
            A member of our staff will respond within 3–5 business days.
          </p>
        </div>`;
    }, 1200);
  });
}

// Animate stats on scroll
const stats = document.querySelectorAll('.stat-number[data-target]');
if (stats.length) {
  const animateCount = (el) => {
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    let current  = 0;
    const step   = Math.ceil(target / 60);
    const timer  = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + suffix;
      if (current >= target) clearInterval(timer);
    }, 24);
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  stats.forEach(s => observer.observe(s));
}
