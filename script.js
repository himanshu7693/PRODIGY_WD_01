/**
 * NEXUS - Modern Web Architecture & Interactive Navigation Controller
 * Task 1 Web Development Project
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // DOM Elements Initialization
  const navbar = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const menuOverlay = document.getElementById('menuOverlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('backToTop');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const contactForm = document.getElementById('contactForm');
  const formToast = document.getElementById('formToast');
  const submitBtn = document.getElementById('submitBtn');

  /* ==========================================
     1. SCROLLED NAVBAR CONTROLLER & JS HOVER EFFECTS
     ========================================== */
  const handleNavbarScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };

  // Attach scroll event listener with performance optimization
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  // Initial check on page load
  handleNavbarScroll();

  // Dynamic JS Hover Interactivity on Menu Items
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', (e) => {
      e.target.style.color = '#ffffff';
    });
    link.addEventListener('mouseleave', (e) => {
      if (!e.target.classList.contains('active')) {
        e.target.style.color = '';
      }
    });
  });

  /* ==========================================
     2. MOBILE HAMBURGER MENU TOGGLE & ACCESSIBILITY
     ========================================== */
  const toggleMobileMenu = (isOpen) => {
    const shouldOpen = isOpen !== undefined ? isOpen : !navMenu.classList.contains('active');

    if (shouldOpen) {
      hamburgerBtn.classList.add('active');
      navMenu.classList.add('active');
      menuOverlay.classList.add('active');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling when mobile menu is open
    } else {
      hamburgerBtn.classList.remove('active');
      navMenu.classList.remove('active');
      menuOverlay.classList.remove('active');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  };

  hamburgerBtn.addEventListener('click', () => toggleMobileMenu());
  menuOverlay.addEventListener('click', () => toggleMobileMenu(false));

  // Auto-close mobile menu when clicking any nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMobileMenu(false);
    });
  });

  // Auto-close mobile menu on desktop resize (> 991px)
  window.addEventListener('resize', () => {
    if (window.innerWidth > 991 && navMenu.classList.contains('active')) {
      toggleMobileMenu(false);
    }
  });

  /* ==========================================
     3. ACTIVE SECTION INDICATOR VIA INTERSECTION OBSERVER
     ========================================== */
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Trigger when section is in upper-middle viewport
    threshold: 0
  };

  const sectionObserverCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute('id');
        
        // Remove active class from all links
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  const sectionObserver = new IntersectionObserver(sectionObserverCallback, observerOptions);

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  /* ==========================================
     4. SUBTLE SCROLL-REVEAL ANIMATION ENGINE
     ========================================== */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.15
  };

  const revealObserverCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve after animating once for better performance
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealObserverCallback, revealObserverOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  /* ==========================================
     5. INTERACTIVE PROJECT FILTER TABS
     ========================================== */
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active class on filter buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          
          if (filterValue === 'all' || category === filterValue) {
            card.classList.remove('hide');
            // Trigger quick pop animation
            card.style.animation = 'fadeInCard 0.4s ease forwards';
          } else {
            card.classList.add('hide');
          }
        });
      });
    });
  }

  /* ==========================================
     6. BACK TO TOP BUTTON HANDLER
     ========================================== */
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================
     7. CONTACT FORM SUBMISSION & TOAST NOTIFICATION
     ========================================== */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simulate sending state
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Sending...</span>';
      submitBtn.disabled = true;

      setTimeout(() => {
        // Restore button state
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;

        // Show success toast
        formToast.textContent = '✓ Thank you! Your message has been sent successfully.';
        formToast.className = 'form-toast success';

        // Reset form inputs
        contactForm.reset();

        // Hide toast after 5 seconds
        setTimeout(() => {
          formToast.className = 'form-toast';
        }, 5000);
      }, 1200);
    });
  }
});
