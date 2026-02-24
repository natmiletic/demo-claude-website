// ============================================
// GSAP REGISTRATION
// ============================================
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroAnimations();
  initFeatureAnimations();
  initShuffler();
  initTypewriter();
  initScheduler();
  initPhilosophy();
  initProtocolStacking();
  initProtocolAnimations();
  initPricingAnimations();
});

// ============================================
// NAVBAR LOGIC
// ============================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hero = document.getElementById('hero');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  // Morph navbar on scroll past hero
  ScrollTrigger.create({
    trigger: hero,
    start: 'bottom top+=80',
    onEnter: () => navbar.classList.add('scrolled'),
    onLeaveBack: () => navbar.classList.remove('scrolled'),
  });

  // Mobile menu toggle
  menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('menu-open');
    mobileMenu.classList.toggle('hidden');
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('menu-open');
      mobileMenu.classList.add('hidden');
    });
  });
}

// ============================================
// HERO ANIMATIONS
// ============================================
function initHeroAnimations() {
  const heroElements = document.querySelectorAll('[data-hero-animate]');

  gsap.from(heroElements, {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.08,
    ease: 'power3.out',
    delay: 0.3,
  });
}

// ============================================
// FEATURE SECTION ANIMATIONS
// ============================================
function initFeatureAnimations() {
  // Header fade in
  gsap.from('[data-feature-header]', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '[data-feature-header]',
      start: 'top 85%',
    },
  });

  // Cards stagger in
  gsap.from('[data-feature-card]', {
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#features .grid',
      start: 'top 80%',
    },
  });
}

// ============================================
// FEATURE CARD 1 — DIAGNOSTIC SHUFFLER
// ============================================
function initShuffler() {
  const cards = Array.from(document.querySelectorAll('.shuffler-card'));
  if (cards.length === 0) return;

  let order = [0, 1, 2];

  function positionCards() {
    cards.forEach((card, i) => {
      const pos = order.indexOf(i);
      const yOffset = pos * 16;
      const scale = 1 - pos * 0.04;
      const zIndex = 3 - pos;

      card.style.transform = `translateX(-50%) translateY(${yOffset}px) scale(${scale})`;
      card.style.zIndex = zIndex;
      card.style.opacity = pos === 2 ? 0.5 : 1;
    });
  }

  positionCards();

  setInterval(() => {
    // Move front card to back
    const front = order.shift();
    order.push(front);
    positionCards();
  }, 3000);
}

// ============================================
// FEATURE CARD 2 — TELEMETRY TYPEWRITER
// ============================================
function initTypewriter() {
  const feed = document.getElementById('typewriter-feed');
  const cursor = document.getElementById('typewriter-cursor');

  const messages = [
    '> Initializing design system...',
    '> Loading component library [v3.2.1]',
    '> Mapping interaction patterns...',
    '> Gesture velocity: 0.42px/ms',
    '> Easing curve: cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    '> Frame budget: 16.67ms ✓',
    '> Layout shift: 0.002 (excellent)',
    '> Rendering pipeline: optimized',
    '> Animation queue: 12 scheduled',
    '> Scroll jank: none detected',
    '> Typography scale: 1.250 ratio',
    '> Color contrast: AAA compliant',
  ];

  let msgIndex = 0;
  let charIndex = 0;
  let currentLine = null;

  function type() {
    if (msgIndex >= messages.length) {
      msgIndex = 0;
      // Clear old lines, keep last 4
      while (feed.children.length > 4) {
        feed.removeChild(feed.firstChild);
      }
    }

    if (charIndex === 0) {
      currentLine = document.createElement('div');
      currentLine.className = 'typewriter-line';
      feed.appendChild(currentLine);
    }

    const msg = messages[msgIndex];
    currentLine.textContent = msg.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex >= msg.length) {
      charIndex = 0;
      msgIndex++;
      setTimeout(type, 1200);
    } else {
      const delay = 20 + Math.random() * 30;
      setTimeout(type, delay);
    }

    // Keep feed scrolled to bottom
    feed.scrollTop = feed.scrollHeight;
  }

  type();
}

// ============================================
// FEATURE CARD 3 — CURSOR PROTOCOL SCHEDULER
// ============================================
function initScheduler() {
  const cursor = document.getElementById('scheduler-cursor');
  const days = document.querySelectorAll('.scheduler-day');
  const saveBtn = document.getElementById('scheduler-save');

  if (!cursor || days.length === 0) return;

  function runSequence() {
    // Reset all days
    days.forEach(d => d.classList.remove('active'));
    saveBtn.classList.remove('active');

    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(runSequence, 2000);
      },
    });

    // Cursor appears
    tl.to(cursor, { opacity: 1, duration: 0.3, ease: 'power2.out' });

    // Click day 2 (index 1)
    const day2 = days[1];
    const day2Rect = day2.getBoundingClientRect();
    const parentRect = day2.closest('.feature-card').querySelector('.bg-white').getBoundingClientRect();

    tl.to(cursor, {
      x: day2Rect.left - parentRect.left + day2Rect.width / 2,
      y: day2Rect.top - parentRect.top + day2Rect.height / 2,
      duration: 0.6,
      ease: 'power2.inOut',
    });
    tl.to(cursor, { scale: 0.85, duration: 0.1 });
    tl.call(() => day2.classList.add('active'));
    tl.to(cursor, { scale: 1, duration: 0.15, ease: 'back.out(2)' });

    // Click day 4 (index 3)
    const day4 = days[3];
    const day4Rect = day4.getBoundingClientRect();
    tl.to(cursor, {
      x: day4Rect.left - parentRect.left + day4Rect.width / 2,
      y: day4Rect.top - parentRect.top + day4Rect.height / 2,
      duration: 0.5,
      ease: 'power2.inOut',
    }, '+=0.3');
    tl.to(cursor, { scale: 0.85, duration: 0.1 });
    tl.call(() => day4.classList.add('active'));
    tl.to(cursor, { scale: 1, duration: 0.15, ease: 'back.out(2)' });

    // Click day 6 (index 5)
    const day6 = days[5];
    const day6Rect = day6.getBoundingClientRect();
    tl.to(cursor, {
      x: day6Rect.left - parentRect.left + day6Rect.width / 2,
      y: day6Rect.top - parentRect.top + day6Rect.height / 2,
      duration: 0.5,
      ease: 'power2.inOut',
    }, '+=0.3');
    tl.to(cursor, { scale: 0.85, duration: 0.1 });
    tl.call(() => day6.classList.add('active'));
    tl.to(cursor, { scale: 1, duration: 0.15, ease: 'back.out(2)' });

    // Move to Save button
    const saveRect = saveBtn.getBoundingClientRect();
    tl.to(cursor, {
      x: saveRect.left - parentRect.left + saveRect.width / 2,
      y: saveRect.top - parentRect.top + saveRect.height / 2,
      duration: 0.5,
      ease: 'power2.inOut',
    }, '+=0.4');
    tl.to(cursor, { scale: 0.85, duration: 0.1 });
    tl.call(() => saveBtn.classList.add('active'));
    tl.to(cursor, { scale: 1, duration: 0.15, ease: 'back.out(2)' });

    // Cursor fades out
    tl.to(cursor, { opacity: 0, duration: 0.4, ease: 'power2.out' }, '+=0.6');
  }

  // Start after a brief delay
  setTimeout(runSequence, 1500);
}

// ============================================
// PHILOSOPHY — WORD-BY-WORD REVEAL
// ============================================
function initPhilosophy() {
  // Parallax background
  const bg = document.getElementById('philosophy-bg');
  if (bg) {
    gsap.to(bg.querySelector('img'), {
      y: -80,
      ease: 'none',
      scrollTrigger: {
        trigger: '#philosophy',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });
  }

  // Split text into words, preserving existing HTML elements
  const lines = document.querySelectorAll('.philosophy-line');
  lines.forEach(line => {
    const fragment = document.createDocumentFragment();

    Array.from(line.childNodes).forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE && node.hasAttribute('data-philosophy-keep')) {
        // Wrap the entire preserved element as a single word
        const wrapper = document.createElement('span');
        wrapper.className = 'word';
        const inner = document.createElement('span');
        inner.className = 'word-inner';
        inner.appendChild(node.cloneNode(true));
        wrapper.appendChild(inner);
        fragment.appendChild(document.createTextNode(' '));
        fragment.appendChild(wrapper);
        fragment.appendChild(document.createTextNode(' '));
      } else if (node.nodeType === Node.TEXT_NODE) {
        const words = node.textContent.split(/(\s+)/);
        words.forEach(word => {
          if (word.trim() === '') {
            fragment.appendChild(document.createTextNode(' '));
            return;
          }
          const wrapper = document.createElement('span');
          wrapper.className = 'word';
          const inner = document.createElement('span');
          inner.className = 'word-inner';
          inner.textContent = word;
          wrapper.appendChild(inner);
          fragment.appendChild(wrapper);
        });
      }
    });

    line.innerHTML = '';
    line.appendChild(fragment);
  });

  // Animate words
  gsap.from('.philosophy-line .word-inner', {
    y: '100%',
    opacity: 0,
    duration: 0.6,
    stagger: 0.03,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#philosophy',
      start: 'top 60%',
    },
  });
}

// ============================================
// PROTOCOL — STICKY STACKING CARDS
// ============================================
function initProtocolStacking() {
  const cards = document.querySelectorAll('.protocol-card');
  if (cards.length === 0) return;

  cards.forEach((card, i) => {
    if (i === cards.length - 1) return; // Skip last card

    ScrollTrigger.create({
      trigger: card,
      start: 'top top',
      end: () => `+=${card.offsetHeight}`,
      pin: true,
      pinSpacing: true,
    });

    // Scale/blur/fade the card as next one enters
    gsap.to(card, {
      scale: 0.92,
      filter: 'blur(8px)',
      opacity: 0.5,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: cards[i + 1],
        start: 'top bottom',
        end: 'top top',
        scrub: 1,
      },
    });
  });
}

// ============================================
// PROTOCOL — CARD CANVAS ANIMATIONS
// ============================================
function initProtocolAnimations() {
  // 1. Rotating geometric helix
  const helix = document.getElementById('geo-helix');
  if (helix) {
    gsap.to(helix, {
      rotation: 360,
      duration: 30,
      repeat: -1,
      ease: 'none',
      transformOrigin: 'center center',
    });
  }
}

// ============================================
// PRICING ANIMATIONS
// ============================================
function initPricingAnimations() {
  gsap.from('[data-pricing-card]', {
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#pricing .grid',
      start: 'top 80%',
    },
  });
}
