(() => {
 const images = [...document.querySelectorAll('[data-gallery-image]')];
 const dialog = document.querySelector('.gallery-dialog');
 if (!dialog || !images.length || typeof dialog.showModal !== 'function') return;
 const full = dialog.querySelector('.gallery-full');
 const caption = dialog.querySelector('#gallery-view-caption');
 const counter = dialog.querySelector('.gallery-counter');
 const close = dialog.querySelector('.gallery-close');
 let active = 0, trigger, startX = null;
 function show(index) {
   active = (index + images.length) % images.length;
   const item = images[active];
   full.src = item.href;
   full.alt = item.querySelector('img').alt;
   caption.textContent = item.dataset.caption;
   counter.textContent = (active + 1) + ' / ' + images.length;
 }
 images.forEach((item, index) => item.addEventListener('click', event => {
   if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
   event.preventDefault();
   trigger = item;
   show(index);
   dialog.showModal();
   close.focus();
 }));
 close.addEventListener('click', () => dialog.close());
 dialog.querySelector('.gallery-prev').addEventListener('click', () => show(active - 1));
 dialog.querySelector('.gallery-next').addEventListener('click', () => show(active + 1));
 dialog.addEventListener('keydown', event => {
   if (event.key === 'ArrowLeft') {event.preventDefault();show(active - 1);}
   if (event.key === 'ArrowRight') {event.preventDefault();show(active + 1);}
 });
 dialog.addEventListener('click', event => {if (event.target === dialog) dialog.close();});
 full.addEventListener('touchstart', event => {startX = event.changedTouches[0].screenX;}, {passive:true});
 full.addEventListener('touchend', event => {
   if (startX === null) return;
   const dx = event.changedTouches[0].screenX - startX;
   startX = null;
   if (Math.abs(dx) > 50) show(active + (dx < 0 ? 1 : -1));
 }, {passive:true});
 dialog.addEventListener('close', () => {if (trigger) trigger.focus();});
})();