const time = document.querySelector('#local-time');
const gelendzhikTime = new Intl.DateTimeFormat('ru-RU', {
  timeZone: 'Europe/Moscow',
  hour: '2-digit',
  minute: '2-digit',
});
function updateClock() {
  const now = new Date();
  time.dateTime = now.toISOString();
  time.textContent = gelendzhikTime.format(now);
}
updateClock();
setInterval(updateClock, 15_000);

const overlay = document.querySelector('#pitpad');
const panel = overlay.querySelector('.project-panel');
const close = overlay.querySelector('.preview-close');
const projects = document.querySelector('.projects-link');
const main = document.querySelector('main');
const contacts = document.querySelector('.contact-nav');
const about = document.querySelector('.about-link');
const stage = document.querySelector('#keychain');
let opener = null;
const header = document.querySelector('.site-header');
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
}).observe(header);

function updatePreview() {
  const open = ['#pitpad', '#projects', '#project-pitpad'].includes(location.hash);
  if (open === !overlay.hidden) return;
  overlay.hidden = !open;
  document.body.classList.toggle('preview-open', open);
  main.inert = open;
  contacts.inert = open;
  about.inert = open;
  if (open) {
    projects.setAttribute('aria-current', 'location');
    overlay.scrollTop = 0;
    close.focus({ preventScroll: true });
  } else {
    projects.removeAttribute('aria-current');
    (opener?.isConnected ? opener : projects).focus({ preventScroll: true });
    opener = null;
  }
}

function dismissPreview() {
  history.replaceState(null, '', location.pathname + location.search);
  updatePreview();
}

projects.addEventListener('click', event => {
  if (overlay.hidden) return;
  event.preventDefault();
  close.focus();
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[href="#pitpad"]');
  if (link && overlay.hidden) opener = link;
});
close.addEventListener('click', dismissPreview);
overlay.addEventListener('click', event => {
  if (event.target === overlay) dismissPreview();
});
document.addEventListener('keydown', event => {
  if (overlay.hidden) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    dismissPreview();
  }
  if (event.key !== 'Tab') return;
  const items = [...panel.querySelectorAll('button, a[href]')];
  const next = event.shiftKey ? -1 : 1;
  const current = items.indexOf(document.activeElement);
  event.preventDefault();
  items[(current < 0 ? (event.shiftKey ? items.length - 1 : 0) : (current + next + items.length) % items.length)].focus();
});
addEventListener('hashchange', updatePreview);
updatePreview();

const links = Object.fromEntries([...stage.querySelectorAll('.charm-link')].map(link => [link.classList[1], link]));
import('./keychain.js').then(({ mountKeychain }) => {
  mountKeychain(stage, {
    onActivate: (id) => {
      if (id === 'kart') {
        opener = links.kart;
        location.hash = 'pitpad';
      } else {
        links[id]?.click();
      }
    },
    onReady: () => stage.classList.add('is-ready'),
  });
}).catch(error => {
  console.warn('Keychain preview unavailable', error);
});
