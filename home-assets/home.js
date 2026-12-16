import { mountGlassOptics } from './glass-optics.js';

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

const projects = [
  { id: 'sber', title: 'ИНТЦ «Сириус»', description: 'Цифровая афиша мероприятий. Командный проект за сутки на воркшопе «Макет+» от Сбера и aaa.design.',
    tags: ['Воркшоп', 'Командный проект'], image: 'home-assets/sirius-home.webp', certificate: true },
  { id: 'april', title: 'Апрель', description: 'Проект для сети аптек «Апрель»',
    tags: ['Аптека'], image: 'home-assets/project-april.webp', prototype: 'https://pitta-dsgn.github.io/uxtest/' },
  { id: 'kart', title: 'Pitpad', description: 'Веб-платформа\nдля менеджеров команд картинга',
    tags: ['Responsive', 'B2C', 'SaaS', 'В разработке'], image: 'home-assets/phones.png', href: 'pitboard/' },
  { id: 'hmi', title: 'ТКЗ — HMI', description: 'Интерфейс управления судовым краном-манипулятором',
    tags: ['B2B', 'HMI', '2023–2025'], image: 'home-assets/project-hmi.webp', href: 'hmi/' },
  { id: 'trophy', title: 'Design Boost', description: 'Два первых места в дизайн-челленджах Т-Банка',
    tags: ['2 первых места', 'Design challenge'], image: 'home-assets/project-trophy.webp', prototype: 'https://pitta-dsgn.github.io/taya/' },
  { id: 'star', title: 'Концепты', description: 'Дизайн-эксперименты с иконками для мобильных приложений',
    tags: ['UI', 'Иконки', '30 days 30 icons'], image: 'home-assets/project-star.webp' },
];
const hashFor = id => id === 'kart' ? '#pitpad' : '#preview-' + id;
const aliases = new Map([['#projects', 'kart'], ['#project-pitpad', 'kart'], ['#project-bank', 'sber'], ['#project-hmi', 'hmi']]);
const lookup = new Map([...projects.map((project, index) => [hashFor(project.id), index]),
  ...[...aliases].map(([hash, id]) => [hash, projects.findIndex(project => project.id === id)])]);

const overlay = document.querySelector('#project-preview');
const panel = overlay.querySelector('.project-panel');
const close = overlay.querySelector('.preview-close');
const projectsLink = document.querySelector('.projects-link');
const main = document.querySelector('main');
const contacts = document.querySelector('.contact-nav');
const about = document.querySelector('.about-link');
const stage = document.querySelector('#keychain');
const art = document.querySelector('.preview-art');
const image = document.querySelector('#preview-image');
const title = document.querySelector('#preview-title');
const description = document.querySelector('#preview-description');
const copy = document.querySelector('.preview-copy');
const tags = document.querySelector('.tags');
const caseLink = document.querySelector('.case-details');
const prototypeLink = document.querySelector('.prototype-link');
const certificateLink = document.querySelector('.preview-certificate');
const casePending = document.querySelector('.case-pending');
const position = document.querySelector('.preview-position');
const modelStage = document.querySelector('.preview-models');
const detailStage = document.querySelector('.preview-hero-model');
const soloIds = ['april'];
const charmButtons = document.querySelector('.preview-charm-buttons');
// The six circles from Ellipse 770, relative to the union's upper-left corner.
const wheelSlots = [[0, 0, 104], [25.17, 72.10, 128], [81.91, 126.91, 200],
  [239.30, 214.53, 128], [342.86, 238.02, 104], [428.88, 240.10, 88]];
const centerSlot = 2;
const wheelWidth = 516.88;
const wheelHeight = 342.54;
const wheelDuration = 440;
const plateAngles = [106, 125, 145, 169, 191, 212];
mountGlassOptics(panel);

function placeOnWheel(button, slot) {
  const [x, y, diameter] = wheelSlots[slot];
  button.style.left = (x / wheelWidth * 100) + '%';
  button.style.top = (y / wheelHeight * 100) + '%';
  button.style.width = (diameter / wheelWidth * 100) + '%';
  button.style.setProperty('--plate-angle', plateAngles[slot] + 'deg');
}

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let opener = null;
let active = -1;
let closeTimer;
let animateDirection = 0;
let updateModels;
let updateDetailModel;

const header = document.querySelector('.site-header');
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
}).observe(header);

const modelButtons = projects.map((project, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'preview-charm';
  button.dataset.charm = project.id;
  button.setAttribute('aria-label', project.title);
  button.title = project.title;
  button.addEventListener('click', () => selectProject(index));
  charmButtons.append(button);
  return button;
});

function rotateWheel(index, animate) {
  modelButtons.forEach((button, i) => {
    const next = (i - index + centerSlot + projects.length) % projects.length;
    const previous = Number(button.dataset.slot);
    const wraps = Number.isFinite(previous) && Math.abs(next - previous) > 3;
    button.classList.toggle('wheel-jump', !animate || wraps);
    placeOnWheel(button, next);
    button.dataset.slot = next;
    button.setAttribute('aria-pressed', String(i === index));
    if (animate && wraps) {
      button.animate([{ opacity: 0 }, { opacity: 1 }], { duration: wheelDuration, easing: 'ease-out' });
    }
  });
}

function swapProject(index, wasOpen) {
  const project = projects[index];
  title.textContent = project.title;
  description.textContent = project.description;
  tags.replaceChildren(...project.tags.map(label => {
    const tag = document.createElement('li');
    tag.textContent = label;
    return tag;
  }));
  image.src = project.image;
  certificateLink.hidden = !project.certificate;
  art.classList.toggle('has-certificate', Boolean(project.certificate));
  prototypeLink.hidden = !project.prototype;
  if (project.prototype) prototypeLink.href = project.prototype;
  image.alt = soloIds.includes(project.id) ? 'Подвеска проекта «' + project.title + '»' : 'Экраны проекта «' + project.title + '»';
  detailStage.hidden = !soloIds.includes(project.id);
  if (!detailStage.hidden) updateDetailModel?.(project.id);
  caseLink.hidden = !project.href;
  if (project.href) caseLink.href = project.href;
  casePending.hidden = Boolean(project.href);
  rotateWheel(index, wasOpen && !reduceMotion.matches);
  position.textContent = project.title + ', ' + (index + 1) + ' из ' + projects.length;
  updateModels?.(project.id, wasOpen && !reduceMotion.matches ? wheelDuration : 0);
}

function showPreview(index) {
  clearTimeout(closeTimer);
  const wasOpen = active !== -1;
  if (active === index) return;
  active = index;
  overlay.hidden = false;
  overlay.classList.remove('is-closing');
  document.body.classList.add('preview-open');
  main.inert = contacts.inert = about.inert = true;
  projectsLink.setAttribute('aria-current', 'location');
  overlay.scrollTop = 0;
  swapProject(index, wasOpen);
  if (!wasOpen) {
    panel.focus({ preventScroll: true });
    if (!reduceMotion.matches) {
      panel.getAnimations().forEach(animation => animation.cancel());
      panel.animate([
        { opacity: .14, transform: 'translateY(25px) scale(.958,.91)', borderRadius: '100px' },
        { opacity: 1, transform: 'translateY(-3px) scale(1.008,1.005)', offset: .69 },
        { opacity: 1, transform: 'none' },
      ], { duration: 540, easing: 'cubic-bezier(.18,.73,.26,1)' });
    }
  } else if (!reduceMotion.matches) {
    const direction = animateDirection || 1;
    for (const element of [art, copy]) element.getAnimations().forEach(animation => animation.cancel());
    const timing = { duration: 290, easing: 'ease-out' };
    art.animate([{ opacity: .18, transform: 'translateY(' + 12 * direction + 'px)' },
      { opacity: 1, transform: 'none' }], timing);
    copy.animate([{ opacity: .18 }, { opacity: 1 }], timing);
  }
  animateDirection = 0;
}

function hidePreview() {
  if (active === -1) return;
  active = -1;
  panel.getAnimations().forEach(animation => animation.cancel());
  overlay.classList.add('is-closing');
  const finish = () => {
    overlay.hidden = true;
    overlay.classList.remove('is-closing');
    document.body.classList.remove('preview-open');
    main.inert = contacts.inert = about.inert = false;
    projectsLink.removeAttribute('aria-current');
    (opener?.isConnected ? opener : projectsLink).focus({ preventScroll: true });
    opener = null;
  };
  if (reduceMotion.matches) finish();
  else closeTimer = setTimeout(finish, 200);
}

function syncPreview() {
  const index = lookup.get(location.hash);
  if (index === undefined) hidePreview();
  else showPreview(index);
}

function selectProject(index, push = false) {
  const hash = hashFor(projects[index].id);
  if (push) history.pushState(null, '', hash);
  else history.replaceState(null, '', hash);
  syncPreview();
}

function stepProject(direction) {
  if (active === -1) return;
  animateDirection = direction;
  selectProject((active + direction + projects.length) % projects.length);
}

function dismissPreview() {
  history.replaceState(null, '', location.pathname + location.search);
  syncPreview();
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  const index = lookup.get(link?.hash);
  if (index === undefined || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (active === -1) opener = link;
  selectProject(index, active === -1);
});
close.addEventListener('click', dismissPreview);
overlay.addEventListener('click', event => {
  if (event.target === overlay) dismissPreview();
});

let wheelTotal = 0;
let lastWheel = 0;
let wheelLatched = false;
overlay.addEventListener('wheel', event => {
  if (active === -1 || event.ctrlKey) return;
  const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
  if (!horizontal && matchMedia('(max-width: 800px)').matches && overlay.scrollHeight > overlay.clientHeight + 4) return;
  event.preventDefault();
  if (event.timeStamp - lastWheel > 140) {
    wheelTotal = 0;
    wheelLatched = false;
  }
  lastWheel = event.timeStamp;
  if (wheelLatched) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? overlay.clientHeight : 1;
  wheelTotal += (horizontal ? event.deltaX : event.deltaY) * unit;
  if (Math.abs(wheelTotal) >= 38) {
    wheelLatched = true;
    stepProject(Math.sign(wheelTotal));
  }
}, { passive: false });

let swipe;
panel.addEventListener('touchstart', event => {
  const touch = event.touches[0];
  swipe = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
}, { passive: true });
panel.addEventListener('touchcancel', () => { swipe = null; });
panel.addEventListener('touchend', event => {
  if (!swipe) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - swipe.x;
  const dy = touch.clientY - swipe.y;
  if (Math.abs(dx) >= 45 && Math.abs(dx) > 1.65 * Math.abs(dy)) stepProject(-Math.sign(dx));
  swipe = null;
}, { passive: true });

document.addEventListener('pointerdown', () => {
  document.documentElement.classList.remove('keyboard-navigation');
}, { passive: true, capture: true });
document.addEventListener('keydown', event => {
  if (event.key === 'Tab' || ['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown'].includes(event.key)) {
    document.documentElement.classList.add('keyboard-navigation');
  }
  if (active === -1) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    dismissPreview();
  }
  if (['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown'].includes(event.key)) {
    event.preventDefault();
    stepProject(['ArrowLeft', 'PageUp'].includes(event.key) ? -1 : 1);
  }
  if (event.key !== 'Tab') return;
  const items = [...panel.querySelectorAll('button:not(:disabled):not([hidden]), a[href]:not([hidden])')];
  const next = event.shiftKey ? -1 : 1;
  const current = items.indexOf(document.activeElement);
  event.preventDefault();
  items[(current < 0 ? (event.shiftKey ? items.length - 1 : 0) : (current + next + items.length) % items.length)].focus();
});
addEventListener('hashchange', syncPreview);
addEventListener('popstate', syncPreview);
syncPreview();

const links = Object.fromEntries([...stage.querySelectorAll('.charm-link')].map(link => [link.classList[1], link]));
import('./keychain.js').then(({ mountKeychain }) => {
  const mountPreview = mountKeychain(stage, {
    onActivate: id => links[id]?.click(),
    onReady: () => stage.classList.add('is-ready'),
  });
  updateModels = id => {
    updateModels = mountPreview(modelStage, modelButtons);
    updateModels(id);
  };
  updateDetailModel = id => {
    const slots = soloIds.map(charm => {
      const area = document.createElement('div');
      area.className = 'preview-hero-slot';
      area.dataset.charm = charm;
      detailStage.append(area);
      return area;
    });
    updateDetailModel = mountPreview(detailStage, slots, { solo: true });
    updateDetailModel(id);
  };
  if (active !== -1) {
    const id = projects[active].id;
    updateModels(id);
    if (soloIds.includes(id)) updateDetailModel(id);
  }
}).catch(error => {
  console.warn('Keychain preview unavailable', error);
});
