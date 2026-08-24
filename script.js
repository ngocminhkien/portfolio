const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const savedTheme = localStorage.getItem('portfolio-theme');

const resetInitialPosition = () => {
  if (window.location.hash) {
    window.history.replaceState(null, document.title, window.location.pathname + window.location.search);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }
};

window.addEventListener('load', () => {
  resetInitialPosition();
  window.setTimeout(resetInitialPosition, 0);
}, { once: true });

function setTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('light-theme', isLight);
  themeToggle.setAttribute('aria-pressed', String(isLight));
  const nextThemeLabel = isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng';
  themeToggle.setAttribute('aria-label', nextThemeLabel);
  themeToggle.setAttribute('title', nextThemeLabel);
  themeIcon.textContent = isLight ? '☾' : '☀';
}

setTheme(savedTheme === 'light' ? 'light' : 'dark');

themeToggle.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
  setTheme(nextTheme);
  localStorage.setItem('portfolio-theme', nextTheme);
});

window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.borderBottomColor = 'var(--primary)';
  } else {
    navbar.style.borderBottomColor = 'var(--border)';
  }
});