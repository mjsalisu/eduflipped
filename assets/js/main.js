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
});