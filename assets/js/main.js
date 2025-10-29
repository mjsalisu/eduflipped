// Basic client-side helpers
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Optional dynamic countdown message
  const countdown = document.getElementById('countdown');
  if (countdown) {
    // Update to a target date if needed
    const target = new Date('2025-12-31T23:59:59Z');
    const tick = () => {
      const now = new Date();
      const diff = target - now;
      if (diff <= 0) {
        countdown.textContent = 'Launching Soon';
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      countdown.textContent = `Launch Target: Q4 2025 • ~${days} days`;
    };
    tick();
    setInterval(tick, 60000);
  }

  // Cursor glow + trailing particles (disabled on touch/coarse pointers or reduced motion)
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarse = window.matchMedia('(pointer: coarse)').matches;
  if (!prefersReduced && !isCoarse) {
    initCursorFx();
  }
});

function initCursorFx() {
  const canvas = document.createElement('canvas');
  canvas.id = 'cursor-fx';
  Object.assign(canvas.style, {
    position: 'fixed',
    left: 0,
    top: 0,
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: 999
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let w, h, dpr;
  const resize = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const particles = [];
  let mouseX = w / 2, mouseY = h / 2;
  let lastX = mouseX, lastY = mouseY;

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    const vx = (mouseX - lastX) * 0.35;
    const vy = (mouseY - lastY) * 0.35;
    spawn(mouseX, mouseY, vx, vy);
    lastX = mouseX;
    lastY = mouseY;
  });

  function spawn(x, y, vx, vy) {
    const count = 8;
    for (let i = 0; i < count; i++) {
      const speed = 0.92 + Math.random() * 0.08;
      particles.push({
        x,
        y,
        vx: vx * (0.4 + Math.random() * 0.6),
        vy: vy * (0.4 + Math.random() * 0.6),
        life: 1,
        size: 2 + Math.random() * 3,
        hue: 185 + Math.random() * 50, // cyan-green hues
        decay: 0.015 + Math.random() * 0.02,
        speed
      });
    }
  }

  function drawGlow() {
    const r = 30;
    const g = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, r);
    g.addColorStop(0, 'rgba(56, 189, 248, 0.80)');
    g.addColorStop(1, 'rgba(56, 189, 248, 0.00)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(mouseX, mouseY, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function loop() {
    ctx.clearRect(0, 0, w, h);
    drawGlow();
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      p.vx *= p.speed; p.vy *= p.speed;
      p.life -= p.decay;
      if (p.life <= 0) { particles.splice(i, 1); continue; }

      ctx.fillStyle = `hsla(${p.hue}, 90%, 60%, ${p.life})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();
}