/* =====================================================
   FOODIE – script.js
   Features:
   - Mobile menu toggle
   - Smooth scrolling
   - Navbar scroll shadow
   - Back-to-top button
   - Add to Cart (with toast notification + cart count)
   - Scroll reveal animations
   - Category active state
   ===================================================== */

/* ---- DOM References ---- */
const navbar      = document.getElementById('navbar');
const hamburger   = document.getElementById('hamburger');
const navLinks    = document.getElementById('navLinks');
const backToTop   = document.getElementById('backToTop');
const toast       = document.getElementById('toast');
const toastMsg    = document.getElementById('toastMsg');
const cartCount   = document.getElementById('cartCount');
const allNavLinks = document.querySelectorAll('.nav-link');
const catCards    = document.querySelectorAll('.cat-card');

/* Cart state */
let cartItems = 0;

/* ============================================================
   MOBILE MENU TOGGLE
   ============================================================ */
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

/* Close menu when a nav link is clicked */
allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

/* Close menu when clicking outside */
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  }
});

/* ============================================================
   SMOOTH SCROLLING
   (CSS scroll-behavior: smooth handles anchor links,
    but this adds offset for the fixed navbar)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const navHeight = navbar.offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});

/* ============================================================
   NAVBAR – SCROLL SHADOW + ACTIVE LINK HIGHLIGHT
   ============================================================ */
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  /* Navbar shadow on scroll */
  navbar.classList.toggle('scrolled', scrollY > 20);

  /* Back-to-top visibility */
  backToTop.classList.toggle('visible', scrollY > 400);

  /* Active nav link based on scroll position */
  sections.forEach(section => {
    const sectionTop    = section.offsetTop - navbar.offsetHeight - 80;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (scrollY >= sectionTop && scrollY < sectionBottom) {
      allNavLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
});

/* ============================================================
   BACK TO TOP BUTTON
   ============================================================ */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   ADD TO CART
   ============================================================ */
let toastTimer = null; // prevent toast overlap

function addToCart(btn, itemName) {
  /* Increment cart counter */
  cartItems++;
  cartCount.textContent = cartItems;

  /* Brief button state change */
  btn.classList.add('added');
  btn.innerHTML = '<i class="fa-solid fa-check"></i> Added!';

  setTimeout(() => {
    btn.classList.remove('added');
    btn.innerHTML = '<i class="fa-solid fa-plus"></i> Add to Cart';
  }, 1800);

  /* Show toast notification */
  showToast(`${itemName} added to cart!`);

  /* Animate cart icon */
  const cartIcon = document.querySelector('.cart-icon');
  cartIcon.style.transform = 'scale(1.3)';
  setTimeout(() => { cartIcon.style.transform = 'scale(1)'; }, 300);
}

function showToast(message) {
  /* Clear any pending hide timer */
  if (toastTimer) clearTimeout(toastTimer);

  toastMsg.textContent = message;
  toast.classList.add('show');

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

/* ============================================================
   SCROLL REVEAL ANIMATIONS
   ============================================================ */
const revealTargets = document.querySelectorAll(
  '.food-card, .why-card, .cat-card, .section-header, .hero-content, .hero-image'
);

/* Add reveal class to targets */
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        /* Stagger delay for siblings */
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80 * i);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach(el => revealObserver.observe(el));

/* ============================================================
   CATEGORY ACTIVE STATE
   ============================================================ */
catCards.forEach(card => {
  card.addEventListener('click', () => {
    catCards.forEach(c => c.classList.remove('active'));
    card.classList.add('active');

    /* Scroll to popular section after selecting a category */
    const popularSection = document.getElementById('popular');
    if (popularSection) {
      const navHeight = navbar.offsetHeight;
      const top = popularSection.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ============================================================
   LOGIN BUTTON – PLACEHOLDER ALERT
   ============================================================ */
document.querySelector('.btn-login').addEventListener('click', () => {
  showToast('Login feature coming soon!');
});

/* ============================================================
   INITIALISE
   ============================================================ */
window.addEventListener('DOMContentLoaded', () => {
  /* Set first nav link active on load */
  if (window.scrollY < 100) {
    document.querySelector('.nav-link[href="#home"]')?.classList.add('active');
  }
});
