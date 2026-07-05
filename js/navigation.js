/**
 * Navigation - Sticky Nav, Active Section, Mobile Menu, Smooth Scroll
 * MKT572 Personal Branding Portfolio
 */

const Navigation = {
  init() {
    this.nav = document.getElementById('navbar');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.mobileMenuBtn = document.getElementById('mobile-menu-btn');
    this.mobileMenu = document.getElementById('mobile-menu');
    this.mobileLinks = document.querySelectorAll('.mobile-nav-link');
    this.backToTop = document.getElementById('back-to-top');
    this.sections = document.querySelectorAll('section[id]');

    this.bindEvents();
    this.onScroll(); // Initial check
  },

  bindEvents() {
    // Scroll: sticky nav shadow + active section + back to top
    window.addEventListener('scroll', () => this.onScroll(), { passive: true });

    // Mobile menu toggle
    this.mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());

    // Close mobile menu on link click
    this.mobileLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMobileMenu());
    });

    // Back to top
    this.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          const navHeight = this.nav.offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      });
    });
  },

  onScroll() {
    const scrollY = window.pageYOffset;

    // Nav shadow on scroll
    if (scrollY > 10) {
      this.nav.classList.add('shadow-lg');
    } else {
      this.nav.classList.remove('shadow-lg');
    }

    // Back to top visibility
    if (scrollY > 500) {
      this.backToTop.classList.add('visible');
    } else {
      this.backToTop.classList.remove('visible');
    }

    // Active section detection
    let current = '';
    this.sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    this.navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  },

  toggleMobileMenu() {
    this.mobileMenu.classList.toggle('hidden');
    const icon = this.mobileMenuBtn.querySelector('i');
    if (this.mobileMenu.classList.contains('hidden')) {
      icon.className = 'fas fa-bars';
    } else {
      icon.className = 'fas fa-times';
    }
  },

  closeMobileMenu() {
    this.mobileMenu.classList.add('hidden');
    this.mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
  }
};

document.addEventListener('DOMContentLoaded', () => Navigation.init());
