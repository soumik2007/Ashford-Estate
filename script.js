/**
 * Ashford Estates - Elite Interactive Frontend Scripts
 * Theme: Premium Luxury UI/UX Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Mobile Navigation Menu Toggle ---
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    const toggleMenu = () => {
      const isOpen = navToggle.classList.contains('open');
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', !isOpen);
    };

    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          toggleMenu();
        }
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && e.target !== navToggle) {
        toggleMenu();
      }
    });
  }


  // --- 2. Header Scroll Transition ---
  const header = document.querySelector('.main-header');
  const handleHeaderScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // Run once on load to catch refresh offset


  // --- 3. Scroll-Driven Hero Animation Fallback ---
  const supportsScrollTimeline = CSS.supports('animation-timeline', 'scroll()');
  const heroCard = document.querySelector('.hero-card');

  if (!supportsScrollTimeline && heroCard) {
    let ticked = false;

    const updateHeroAnimation = () => {
      // Calculate scroll progress (0.0 to 1.0) within the first screen height
      let ratio = window.scrollY / window.innerHeight;
      ratio = Math.max(0, Math.min(1, ratio));

      // Calculate styles
      const scale = 1 - (ratio * 0.15); // from 1.0 down to 0.85
      const radius = ratio * 24; // from 0px up to 24px
      const shadowOpacity = ratio * 0.3; // shadow glow intensity

      // Apply styles
      heroCard.style.transform = `scale(${scale})`;
      heroCard.style.borderRadius = `${radius}px`;
      heroCard.style.boxShadow = `0 20px 80px rgba(212, 175, 55, ${shadowOpacity})`;

      ticked = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticked) {
        window.requestAnimationFrame(updateHeroAnimation);
        ticked = true;
      }
    }, { passive: true });

    updateHeroAnimation(); // Initial state setting
  }


  // --- 4. Before/After Comparison Interactive Slider ---
  const slider = document.querySelector('.before-after-container');
  if (slider) {
    let isDragging = false;
    let sliderValue = 50; // default 50%

    const updateSlider = (percent) => {
      sliderValue = Math.max(0, Math.min(100, percent));
      slider.style.setProperty('--slider-pos', `${sliderValue}%`);
      slider.setAttribute('aria-valuenow', Math.round(sliderValue));
    };

    const handlePointerMove = (e) => {
      if (!isDragging) return;
      const rect = slider.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percent = (x / rect.width) * 100;
      updateSlider(percent);
    };

    const handlePointerDown = (e) => {
      // Only drag with primary mouse button or touch
      if (e.button !== undefined && e.button !== 0) return;
      isDragging = true;
      slider.setPointerCapture(e.pointerId);
      
      const rect = slider.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percent = (x / rect.width) * 100;
      updateSlider(percent);

      slider.addEventListener('pointermove', handlePointerMove);
    };

    const handlePointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      slider.releasePointerCapture(e.pointerId);
      slider.removeEventListener('pointermove', handlePointerMove);
    };

    slider.addEventListener('pointerdown', handlePointerDown);
    slider.addEventListener('pointerup', handlePointerUp);
    slider.addEventListener('pointercancel', handlePointerUp);

    // Keyboard controls for slider accessibility
    slider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        updateSlider(sliderValue - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        updateSlider(sliderValue + 5);
      }
    });
  }


  // --- 5. Skeleton Loader Handler & Custom Lazy Loading ---
  const galleryImages = document.querySelectorAll('.gallery-image');
  
  galleryImages.forEach(img => {
    const handleImageLoad = () => {
      // Avoid removing skeleton if it's still the transparent SVG placeholder
      const srcAttr = img.getAttribute('src');
      if (srcAttr && srcAttr.startsWith('data:')) {
        return;
      }
      const skeletonContainer = img.closest('.skeleton');
      if (skeletonContainer) {
        skeletonContainer.classList.remove('skeleton');
      }
    };

    // If image is already loaded (from cache) and is not a placeholder
    const srcAttr = img.getAttribute('src');
    if (img.complete && img.naturalWidth !== 0 && (!srcAttr || !srcAttr.startsWith('data:'))) {
      handleImageLoad();
    } else {
      img.addEventListener('load', handleImageLoad);
    }
  });

  // Custom Intersection Observer for Lazy Loading Images (Optimized for Mobile)
  const lazyImages = document.querySelectorAll('.gallery-image[data-src]');
  if ('IntersectionObserver' in window) {
    const lazyImageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          lazyImageObserver.unobserve(img);
        }
      });
    }, {
      rootMargin: '0px 0px 1200px 0px' // Load images when they are within 1200px of the viewport
    });

    lazyImages.forEach(img => {
      lazyImageObserver.observe(img);
    });
  } else {
    // Fallback for older browsers
    lazyImages.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }


  // --- 6. Broken Image Fallback Listener ---
  const handleImageError = (img) => {
    // Ignore error triggers on data-URI placeholders
    const srcAttr = img.getAttribute('src');
    if (srcAttr && srcAttr.startsWith('data:')) {
      return;
    }

    const parentContainer = img.closest('.skeleton') || img.parentElement;
    if (parentContainer) {
      parentContainer.classList.remove('skeleton');
    }

    const fallback = document.createElement('div');
    fallback.className = 'image-fallback';
    const areaName = img.getAttribute('data-area') || 'Luxury Architecture';
    fallback.innerHTML = `
      <div class="fallback-content">
        <span class="fallback-icon">✧</span>
        <span class="fallback-title">${areaName}</span>
      </div>
    `;

    if (img.parentNode) {
      img.parentNode.replaceChild(fallback, img);
    }
  };

  galleryImages.forEach(img => {
    // If the image failed before the script registered
    const srcAttr = img.getAttribute('src');
    if (img.complete && img.naturalWidth === 0 && (!srcAttr || !srcAttr.startsWith('data:'))) {
      handleImageError(img);
    }

    img.addEventListener('error', () => {
      handleImageError(img);
    });
  });


  // --- 7. Intersection Observer for Slide Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Unobserve once animated
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px 150px 0px'
    });

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  }


  // --- 7b. Fast Scroll-Reveal & Pre-loading for Gallery Sections ---
  const handleRevealOnScroll = () => {
    const reveals = [
      { prevId: 'before-after', targetId: 'houses' },
      { prevId: 'houses', targetId: 'interiors' },
      { prevId: 'interiors', targetId: 'bedrooms' }
    ];

    reveals.forEach(({ prevId, targetId }) => {
      const target = document.getElementById(targetId);
      if (target && !target.classList.contains('active')) {
        const prev = document.getElementById(prevId);
        if (prev) {
          const rect = prev.getBoundingClientRect();
          // Trigger when user has scrolled past 60% of the preceding section
          if (-rect.top > rect.height * 0.60) {
            target.classList.add('active');

            // Force load all lazy images in the target section immediately
            const lazyImagesInSection = target.querySelectorAll('.gallery-image[data-src]');
            lazyImagesInSection.forEach(img => {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            });
          }
        }
      }
    });
  };
  window.addEventListener('scroll', handleRevealOnScroll, { passive: true });
  handleRevealOnScroll(); // Initial call to catch refresh position


  // --- 8. Intersection Observer for ScrollSpy ---
  const sections = document.querySelectorAll('section');
  if (sections.length > 0 && navLinks.length > 0) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Triggers when section occupies central viewport area
      threshold: 0
    });

    sections.forEach(section => {
      spyObserver.observe(section);
    });
  }


  // --- 9. Toast Notification System ---
  const showToast = (message, type = 'success') => {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icon = type === 'success' ? '✦' : '⚠️';

    toast.innerHTML = `
      <div style="display: flex; align-items: center; gap: 12px;">
        <span style="color: ${type === 'success' ? 'var(--color-gold)' : 'var(--color-error)'}; font-size: 16px; font-weight: bold;">${icon}</span>
        <span class="toast-message">${message}</span>
      </div>
      <button class="toast-close" aria-label="Close notification">&times;</button>
    `;

    container.appendChild(toast);

    const dismissToast = () => {
      toast.classList.add('fade-out');
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    };

    // Auto dismiss after 4.5 seconds
    const autoDismissTimer = setTimeout(dismissToast, 4500);

    // Close button dismisses toast immediately
    toast.querySelector('.toast-close').addEventListener('click', () => {
      clearTimeout(autoDismissTimer);
      dismissToast();
    });
  };


  // --- 10. Acquisition Form Live Validation & Submit ---
  const form = document.getElementById('enquiry-form');
  if (form) {
    const fields = {
      name: {
        el: document.getElementById('client-name'),
        validate: (val) => val.trim().length >= 2
      },
      email: {
        el: document.getElementById('client-email'),
        validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
      },
      phone: {
        el: document.getElementById('client-phone'),
        validate: (val) => /^\+?[0-9\s\-()]{7,20}$/.test(val.trim())
      },
      interest: {
        el: document.getElementById('property-interest'),
        validate: (val) => val !== null && val !== ""
      },
      message: {
        el: document.getElementById('client-message'),
        validate: (val) => val.trim().length >= 10
      }
    };

    const validateField = (fieldName) => {
      const field = fields[fieldName];
      const isValid = field.validate(field.el.value);
      const group = field.el.closest('.form-group');

      if (isValid) {
        group.classList.remove('invalid');
        group.classList.add('valid');
      } else {
        group.classList.remove('valid');
        group.classList.add('invalid');
      }
      return isValid;
    };

    // Register live validation listeners
    Object.keys(fields).forEach(key => {
      const field = fields[key];

      // Validate when focus leaves the input field
      field.el.addEventListener('blur', () => {
        validateField(key);
      });

      // Validate when user types, only if it was previously marked invalid
      field.el.addEventListener('input', () => {
        const group = field.el.closest('.form-group');
        if (group.classList.contains('invalid')) {
          validateField(key);
        }
      });

      // Select fields trigger validation immediately on change
      if (field.el.tagName === 'SELECT') {
        field.el.addEventListener('change', () => {
          validateField(key);
        });
      }
    });

    // Form submit listener
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isFormValid = true;
      Object.keys(fields).forEach(key => {
        const isValid = validateField(key);
        if (!isValid) {
          isFormValid = false;
        }
      });

      if (isFormValid) {
        // Form is valid: show submitting status
        showToast('Submitting your confidential brief...', 'success');

        // Convert FormData to a plain JavaScript object
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => {
          data[key] = value;
        });

        // Submit form data using fetch directly to the form's action endpoint
        fetch(form.action, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(data)
        })
        .then(response => {
          if (response.ok) {
            showToast('Confidential Briefing Submitted. An Ashford consultant will contact you within 2 business hours.', 'success');
            form.reset();
            
            // Remove validation state classes from inputs
            Object.keys(fields).forEach(key => {
              const group = fields[key].el.closest('.form-group');
              group.classList.remove('valid', 'invalid');
            });
          } else {
            showToast('Submission error. Please call our Brokerage Line directly.', 'error');
          }
        })
        .catch(error => {
          console.warn('AJAX submit failed, falling back to standard HTML submission:', error);
          // Fall back to standard form submission so the email is still sent if blocked by adblockers/CORS
          form.submit();
        });
      } else {
        // Form is invalid: show error toast
        showToast('Confidential briefing could not be sent. Please resolve the highlighted requirements.', 'error');
      }
    });
  }

  // --- 11. Preloader Dismissal ---
  const preloader = document.getElementById('preloader');
  if (preloader) {
    // Check if the preloader has already run in the current session
    if (sessionStorage.getItem('preloader-shown') === 'true') {
      preloader.classList.add('fade-out');
      preloader.style.display = 'none';
    } else {
      const startTime = Date.now();
      const minDisplayTime = 2000; // minimum display duration (2.0s)

      const dismissPreloader = () => {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(0, minDisplayTime - elapsedTime);

        setTimeout(() => {
          if (!preloader.classList.contains('fade-out')) {
            preloader.classList.add('fade-out');
            document.body.style.overflowY = '';
            sessionStorage.setItem('preloader-shown', 'true');
          }
        }, remainingTime);
      };

      // Disable scrolling during load
      document.body.style.overflowY = 'hidden';

      // Dismiss when everything is fully loaded (images, fonts, stylesheets)
      window.addEventListener('load', dismissPreloader);

      // Fail-safe: dismiss after 4 seconds in case some resources are slow
      setTimeout(() => {
        if (!preloader.classList.contains('fade-out')) {
          preloader.classList.add('fade-out');
          document.body.style.overflowY = '';
          sessionStorage.setItem('preloader-shown', 'true');
        }
      }, 4000);
    }
  }
});

