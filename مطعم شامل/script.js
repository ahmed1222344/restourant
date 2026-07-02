/* ========== Loading Screen ========== */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 800);
});

/* ========== Sticky Navbar ========== */
const navbar = document.getElementById('navbar');
const hero = document.getElementById('hero');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = scrollY;
});

/* ========== Mobile Navigation ========== */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
  document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

document.querySelectorAll('.nav-link, .nav-btn-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('active');
    document.body.style.overflow = '';
  });
});

/* ========== Active Navigation ========== */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  let current = '';
  const scrollY = window.scrollY + 150;
  sections.forEach(section => {
    if (section.offsetTop <= scrollY && section.offsetTop + section.offsetHeight > scrollY) {
      current = section.getAttribute('id');
    }
  });
  navAnchors.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', updateActiveNav);
window.addEventListener('load', updateActiveNav);

/* ========== Scroll Progress Bar ========== */
const progressBar = document.getElementById('progressBar');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  progressBar.style.width = scrollPercent + '%';
});

/* ========== Typing Effect ========== */
const typingElement = document.getElementById('typingText');
const phrases = [
  'Indulge in a symphony of flavors, crafted to perfection.',
  'Where every dish tells a story of passion and artistry.',
  'Experience fine dining reimagined for the modern palate.',
  'Handcrafted cuisine using the finest seasonal ingredients.'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 60;

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];
  if (!isDeleting) {
    typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentPhrase.length) {
      isDeleting = true;
      typeSpeed = 2000;
      setTimeout(typeEffect, 2000);
      return;
    }
    typeSpeed = 40 + Math.random() * 40;
  } else {
    typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 500;
      setTimeout(typeEffect, 500);
      return;
    }
    typeSpeed = 20 + Math.random() * 30;
  }
  setTimeout(typeEffect, typeSpeed);
}

if (typingElement) {
  typingElement.innerHTML = '<span class="cursor"></span>';
  setTimeout(typeEffect, 1500);
}

/* ========== Scroll Reveal (Intersection Observer) ========== */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

/* ========== Animated Counters ========== */
const statNumbers = document.querySelectorAll('.stat-num');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
      entry.target.classList.add('counted');
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(easeOut * target);

    if (target >= 1000) {
      element.textContent = current.toLocaleString();
    } else {
      element.textContent = current;
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      if (target >= 1000) {
        element.textContent = target.toLocaleString() + '+';
      } else {
        element.textContent = target + '+';
      }
    }
  }
  requestAnimationFrame(update);
}

/* ========== Menu Filter ========== */
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');

    menuCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'none';
        setTimeout(() => {
          card.style.animation = 'fadeIn 0.4s ease forwards';
        }, 10);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ========== Gallery Modal ========== */
const galleryItems = document.querySelectorAll('.gallery-item');
const galleryModal = document.getElementById('galleryModal');
const modalImg = document.querySelector('.modal-img');
const modalClose = document.querySelector('.modal-close');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (img) {
      modalImg.src = img.src;
      galleryModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });
});

function closeModal() {
  galleryModal.classList.remove('active');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
galleryModal.addEventListener('click', (e) => {
  if (e.target === galleryModal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ========== Back to Top ========== */
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 600) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ========== Ripple Button Effect ========== */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '10px';
    ripple.style.height = '10px';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

/* ========== Parallax Hero ========== */
const heroBg = document.querySelector('.hero-bg');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (heroBg && scrollY <= window.innerHeight) {
    const translateY = scrollY * 0.4;
    heroBg.style.transform = `scale(1.1) translateY(${translateY}px)`;
  }
});

/* ========== Form Validation ========== */
const reservationForm = document.getElementById('reservationForm');
const formSuccess = document.getElementById('formSuccess');

function validateField(input) {
  const errorSpan = input.parentElement.querySelector('.form-error');
  let isValid = true;
  let message = '';

  if (!input.value.trim()) {
    isValid = false;
    message = 'This field is required';
  } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
    isValid = false;
    message = 'Please enter a valid email';
  } else if (input.type === 'tel' && !/^[\d\s\-\+\(\)]{7,}$/.test(input.value)) {
    isValid = false;
    message = 'Please enter a valid phone number';
  } else if (input.type === 'date' && new Date(input.value) < new Date(new Date().toDateString())) {
    isValid = false;
    message = 'Date cannot be in the past';
  }

  if (!isValid) {
    input.classList.add('error');
    if (errorSpan) errorSpan.textContent = message;
  } else {
    input.classList.remove('error');
    if (errorSpan) errorSpan.textContent = '';
  }
  return isValid;
}

if (reservationForm) {
  const formInputs = reservationForm.querySelectorAll('input, select');
  formInputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validateField(input);
    });
  });

  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let allValid = true;

    formInputs.forEach(input => {
      if (!validateField(input)) allValid = false;
    });

    if (allValid) {
      formSuccess.classList.add('active');
      reservationForm.reset();
      setTimeout(() => formSuccess.classList.remove('active'), 5000);
    } else {
      const firstError = reservationForm.querySelector('.error');
      if (firstError) firstError.focus();
    }
  });
}

/* ========== Smooth Scroll (fallback for older browsers) ========== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = navbar ? navbar.offsetHeight : 0;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

/* ========== Lazy Animation for staggered cards ========== */
const observerOptions = { threshold: 0.05, rootMargin: '0px 0px -30px 0px' };
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.reveal');
      cards.forEach((card, i) => {
        setTimeout(() => {
          card.classList.add('visible');
        }, i * 100);
      });
      staggerObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.menu-grid, .offers-grid, .chefs-grid, .gallery-grid, .reviews-grid, .stats-grid').forEach(grid => {
  const hasReveals = grid.querySelectorAll('.reveal').length > 0;
  if (hasReveals) staggerObserver.observe(grid);
});

/* ========== Order Button Animation ========== */
document.querySelectorAll('.order-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    const originalText = this.textContent;
    this.textContent = '✓ Added!';
    this.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    setTimeout(() => {
      this.textContent = originalText;
      this.style.background = '';
    }, 1500);
  });
});

/* ========== Newsletter Form ========== */
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input.value.trim()) {
      const btn = form.querySelector('button');
      btn.innerHTML = '<i class="fas fa-check"></i>';
      btn.style.background = '#10b981';
      input.value = '';
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-arrow-right"></i>';
        btn.style.background = '';
      }, 2000);
    }
  });
});

/* ========== Touch Device Detection for hover effects ========== */
if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
  document.querySelectorAll('.menu-overlay, .chef-social, .gallery-overlay').forEach(el => {
    el.style.opacity = '1';
  });
}
