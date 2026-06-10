/* ============================================
   JATIMULYA RESIDENCE KARAWANG — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ──────────────────────────────────────────────
  // 1. NAVBAR — Scroll Effect & Active Link
  // ──────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('section[id]');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  function highlightActiveSection() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', () => {
    handleNavbarScroll();
    highlightActiveSection();
  }, { passive: true });

  // Initial check
  handleNavbarScroll();

  // ──────────────────────────────────────────────
  // 2. MOBILE NAVIGATION
  // ──────────────────────────────────────────────
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('nav-mobile');
  const mobileLinks = document.querySelectorAll('[data-mobile-link]');

  function toggleMobileNav() {
    const isOpen = hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  hamburger.addEventListener('click', toggleMobileNav);

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // ──────────────────────────────────────────────
  // 3. HERO PARTICLES
  // ──────────────────────────────────────────────
  const particlesContainer = document.getElementById('hero-particles');
  const particleCount = 20;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('hero-particle');
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${60 + Math.random() * 40}%`;
    particle.style.animationDelay = `${Math.random() * 8}s`;
    particle.style.animationDuration = `${6 + Math.random() * 6}s`;
    particle.style.width = `${2 + Math.random() * 4}px`;
    particle.style.height = particle.style.width;
    particlesContainer.appendChild(particle);
  }

  // ──────────────────────────────────────────────
  // 4. COUNTER ANIMATION
  // ──────────────────────────────────────────────
  const counters = document.querySelectorAll('.counter-number[data-target]');
  const counterObserverOptions = { threshold: 0.5 };

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000; // ms
    const startTime = performance.now();
    const startValue = 0;

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      const currentValue = Math.round(startValue + (target - startValue) * eased);

      el.textContent = currentValue;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(updateCounter);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, counterObserverOptions);

  counters.forEach((counter) => counterObserver.observe(counter));

  // ──────────────────────────────────────────────
  // 5. SCROLL REVEAL ANIMATIONS
  // ──────────────────────────────────────────────
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children');
  const revealObserverOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px',
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  revealElements.forEach((el) => revealObserver.observe(el));

  // ──────────────────────────────────────────────
  // 6. GALLERY FILTER
  // ──────────────────────────────────────────────
  const filterButtons = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Update active button
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach((item) => {
        const category = item.getAttribute('data-category');

        if (filterValue === 'all' || category === filterValue) {
          item.style.display = '';
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          requestAnimationFrame(() => {
            item.style.transition = 'all 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          });
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 400);
        }
      });
    });
  });

  // ──────────────────────────────────────────────
  // 7. LIGHTBOX
  // ──────────────────────────────────────────────
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentLightboxIndex = 0;
  let visibleGalleryImages = [];

  function updateVisibleImages() {
    visibleGalleryImages = [];
    galleryItems.forEach((item) => {
      if (item.style.display !== 'none') {
        const img = item.querySelector('img');
        if (img) visibleGalleryImages.push(img.src);
      }
    });
  }

  function openLightbox(index) {
    updateVisibleImages();
    if (index < 0 || index >= visibleGalleryImages.length) return;

    currentLightboxIndex = index;
    lightboxImg.src = visibleGalleryImages[currentLightboxIndex];
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function navigateLightbox(direction) {
    currentLightboxIndex += direction;
    if (currentLightboxIndex < 0) currentLightboxIndex = visibleGalleryImages.length - 1;
    if (currentLightboxIndex >= visibleGalleryImages.length) currentLightboxIndex = 0;
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.src = visibleGalleryImages[currentLightboxIndex];
      lightboxImg.style.opacity = '1';
    }, 200);
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      updateVisibleImages();
      const img = item.querySelector('img');
      if (img) {
        const idx = visibleGalleryImages.indexOf(img.src);
        openLightbox(idx >= 0 ? idx : 0);
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
  lightboxNext.addEventListener('click', () => navigateLightbox(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  // ──────────────────────────────────────────────
  // 8. BACK TO TOP BUTTON
  // ──────────────────────────────────────────────
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ──────────────────────────────────────────────
  // 9. CONTACT FORM HANDLING
  // ──────────────────────────────────────────────
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');
  const toastTitle = document.getElementById('toast-title');
  const toastMessage = document.getElementById('toast-message');

  function showToast(title, message, duration = 4000) {
    toastTitle.textContent = title;
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), duration);
  }

  function validateField(field) {
    if (field.required && !field.value.trim()) {
      field.style.borderColor = '#e74c3c';
      return false;
    }
    if (field.type === 'email' && field.value) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(field.value)) {
        field.style.borderColor = '#e74c3c';
        return false;
      }
    }
    if (field.type === 'tel' && field.value) {
      const phonePattern = /^[0-9+\-\s()]{8,15}$/;
      if (!phonePattern.test(field.value)) {
        field.style.borderColor = '#e74c3c';
        return false;
      }
    }
    field.style.borderColor = 'transparent';
    return true;
  }

  // Real-time field validation
  contactForm.querySelectorAll('.form-input, .form-select, .form-textarea').forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.style.borderColor === 'rgb(231, 76, 60)') {
        validateField(field);
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all required fields
    const fields = contactForm.querySelectorAll('[required]');
    let isValid = true;

    fields.forEach((field) => {
      if (!validateField(field)) isValid = false;
    });

    if (!isValid) {
      showToast('Perhatian', 'Mohon lengkapi semua field yang wajib diisi.');
      return;
    }

    // Collect form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());

    // Simulate form submission
    const submitBtn = document.getElementById('form-submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '⏳ Mengirim...';
    submitBtn.disabled = true;

    setTimeout(() => {
      // Build WhatsApp message from form data
      const typeNames = {
        'standard-40-60': 'Tipe 40/60 Standard',
        'premium-40-60': 'Tipe 40/60 Premium',
        'hook-40-72': 'Tipe Hook / Sudut',
      };

      const paymentNames = {
        'kpr': 'KPR Bank',
        'cash-keras': 'Cash Keras',
        'cash-bertahap': 'Cash Bertahap',
        'belum-tahu': 'Belum Tahu',
      };

      const whatsappMessage = encodeURIComponent(
        `*Formulir Pemesanan — Jatimulya Residence Karawang*\n\n` +
        `👤 Nama: ${data.name}\n` +
        `📱 WhatsApp: ${data.phone}\n` +
        `✉️ Email: ${data.email || '-'}\n` +
        `🏠 Tipe: ${typeNames[data.house_type] || '-'}\n` +
        `💰 Pembayaran: ${paymentNames[data.payment_method] || '-'}\n` +
        `💬 Pesan: ${data.message || '-'}`
      );

      // Show success toast
      showToast('Berhasil Terkirim!', 'Bu Juwita akan menghubungi Anda dalam 1×24 jam.');

      // Reset form
      contactForm.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;

      // Auto open WhatsApp with form data
      window.open(`https://wa.me/6282121920741?text=${whatsappMessage}`, '_blank');

      console.log('Form submitted:', data);
    }, 1500);
  });

  // ──────────────────────────────────────────────
  // 10. SMOOTH SCROLL FOR ANCHOR LINKS
  // ──────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ──────────────────────────────────────────────
  // 11. PARALLAX SUBTLE EFFECT ON HERO
  // ──────────────────────────────────────────────
  const heroBg = document.querySelector('.hero-bg img');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
          heroBg.style.transform = `translateY(${scrolled * 0.3}px) scale(1.05)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ──────────────────────────────────────────────
  // 12. LIGHTBOX IMAGE TRANSITION
  // ──────────────────────────────────────────────
  lightboxImg.style.transition = 'opacity 0.2s ease';

  // ──────────────────────────────────────────────
  // 13. PRELOADER (Optional Enhancement)
  // ──────────────────────────────────────────────
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });

  // ──────────────────────────────────────────────
  // 14. CATALOG CARD CTA — Auto-fill form on click
  // ──────────────────────────────────────────────
  document.querySelectorAll('[id^="cta-type-"][id$="-info"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const typeMap = {
        'cta-type-standard-info': 'standard-40-60',
        'cta-type-premium-info': 'premium-40-60',
        'cta-type-hook-info': 'hook-40-72',
      };
      const selectValue = typeMap[btn.id];
      if (selectValue) {
        const formType = document.getElementById('form-type');
        formType.value = selectValue;

        // Trigger change event for any listeners
        formType.dispatchEvent(new Event('change'));
      }

      // Scroll to contact form
      document.getElementById('kontak').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ──────────────────────────────────────────────
  // 15. TYPING EFFECT FOR HERO (Subtle)
  // ──────────────────────────────────────────────
  const heroTitle = document.querySelector('.hero-title span');
  if (heroTitle) {
    const phrases = ['Rumah Impian', 'Hunian Nyaman', 'Masa Depan', 'Investasi Tepat'];
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = false;
    const typingSpeed = 80;
    const deletingSpeed = 50;
    const pauseDuration = 3000;

    function typeEffect() {
      const currentPhrase = phrases[phraseIndex];

      if (!isDeleting) {
        heroTitle.textContent = currentPhrase.substring(0, charIndex);
        charIndex++;

        if (charIndex > currentPhrase.length) {
          isDeleting = true;
          setTimeout(typeEffect, pauseDuration);
          return;
        }
      } else {
        heroTitle.textContent = currentPhrase.substring(0, charIndex);
        charIndex--;

        if (charIndex < 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          charIndex = 0;
        }
      }

      setTimeout(typeEffect, isDeleting ? deletingSpeed : typingSpeed);
    }

    // Start after initial animation completes
    setTimeout(typeEffect, 4000);
  }
});
