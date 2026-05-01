/**
 * Theme Manager - Centralized theme handling
 */

export const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
};

export const applyTheme = (mode) => {
  const html = document.documentElement;
  
  if (mode === THEME_MODES.DARK) {
    html.classList.add('dark');
    document.body.style.colorScheme = 'dark';
  } else {
    html.classList.remove('dark');
    document.body.style.colorScheme = 'light';
  }

  localStorage.setItem('theme-mode', mode);
};

export const getSystemTheme = () => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? THEME_MODES.DARK
    : THEME_MODES.LIGHT;
};

export const getSavedTheme = () => {
  return localStorage.getItem('theme-mode') || getSystemTheme();
};

export const observeSystemTheme = (callback) => {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', (e) => {
    callback(e.matches ? THEME_MODES.DARK : THEME_MODES.LIGHT);
  });
};