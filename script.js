const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.14,
  rootMargin: '0px 0px -40px 0px'
});

revealItems.forEach((item, index) => {
  if (item.closest('.stagger-grid')) {
    item.style.transitionDelay = `${(index % 4) * 90}ms`;
  }
  observer.observe(item);
});

const tiltCards = document.querySelectorAll('.tilt-card');

const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

if (!isCoarsePointer) {
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      const rotateX = (((y / rect.height) - 0.5) * -8);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
