/* =============================================
   HASSI SKILLS - MAIN JAVASCRIPT
   ============================================= */

// --- THEME TOGGLE ---
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('hassiskills-theme', theme);
  if (themeIcon) {
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

// Load saved theme
const savedTheme = localStorage.getItem('hassiskills-theme') || 'light';
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

// --- NAVBAR SCROLL ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
});

// --- MOBILE HAMBURGER MENU ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  // Close menu when a non-dropdown link is clicked
  navLinks.querySelectorAll('a:not(.nav-dropdown-toggle)').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });
}

// --- DROPDOWN: Mobile toggle on click, desktop hover handled by CSS ---
document.querySelectorAll('.nav-dropdown-toggle').forEach(toggle => {
  toggle.addEventListener('click', function(e) {
    // On mobile (hamburger visible), toggle the dropdown open state
    if (window.innerWidth <= 768) {
      e.preventDefault();
      const parent = this.closest('.nav-dropdown');
      const isOpen = parent.classList.contains('open');
      // Close all other dropdowns
      document.querySelectorAll('.nav-dropdown.open').forEach(d => d.classList.remove('open'));
      if (!isOpen) parent.classList.add('open');
    }
    // On desktop, clicking navigates to courses.html normally
  });
});

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
  if (!e.target.closest('.nav-dropdown')) {
    document.querySelectorAll('.nav-dropdown.open').forEach(d => d.classList.remove('open'));
  }
});

// Close dropdown on ESC key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.nav-dropdown.open').forEach(d => d.classList.remove('open'));
  }
});

// --- SCROLL ANIMATIONS ---
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.course-card, .why-card, .testimonial-card, .team-card, .module-item, .partner-card, .contact-info-card, .social-card, .about-stat-card, .timeline-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', initScrollAnimations);

// --- FAQ TOGGLE ---
function toggleFaq(el) {
  const item = el.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item.open').forEach(openItem => {
    openItem.classList.remove('open');
  });

  // Open clicked if was closed
  if (!isOpen) {
    item.classList.add('open');
  }
}

// --- ENROLLMENT FORM ---
const enrollForm = document.getElementById('enrollForm');
if (enrollForm) {
  enrollForm.addEventListener('submit', function(e) {
    e.preventDefault();

    let valid = true;

    const fields = [
      { id: 'firstName', errorId: 'firstNameError', msg: 'First name is required' },
      { id: 'lastName', errorId: 'lastNameError', msg: 'Last name is required' },
      { id: 'email', errorId: 'emailError', msg: 'Valid email is required' },
      { id: 'phone', errorId: 'phoneError', msg: 'Phone number is required' },
      { id: 'city', errorId: 'cityError', msg: 'Please select your city' },
      { id: 'course', errorId: 'courseError', msg: 'Please select a course' },
    ];

    fields.forEach(f => {
      const input = document.getElementById(f.id);
      const error = document.getElementById(f.errorId);
      if (input && error) {
        if (!input.value.trim()) {
          error.textContent = f.msg;
          input.style.borderColor = '#ef4444';
          valid = false;
        } else {
          error.textContent = '';
          input.style.borderColor = '';
        }
      }
    });

    // Email format
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    if (emailInput && emailError && emailInput.value && !/\S+@\S+\.\S+/.test(emailInput.value)) {
      emailError.textContent = 'Enter a valid email address';
      emailInput.style.borderColor = '#ef4444';
      valid = false;
    }

    // Agree checkbox
    const agree = document.getElementById('agree');
    const agreeError = document.getElementById('agreeError');
    if (agree && agreeError && !agree.checked) {
      agreeError.textContent = 'Please accept the terms to continue';
      valid = false;
    } else if (agreeError) {
      agreeError.textContent = '';
    }

    if (valid) {
      enrollForm.style.display = 'none';
      document.getElementById('formSuccess').style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Live validation clear
  enrollForm.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('input', function() {
      this.style.borderColor = '';
    });
  });
}

// --- CONTACT FORM ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('cName');
    const email = document.getElementById('cEmail');
    const message = document.getElementById('cMessage');

    if (name.value && email.value && message.value) {
      contactForm.style.display = 'none';
      document.getElementById('contactSuccess').style.display = 'block';
    }
  });
}

// --- COURSES FILTER ---
const filterBtns = document.querySelectorAll('.filter-btn');
const courseSections = document.querySelectorAll('.course-section');

if (filterBtns.length && courseSections.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      courseSections.forEach(section => {
        if (filter === 'all' || section.getAttribute('data-category') === filter) {
          section.style.display = '';
          section.style.animation = 'none';
          setTimeout(() => {
            section.style.animation = '';
          }, 10);
        } else {
          section.style.display = 'none';
        }
      });

      // Scroll to first visible section
      if (filter !== 'all') {
        const target = document.getElementById(filter);
        if (target) {
          setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }
      }
    });
  });
}

// --- AUTO-SELECT COURSE FROM URL PARAM ---
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const courseParam = params.get('course');
  if (courseParam) {
    const courseSelect = document.getElementById('course');
    if (courseSelect) {
      courseSelect.value = courseParam;
    }
  }

  // Handle anchor hash on courses page
  const hash = window.location.hash.replace('#', '');
  if (hash && filterBtns.length) {
    const matchBtn = document.querySelector(`.filter-btn[data-filter="${hash}"]`);
    if (matchBtn) matchBtn.click();
  }
});

// --- SMOOTH SCROLL FOR ANCHOR LINKS ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 100;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// --- ACTIVE NAV HIGHLIGHT ON SCROLL ---
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href').split('?')[0].split('#')[0];
    if (href === path) {
      link.classList.add('active');
    }
  });
}
setActiveNav();
