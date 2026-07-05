/**
 * Theme Toggle - Dark/Light Mode
 * MKT572 Personal Branding Portfolio
 */

const ThemeManager = {
  init() {
    this.themeToggle = document.getElementById('theme-toggle');
    this.themeIcon = document.getElementById('theme-icon');
    this.html = document.documentElement;

    // Load saved preference or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.setTheme(prefersDark ? 'dark' : 'light');
    }

    // Toggle click handler
    this.themeToggle.addEventListener('click', () => this.toggleTheme());

    // Listen for system changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        this.setTheme(e.matches ? 'dark' : 'light');
      }
    });
  },

  setTheme(theme) {
    if (theme === 'dark') {
      this.html.classList.add('dark');
      this.themeIcon.className = 'fas fa-sun';
      localStorage.setItem('theme', 'dark');
    } else {
      this.html.classList.remove('dark');
      this.themeIcon.className = 'fas fa-moon';
      localStorage.setItem('theme', 'light');
    }
  },

  toggleTheme() {
    const isDark = this.html.classList.contains('dark');
    this.setTheme(isDark ? 'light' : 'dark');
  }
};

document.addEventListener('DOMContentLoaded', () => ThemeManager.init());
