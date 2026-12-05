/* Discourages casual image saving on public pages. It cannot prevent screenshots
   or extraction through browser developer/network tools. */
(() => {
  const isImageTarget = (target) => target instanceof Element && Boolean(target.closest('img, picture, .image-protected'));

  document.addEventListener('contextmenu', (event) => {
    if (isImageTarget(event.target)) event.preventDefault();
  });

  document.addEventListener('dragstart', (event) => {
    if (isImageTarget(event.target)) event.preventDefault();
  });

  document.addEventListener('selectstart', (event) => {
    if (isImageTarget(event.target)) event.preventDefault();
  });

  document.documentElement.classList.add('image-protection-enabled');
})();
