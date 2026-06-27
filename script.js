const animatedElements = document.querySelectorAll(
  '.card, .project, .about-text p, .timeline-item'
);

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

animatedElements.forEach(element => {
  observer.observe(element);
});

const projectToggles = document.querySelectorAll('.project-toggle');

projectToggles.forEach(button => {
  button.addEventListener('click', () => {
    const project = button.closest('.project');
    const details = project.querySelector('.project-details');

    const isOpen = details.classList.toggle('open');

    button.textContent = isOpen ? 'Fermer' : 'Voir détails';
  });
});

