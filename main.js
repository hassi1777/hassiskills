/* ============================================================
   HassiSkills — Main JavaScript
   Theme, navigation, particle constellation, forms, filters
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById('themeToggle');
  var themeIcon = document.getElementById('themeIcon');

  function syncThemeIcon() {
    if (!themeIcon) return;
    themeIcon.className = root.getAttribute('data-theme') === 'dark'
      ? 'fa-solid fa-sun'
      : 'fa-solid fa-moon';
  }
  syncThemeIcon();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('hassiskills-theme', next); } catch (e) { /* private mode */ }
      syncThemeIcon();
    });
  }

  /* ---------- Navbar scroll state ---------- */
  var navbar = document.getElementById('navbar');
  function onScroll() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a:not(.nav-dropdown-toggle)').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Dropdown: tap to open on mobile ---------- */
  document.querySelectorAll('.nav-dropdown-toggle').forEach(function (toggle) {
    toggle.addEventListener('click', function (e) {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        var parent = toggle.closest('.nav-dropdown');
        var wasOpen = parent.classList.contains('open');
        document.querySelectorAll('.nav-dropdown.open').forEach(function (d) {
          d.classList.remove('open');
        });
        if (!wasOpen) parent.classList.add('open');
      }
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.nav-dropdown.open').forEach(function (d) {
        d.classList.remove('open');
      });
      if (navLinks) navLinks.classList.remove('open');
      if (hamburger) hamburger.classList.remove('active');
    }
  });

  /* ---------- Active nav link ---------- */
  var page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links > li > a').forEach(function (link) {
    var href = (link.getAttribute('href') || '').split('?')[0].split('#')[0];
    if (href === page) link.classList.add('active');
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (i % 4) * 70 + 'ms';
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var btn = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-answer').style.maxHeight = '0px';
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Course filter ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var courseSections = document.querySelectorAll('.course-section');
  function applyFilter(filter, scroll) {
    filterBtns.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-filter') === filter);
    });
    courseSections.forEach(function (section) {
      var show = filter === 'all' || section.getAttribute('data-category') === filter;
      section.style.display = show ? '' : 'none';
      if (show) {
        section.querySelectorAll('.reveal').forEach(function (el) {
          el.classList.add('visible');
        });
      }
    });
    if (scroll && filter !== 'all') {
      var target = document.getElementById(filter);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter'), true);
    });
  });
  // Deep link: courses.html#web opens filtered to that track
  if (filterBtns.length && window.location.hash) {
    var hash = window.location.hash.replace('#', '');
    if (document.querySelector('.filter-btn[data-filter="' + hash + '"]')) {
      applyFilter(hash, false);
    }
  }

  /* ---------- Form helpers ---------- */
  function setError(input, errorEl, message) {
    if (errorEl) errorEl.textContent = message || '';
    if (input) input.classList.toggle('invalid', Boolean(message));
    return !message;
  }
  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
  function watchClear(form) {
    form.querySelectorAll('input, select, textarea').forEach(function (input) {
      input.addEventListener('input', function () { input.classList.remove('invalid'); });
      input.addEventListener('change', function () { input.classList.remove('invalid'); });
    });
  }

  /* ---------- Enrollment form ---------- */
  var enrollForm = document.getElementById('enrollForm');
  if (enrollForm) {
    watchClear(enrollForm);
    // Pre-select course from ?course=web etc.
    var courseParam = new URLSearchParams(window.location.search).get('course');
    var courseSelect = document.getElementById('course');
    if (courseParam && courseSelect) courseSelect.value = courseParam;

    enrollForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var required = [
        ['firstName', 'First name is required'],
        ['lastName', 'Last name is required'],
        ['phone', 'Phone number is required'],
        ['city', 'Please select your city'],
        ['course', 'Please select a course']
      ];
      required.forEach(function (pair) {
        var input = document.getElementById(pair[0]);
        var error = document.getElementById(pair[0] + 'Error');
        if (!setError(input, error, input.value.trim() ? '' : pair[1])) ok = false;
      });
      var email = document.getElementById('email');
      var emailError = document.getElementById('emailError');
      if (!email.value.trim()) {
        if (!setError(email, emailError, 'Email address is required')) ok = false;
      } else if (!validEmail(email.value.trim())) {
        if (!setError(email, emailError, 'Enter a valid email address')) ok = false;
      } else {
        setError(email, emailError, '');
      }
      var agree = document.getElementById('agree');
      var agreeError = document.getElementById('agreeError');
      if (!agree.checked) {
        if (agreeError) agreeError.textContent = 'Please confirm so we can contact you';
        ok = false;
      } else if (agreeError) {
        agreeError.textContent = '';
      }
      if (ok) {
        enrollForm.hidden = true;
        var success = document.getElementById('formSuccess');
        if (success) {
          success.hidden = false;
          success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  }

  /* ---------- Contact form ---------- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    watchClear(contactForm);
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var name = document.getElementById('cName');
      var email = document.getElementById('cEmail');
      var message = document.getElementById('cMessage');
      if (!setError(name, document.getElementById('cNameError'),
        name.value.trim() ? '' : 'Your name is required')) ok = false;
      if (!email.value.trim()) {
        if (!setError(email, document.getElementById('cEmailError'), 'Email address is required')) ok = false;
      } else if (!validEmail(email.value.trim())) {
        if (!setError(email, document.getElementById('cEmailError'), 'Enter a valid email address')) ok = false;
      } else {
        setError(email, document.getElementById('cEmailError'), '');
      }
      if (!setError(message, document.getElementById('cMessageError'),
        message.value.trim() ? '' : 'Please write your message')) ok = false;
      if (ok) {
        contactForm.hidden = true;
        var success = document.getElementById('contactSuccess');
        if (success) success.hidden = false;
      }
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ==========================================================
     Particle Network Constellation
     Canvas network of drifting points connected by lines,
     gently reacting to the mouse. Used in hero / page-hero
     and the CTA band. Respects prefers-reduced-motion.
     ========================================================== */
  function initConstellation(canvas, options) {
    if (!canvas || !canvas.getContext) return;
    var opts = options || {};
    var ctx = canvas.getContext('2d');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var particles = [];
    var mouse = { x: null, y: null };
    var width = 0, height = 0, rafId = null, running = false;

    var LINK_DIST = opts.linkDistance || 130;
    var MOUSE_DIST = 170;

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function seed() {
      var density = opts.density || 16000; // one particle per N px^2
      var count = Math.max(28, Math.min(110, Math.round((width * height) / density)));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: Math.random() * 1.6 + 0.7
        });
      }
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));
      }

      // Links between nearby particles
      for (var a = 0; a < particles.length; a++) {
        for (var b = a + 1; b < particles.length; b++) {
          var pa = particles[a], pb = particles[b];
          var dx = pa.x - pb.x, dy = pa.y - pb.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            var alpha = (1 - dist / LINK_DIST) * 0.34;
            ctx.strokeStyle = 'rgba(96, 165, 250, ' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
            ctx.stroke();
          }
        }
      }

      // Links to the mouse (brighter, cyan)
      if (mouse.x !== null) {
        for (var m = 0; m < particles.length; m++) {
          var pm = particles[m];
          var mdx = pm.x - mouse.x, mdy = pm.y - mouse.y;
          var mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < MOUSE_DIST) {
            var malpha = (1 - mdist / MOUSE_DIST) * 0.55;
            ctx.strokeStyle = 'rgba(34, 211, 238, ' + malpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pm.x, pm.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Points
      for (var j = 0; j < particles.length; j++) {
        var pt = particles[j];
        ctx.fillStyle = 'rgba(191, 219, 254, 0.85)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      if (!running) return;
      step();
      rafId = requestAnimationFrame(loop);
    }
    function start() {
      if (running || reduced) return;
      running = true;
      loop();
    }
    function stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
    }

    var parent = canvas.parentElement;
    parent.addEventListener('mousemove', function (e) {
      var rect = parent.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    parent.addEventListener('mouseleave', function () {
      mouse.x = null;
      mouse.y = null;
    });
    parent.addEventListener('touchmove', function (e) {
      var rect = parent.getBoundingClientRect();
      var touch = e.touches[0];
      mouse.x = touch.clientX - rect.left;
      mouse.y = touch.clientY - rect.top;
    }, { passive: true });
    parent.addEventListener('touchend', function () {
      mouse.x = null;
      mouse.y = null;
    });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resize();
        if (reduced) step();
      }, 160);
    });

    // Pause when off-screen or tab hidden (saves battery)
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) start(); else stop();
        });
      }, { threshold: 0.02 }).observe(parent);
    } else {
      start();
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    resize();
    if (reduced) {
      step(); // one static frame, no animation
    } else {
      start();
    }
  }

  initConstellation(document.getElementById('particleCanvas'));
  initConstellation(document.getElementById('ctaCanvas'), { density: 22000, linkDistance: 115 });
})();
