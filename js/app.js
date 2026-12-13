import { icons } from './icons.js';
import { setTheme, currentPref } from './theme.js';

const $ = (s) => document.querySelector(s);
const body = document.body;
const mobile = matchMedia('(max-width: 799px)');
const themes = { light: ['สว่าง', 'sun'], dark: ['มืด', 'moon'], system: ['ตามเครื่อง', 'monitor'] };
const pages = { calendar: 'ปฏิทิน', agenda: 'Agenda', new: 'สร้างนัด', groups: 'กลุ่มของฉัน', members: 'สมาชิก', settings: 'ตั้งค่า' };

document.querySelectorAll('[data-icon]').forEach((el) => el.insertAdjacentHTML('afterbegin', icons[el.dataset.icon]));
document.querySelectorAll('.sidebar a').forEach((a) => (a.title = a.textContent.trim()));

function setDrawer(open) {
  body.classList.toggle('drawer', open);
  $('#view').inert = open;
  syncMenu();
}
function syncMenu() {
  const open = mobile.matches ? body.classList.contains('drawer') : !body.classList.contains('collapsed');
  $('#menuBtn').setAttribute('aria-expanded', open);
}
$('#menuBtn').onclick = () => {
  if (mobile.matches) return setDrawer(!body.classList.contains('drawer'));
  body.classList.toggle('collapsed');
  syncMenu();
};
$('#backdrop').onclick = () => setDrawer(false);
$('#sidebar').onclick = (e) => e.target.closest('a') && setDrawer(false);
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && body.classList.contains('drawer')) { setDrawer(false); $('#menuBtn').focus(); }
});
mobile.addEventListener('change', () => setDrawer(false));

function paintTheme() {
  const [label, icon] = themes[currentPref()];
  $('#themeBtn').innerHTML = icons[icon];
  $('#themeBtn').setAttribute('aria-label', `ธีม: ${label} (กดเพื่อสลับ)`);
  document.querySelectorAll('[data-theme-choice]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.themeChoice === currentPref()));
}
$('#themeBtn').onclick = () => {
  const keys = Object.keys(themes);
  setTheme(keys[(keys.indexOf(currentPref()) + 1) % keys.length]);
};
addEventListener('themechange', paintTheme);

// หน้าในแอป (ข้อความคงที่เท่านั้น ข้อมูลผู้ใช้ให้ใส่ด้วย textContent)
function render() {
  const id = location.hash.slice(1) in pages ? location.hash.slice(1) : 'calendar';
  const content = id === 'settings'
    ? `<fieldset><legend>ธีม</legend>${Object.entries(themes).map(([k, [label, icon]]) =>
        `<button class="choice" data-theme-choice="${k}">${icons[icon]}${label}</button>`).join('')}</fieldset>`
    : '<p class="empty">หน้านี้จะใช้งานได้ในขั้นถัดไป</p>';
  $('#view').innerHTML = `<section class="page"><h2>${pages[id]}</h2>${content}</section>`;
  document.querySelectorAll('.sidebar a').forEach((a) =>
    a.hash === `#${id}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.querySelectorAll('[data-theme-choice]').forEach((b) => (b.onclick = () => setTheme(b.dataset.themeChoice)));
  paintTheme();
}
addEventListener('hashchange', render);
render();
syncMenu();
