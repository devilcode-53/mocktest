/* =====================================================
   TestAce – Mock Test Platform
   script.js
   ===================================================== */


/* ═══════════════════════════════════════════════════
   1. STICKY NAVBAR — add shadow on scroll
   ═══════════════════════════════════════════════════ */
const navbar = document.getElementById('nb');

window.addEventListener('scroll', function () {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});


/* ═══════════════════════════════════════════════════
   2. HAMBURGER MENU — toggle mobile menu open/close
   ═══════════════════════════════════════════════════ */
const hamBtn  = document.getElementById('ham');
const mobMenu = document.getElementById('mm');

hamBtn.addEventListener('click', function () {
  const isOpen = mobMenu.classList.toggle('open');
  const spans  = hamBtn.querySelectorAll('span');

  // Animate hamburger → X
  spans[0].style.transform  = isOpen ? 'translateY(7px) rotate(45deg)'  : '';
  spans[1].style.opacity    = isOpen ? '0' : '1';
  spans[2].style.transform  = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
});

// Close mobile menu when any link inside is clicked
mobMenu.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    mobMenu.classList.remove('open');
    hamBtn.querySelectorAll('span').forEach(function (span) {
      span.style.transform = '';
      span.style.opacity   = '1';
    });
  });
});


/* ═══════════════════════════════════════════════════
   3. COUNTDOWN TIMERS — live quiz countdowns
   ═══════════════════════════════════════════════════ */

/**
 * startCountdown
 * @param {string} elementId  - id of the DOM element to update
 * @param {number} totalSecs  - starting value in seconds
 */
function startCountdown(elementId, totalSecs) {
  const el = document.getElementById(elementId);
  if (!el) return;

  let remaining = totalSecs;

  function formatTime(s) {
    const h  = Math.floor(s / 3600);
    const m  = Math.floor((s % 3600) / 60);
    const sc = s % 60;
    return [h, m, sc]
      .map(function (v) { return String(v).padStart(2, '0'); })
      .join(':');
  }

  // Set initial display immediately (no 1-second delay)
  el.textContent = formatTime(remaining);

  const interval = setInterval(function () {
    remaining -= 1;

    if (remaining <= 0) {
      el.textContent = '00:00:00';
      clearInterval(interval);
      return;
    }

    el.textContent = formatTime(remaining);
  }, 1000);
}

// JEE Mains live quiz  — 1 hr 24 min 38 sec remaining
startCountdown('t1', 5078);

// NEET Biology live quiz — 47 min 12 sec remaining
startCountdown('t2', 2832);

// UPSC Prelims upcoming — 2 hr 15 min until start
startCountdown('t3', 8100);


/* ═══════════════════════════════════════════════════
   4. SMOOTH SCROLL — active nav link highlight
   ═══════════════════════════════════════════════════ */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-ul a');

function highlightNavLink() {
  let currentId = '';
  const scrollPos = window.scrollY + 80; // offset for sticky navbar height

  sections.forEach(function (section) {
    if (section.offsetTop <= scrollPos) {
      currentId = section.getAttribute('id');
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove('act');
    if (link.getAttribute('href') === '#' + currentId) {
      link.classList.add('act');
    }
  });
}

window.addEventListener('scroll', highlightNavLink);


/* ═══════════════════════════════════════════════════
   5. NEWSLETTER FORM — basic validation & feedback
   ═══════════════════════════════════════════════════ */
const nlForm  = document.querySelector('.nl-form');
const nlInput = document.querySelector('.nl-input');
const nlBtn   = document.querySelector('.nl-btn');

if (nlForm && nlInput && nlBtn) {
  nlBtn.addEventListener('click', function () {
    const email = nlInput.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      nlInput.style.borderColor = 'rgba(255,96,88,0.6)';
      nlInput.placeholder = 'Please enter a valid email';
      nlInput.value = '';
      return;
    }

    // Success state
    nlBtn.textContent   = '✓ Subscribed!';
    nlBtn.style.background = '#059669';
    nlInput.value       = '';
    nlInput.placeholder = 'your@email.com';
    nlInput.style.borderColor = '';
    nlInput.disabled    = true;
    nlBtn.disabled      = true;
  });

  // Reset border on typing
  nlInput.addEventListener('input', function () {
    nlInput.style.borderColor = '';
  });
}


/* ═══════════════════════════════════════════════════
   6. "ENROLL NOW" & "START TEST" BUTTON RIPPLE EFFECT
   ═══════════════════════════════════════════════════ */
document.querySelectorAll('.btn').forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    // Remove any existing ripple
    const existing = btn.querySelector('.ripple');
    if (existing) existing.remove();

    const ripple = document.createElement('span');
    const rect   = btn.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);

    ripple.classList.add('ripple');
    ripple.style.cssText = [
      'position:absolute',
      'border-radius:50%',
      'transform:scale(0)',
      'animation:rippleAnim 0.5s linear',
      'background:rgba(255,255,255,0.25)',
      'pointer-events:none',
      'width:'  + size + 'px',
      'height:' + size + 'px',
      'left:'   + (e.clientX - rect.left - size / 2) + 'px',
      'top:'    + (e.clientY - rect.top  - size / 2) + 'px'
    ].join(';');

    // Ensure btn is positioned for absolute child
    if (getComputedStyle(btn).position === 'static') {
      btn.style.position = 'relative';
    }
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);

    ripple.addEventListener('animationend', function () {
      ripple.remove();
    });
  });
});

// Inject ripple keyframes into <head> once
(function injectRippleStyle() {
  if (document.getElementById('ripple-style')) return;
  const style = document.createElement('style');
  style.id = 'ripple-style';
  style.textContent = '@keyframes rippleAnim { to { transform:scale(4); opacity:0; } }';
  document.head.appendChild(style);
})();
