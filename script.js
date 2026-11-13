
// 1. Плавний скрол до секцій
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);

    if (target) {
      const offset = target.offsetTop - 64;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

// 2. Активний пункт меню при скролі
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));

        const activeLink = document.querySelector(
          `.nav__link[href="#${entry.target.id}"]`
        );

        if (activeLink) activeLink.classList.add('active');
      }
    });
  },
  {
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  }
);

sections.forEach(section => observer.observe(section));

// 3. Форма
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = e.target.querySelector('.btn--submit');
  btn.textContent = '✅ Відправлено!';
  btn.disabled = true;
  btn.style.background = '#3fb950';
  btn.style.color = '#0d1117';

  setTimeout(() => {
    btn.textContent = 'Надіслати повідомлення →';
    btn.disabled = false;
    btn.style.background = '';
    btn.style.color = '';
    e.target.reset();
  }, 3000);
});

// 4. Мобільне бургер-меню
const burger = document.querySelector('.nav__burger');
const nav = document.querySelector('.nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('nav--open');
});
