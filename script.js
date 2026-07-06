const cursor = document.querySelector('.cursor');
const cursorGlow = document.querySelector('.cursor-glow');
const parallaxItems = document.querySelectorAll('[data-parallax]');
const revealItems = document.querySelectorAll('[data-reveal]');
const particleLayer = document.getElementById('particleLayer');

if (cursor && cursorGlow) {
  window.addEventListener('pointermove', (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    parallaxItems.forEach((item, index) => {
      const speed = 0.08 + index * 0.02;
      item.style.transform = `translateY(${scrollY * speed}px)`;
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));

if (particleLayer && !prefersReducedMotion) {
  const particleCount = 34;
  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';

    const startX = Math.random() * 100;
    const startY = Math.random() * 100;
    const dx = (Math.random() - 0.5) * 220 - 80;
    const dy = -180 - Math.random() * 180;
    const duration = 2.8 + Math.random() * 1.7;

    particle.style.left = `${startX}%`;
    particle.style.top = `${startY}%`;
    particle.style.setProperty('--dx', `${dx}px`);
    particle.style.setProperty('--dy', `${dy}px`);
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${Math.random() * 0.6}s`;

    particleLayer.appendChild(particle);
  }
}

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = newsletterForm.querySelector('button');
    if (button) {
      button.textContent = 'Joined';
      button.disabled = true;
    }
  });
}
