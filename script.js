(function () {
  'use strict';

  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const caseTabs = document.querySelectorAll('.case-tab');
  const casePanels = document.querySelectorAll('.case-panel');

  function showCase(caseId) {
    caseTabs.forEach((t) => t.classList.toggle('active', t.dataset.case === caseId));
    casePanels.forEach((p) => p.classList.toggle('active', p.id === `case-${caseId}`));
  }

  caseTabs.forEach((tab) => {
    tab.addEventListener('click', () => showCase(tab.dataset.case));
  });

  document.querySelectorAll('.exhibit-card[data-case]').forEach((card) => {
    card.addEventListener('click', () => {
      const caseId = card.dataset.case;
      showCase(caseId);
      const casesSection = document.getElementById('cases');
      if (casesSection) {
        casesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const langSwitch = document.querySelector('.lang-switch');
  if (langSwitch) {
    const langToggle = langSwitch.querySelector('.lang-toggle');
    langToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = langSwitch.classList.toggle('open');
      langToggle.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', () => {
      langSwitch.classList.remove('open');
      langToggle.setAttribute('aria-expanded', 'false');
    });
    langSwitch.querySelectorAll('.lang-menu a').forEach((opt) => {
      opt.addEventListener('click', () => {
        try { localStorage.setItem('preferredLang', opt.dataset.lang); } catch (err) {}
      });
    });
  }

  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 20
        ? '0 4px 24px rgba(0, 0, 0, 0.2)'
        : 'none';
    }, { passive: true });
  }

  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach((a) => {
            a.classList.toggle('active-link', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
})();
