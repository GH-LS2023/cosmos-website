const support = document.querySelector('.customer-support');
const trigger = support.querySelector('.customer-support__button');
const panel = document.getElementById(trigger.getAttribute('aria-controls'));
let pinned = false;

function setOpen(open) {
  trigger.setAttribute('aria-expanded', String(open));
  panel.setAttribute('aria-hidden', String(!open));
}

function close() {
  pinned = false;
  setOpen(false);
}

trigger.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') setOpen(true);
});

support.addEventListener('pointerleave', (event) => {
  if (event.pointerType === 'mouse' && !pinned) close();
});

trigger.addEventListener('click', () => {
  // A click makes the preview stay open until the next click or dismissal.
  pinned = !pinned;
  setOpen(pinned);
});

support.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !support.contains(event.relatedTarget)) close();
});

document.addEventListener('pointerdown', (event) => {
  if (!support.contains(event.target)) close();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') close();
});
