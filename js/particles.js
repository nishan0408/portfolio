document.addEventListener('DOMContentLoaded', () => {
  const particleTarget = document.getElementById('particles-js');

  if (!particleTarget) {
    return;
  }

  if (window.particlesJS) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 50, density: { enable: true, value_area: 900 } },
        color: { value: ['#00e5ff', '#7c3aed', '#00ffa3'] },
        shape: { type: 'circle' },
        opacity: { value: 0.45, random: true },
        size: { value: 2.8, random: true },
        line_linked: {
          enable: true,
          distance: 130,
          color: '#00e5ff',
          opacity: 0.16,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1.25,
          direction: 'none',
          random: true,
          straight: false,
          out_mode: 'out',
        },
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true,
        },
        modes: {
          grab: { distance: 160, line_linked: { opacity: 0.25 } },
          push: { particles_nb: 4 },
        },
      },
      retina_detect: true,
    });
    return;
  }

  particleTarget.classList.add('fallback-particles');
});