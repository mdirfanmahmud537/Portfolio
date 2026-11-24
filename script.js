/**
 * MODERN PORTFOLIO JAVASCRIPT
 * Handles: Typewriter animation, Theme toggle, Mobile navigation,
 * ScrollSpy, Project/Skill filters, Contact form validation, Back to top.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Current Year in Footer ---
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // --- 2. Theme Toggle (Dark / Light) with LocalStorage ---
  const rootHtml = document.documentElement;
  // Always enforce Dark Black & Red Theme
  rootHtml.setAttribute('data-theme', 'dark');
  localStorage.setItem('portfolio-theme', 'dark');

  // --- 3. Mobile Hamburger Navigation ---
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target) && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }

  // --- 4. Navbar Sticky Shadow on Scroll ---
  const navbar = document.getElementById('navbar');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Navbar scroll effect
    if (navbar) {
      if (scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- 5. Typewriter Effect ---
  const typewriterElement = document.getElementById('typewriter');
  const roles = [
    'INTO DIGITAL',
    'INTO REALITY.',
    'INTO EXISTENCE.',
    'INTO SOLUTIONS.',
    'INTO INNOVATION.'
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;
  const typingSpeed = 90;
  const deletingSpeed = 45;
  const pauseBetween = 2000;

  function typeEffect() {
    if (!typewriterElement) return;

    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      // Typing text
      typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, pauseBetween);
        return;
      }
      setTimeout(typeEffect, typingSpeed);
    } else {
      // Deleting text
      typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 350);
        return;
      }
      setTimeout(typeEffect, deletingSpeed);
    }
  }

  if (typewriterElement) {
    setTimeout(typeEffect, 2200);
  }

  // --- 6. ScrollSpy: Highlight Active Nav Link ---
  const sections = document.querySelectorAll('section[id]');
  function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const correspondingLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (correspondingLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          correspondingLink.classList.add('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNavOnScroll);

  // --- 7. Skills Category Filter ---
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillCards = document.querySelectorAll('.skill-card');

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Active tab styling
      skillTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.getAttribute('data-category');

      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'block';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- 8. Projects Filter ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCat === filterValue) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- 9. CV Download Button Prompt ---
  const cvBtn = document.getElementById('cv-download-btn');
  if (cvBtn) {
    cvBtn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('To attach your actual CV/Resume:\n1. Place your resume PDF in this folder as "resume.pdf"\n2. Set href="resume.pdf" download="Your_Name_Resume.pdf" in index.html');
    });
  }

  // --- 10. Contact Form Validation & Submission ---
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const subjectInput = document.getElementById('subject');
      const messageInput = document.getElementById('message');

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        showError(nameInput);
        isValid = false;
      } else {
        clearError(nameInput);
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput);
        isValid = false;
      } else {
        clearError(emailInput);
      }

      // Validate Subject
      if (!subjectInput.value.trim()) {
        showError(subjectInput);
        isValid = false;
      } else {
        clearError(subjectInput);
      }

      // Validate Message (at least 10 characters)
      if (messageInput.value.trim().length < 10) {
        showError(messageInput);
        isValid = false;
      } else {
        clearError(messageInput);
      }

      if (isValid) {
        // Send / Form action simulation
        const submitBtn = document.getElementById('submit-btn');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-regular fa-paper-plane"></i>';

          formFeedback.className = 'form-feedback success';
          formFeedback.textContent = '🎉 Thank you! Your message has been received. I will get back to you shortly.';

          // Optionally open user default email client:
          const mailtoSubject = encodeURIComponent(subjectInput.value.trim());
          const mailtoBody = encodeURIComponent(
            `Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\nMessage:\n${messageInput.value.trim()}`
          );
          window.location.href = `mailto:mdirfanmahmud537@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

          contactForm.reset();

          setTimeout(() => {
            formFeedback.style.display = 'none';
          }, 7000);
        }, 1200);
      }
    });

    // Helper functions for field errors
    function showError(input) {
      const parent = input.closest('.form-group');
      if (parent) parent.classList.add('has-error');
    }

    function clearError(input) {
      const parent = input.closest('.form-group');
      if (parent) parent.classList.remove('has-error');
    }

    // Clear error on input change
    ['name', 'email', 'subject', 'message'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => clearError(el));
      }
    });
  }
});
