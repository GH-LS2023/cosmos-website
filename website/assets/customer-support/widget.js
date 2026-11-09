let support = document.querySelector('.customer-support');

// The previous homepage can still contain the widget while its HTML is cached.
if (!support) {
  support = document.createElement('div');
  support.className = 'customer-support';
  support.innerHTML = `
    <button type="button" class="customer-support__button" aria-label="联系宇宙产品经理" aria-expanded="false" aria-controls="customer-support-panel">
      <img src="/assets/customer-support/icon.svg" width="322" height="322" alt="">
    </button>
    <div class="customer-support__panel" id="customer-support-panel" aria-hidden="true">
      <div class="customer-support__surface">
        <p class="customer-support__hint">微信扫一扫，添加产品经理</p>
        <div class="customer-support__qr">
          <img src="/assets/customer-support/qr.svg" width="502" height="502" alt="宇宙产品经理微信二维码">
        </div>
      </div>
    </div>
  `;
  document.querySelector('main').before(support);
}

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
