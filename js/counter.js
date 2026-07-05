/**
 * Counter Animation - Animate numbers when in viewport
 * MKT572 Personal Branding Portfolio
 */

const Counter = {
  init() {
    this.counters = document.querySelectorAll('.counter-value');
    this.hasAnimated = new Set();
    this.observer = null;

    if (this.counters.length > 0) {
      this.setupObserver();
    }
  },

  setupObserver() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !this.hasAnimated.has(entry.target)) {
            this.animateCounter(entry.target);
            this.hasAnimated.add(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    this.counters.forEach(counter => this.observer.observe(counter));
  },

  animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const start = performance.now();
    const startValue = 0;

    const update = (currentTime) => {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(startValue + (target - startValue) * eased);

      element.textContent = currentValue + (element.getAttribute('data-suffix') || '');

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  }
};

document.addEventListener('DOMContentLoaded', () => Counter.init());
