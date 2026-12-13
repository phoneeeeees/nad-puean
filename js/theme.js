const media = matchMedia('(prefers-color-scheme: dark)');
export function getTheme() {
  try { return localStorage.getItem('theme') || 'system'; } catch { return 'system'; }
}
let pref = getTheme();
export const currentPref = () => pref;
export function setTheme(value = pref) {
  pref = value;
  try { localStorage.setItem('theme', value); } catch {}
  const dark = value === 'dark' || (value === 'system' && media.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name=theme-color]').content = dark ? '#1b1a2e' : '#ffffff';
  dispatchEvent(new Event('themechange'));
}
media.addEventListener('change', () => setTheme());
