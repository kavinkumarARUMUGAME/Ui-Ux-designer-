/* ══════════════════════════════════════════
   KAVIN — Portfolio Script
   ══════════════════════════════════════════ */

'use strict';

/* ── 1. PRELOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('gone');
    // kick off entrance animations
    document.querySelectorAll('.hero-content > *').forEach((el, i) => {
      el.style.animationDelay = `${i * 0.12}s`;
      el.classList.add('hero-entrance');
    });
  }, 2100);
});

/* ── 2. CUSTOM CURSOR ── */
const cursor  = document.getElementById('cursor');
const cursorF = document.getElementById('cursor-f');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left  = mx + 'px';
  cursor.style.top   = my + 'px';
});

(function animateCursorFollower() {
  fx += (mx - fx) * 0.14;
  fy += (my - fy) * 0.14;
  cursorF.style.left = fx + 'px';
  cursorF.style.top  = fy + 'px';
  requestAnimationFrame(animateCursorFollower);
})();

document.querySelectorAll('a, button, .filt, .port-item, .svc-card, .client-card, .cc, .port-view-btn, .lb-close, .lb-prev, .lb-next').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hov'); cursorF.classList.add('hov'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hov'); cursorF.classList.remove('hov'); });
});

/* ── 3. NAVBAR SCROLL ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  // scroll-to-top button
  document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
});

/* ── 4. MOBILE NAV ── */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileNav').classList.add('open');
});
document.getElementById('closeNav').addEventListener('click', closeMobileNav);
function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
}
window.closeMobileNav = closeMobileNav;

/* ── 5. TYPED TEXT ── */
const typedEl = document.getElementById('typed-text');
const words   = ['Stunning UI/UX', 'Brand Posters', 'Pitch Decks', 'App Interfaces', 'Flex Banners', 'Brochures'];
let wIdx = 0, cIdx = 0, deleting = false;

function typeLoop() {
  const word = words[wIdx];
  if (!deleting) {
    typedEl.textContent = word.slice(0, ++cIdx);
    if (cIdx === word.length) { deleting = true; setTimeout(typeLoop, 1800); return; }
    setTimeout(typeLoop, 90);
  } else {
    typedEl.textContent = word.slice(0, --cIdx);
    if (cIdx === 0) { deleting = false; wIdx = (wIdx + 1) % words.length; setTimeout(typeLoop, 400); return; }
    setTimeout(typeLoop, 45);
  }
}
setTimeout(typeLoop, 2400);

/* ── 6. PARTICLES CANVAS ── */
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COLORS = ['#7c3aed', '#a855f7', '#06b6d4', '#22d3ee', '#f59e0b'];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H;
      this.r    = Math.random() * 2 + 0.4;
      this.vx   = (Math.random() - 0.5) * 0.4;
      this.vy   = (Math.random() - 0.5) * 0.4;
      this.col  = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.alfa = Math.random() * 0.6 + 0.1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.col;
      ctx.globalAlpha = this.alfa;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  for (let i = 0; i < 110; i++) particles.push(new Particle());

  // draw connecting lines
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = particles[i].col;
          ctx.globalAlpha = (1 - d / 100) * 0.12;
          ctx.lineWidth   = 0.6;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  (function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(loop);
  })();
})();

/* ── 7. SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.rev, .rev-l, .rev-r').forEach(el => revealObserver.observe(el));

/* ── 8. COUNTER ANIMATION ── */
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.textContent.replace(/[0-9]/g, '');
  const dur    = 1800;
  const step   = 16;
  const inc    = target / (dur / step);
  let cur = 0;
  const t = setInterval(() => {
    cur = Math.min(cur + inc, target);
    el.textContent = Math.floor(cur) + '+';
    if (cur >= target) clearInterval(t);
  }, step);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-count]').forEach(animateCounter);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.hero-stats, .stats-grid').forEach(el => counterObserver.observe(el));

/* ── 9. PORTFOLIO FILTER + LIGHTBOX ── */
let lbItems = [], lbIndex = 0;

function buildLbItems() {
  lbItems = [...document.querySelectorAll('.port-item')].filter(el => el.style.display !== 'none');
}

function openLightbox(item) {
  buildLbItems();
  lbIndex = lbItems.indexOf(item);
  showLbSlide(lbIndex);
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function showLbSlide(i) {
  const item = lbItems[i];
  if (!item) return;
  document.getElementById('lbImg').src    = item.dataset.img   || '';
  document.getElementById('lbTitle').textContent = item.dataset.title || '';
  document.getElementById('lbDesc').textContent  = item.dataset.desc  || '';
  lbIndex = i;
}

window.closeLightbox = function() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
};

document.getElementById('lbPrev').addEventListener('click', () => {
  showLbSlide((lbIndex - 1 + lbItems.length) % lbItems.length);
});
document.getElementById('lbNext').addEventListener('click', () => {
  showLbSlide((lbIndex + 1) % lbItems.length);
});

// keyboard nav
document.addEventListener('keydown', e => {
  if (!document.getElementById('lightbox').classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  showLbSlide((lbIndex - 1 + lbItems.length) % lbItems.length);
  if (e.key === 'ArrowRight') showLbSlide((lbIndex + 1) % lbItems.length);
});

// open on card click or view button
document.querySelectorAll('.port-item').forEach(item => {
  item.addEventListener('click', () => openLightbox(item));
});

// filter buttons
document.querySelectorAll('.filt').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.port-item').forEach(item => {
      const show = filter === 'all' || item.dataset.cat === filter;
      item.style.transition = 'opacity .35s, transform .35s';
      if (show) {
        item.style.opacity = '1'; item.style.transform = 'scale(1)'; item.style.display = '';
      } else {
        item.style.opacity = '0'; item.style.transform = 'scale(.9)';
        setTimeout(() => { if (!show) item.style.display = 'none'; }, 350);
      }
    });
  });
});

/* ── 10. ACTIVE NAV LINK on scroll ── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? '#f1f5f9' : '';
  });
});

/* ── 11. WHATSAPP FORM SEND ── */
window.sendMsg = function () {
  const name    = document.getElementById('cfName').value.trim();
  const phone   = document.getElementById('cfPhone').value.trim();
  const email   = document.getElementById('cfEmail').value.trim();
  const service = document.getElementById('cfService').value;
  const msg     = document.getElementById('cfMsg').value.trim();

  if (!name || !service || !msg) {
    alert('Please fill in your name, service and message before sending.');
    return;
  }

  const text = encodeURIComponent(
    `👋 Hi Kavin! I found you from your portfolio website.\n\n` +
    `📌 *Name:* ${name}\n` +
    `📞 *Phone:* ${phone || 'Not provided'}\n` +
    `📧 *Email:* ${email || 'Not provided'}\n` +
    `🎨 *Service Needed:* ${service}\n\n` +
    `💬 *Message:*\n${msg}`
  );
  window.open(`https://wa.me/918220660081?text=${text}`, '_blank');
};

/* ── 12. SMOOTH ANCHOR SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── 13. SERVICE CARD 3D TILT ── */
document.querySelectorAll('.svc-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const x     = e.clientX - rect.left;
    const y     = e.clientY - rect.top;
    const xPct  = (x / rect.width  - 0.5) * 10;
    const yPct  = (y / rect.height - 0.5) * 10;
    card.style.transform = `translateY(-8px) rotateX(${-yPct}deg) rotateY(${xPct}deg)`;
    card.style.transformStyle = 'preserve-3d';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
  });
});

/* ── 14. CLIENT CARD GRADIENT GLOW on hover ── */
document.querySelectorAll('.client-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width)  * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(124,58,237,.12), rgba(255,255,255,.03) 60%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

/* ── 15. HERO AVATAR GLOW PULSE ── */
const avatarCircle = document.querySelector('.avatar-circle');
if (avatarCircle) {
  let t = 0;
  setInterval(() => {
    t += 0.04;
    const glow1 = 60 + Math.sin(t) * 20;
    const glow2 = 30 + Math.cos(t) * 15;
    avatarCircle.style.boxShadow =
      `0 0 ${glow1}px rgba(124,58,237,.25), 0 0 ${glow2}px rgba(6,182,212,.15)`;
  }, 40);
}

console.log('%c Kavin Portfolio ✨', 'color:#a855f7;font-size:1.2rem;font-weight:bold;');
console.log('%c Designed & Developed by Kavin | UI/UX Designer', 'color:#06b6d4;font-size:.9rem');
