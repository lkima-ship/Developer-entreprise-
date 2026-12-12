// Menu mobile

const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

navToggle.addEventListener('click', () => {

  const isOpen = siteNav.classList.toggle('active');

  navToggle.setAttribute('aria-expanded', isOpen);

  document.body.classList.toggle('menu-open', isOpen);

});

// Fermer le menu après un clic sur un lien

document.querySelectorAll('.site-nav a').forEach(link => {

  link.addEventListener('click', () => {

    siteNav.classList.remove('active');

    navToggle.setAttribute('aria-expanded', 'false');

    document.body.classList.remove('menu-open');

  });

});
