const header = document.querySelector('.site-header');
const menuButton = header.querySelector('.mobile-menu');
const navigation = header.querySelector('.primary-nav');
const services = header.querySelector('.services-nav');
const summary = services.querySelector('summary');
const narrowHeader = window.matchMedia('(max-width: 800px)');

function setMobileMenu(open) {
  header.toggleAttribute('data-menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  if (!open) services.open = false;
}

header.dataset.enhanced = 'true';
menuButton.hidden = false;
menuButton.addEventListener('click', () => {
  setMobileMenu(!header.hasAttribute('data-menu-open'));
});
narrowHeader.addEventListener('change', () => setMobileMenu(false));

// Keep the disclosure native for keyboard and touch, and also open it on mouse hover.
services.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse' && !narrowHeader.matches) services.open = true;
});
services.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && !services.contains(document.activeElement)) {
    services.open = false;
  }
});
services.addEventListener('focusout', event => {
  if (!services.contains(event.relatedTarget)) services.open = false;
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMobileMenu(false);
});
document.addEventListener('click', event => {
  if (!services.contains(event.target)) services.open = false;
  if (!header.contains(event.target)) setMobileMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (services.open) {
    services.open = false;
    summary.focus();
  } else if (header.hasAttribute('data-menu-open')) {
    setMobileMenu(false);
    menuButton.focus();
  }
});

const contactForm = document.querySelector('.contact-form');
const contactButton = contactForm.querySelector('button');
const contactStatus = contactForm.querySelector('.contact-status');

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (contactButton.disabled) return;

  contactButton.disabled = true;
  contactForm.setAttribute('aria-busy', 'true');
  contactStatus.dataset.state = 'pending';
  contactStatus.textContent = 'Sending your email…';

  try {
    const email = new FormData(contactForm).get('email');
    const response = await fetch(contactForm.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email }),
      signal: AbortSignal.timeout(25000),
    });
    const result = await response.json();
    if (response.ok && result.ok) {
      contactStatus.dataset.state = 'success';
      contactStatus.textContent = 'Thanks! We’ll be in touch.';
      contactForm.reset();
    } else {
      contactStatus.dataset.state = 'error';
      contactStatus.textContent = result.message || 'Could not send right now. Please try again.';
    }
  } catch {
    contactStatus.dataset.state = 'error';
    contactStatus.textContent = 'Could not send right now. Please try again.';
  } finally {
    contactButton.disabled = false;
    contactForm.removeAttribute('aria-busy');
  }
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const reveals = document.querySelectorAll(
  '.hero-copy, .hero-art, .overview-inner, .service-heading, .service-card, .channel-art, .work-process-inner, #contact > *, .testimonials-heading, .footer-main'
);
const revealObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    revealObserver.unobserve(entry.target);
    if (reduceMotion.matches) continue;

    entry.target.animate(
      [{ opacity: 0.4, transform: 'translateY(12px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 520, easing: 'cubic-bezier(.22,.66,.28,1)' }
    );
  }
}, { threshold: 0.08 });
reveals.forEach(element => revealObserver.observe(element));

const testimonials = document.getElementById('testimonials');
const carousel = testimonials.querySelector('.testimonial-carousel');
const track = testimonials.querySelector('.testimonial-cards');
const cards = Array.from(track.children);
const pagination = testimonials.querySelector('.testimonial-dots');
const dots = Array.from(pagination.children);
const status = testimonials.querySelector('#testimonial-status');
const pauseButton = testimonials.querySelector('.testimonial-pause');
const count = cards.length;
let active = 0;
let position = count;
let slideTimer;
let paused = false;
let visible = false;

function cloneCards() {
  return cards.map(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    return clone;
  });
}

function alignTrack(index) {
  const origin = track.getBoundingClientRect().left;
  const offset = track.children[index].getBoundingClientRect().left - origin;
  track.style.transform = 'translateX(' + -offset + 'px)';
}

function settleSlide() {
  clearTimeout(slideTimer);
  slideTimer = undefined;
  position = count + active;
  track.removeAttribute('data-sliding');
  alignTrack(position);
}

function moveSlides(direction, announce = false) {
  if (!direction || slideTimer) return;
  active = (active + direction + count) % count;
  position += direction;
  if (reduceMotion.matches) {
    settleSlide();
  } else {
    track.dataset.sliding = 'true';
    alignTrack(position);
    slideTimer = setTimeout(settleSlide, 720);
  }

  dots.forEach((dot, index) => {
    if (index === active) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
  if (announce) status.textContent = 'Sample testimonial ' + (active + 1) + ' of ' + count;
}

track.prepend(...cloneCards());
track.append(...cloneCards());
carousel.dataset.enhanced = 'true';
pagination.hidden = false;
pauseButton.hidden = reduceMotion.matches;
settleSlide();
track.addEventListener('transitionend', event => {
  if (event.target === track && event.propertyName === 'transform') settleSlide();
});
new ResizeObserver(settleSlide).observe(track);

carousel.querySelectorAll('.testimonial-arrow').forEach(button => {
  button.hidden = false;
  button.addEventListener('click', () => moveSlides(Number(button.dataset.direction), true));
});
dots.forEach((button, index) => {
  button.addEventListener('click', () => moveSlides(index - active, true));
});
pauseButton.addEventListener('click', () => {
  paused = !paused;
  pauseButton.textContent = paused ? 'Resume slides' : 'Pause slides';
});
reduceMotion.addEventListener('change', () => {
  pauseButton.hidden = reduceMotion.matches;
  settleSlide();
});
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(carousel);
setInterval(() => {
  if (paused || !visible || document.hidden || reduceMotion.matches) return;
  if (carousel.matches(':hover') || carousel.contains(document.activeElement) || pagination.contains(document.activeElement)) return;
  moveSlides(1);
}, 4200);

