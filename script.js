/* =============================================
   AKSHAR PATEL PORTFOLIO — script.js
   ============================================= */

/* ── NAV SCROLL STATE ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── MOBILE NAV TOGGLE ── */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.textContent = '☰';
  });
});

/* ── TABLA RHYTHM DOT GRID (hero decoration) ── */
(function buildTaalGrid() {
  const grid = document.querySelector('.taal-grid');
  if (!grid) return;

  // Teentaal: 16 beats in 4 vibhags of 4
  // We'll render a subtle, artistic scatter of dots
  const rows = 9, cols = 14;
  const fragment = document.createDocumentFragment();

  // teentaal beat accents (sam=0, tali=4,8 khali=12 of 16)
  const accentBeats = new Set([0, 4, 8]);
  const khaaliBeats = new Set([12]);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const beatPos = (r * cols + c) % 16;
      const dot = document.createElement('div');
      dot.className = 'taal-dot';

      const size = accentBeats.has(beatPos) ? 7
                 : khaaliBeats.has(beatPos)  ? 5
                 : 3;
      const opacity = accentBeats.has(beatPos) ? 0.55
                    : khaaliBeats.has(beatPos)  ? 0.35
                    : 0.15;
      const delay = ((r * 0.12) + (c * 0.08)).toFixed(2);

      Object.assign(dot.style, {
        position: 'absolute',
        width:  size + 'px',
        height: size + 'px',
        borderRadius: '50%',
        background: accentBeats.has(beatPos)
          ? 'var(--teal)'
          : khaaliBeats.has(beatPos)
            ? 'var(--gold)'
            : 'var(--teal-light)',
        opacity: opacity,
        top:  ((r / (rows - 1)) * 90 + 5) + '%',
        left: ((c / (cols - 1)) * 90 + 5) + '%',
        animation: `dotFloat ${2.2 + (beatPos % 4) * 0.3}s ${delay}s ease-in-out infinite`,
        transform: 'translate(-50%, -50%)',
      });

      fragment.appendChild(dot);
    }
  }
  grid.appendChild(fragment);
})();

/* ── SCROLL REVEAL ── */
(function initReveal() {
  // Add reveal class to all section children that should animate
  const targets = document.querySelectorAll(
    '#about .about-grid, #projects .section-header-row, .project-card, ' +
    '#skills .skills-grid, #contact .contact-inner > *'
  );
  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4 * 0.1) + 's';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ── SMOOTH ACTIVE NAV HIGHLIGHT ── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      links.forEach(link => {
        const active = link.getAttribute('href') === '#' + id;
        link.style.color = active ? 'var(--teal-dark)' : '';
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();

/* ── STAT NUMBER COUNT-UP ── */
(function initCountUp() {
  const stats = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.textContent);
      const isDecimal = el.textContent.includes('.');
      const duration = 1200;
      const start = performance.now();

      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = isDecimal ? value.toFixed(2) : Math.round(value);
        if (progress < 1) requestAnimationFrame(tick);
      }

      el.textContent = isDecimal ? '0.00' : '0';
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  stats.forEach(s => observer.observe(s));
})();
