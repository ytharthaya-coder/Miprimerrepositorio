/* ════════════════════════════════════════════════════════
   MAMÁ MARIBEL — Día de la Madre
   script.js – Interactions, Animations, Particles
   ════════════════════════════════════════════════════════ */

// ── Letter message ──────────────────────────────────────
const LETTER_TEXT = `Feliz Día de la Madre a la mejor madre del mundo.

Gracias por cada esfuerzo, cada sacrificio que haces por nosotras.

Me siento orgullosa de tenerte como mamá.

Te amo muchísimo, mamá. 🌹`;

// ════════════════════════════════════════════════════════
//  PARTICLE CANVAS — floating hearts & petals
// ════════════════════════════════════════════════════════
const canvas  = document.getElementById('particleCanvas');
const ctx     = canvas.getContext('2d');
let particles = [];
let animId;

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const SYMBOLS = ['❤', '🌸', '✨', '💕', '🌷', '💖', '✦', '🌺'];

function randomParticle(forceTop = false) {
  return {
    x:       Math.random() * canvas.width,
    y:       forceTop ? -30 : Math.random() * canvas.height,
    symbol:  SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    size:    10 + Math.random() * 18,
    speedY:  0.4 + Math.random() * 0.9,
    speedX:  (Math.random() - 0.5) * 0.5,
    opacity: 0.15 + Math.random() * 0.4,
    angle:   Math.random() * Math.PI * 2,
    spin:    (Math.random() - 0.5) * 0.02,
    wave:    Math.random() * Math.PI * 2,
    waveAmp: 0.4 + Math.random() * 0.8,
  };
}

function initParticles() {
  particles = [];
  const count = Math.min(50, Math.floor((canvas.width * canvas.height) / 18000));
  for (let i = 0; i < count; i++) particles.push(randomParticle());
}
initParticles();

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const now = performance.now() * 0.001;

  particles.forEach(p => {
    p.y     += p.speedY;
    p.x     += p.speedX + Math.sin(now + p.wave) * p.waveAmp * 0.5;
    p.angle += p.spin;

    if (p.y > canvas.height + 40 || p.x < -40 || p.x > canvas.width + 40) {
      Object.assign(p, randomParticle(true));
      p.x = Math.random() * canvas.width;
    }

    ctx.save();
    ctx.globalAlpha = p.opacity;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.font = `${p.size}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.symbol, 0, 0);
    ctx.restore();
  });

  animId = requestAnimationFrame(drawParticles);
}
drawParticles();

// ════════════════════════════════════════════════════════
//  SPLASH → MAIN TRANSITION
// ════════════════════════════════════════════════════════
const splash      = document.getElementById('splash');
const mainContent = document.getElementById('mainContent');
const enterBtn    = document.getElementById('enterBtn');

enterBtn.addEventListener('click', () => {
  splash.classList.add('fade-out');
  setTimeout(() => {
    splash.style.display = 'none';
    mainContent.classList.remove('hidden');
    initScrollReveal();
    startEntranceAnimations();
  }, 900);
});

// ════════════════════════════════════════════════════════
//  ENTRANCE ANIMATIONS for main content
// ════════════════════════════════════════════════════════
function startEntranceAnimations() {
  // Trigger visible sections immediately in viewport
  document.querySelectorAll('.fade-in-section').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      el.classList.add('visible');
    }
  });
}

// ════════════════════════════════════════════════════════
//  SCROLL REVEAL
// ════════════════════════════════════════════════════════
function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.12 }
  );

  document.querySelectorAll('.fade-in-section').forEach(el => observer.observe(el));
}

// ════════════════════════════════════════════════════════
//  ENVELOPE / LETTER INTERACTION
// ════════════════════════════════════════════════════════
const envelope    = document.getElementById('envelope');
const letterPaper = document.getElementById('letterPaper');
const letterBody  = document.getElementById('letterBody');
let   letterOpened = false;
let   typeInterval;

envelope.addEventListener('click', openLetter);
envelope.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openLetter(); });
envelope.setAttribute('tabindex', '0');

function openLetter() {
  if (letterOpened) return;
  letterOpened = true;

  // Open flap animation
  envelope.classList.add('open');

  // After flap animation, show letter
  setTimeout(() => {
    envelope.style.marginBottom = '1.5rem';
    letterPaper.style.display   = 'block';
    typewriterEffect(letterBody, LETTER_TEXT, 22);
  }, 750);
}

function typewriterEffect(el, text, speed = 25) {
  let i = 0;
  el.textContent = '';
  el.classList.add('typing');

  typeInterval = setInterval(() => {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
    } else {
      clearInterval(typeInterval);
      el.classList.remove('typing');
    }
  }, speed);
}

// ════════════════════════════════════════════════════════
//  TE AMO MAMÁ — heart burst
// ════════════════════════════════════════════════════════
const loveBtn     = document.getElementById('loveBtn');
const loveMessage = document.getElementById('loveMessage');
const heartBurst  = document.getElementById('heartBurst');
let   burstTimeout;

loveBtn.addEventListener('click', () => {
  triggerHeartBurst(30);

  loveMessage.classList.remove('hidden');

  clearTimeout(burstTimeout);
  burstTimeout = setTimeout(() => {
    loveMessage.classList.add('hidden');
  }, 3500);
});

function triggerHeartBurst(count = 20) {
  heartBurst.classList.remove('hidden');
  heartBurst.innerHTML = '';

  const BURST_SYMBOLS = ['❤', '💖', '💕', '💗', '💓', '🌸', '🌷', '✨'];

  for (let i = 0; i < count; i++) {
    const el   = document.createElement('span');
    el.classList.add('burst-heart');
    el.textContent = BURST_SYMBOLS[Math.floor(Math.random() * BURST_SYMBOLS.length)];

    const startX = 30 + Math.random() * (window.innerWidth - 60);
    const startY = 30 + Math.random() * (window.innerHeight - 60);
    const rot    = (Math.random() - 0.5) * 720 + 'deg';
    const delay  = Math.random() * 0.6;

    el.style.cssText = `
      left: ${startX}px;
      top: ${startY}px;
      --rot: ${rot};
      animation-delay: ${delay}s;
      font-size: ${1.2 + Math.random() * 1.8}rem;
    `;

    heartBurst.appendChild(el);
  }

  setTimeout(() => {
    heartBurst.classList.add('hidden');
  }, 2600);
}

// ════════════════════════════════════════════════════════
//  MUSIC PLAYER
// ════════════════════════════════════════════════════════
const musicBtn = document.getElementById('musicBtn');
const bgMusic  = document.getElementById('bgMusic');
let   playing  = false;

musicBtn.addEventListener('click', async () => {
  if (!playing) {
    try {
      await bgMusic.play();
      playing = true;
      musicBtn.textContent = '🎵 Pausar';
      musicBtn.classList.add('playing');
    } catch (e) {
      // Autoplay blocked — inform user
      musicBtn.textContent = '🔇 No disponible';
    }
  } else {
    bgMusic.pause();
    playing = false;
    musicBtn.textContent = '🎶 Música';
    musicBtn.classList.remove('playing');
  }
});

// ════════════════════════════════════════════════════════
//  AMBIENT BURST on splash hover
// ════════════════════════════════════════════════════════
document.getElementById('splash').addEventListener('mousemove', e => {
  if (Math.random() > 0.97) spawnSplashSparkle(e.clientX, e.clientY);
});

function spawnSplashSparkle(x, y) {
  const el = document.createElement('span');
  el.textContent = ['✨', '💖', '🌸'][Math.floor(Math.random() * 3)];
  el.style.cssText = `
    position: fixed;
    left: ${x}px; top: ${y}px;
    font-size: ${0.8 + Math.random()}rem;
    pointer-events: none;
    z-index: 999;
    animation: spawnFade 1s ease forwards;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}

// Inject keyframe for spawn sparkles dynamically
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
  @keyframes spawnFade {
    from { opacity: 1; transform: translate(-50%, -50%) scale(0.5); }
    to   { opacity: 0; transform: translate(-50%, calc(-50% - 40px)) scale(1.3); }
  }
`;
document.head.appendChild(sparkleStyle);

// ════════════════════════════════════════════════════════
//  EXTRA: Burst hearts also on enter button press
// ════════════════════════════════════════════════════════
enterBtn.addEventListener('click', () => {
  // Small ambient burst on splash before transition
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      spawnSplashSparkle(
        enterBtn.getBoundingClientRect().left + enterBtn.offsetWidth / 2 + (Math.random() - 0.5) * 120,
        enterBtn.getBoundingClientRect().top  + enterBtn.offsetHeight / 2 + (Math.random() - 0.5) * 80
      );
    }, i * 60);
  }
});

// ════════════════════════════════════════════════════════
//  LETTER SECTION: additional falling petals trigger on scroll near
// ════════════════════════════════════════════════════════
const letterSection = document.getElementById('letterSection');
let   petalsBurst   = false;

const petalObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !petalsBurst) {
      petalsBurst = true;
      addExtraParticles(15);
    }
  });
}, { threshold: 0.3 });

// Only observe after main content is shown
function maybePetalObserve() {
  if (letterSection) petalObserver.observe(letterSection);
}
enterBtn.addEventListener('click', () => setTimeout(maybePetalObserve, 1000));

function addExtraParticles(count) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => particles.push(randomParticle(true)), i * 80);
  }
}

// ════════════════════════════════════════════════════════
//  WINDOW RESIZE — reinit particles
// ════════════════════════════════════════════════════════
window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});
