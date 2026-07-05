/**
 * Portfolio Filter
 * MKT572 Personal Branding Portfolio
 */

const PortfolioFilter = {
  init() {
    this.filterBtns = document.querySelectorAll('.filter-btn');
    this.projectCards = document.querySelectorAll('.project-card');

    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter');
        this.filterProjects(category, btn);
      });
    });
  },

  filterProjects(category, activeBtn) {
    // Update active button
    this.filterBtns.forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');

    // Filter cards with animation
    this.projectCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');

      if (category === 'all' || cardCategory === category) {
        card.style.display = '';
        // Trigger reflow for animation
        card.offsetHeight;
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        // Hide after transition
        setTimeout(() => {
          if (card.style.opacity === '0') {
            card.style.display = 'none';
          }
        }, 300);
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => PortfolioFilter.init());
