const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');
const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

function setTheme(theme) {
  root.dataset.theme = theme;
  const nextTheme = theme === 'light' ? 'dark' : 'light';
  const label = `Switch to ${nextTheme} mode`;
  themeButton.setAttribute('aria-label', label);
  themeButton.setAttribute('title', label);
  document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'light' ? '#f6f5ef' : '#111813');
  localStorage.setItem('portfolio-theme', theme);
}

setTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : systemPrefersLight ? 'light' : 'dark');
themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light'));

document.querySelectorAll('.current-year').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
