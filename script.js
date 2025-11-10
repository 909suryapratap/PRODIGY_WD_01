(() => {
  const nav = document.getElementById('siteNav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const SCROLL_THRESHOLD = 64;


  const onScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  
  navLinks.forEach(link => {
    link.addEventListener('pointerenter', () => nav.classList.add('item-hover'));
    link.addEventListener('pointerleave', () => nav.classList.remove('item-hover'));
  
    link.addEventListener('focus', () => nav.classList.add('item-hover'));
    link.addEventListener('blur', () => nav.classList.remove('item-hover'));

   
    link.addEventListener('click', (e) => {
      
      navLinks.forEach(a => a.classList.remove('active'));
      link.classList.add('active');


      if (mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });


    menuToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        menuToggle.click();
      }
    });


    document.addEventListener('click', (evt) => {
      if (window.innerWidth <= 820 && !nav.contains(evt.target)) {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    }, { capture: true });
  }


  window.addEventListener('hashchange', () => {
    const current = location.hash || '#home';
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === current);
    });
  });

})();
