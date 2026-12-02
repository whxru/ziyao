const sectionDock = document.querySelector('.section-dock');
const sectionDockToggle = sectionDock.querySelector('summary');

document.addEventListener('pointerdown', (event) => {
  if (sectionDock.open && !sectionDock.contains(event.target)) {
    sectionDock.open = false;
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && sectionDock.open) {
    event.preventDefault();
    sectionDock.open = false;
    sectionDockToggle.focus({ preventScroll: true });
  }
});

sectionDock.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link) return;

  sectionDock.open = false;
  const href = link.getAttribute('href');
  if (href.startsWith('#') && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
    const heading = document.getElementById(href.slice(1))?.querySelector('h2');
    if (heading) {
      requestAnimationFrame(() => {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
        heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
      });
    }
  } else {
    sectionDockToggle.focus({ preventScroll: true });
  }
});
