document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobile-btn');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');

  mobileBtn?.addEventListener('click', () => {
    if(!navbar) return;
    navbar.classList.toggle('menu-open');
    const spans = mobileBtn.querySelectorAll('span');
    if (navbar.classList.contains('menu-open')) {
      spans[0].style.transform = 'rotate(45deg) translate(2px, 2px)';
      spans[1].style.transform = 'rotate(-45deg) translate(2px, -2px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.transform = 'none';
    }
  });

  // Close mobile menu when a link is clicked
  if(navLinks) {
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if(navbar) navbar.classList.remove('menu-open');
        if(mobileBtn) {
          const spans = mobileBtn.querySelectorAll('span');
          spans[0].style.transform = 'none';
          spans[1].style.transform = 'none';
        }
      });
    });
  }

  // Intersection Observer for Scroll Animations
  const faders = document.querySelectorAll('.fade-up');
  
  const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, appearOptions);

  faders.forEach(fader => {
    appearOnScroll.observe(fader);
  });

  // Navbar background change on scroll
  window.addEventListener('scroll', () => {
    if(navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });
});
