/* ============================================
   ASM Institute - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Preloader ----
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 800);
    });
    // Fallback: hide after 3s even if load event doesn't fire
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 3000);
  }

  // ---- Header Scroll Effect ----
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // Initial check
  }

  // ---- Mobile Navigation ----
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile nav when a link is clicked
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Back to Top Button ----
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- Scroll Reveal Animations ----
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ---- Testimonials Slider ----
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const testimonialDots = document.querySelectorAll('.testimonial-dot');

  if (testimonialCards.length > 0 && testimonialDots.length > 0) {
    let currentTestimonial = 0;
    let testimonialInterval;

    const showTestimonial = (index) => {
      testimonialCards.forEach(card => card.classList.remove('active'));
      testimonialDots.forEach(dot => dot.classList.remove('active'));
      testimonialCards[index].classList.add('active');
      testimonialDots[index].classList.add('active');
      currentTestimonial = index;
    };

    const nextTestimonial = () => {
      const next = (currentTestimonial + 1) % testimonialCards.length;
      showTestimonial(next);
    };

    // Auto-advance
    testimonialInterval = setInterval(nextTestimonial, 5000);

    // Dot click handlers
    testimonialDots.forEach(dot => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.dataset.index, 10);
        showTestimonial(index);
        clearInterval(testimonialInterval);
        testimonialInterval = setInterval(nextTestimonial, 5000);
      });
    });
  }

  // ---- Counter Animation ----
  const counters = document.querySelectorAll('.counter');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.dataset.target, 10);
          const duration = 2000;
          const start = performance.now();

          const animate = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(eased * target);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              counter.textContent = target;
            }
          };

          requestAnimationFrame(animate);
          counterObserver.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  // ---- FAQ Accordion ----
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other FAQ items
        faqItems.forEach(other => other.classList.remove('active'));

        // Toggle current item
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // ---- Course Filter Tabs ----
  const filterTabs = document.querySelectorAll('.filter-tab');
  const courseCards = document.querySelectorAll('.course-card[data-category]');
  const blogCards = document.querySelectorAll('.blog-card[data-category]');

  if (filterTabs.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Update active tab
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.dataset.filter;
        const cards = courseCards.length > 0 ? courseCards : blogCards;

        cards.forEach(card => {
          if (filter === 'all') {
            card.style.display = '';
            card.style.opacity = '0';
            setTimeout(() => { card.style.opacity = '1'; }, 50);
          } else {
            const categories = card.dataset.category || '';
            if (categories.includes(filter)) {
              card.style.display = '';
              card.style.opacity = '0';
              setTimeout(() => { card.style.opacity = '1'; }, 50);
            } else {
              card.style.display = 'none';
            }
          }
        });
      });
    });
  }

  // ---- Contact Form Handler ----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);

      // Simple validation
      if (!data.firstName || !data.lastName || !data.email || !data.message) {
        showNotification('Please fill in all required fields.', 'error');
        return;
      }

      // Simulate form submission
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        showNotification('Thank you for your message! We will get back to you soon.', 'success');
        contactForm.reset();
        btn.textContent = originalText;
        btn.disabled = false;
      }, 1500);
    });
  }

  // ---- Notification System ----
  function showNotification(message, type) {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      max-width: 400px;
      padding: 18px 25px;
      border-radius: 12px;
      font-family: 'Poppins', sans-serif;
      font-size: 0.9rem;
      z-index: 10000;
      animation: slideInRight 0.4s ease;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
      ${type === 'success'
        ? 'background: #1a0a2e; color: #c9a84c; border-left: 4px solid #c9a84c;'
        : 'background: #f44336; color: white; border-left: 4px solid #d32f2f;'
      }
    `;
    notification.textContent = message;

    // Add animation keyframes if not present
    if (!document.getElementById('notification-styles')) {
      const style = document.createElement('style');
      style.id = 'notification-styles';
      style.textContent = `
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Auto remove after 4 seconds
    setTimeout(() => {
      notification.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => notification.remove(), 400);
    }, 4000);
  }

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Gallery Lightbox ----
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (galleryItems.length > 0) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const overlay = item.querySelector('.gallery-overlay');
        const title = overlay ? overlay.querySelector('h4')?.textContent : '';
        const desc = overlay ? overlay.querySelector('p')?.textContent : '';

        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.style.cssText = `
          position: fixed; top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(26,10,46,0.95); z-index: 10000;
          display: flex; align-items: center; justify-content: center;
          flex-direction: column; cursor: pointer;
          animation: fadeIn 0.3s ease;
        `;

        const content = document.createElement('div');
        content.style.cssText = `
          text-align: center; color: white; padding: 40px;
        `;
        content.innerHTML = `
          <div style="font-size: 5rem; margin-bottom: 20px; color: rgba(201,168,76,0.5);">&#9835;</div>
          <h3 style="font-family: 'Playfair Display', serif; font-size: 1.5rem; color: #c9a84c; margin-bottom: 10px;">${title}</h3>
          <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem;">${desc}</p>
          <p style="color: rgba(255,255,255,0.4); font-size: 0.8rem; margin-top: 30px;">Click anywhere to close</p>
        `;

        lightbox.appendChild(content);
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        lightbox.addEventListener('click', () => {
          lightbox.style.opacity = '0';
          lightbox.style.transition = 'opacity 0.3s ease';
          setTimeout(() => {
            lightbox.remove();
            document.body.style.overflow = '';
          }, 300);
        });
      });
    });
  }

});
