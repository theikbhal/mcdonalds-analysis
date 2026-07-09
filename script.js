// TOC toggle
const tocToggle = document.getElementById('tocToggle');
const tocList = document.getElementById('tocList');

tocToggle.addEventListener('click', () => {
  tocToggle.classList.toggle('active');
  tocList.classList.toggle('open');
});

// Close TOC on link click
tocList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    tocToggle.classList.remove('active');
    tocList.classList.remove('open');
  });
});

// Active section highlight
const sections = document.querySelectorAll('.section');
const tocLinks = tocList.querySelectorAll('a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      tocLinks.forEach(link => {
        link.classList.toggle('active',
          link.getAttribute('href') === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: '-20% 0px -70% 0px' });

sections.forEach(section => observer.observe(section));

// Fade-in on scroll
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

sections.forEach(s => {
  s.classList.add('fade-in');
  fadeObserver.observe(s);
});
