if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

window.scrollTo(0, 0);
requestAnimationFrame(() => window.scrollTo(0, 0));
window.addEventListener('load', () => {
  window.scrollTo(0, 0);
  requestAnimationFrame(() => window.scrollTo(0, 0));
  setTimeout(() => window.scrollTo(0, 0), 0);
});

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const loader = document.getElementById('loader');
  const nav = document.querySelector('.navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('primary-nav');
  const progressBar = document.getElementById('scroll-progress-bar');
  const cursor = document.getElementById('cursor');
  const cursorGlow = document.getElementById('cursor-glow');
  const form = document.querySelector('.contact-form');
  const formStatus = document.getElementById('form-status');
  const modal = document.getElementById('certificate-modal');
  const modalTitle = document.getElementById('certificate-title');
  const modalSubtitle = document.getElementById('certificate-subtitle');
  const modalNote = document.getElementById('certificate-note');
  const modalPreviewLabel = document.getElementById('modal-preview-label');
  const certificateImage = document.getElementById('certificate-image');
  const modalPreview = document.querySelector('.modal-preview');
  const certButtons = document.querySelectorAll('.cert-btn');
  const activeLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const counters = document.querySelectorAll('.counter');
  const skillBars = document.querySelectorAll('.progress span');

  document.body.classList.add('loaded');

  setTimeout(() => {
    loader?.remove();
  }, 350);

  if (window.AOS) {
    window.AOS.init({
      duration: 900,
      once: true,
      offset: 80,
    });
  }

  if (window.Typed) {
    new window.Typed('#typed-text', {
      strings: [
        'Electronics and Communication Engineer',
        'AI Developer',
        'Python Programmer',
        'Java Programmer',
      ],
      typeSpeed: 44,
      backSpeed: 26,
      backDelay: 1300,
      loop: true,
    });
  } else {
    const typedText = document.getElementById('typed-text');
    const strings = [
      'Electronics and Communication Engineer',
      'AI Developer',
      'Python Programmer',
      'Java Programmer',
    ];
    let stringIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      if (!typedText) {
        return;
      }
      const current = strings[stringIndex];
      typedText.textContent = current.slice(0, charIndex);
      if (!deleting && charIndex < current.length) {
        charIndex += 1;
      } else if (deleting && charIndex > 0) {
        charIndex -= 1;
      } else {
        deleting = !deleting;
        if (!deleting) {
          stringIndex = (stringIndex + 1) % strings.length;
        }
      }
      setTimeout(tick, deleting ? 40 : 70);
    };
    tick();
  }

  if (window.gsap) {
    window.gsap.from('.brand, .nav-link, .hero-copy', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      stagger: 0.05,
      ease: 'power3.out',
    });
    window.gsap.fromTo(
      '.profile-wrap',
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', clearProps: 'opacity,scale' }
    );
  }

  if (window.VanillaTilt) {
    window.VanillaTilt.init(document.querySelectorAll('.tilt-card'), {
      max: 10,
      speed: 450,
      glare: true,
      'max-glare': 0.18,
      scale: 1.02,
    });
  }

  const scrollState = () => {
    const scrollTop = window.scrollY;
    const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollMax > 0 ? (scrollTop / scrollMax) * 100 : 0;
    progressBar.style.width = `${percent}%`;
    nav.classList.toggle('scrolled', scrollTop > 20);
  };

  const setActiveLink = () => {
    let current = 'take-a-look';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.id;
      }
    });

    activeLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${current}`;
      link.classList.toggle('active', isActive);
    });
  };

  const animateCounters = () => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const target = Number(entry.target.dataset.target || '0');
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              entry.target.textContent = String(target);
              clearInterval(timer);
            } else {
              entry.target.textContent = String(current);
            }
          }, 28);

          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((counter) => observer.observe(counter));
  };

  const animateSkills = () => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.style.width = entry.target.style.getPropertyValue('--value');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    skillBars.forEach((bar) => observer.observe(bar));
  };

  const openModal = (button) => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modalTitle.textContent = button.dataset.title || 'Certificate';
    modalSubtitle.textContent = button.dataset.subtitle || '';
    modalNote.textContent = button.dataset.note || '';
    modalPreviewLabel.textContent = button.dataset.preview || 'Certificate Preview';
    const imageSrc = button.dataset.image || '';

    if (imageSrc) {
      certificateImage.src = imageSrc;
      certificateImage.alt = button.dataset.title || 'Certificate preview';
      modalPreview.classList.add('has-image');
    } else {
      certificateImage.removeAttribute('src');
      modalPreview.classList.remove('has-image');
    }
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    certificateImage.removeAttribute('src');
    modalPreview.classList.remove('has-image');
  };

  certButtons.forEach((button) => {
    button.addEventListener('click', () => openModal(button));
  });

  modal.addEventListener('click', (event) => {
    if (event.target.matches('[data-close-modal]')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  activeLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = 'Thanks for reaching out. This form is ready to be connected to a backend or email service.';
    form.reset();
  });

  const moveCursor = (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  };

  window.addEventListener('mousemove', moveCursor, { passive: true });
  window.addEventListener('scroll', () => {
    scrollState();
    setActiveLink();
  }, { passive: true });
  window.addEventListener('resize', scrollState, { passive: true });

  scrollState();
  setActiveLink();
  animateCounters();
  animateSkills();
});