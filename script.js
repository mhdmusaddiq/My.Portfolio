(() => {
  'use strict';

  const root = document.documentElement;
  const theme = document.querySelector('.theme');
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#nav');
  const header = document.querySelector('.header');
  const progress = document.querySelector('.progress');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 901px)');
  const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const revealItems = [...document.querySelectorAll('.reveal')];

  function syncTheme() {
    const isDark = root.dataset.theme === 'dark';
    theme.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    theme.setAttribute('aria-pressed', String(isDark));
    theme.querySelector('.theme-icon').textContent = isDark ? '☀' : '◐';
  }

  syncTheme();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('musa-theme', root.dataset.theme);
    } catch (error) {
      // Theme still works when local storage is unavailable.
    }
    syncTheme();
  });

  function closeMenu(returnFocus = false) {
    const wasOpen = nav.classList.contains('open');
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open menu');
    menu.textContent = '☰';
    if (wasOpen && returnFocus) menu.focus();
  }

  menu.addEventListener('click', () => {
    if (nav.classList.contains('open')) {
      closeMenu();
      return;
    }
    nav.classList.add('open');
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', 'Close menu');
    menu.textContent = '×';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => closeMenu());
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  desktop.addEventListener('change', () => closeMenu());

  // Reveal content as it enters the viewport. Keep all content accessible
  // when motion is disabled or IntersectionObserver is unavailable.
  let observer;
  function configureReveals() {
    observer?.disconnect();
    if (reducedMotion.matches || !('IntersectionObserver' in window)) {
      root.classList.remove('motion');
      revealItems.forEach(item => item.classList.add('visible'));
      return;
    }
    root.classList.add('motion');
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -18px 0px' });
    revealItems.forEach(item => {
      if (!item.classList.contains('visible')) observer.observe(item);
    });
  }
  configureReveals();
  reducedMotion.addEventListener('change', configureReveals);
  document.addEventListener('focusin', event => {
    event.target.closest('.reveal')?.classList.add('visible');
  });

  // Scroll progress, navigation state and a subtle hero depth effect.
  let ticking = false;
  function updateScroll() {
    const y = Math.max(0, window.scrollY);
    const total = Math.max(0, root.scrollHeight - window.innerHeight);
    progress.style.width = `${total ? Math.min(100, y / total * 100) : 0}%`;
    header.classList.toggle('scrolled', y > 12);

    let active = sections[0].id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.32) {
        active = section.id;
      }
    }
    if (total && y >= total - 4) active = 'contact';
    if (active === 'services') active = 'skills';
    if (active === 'leadership') active = 'education';
    navLinks.forEach(link => {
      const selected = link.hash === `#${active}`;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });

    const offset = !reducedMotion.matches && desktop.matches ? Math.min(y * 0.09, 42) : 0;
    root.style.setProperty('--hero-offset', `${offset}px`);
    ticking = false;
  }
  function requestScrollUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  }
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  reducedMotion.addEventListener('change', requestScrollUpdate);
  updateScroll();

  // Rotate the role without layout jumps; respect reduced motion.
  const roles = [
    'Full-Stack Software Developer',
    'Flutter & Android Developer',
    'Backend API Developer',
    'Connected Systems Enthusiast'
  ];
  const role = document.querySelector('#role');
  let roleIndex = 0;
  let roleTimer;
  let roleTransition;
  function configureRoles() {
    clearInterval(roleTimer);
    clearTimeout(roleTransition);
    role.classList.remove('changing');
    if (reducedMotion.matches) return;
    roleTimer = setInterval(() => {
      if (document.hidden) return;
      role.classList.add('changing');
      roleTransition = setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        role.textContent = roles[roleIndex];
        role.classList.remove('changing');
      }, 210);
    }, 3500);
  }
  configureRoles();
  reducedMotion.addEventListener('change', configureRoles);

  // Filter the four retained projects and announce the result count.
  const filters = [...document.querySelectorAll('[data-filter]')];
  const projects = [...document.querySelectorAll('[data-category]')];
  const projectCount = document.querySelector('#project-count');
  filters.forEach(button => {
    button.addEventListener('click', () => {
      filters.forEach(filter => {
        const active = filter === button;
        filter.classList.toggle('active', active);
        filter.setAttribute('aria-pressed', String(active));
      });
      let count = 0;
      projects.forEach(project => {
        const matches = button.dataset.filter === 'all' ||
          project.dataset.category.split(' ').includes(button.dataset.filter);
        project.hidden = !matches;
        if (matches) {
          count += 1;
          project.classList.add('visible');
          if (!reducedMotion.matches && project.animate) {
            project.animate([
              { opacity: 0.35, transform: 'translateY(10px)' },
              { opacity: 1, transform: 'translateY(0)' }
            ], { duration: 320, easing: 'ease-out' });
          }
        }
      });
      projectCount.textContent = `Showing ${count} ${count === 1 ? 'project' : 'projects'}`;
      requestScrollUpdate();
    });
  });

  // Existing contact behavior: open a local email draft, not a server submission.
  document.querySelector('#contact-form').addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Portfolio enquiry from ${data.get('name')}`;
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
    window.location.href = `mailto:mhd.musaddiq2007@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
