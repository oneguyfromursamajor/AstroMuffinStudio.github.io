// Display only available screenshots. The captions work as standalone process notes.
for (const link of document.querySelectorAll('.shots a')) {
  const img = link.querySelector('img');
  const show = () => {
    if (img.naturalWidth) {
      link.classList.add('ready');
      link.setAttribute('href',link.dataset.src);
    }
  };
  img.addEventListener('load',show);
  img.src = link.dataset.src;
  if (img.complete) show();
}
