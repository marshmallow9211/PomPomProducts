const nav = document.querySelector('#nav');

const observer = new ResizeObserver(() => {
  document.documentElement.style.setProperty(
    '--nav-height',
    `${nav.offsetHeight}px`
  );
});

observer.observe(nav);