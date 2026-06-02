/* ==========================================
   Amedu Dan Portfolio — JavaScript
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Initialize Lucide Icons ───
  lucide.createIcons();

  // ─── Loader ───
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    }, 600);
  });

  // ─── Dark Mode ───
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Check saved preference or system preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
  }

  themeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    // Re-render icons after theme change
    lucide.createIcons();
  });

  // ─── Mobile Menu ───
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIcon = document.getElementById('menuIcon');
  let menuOpen = false;

  mobileMenuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('hidden');
    // Update icon
    if (menuOpen) {
      menuIcon.setAttribute('data-lucide', 'x');
    } else {
      menuIcon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuOpen = false;
      menuIcon.setAttribute('data-lucide', 'menu');
      lucide.createIcons();
    });
  });

  // ─── Navbar Scroll Effect ───
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      navbar.classList.add('nav-scrolled');
    } else {
      navbar.classList.remove('nav-scrolled');
    }

    lastScroll = currentScroll;
  });

  // ─── Back to Top Button ───
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.remove('opacity-0', 'pointer-events-none');
      backToTop.classList.add('opacity-100', 'pointer-events-auto');
    } else {
      backToTop.classList.add('opacity-0', 'pointer-events-none');
      backToTop.classList.remove('opacity-100', 'pointer-events-auto');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── Typewriter Effect ───
  const typewriterEl = document.getElementById('typewriter');
  const phrases = [
    'Backend Developer',
    'Node.js Developer',
    'API Builder',
    'Full-Stack Engineer',
    'Problem Solver'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  function typeWriter() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typeSpeed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 500; // Pause before next word
    }

    setTimeout(typeWriter, typeSpeed);
  }

  typeWriter();

  // ─── Scroll Reveal ───
  const revealElements = document.querySelectorAll('.section-padding');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-card, .project-card, .timeline-item, .github-card, .github-repo-card, .contact-info-card, .stat-card').forEach((el, i) => {
          el.style.transitionDelay = `${i * 0.08}s`;
          el.classList.add('reveal', 'visible');
        });
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => {
    // Add reveal class to individual items inside sections
    el.querySelectorAll('.skill-card, .project-card, .timeline-item, .github-card, .github-repo-card, .contact-info-card, .stat-card').forEach(item => {
      item.classList.add('reveal');
    });
    revealObserver.observe(el);
  });

  // Generic reveal for all .reveal items
  const allRevealItems = document.querySelectorAll('.reveal');
  const genericObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

  allRevealItems.forEach(item => {
    genericObserver.observe(item);
  });

  // ─── Active Nav Link Highlighting ───
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('text-brand-500');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('text-brand-500');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();

  // ─── Contact Form ───
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const submitText = document.getElementById('submitText');
  const formStatus = document.getElementById('formStatus');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simple validation
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in all required fields.';
      formStatus.className = 'text-center text-sm text-red-500 mt-2';
      formStatus.classList.remove('hidden');
      return;
    }

    // Simulate sending
    submitBtn.disabled = true;
    submitText.innerHTML = '<span class="inline-flex items-center gap-2"><svg class="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Sending...</span>';

    setTimeout(() => {
      formStatus.textContent = '✅ Message sent successfully! I\'ll get back to you soon.';
      formStatus.className = 'text-center text-sm text-brand-600 dark:text-brand-400 mt-2';
      formStatus.classList.remove('hidden');
      submitBtn.disabled = false;
      submitText.textContent = 'Send Message';
      contactForm.reset();

      setTimeout(() => {
        formStatus.classList.add('hidden');
      }, 5000);
    }, 1500);
  });

  // ─── Resume Download (Placeholder) ───
  const resumeBtn = document.getElementById('resumeBtn');
  resumeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Resume download will be available soon. Please contact me at Danojaiy@gmail.com for my resume.');
  });

  // ─── Set Current Year ───
  document.getElementById('currentYear').textContent = new Date().getFullYear();

  // ─── GitHub API (Optional Enhancement) ───
  async function fetchGitHubData() {
    try {
      const response = await fetch('https://api.github.com/users/Ojaiy');
      if (response.ok) {
        const data = await response.json();
        const repoCountEl = document.getElementById('repoCount');
        if (data.public_repos !== undefined) {
          repoCountEl.textContent = data.public_repos;
        }
      }
    } catch (err) {
      // Silently fail — fallback "3+" already in HTML
    }
  }

  fetchGitHubData();

  // ─── Smooth Scroll for Anchor Links ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        const offset = 80; // navbar height
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

});