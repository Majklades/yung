// Načítá se v <head>, aby se motiv nastavil před vykreslením stránky.
const themeSettings = document.documentElement.dataset;
const themePreferenceKey = themeSettings.themeStorageKey || 'site-theme';
const defaultTheme = themeSettings.themeDefault;
const systemTheme = window.matchMedia('(prefers-color-scheme: light)');
let savedTheme = null;
let themeToggle = null;

try {
  const storedTheme = localStorage.getItem(themePreferenceKey);
  if (storedTheme === 'light' || storedTheme === 'dark') {
    savedTheme = storedTheme;
  }
} catch (error) {
  console.warn('Unable to read the saved theme preference.', error);
}

const syncToggleLabel = (theme) => {
  if (!themeToggle) return;
  const label = `Přepnout na ${theme === 'dark' ? 'světlý' : 'tmavý'} režim`;
  themeToggle.setAttribute('aria-label', label);
  themeToggle.title = label;
};

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const themeColorValue = themeSettings[theme === 'light' ? 'themeColorLight' : 'themeColorDark'];
  if (themeColor && themeColorValue) {
    themeColor.content = themeColorValue;
  }
  syncToggleLabel(theme);
};

applyTheme(savedTheme || defaultTheme || (systemTheme.matches ? 'light' : 'dark'));

document.addEventListener('DOMContentLoaded', () => {
  themeToggle = document.querySelector('.theme-toggle');
  if (!themeToggle) return;

  syncToggleLabel(document.documentElement.dataset.theme);
  themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    savedTheme = theme;
    applyTheme(theme);
    try {
      localStorage.setItem(themePreferenceKey, theme);
    } catch (error) {
      console.warn('Unable to save the theme preference.', error);
    }
  });
});

systemTheme.addEventListener('change', (event) => {
  if (!savedTheme && !defaultTheme) {
    applyTheme(event.matches ? 'light' : 'dark');
  }
});
