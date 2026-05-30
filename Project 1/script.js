/* =========================================================
   NEXUS — script.js
   Architectural & Interior Design Studio
   ========================================================= */

// ─── Custom Cursor ─────────────────────────────────────────
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

function animCursor() {
  rx += (mx - rx) * 0.18;
  ry += (my - ry) * 0.18;
  dot.style.left  = mx + 'px';
  dot.style.top   = my + 'px';
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

// Hide cursor on touch devices
if ('ontouchstart' in window) {
  dot.style.display  = 'none';
  ring.style.display = 'none';
  document.body.style.cursor = 'auto';
}

// ─── Navbar — scroll behaviour ─────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ─── Mobile Menu ───────────────────────────────────────────
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobile-menu');
const mobileLinks = mobileMenu.querySelectorAll('a');

function toggleMenu() {
  const isOpen = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

hamburger.addEventListener('click', toggleMenu);

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ─── Smooth Scroll ─────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ─── Hero — Ken Burns on load ──────────────────────────────
window.addEventListener('load', () => {
  const heroBg = document.getElementById('hero-bg');
  if (heroBg) heroBg.classList.add('loaded');
});

// ─── Hero — Parallax on scroll ─────────────────────────────
const heroBg = document.getElementById('hero-bg');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (heroBg && y < window.innerHeight) {
    heroBg.style.transform = `scale(1) translateY(${y * 0.3}px)`;
  }
}, { passive: true });

// ─── Scroll Reveal ─────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

// ─── Stats Counter Animation ────────────────────────────────
const firstStat = document.querySelector('.stat-number');

if (firstStat) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      document.querySelectorAll('.stat-number').forEach(el => {
        const unitEl   = el.querySelector('.stat-unit');
        const rawText  = el.textContent.replace(/[+yr]/g, '').trim();
        const target   = parseInt(rawText, 10);
        if (isNaN(target)) return;

        const unitHTML  = unitEl ? unitEl.outerHTML : '';
        const increment = Math.ceil(target / 50);
        let current = 0;

        const timer = setInterval(() => {
          current = Math.min(current + increment, target);
          const display = current < 10 ? '0' + current : current;
          el.innerHTML = display + unitHTML;
          if (current >= target) clearInterval(timer);
        }, 28);
      });

      statsObserver.disconnect();
    });
  }, { threshold: 0.5 });

  statsObserver.observe(firstStat);
}