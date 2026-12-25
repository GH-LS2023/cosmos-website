/* WeChat contact button. Any element with data-support-open also opens the card. */
const en = document.documentElement.lang.startsWith('en');
const t = en
  ? { btn: 'WeChat us', label: 'Open the product manager’s WeChat QR code', title: 'Talk to our product manager', scan: 'Scan with WeChat to add us', phone: 'Save the code, then scan it from your album in WeChat', save: 'Save QR code', alt: 'WeChat QR code of the Cosmosworks product manager', close: 'Close' }
  : { btn: '微信咨询', label: '打开产品经理微信二维码', title: '加产品经理微信', scan: '微信扫一扫，直接问车', phone: '在微信里长按识别，或存图后用微信扫', save: '保存二维码', alt: '宇宙产品经理微信二维码', close: '关闭' };

document.querySelector('.customer-support')?.remove();
const box = document.createElement('div');
box.className = 'wxw';
box.innerHTML = `
  <div class="wxw__card" id="wxw-card" role="dialog" aria-label="${t.title}" aria-hidden="true">
    <button type="button" class="wxw__x" aria-label="${t.close}">×</button>
    <b>${t.title}</b><p>${matchMedia('(max-width:760px)').matches ? t.phone : t.scan}</p>
    <img src="/assets/customer-support/qr-wechat.svg" width="220" height="220" alt="${t.alt}">
    <a class="wxw__save" href="/assets/customer-support/qr-wechat.png" download="COSMOS-WeChat.png">${t.save}</a>
  </div>
  <button type="button" class="wxw__btn" aria-label="${t.label}" aria-expanded="false" aria-controls="wxw-card" data-wechat-toggle>
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.7 2.2C3.9 2.2 0 5.5 0 9.5c0 2.2 1.2 4.2 3 5.6l-.8 2.3 2.7-1.4c1 .3 2 .4 3.1.5a6 6 0 0 1-.2-1.6c0-3.8 3.6-6.9 8.1-6.9h.8C15.900 4.700 12.600 2.200 8.700 2.200zM5.800 5.800a1.100 1.100 0 1 1 0 2.200 1.100 1.100 0 0 1 0-2.200zm5.800 0a1.100 1.100 0 1 1 0 2.200 1.100 1.100 0 0 1 0-2.200zM24 14.900c0-3.300-3.200-6-7.200-6s-7.200 2.700-7.200 6 3.200 6 7.200 6c.800 0 1.600-.100 2.400-.300l2.200 1.200-.600-1.900C22.800 18.800 24 17 24 14.900zm-9.500-1.100a.900.900 0 1 1 0-1.800.900.900 0 0 1 0 1.800zm4.700 0a.900.900 0 1 1 0-1.800.900.900 0 0 1 0 1.800z"/></svg>${t.btn}
  </button>`;
(document.querySelector('footer') || document.body.lastElementChild).before(box);

const btn = box.querySelector('.wxw__btn'), card = box.querySelector('.wxw__card');
let pinned = false, back = btn;
const set = (open) => {
  box.classList.toggle('is-open', open);
  btn.setAttribute('aria-expanded', String(open));
  card.setAttribute('aria-hidden', String(!open));
  if (!open) pinned = false;
};
btn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') set(true); });
box.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !pinned) set(false); });
btn.addEventListener('click', () => { const open = !pinned; set(open); pinned = open; back = btn; });
box.querySelector('.wxw__x').addEventListener('click', () => { set(false); back.focus({ preventScroll: true }); });
document.addEventListener('click', (e) => {
  const from = e.target.closest?.('[data-support-open]');
  if (from) { e.preventDefault(); set(true); pinned = true; back = from; }
  else if (!box.contains(e.target)) set(false);
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && box.classList.contains('is-open')) { set(false); back.focus({ preventScroll: true }); } });
