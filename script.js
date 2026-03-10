// CURSOR
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});
document.querySelectorAll('a, button, .proj-row, .sg-item, .skill-pill').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.width = '40px'; cursor.style.height = '40px'; cursor.style.opacity = '0.5'; });
  el.addEventListener('mouseleave', () => { cursor.style.width = '12px'; cursor.style.height = '12px'; cursor.style.opacity = '1'; });
});

// NAVBAR
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 40));

// HAMBURGER
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

// SCROLL REVEAL
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); revealObs.unobserve(e.target); } });
}, { threshold: 0.1 });
reveals.forEach(r => revealObs.observe(r));

// STAGGERED PROJECT ROWS
document.querySelectorAll('.proj-row').forEach((row, i) => {
  row.style.opacity = '0';
  row.style.transform = 'translateX(-20px)';
  row.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s, padding 0.3s ease, background 0.3s ease`;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { row.style.opacity = '1'; row.style.transform = 'translateX(0)'; }
  }, { threshold: 0.1 }).observe(row);
});

// STAGGERED SKILL PILLS
document.querySelectorAll('.skill-pill').forEach((pill, i) => {
  pill.style.opacity = '0';
  pill.style.transform = 'translateY(16px)';
  pill.style.transition = `opacity 0.4s ease ${i * 0.06}s, transform 0.4s ease ${i * 0.06}s, background 0.3s, border-color 0.3s, color 0.3s, box-shadow 0.3s`;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { pill.style.opacity = '1'; pill.style.transform = 'translateY(0)'; }
  }, { threshold: 0.1 }).observe(pill);
});

// STAGGERED PROCESS CARDS
document.querySelectorAll('.ps-card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(24px)';
  card.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s, border-color 0.3s, box-shadow 0.3s`;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }
  }, { threshold: 0.1 }).observe(card);
});

// ACTIVE NAV
const allSections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  allSections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--white)' : '';
  });
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});
// VIDEO TOGGLE
function toggleVideo(btn) {
  const card = btn.closest('.vid-card');
  const video = card.querySelector('.vid-player');
  if (video.paused) {
    video.play();
    btn.textContent = '⏸';
  } else {
    video.pause();
    btn.textContent = '▶';
  }
}

// Auto-play videos when in view
document.querySelectorAll('.vid-player').forEach(video => {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { video.play(); }
    else { video.pause(); }
  }, { threshold: 0.5 }).observe(video);
});