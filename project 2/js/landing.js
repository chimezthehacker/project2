// ============================================================
// LANDING.JS — Landing page interactions (index.html)
// ============================================================

(function initLanding() {
  document.addEventListener('DOMContentLoaded', function () {
    
    // ─── Current year in footer ───
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ─── Navbar scroll effect ───
    const navbar = document.getElementById('navbar');
    if (navbar) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      });
    }

    // ─── Mobile hamburger menu ───
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', function () {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
      });

      navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          hamburger.classList.remove('active');
          navLinks.classList.remove('active');
        });
      });
    }

    // ─── Smooth scroll for nav links ───
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // ─── Stats counter animation ───
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    if (statNumbers.length > 0) {
      function animateStats() {
        statNumbers.forEach(function (el) {
          const target = parseInt(el.dataset.target);
          const duration = 2000;
          const step = Math.ceil(target / (duration / 16));
          let current = 0;
          const increment = function () {
            current += step;
            if (current >= target) {
              el.textContent = target.toLocaleString();
              return;
            }
            el.textContent = current.toLocaleString();
            requestAnimationFrame(increment);
          };
          increment();
        });
      }

      const statsSection = document.querySelector('.stats');
      if (statsSection) {
        const observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.3 }
        );
        observer.observe(statsSection);
      }
    }

    // ─── Testimonials Carousel ───
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dotsContainer = document.getElementById('testimonialDots');

    if (track && dotsContainer) {
      const cards = track.querySelectorAll('.testimonial-card');
      let currentIndex = 0;
      const totalCards = cards.length;

      for (let i = 0; i < totalCards; i++) {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.dataset.index = i;
        dot.addEventListener('click', function () {
          goToSlide(parseInt(this.dataset.index));
        });
        dotsContainer.appendChild(dot);
      }

      function goToSlide(index) {
        currentIndex = index;
        track.style.transform = 'translateX(-' + (index * 100) + '%)';
        dotsContainer.querySelectorAll('.carousel-dot').forEach(function (d, i) {
          d.classList.toggle('active', i === index);
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          currentIndex = currentIndex > 0 ? currentIndex - 1 : totalCards - 1;
          goToSlide(currentIndex);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          currentIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
          goToSlide(currentIndex);
        });
      }

      // Auto-rotate
      let autoSlide = setInterval(function () {
        currentIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
        goToSlide(currentIndex);
      }, 5000);

      track.addEventListener('mouseenter', function () { clearInterval(autoSlide); });
      track.addEventListener('mouseleave', function () {
        autoSlide = setInterval(function () {
          currentIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0;
          goToSlide(currentIndex);
        }, 5000);
      });
    }

    // ─── FAQ Accordion ───
    const faqList = document.getElementById('faqList');
    if (faqList) {
      faqList.addEventListener('click', function (e) {
        const question = e.target.closest('.faq-question');
        if (!question) return;
        const item = question.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all
        faqList.querySelectorAll('.faq-item').forEach(function (el) {
          el.classList.remove('active');
        });

        // Toggle clicked
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }

    // ─── Contact Form ───
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        showToast('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
        this.reset();
      });
    }

    // ─── Password Strength Indicator ───
    const signupPassword = document.getElementById('signupPassword');
    const strengthBar = document.querySelector('.strength-bar');
    if (signupPassword && strengthBar) {
      signupPassword.addEventListener('input', function () {
        const val = this.value;
        let strength = 0;
        if (val.length >= 8) strength++;
        if (/[a-z]/.test(val) && /[A-Z]/.test(val)) strength++;
        if (/\d/.test(val)) strength++;
        if (/[^a-zA-Z0-9]/.test(val)) strength++;

        const levels = ['', 'weak', 'medium', 'strong', 'very-strong'];
        const colors = ['', '#ef4444', '#f59e0b', '#22c55e', '#22c55e'];
        const widths = ['', '25%', '50%', '75%', '100%'];

        strengthBar.className = 'strength-bar ' + levels[strength];
        strengthBar.style.width = widths[strength];
        strengthBar.style.background = colors[strength];
      });
    }

    // ─── Modal Switching ───
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const forgotModal = document.getElementById('forgotModal');

    function openModal(modal) {
      if (!modal) return;
      [loginModal, signupModal, forgotModal].forEach(function (m) {
        if (m) m.classList.remove('active');
      });
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeAllModals() {
      [loginModal, signupModal, forgotModal].forEach(function (m) {
        if (m) m.classList.remove('active');
      });
      document.body.style.overflow = '';
    }

    // Open login from nav
    const loginBtn = document.getElementById('navLoginBtn');
    if (loginBtn) loginBtn.addEventListener('click', function () { openModal(loginModal); });

    // Open signup from nav
    const signupBtn = document.getElementById('navSignupBtn');
    if (signupBtn) signupBtn.addEventListener('click', function () { openModal(signupModal); });

    // Switch between login and signup
    const switchToSignup = document.getElementById('switchToSignup');
    if (switchToSignup) switchToSignup.addEventListener('click', function () { openModal(signupModal); });

    const switchToLogin = document.getElementById('switchToLogin');
    if (switchToLogin) switchToLogin.addEventListener('click', function () { openModal(loginModal); });

    // Forgot password
    const forgotBtn = document.getElementById('forgotPasswordBtn');
    if (forgotBtn) forgotBtn.addEventListener('click', function () { openModal(forgotModal); });

    const backToLogin = document.getElementById('backToLogin');
    if (backToLogin) backToLogin.addEventListener('click', function () { openModal(loginModal); });

    // Close buttons
    document.querySelectorAll('.modal-close').forEach(function (btn) {
      btn.addEventListener('click', closeAllModals);
    });

    // Close on backdrop click
    document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === this) closeAllModals();
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAllModals();
    });

    // ─── Toast helper function ───
    window.showToast = function (message, type) {
      type = type || 'info';
      const container = document.getElementById('toastContainer');
      if (!container) return;

      const icons = {
        success: 'fa-circle-check',
        error: 'fa-circle-xmark',
        info: 'fa-circle-info'
      };

      const toast = document.createElement('div');
      toast.className = 'toast ' + type;
      toast.innerHTML = '<i class="fas ' + (icons[type] || icons.info) + '"></i><span>' + message + '</span>';
      container.appendChild(toast);

      setTimeout(function () {
        toast.classList.add('removing');
        setTimeout(function () { toast.remove(); }, 300);
      }, 4000);
    };

    // ─── Login handler (uses auth.js) ───
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const submitBtn = document.getElementById('loginSubmit');
        const spinner = document.getElementById('loginSpinner');

        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        try {
          const result = await window.__handleLogin(email, password);
          if (result.success) {
            showToast('Login successful! Redirecting...', 'success');
            setTimeout(function () {
              window.location.href = 'dashboard.html';
            }, 1000);
          } else {
            showToast(result.error || 'Login failed. Please try again.', 'error');
          }
        } catch (err) {
          showToast('An unexpected error occurred. Please try again.', 'error');
          console.error('Login error:', err);
        } finally {
          submitBtn.classList.remove('loading');
          submitBtn.disabled = false;
        }
      });
    }

    // ─── Signup handler (uses auth.js) ───
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
      signupForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirm = document.getElementById('signupConfirm').value;
        const submitBtn = document.getElementById('signupSubmit');
        const spinner = document.getElementById('signupSpinner');

        if (password !== confirm) {
          showToast('Passwords do not match.', 'error');
          return;
        }

        if (password.length < 8) {
          showToast('Password must be at least 8 characters.', 'error');
          return;
        }

        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        try {
          const result = await window.__handleSignup(name, email, password);
          if (result.success) {
            showToast('Account created! Check your email for confirmation.', 'success');
            setTimeout(function () {
              document.getElementById('signupModal').classList.remove('active');
              document.getElementById('loginModal').classList.add('active');
            }, 1500);
          } else {
            showToast(result.error || 'Signup failed. Please try again.', 'error');
          }
        } catch (err) {
          showToast('An unexpected error occurred. Please try again.', 'error');
          console.error('Signup error:', err);
        } finally {
          submitBtn.classList.remove('loading');
          submitBtn.disabled = false;
        }
      });
    }

    // ─── Forgot Password handler (uses auth.js) ───
    const forgotForm = document.getElementById('forgotForm');
    if (forgotForm) {
      forgotForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const email = document.getElementById('forgotEmail').value.trim();
        const submitBtn = document.getElementById('forgotSubmit');
        const spinner = document.getElementById('forgotSpinner');

        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        try {
          const result = await window.__handleForgotPassword(email);
          if (result.success) {
            showToast('Password reset link sent to your email.', 'success');
            setTimeout(function () {
              document.getElementById('forgotModal').classList.remove('active');
            }, 1500);
          } else {
            showToast(result.error || 'Failed to send reset link.', 'error');
          }
        } catch (err) {
          showToast('An unexpected error occurred.', 'error');
          console.error('Forgot password error:', err);
        } finally {
          submitBtn.classList.remove('loading');
          submitBtn.disabled = false;
        }
      });
    }

  }); // end DOMContentLoaded
})();