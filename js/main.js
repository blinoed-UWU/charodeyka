// Чародейка — мобильное меню, вкладки прайса, статус «открыто», лайтбокс

// 1. Клик по логотипу — плавно на самый верх
document.querySelector('.logo')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 2. Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if (burger && nav) {
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

// 2. Вкладки прайса
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.price-panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    tabs.forEach((t) => {
      t.classList.toggle('active', t === tab);
      t.setAttribute('aria-selected', String(t === tab));
    });
    panels.forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${target}`);
    });
  });
});

// 3. Живой статус «сейчас открыто» по времени Тольятти (UTC+4, Пн–Сб 10:00–19:00)
const statusPill = document.getElementById('open-status');
if (statusPill) {
  const now = new Date();
  // Самарское время UTC+4
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const tlt = new Date(utc + 4 * 3600000);
  const day = tlt.getDay(); // 0 = Вс, 1..6 = Пн..Сб
  const hour = tlt.getHours();
  const isOpen = day >= 1 && day <= 6 && hour >= 10 && hour < 19;

  const textEl = statusPill.querySelector('.status-text');
  if (isOpen) {
    textEl.textContent = 'Сейчас открыто · до 19:00';
    statusPill.classList.remove('closed');
  } else {
    textEl.textContent = 'Сейчас закрыто · Пн–Сб 10:00–19:00';
    statusPill.classList.add('closed');
  }
}

// 4. Лайтбокс для галереи
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.gallery-item, .studio-img-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const src = btn.dataset.full;
    const alt = btn.querySelector('img')?.alt || '';
    if (lightbox && lightboxImg && src) {
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      lightbox.hidden = false;
    }
  });
});

function closeLightbox() {
  if (lightbox) {
    lightbox.hidden = true;
  }
}

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
