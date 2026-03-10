const body = document.body;

const trapFocus = (container) => {
  const selectors = 'a, button, input, [tabindex]:not([tabindex="-1"])';
  const nodes = [...container.querySelectorAll(selectors)].filter(el => !el.disabled);
  if (!nodes.length) return () => {};
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  const handler = (e) => {
    if (e.key !== 'Tab') return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  container.addEventListener('keydown', handler);
  first.focus();
  return () => container.removeEventListener('keydown', handler);
};

const lockScroll = (on) => {
  body.style.overflow = on ? 'hidden' : '';
};

const lang = document.querySelector('.lang');
const langBtn = document.querySelector('.lang-pill');
if (lang && langBtn) {
  langBtn.addEventListener('click', () => lang.classList.toggle('open'));
  document.addEventListener('click', (e) => {
    if (!lang.contains(e.target)) lang.classList.remove('open');
  });
}

const drawer = document.querySelector('.drawer');
const drawerPanel = document.querySelector('.drawer-panel');
const openDrawerBtn = document.querySelector('[data-open-drawer]');
const closeDrawerBtn = document.querySelector('[data-close-drawer]');
let releaseDrawerFocus = () => {};

const closeDrawer = () => {
  drawer?.classList.remove('open');
  lockScroll(false);
  releaseDrawerFocus();
};

openDrawerBtn?.addEventListener('click', () => {
  drawer?.classList.add('open');
  lockScroll(true);
  releaseDrawerFocus = trapFocus(drawerPanel);
});
closeDrawerBtn?.addEventListener('click', closeDrawer);
document.querySelector('.drawer-backdrop')?.addEventListener('click', closeDrawer);

const modal = document.querySelector('.modal');
const modalPanel = document.querySelector('.modal-panel');
const openModalBtn = document.querySelectorAll('[data-open-privacy]');
const closeModalBtn = document.querySelectorAll('[data-close-privacy]');
let releaseModalFocus = () => {};

const closeModal = () => {
  modal?.classList.remove('open');
  lockScroll(false);
  releaseModalFocus();
};

openModalBtn.forEach(btn => btn.addEventListener('click', (e) => {
  e.preventDefault();
  modal?.classList.add('open');
  lockScroll(true);
  releaseModalFocus = trapFocus(modalPanel);
}));
closeModalBtn.forEach(btn => btn.addEventListener('click', closeModal));
document.querySelector('.modal-backdrop')?.addEventListener('click', closeModal);

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
    closeModal();
  }
});

const faqs = [...document.querySelectorAll('.faq-item')];
faqs.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    faqs.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  });
}, { threshold: 0.15 });

document.querySelectorAll('[data-animate]').forEach((el) => io.observe(el));

const forms = document.querySelectorAll('form');
forms.forEach(form => form.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = form.querySelector('.submit-msg');
  if (msg) msg.textContent = 'Thanks. Your sign up is confirmed. We may send a short email to confirm your details.';
}));
