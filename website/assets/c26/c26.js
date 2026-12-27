window.c26=1;const $=document.documentElement,u=(e,t=document)=>t.querySelector(e),p=(e,t=document)=>[...t.querySelectorAll(e)],I=matchMedia("(prefers-reduced-motion: reduce)"),H=matchMedia("(hover: hover)"),D=()=>I.matches?"auto":"smooth",y=u("[data-hd]");if(y){let e=scrollY,t=!1;const n=()=>{const o=Math.max(0,scrollY);if(y.classList.toggle("is-solid",o>24),Math.abs(o-e)>6||o<200){const s=o>e&&o>420&&!y.classList.contains("is-open")&&!y.contains(document.activeElement);y.classList.toggle("is-up",s),$.classList.toggle("hd-on",!s),e=o}t=!1};addEventListener("scroll",()=>{t||(t=!0,requestAnimationFrame(n))},{passive:!0}),n()}for(const e of p("[data-drop]")){const t=u("button",e);let n;const o=s=>{clearTimeout(n),e.classList.toggle("is-open",s),y.classList.toggle("is-open",s),t.setAttribute("aria-expanded",String(s))};t.addEventListener("click",s=>o(s.detail===0||!H.matches?t.getAttribute("aria-expanded")!=="true":!0)),e.addEventListener("pointerenter",s=>{s.pointerType==="mouse"&&(clearTimeout(n),n=setTimeout(o,90,!0))}),e.addEventListener("pointerleave",s=>{s.pointerType==="mouse"&&(clearTimeout(n),n=setTimeout(o,180,!1))}),e.addEventListener("keydown",s=>{s.key==="Escape"&&(o(!1),t.focus())}),e.addEventListener("focusout",s=>{s.relatedTarget&&!e.contains(s.relatedTarget)&&o(!1)}),document.addEventListener("pointerdown",s=>{e.contains(s.target)||o(!1)})}const x=u("[data-burger]"),M=u("[data-mnav]");if(x&&M){const e=t=>{M.classList.toggle("is-open",t),y.classList.toggle("is-open",t),$.classList.toggle("is-locked",t),x.setAttribute("aria-expanded",String(t)),x.setAttribute("aria-label",x.dataset[t?"close":"open"]),M.inert=!t,p("main,footer").forEach(n=>{n.inert=t})};M.inert=!0,x.addEventListener("click",()=>e(x.getAttribute("aria-expanded")!=="true")),M.addEventListener("click",t=>{t.target.closest("a,button")&&e(!1)}),document.addEventListener("keydown",t=>{t.key==="Escape"&&M.classList.contains("is-open")&&(e(!1),x.focus())}),matchMedia("(min-width:1101px)").addEventListener("change",t=>{t.matches&&e(!1)})}const C=p("video[data-film]");if(C.length){const e=navigator.connection,t=(e==null?void 0:e.saveData)||["slow-2g","2g","3g"].includes(e==null?void 0:e.effectiveType),n=matchMedia("(max-width:760px)").matches;if(!t&&!I.matches){const o=new IntersectionObserver(r=>{for(const{target:i,isIntersecting:h}of r){if(clearTimeout(i.hold),!h||I.matches){i.pause();continue}const c=()=>{i.src||(i.src=n&&i.dataset.filmM||i.dataset.film,i.addEventListener("playing",()=>i.classList.add("is-on"),{once:!0})),i.play().catch(()=>{})};!i.src&&i.closest(".hero")?i.hold=setTimeout(c,n?4e3:2600):c()}},{rootMargin:"160px 0px"}),s=()=>{C.forEach(r=>o.observe(r)),document.addEventListener("visibilitychange",()=>C.forEach(r=>{document.hidden?r.pause():(o.unobserve(r),o.observe(r))}))},a=()=>"requestIdleCallback"in window?requestIdleCallback(s,{timeout:1200}):setTimeout(s,600);document.readyState==="complete"?a():addEventListener("load",a,{once:!0})}}const R=p(".rise");if(R.length){const e=new IntersectionObserver(t=>{for(const n of t)(n.isIntersecting||n.boundingClientRect.top<0)&&(n.target.classList.add("is-in"),e.unobserve(n.target))},{rootMargin:"0px 0px -4% 0px"});R.forEach(t=>e.observe(t))}for(const e of p("[data-swipe]")){const t=u("[data-track]",e),n=[...t.children],o=p("[data-go]",e),s=u("[data-prev]",e),a=u("[data-next]",e);let r=0,i=null;const h=l=>{var f;r=l,o.forEach(m=>m.setAttribute("aria-pressed",String(+m.dataset.go===l))),s&&(s.disabled=l===0),a&&(a.disabled=l===n.length-1);const d=(f=o[l])==null?void 0:f.parentElement;d&&d.scrollWidth>d.clientWidth&&d.scrollTo({left:o[l].offsetLeft-d.clientWidth/2,behavior:D()})},c=l=>{const d=Math.max(0,Math.min(n.length-1,l)),f=Math.min(n[d].offsetLeft-n[0].offsetLeft,t.scrollWidth-t.clientWidth);i={left:f,until:performance.now()+1500},t.scrollTo({left:f,behavior:D()}),h(d)};let b;const w=()=>{const l=t.scrollLeft,d=l+t.clientWidth>=t.scrollWidth-4;if(i){const v=Math.abs(l-i.left)<=4;if(!v&&performance.now()<i.until){b=setTimeout(w,90);return}if(i=null,v)return}let f=0,m=1/0;n.forEach((v,E)=>{const T=Math.abs(v.offsetLeft-n[0].offsetLeft-l);T<m&&(m=T,f=E)}),h(d&&n.length>3?Math.max(f,r===n.length-1?r:f):f)};t.addEventListener("scroll",()=>{clearTimeout(b),b=setTimeout(w,90)},{passive:!0}),["pointerdown","touchstart","wheel"].forEach(l=>t.addEventListener(l,()=>{i=null},{passive:!0})),o.forEach(l=>l.addEventListener("click",()=>c(+l.dataset.go))),s==null||s.addEventListener("click",()=>c(r-1)),a==null||a.addEventListener("click",()=>c(r+1)),t.addEventListener("keydown",l=>{l.target===t&&(l.key==="ArrowRight"||l.key==="ArrowLeft")&&(l.preventDefault(),c(r+(l.key==="ArrowRight"?1:-1)))}),h(0)}for(const e of p("[data-colors]")){const t=u("[data-main]",e),n=u("[data-name]",e),o=p("[data-src]",e),s=a=>{const r=new Image;return r.srcset=a.dataset.srcset||"",r.sizes=t.sizes,r.src=a.dataset.src,r};o.forEach(a=>{a.addEventListener("pointerenter",()=>s(a),{once:!0}),a.addEventListener("click",()=>{o.forEach(i=>i.setAttribute("aria-pressed",String(i===a))),n.textContent=a.dataset.label;const r=()=>{a.getAttribute("aria-pressed")==="true"&&(t.srcset=a.dataset.srcset||"",t.src=a.dataset.src,t.alt=a.dataset.label,I.matches||t.animate([{opacity:.15,transform:"translateX(1.6%)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.2,.7,.2,1)"}))};s(a).decode().then(r,r)})})}for(const e of p("[data-fit]")){const t=u("input",e),n=u("output",e),o=u("[data-say]",e),s=u("table",e),a=e.dataset,r=[s,u(`#${a.fit}`)].filter(Boolean),i=p("[data-min]",s).map((d,f)=>({col:f+1,n:d.textContent,a:+d.dataset.min,b:+d.dataset.max})),h=(d,f)=>d.replace(/\{(\w)\}/g,(m,v)=>f[v]),c=(d,f)=>+u(`[data-k="${d}"]`,s).children[f.col].textContent,b=(d,...f)=>{const m=document.createElement("span");return m.className=d,m.append(...f),m},w=d=>b("",...d.match(/[^，]+，?/g).map(f=>b("cl",f))),l=()=>{const d=+t.value,f=g=>Math.abs(2*d-g.a-g.b),m=i.filter(g=>d>=g.a&&d<=g.b).sort((g,L)=>f(g)-f(L)),[v,E]=m,T=E&&f(E)===f(v),z=m.slice(0,T?2:1),W=(g,L)=>{const k=c(g,L)-c(g,v);return(k<0?a.less:a.more).replace("#",Math.abs(k))},_=v?[h(E?T?a.tie:a.mid:a.one,{h:d,n:v.n,m:E==null?void 0:E.n}),...m.slice(1).sort((g,L)=>g.col-L.col).map(g=>h(a.alt,{x:g.n,n:v.n,r:W("Reach",g),s:W("Stack",g)}))]:[h(a.none,{h:d})];n.textContent=h(a.h,{h:d}),t.setAttribute("aria-valuetext",n.textContent),o.replaceChildren(..._.map(w)),r.forEach(g=>p("tr",g).forEach(L=>i.forEach(k=>{L.children[k.col].classList.toggle("is-on",z.includes(k)),L.children[k.col].classList.toggle("is-alt",m.includes(k)&&!z.includes(k))})))};t.addEventListener("input",l),l()}const q=u("[data-sub]");if(q){const e=p("nav a",q),t=new Map(e.map(s=>[u(s.getAttribute("href")),s])),n=new IntersectionObserver(s=>{for(const a of s)a.isIntersecting&&e.forEach(r=>r===t.get(a.target)?r.setAttribute("aria-current","true"):r.removeAttribute("aria-current"))},{rootMargin:"-35% 0px -60% 0px"});t.forEach((s,a)=>a&&n.observe(a));const o=u(".hero");o&&new IntersectionObserver(([s])=>{s.isIntersecting&&e.forEach(a=>a.removeAttribute("aria-current"))}).observe(o)}const S=u("[data-bar]");if(S){const e=u(".hero"),t=u("#purchase");let n=!1,o=!1;const s=()=>{const a=n&&!o;S.classList.toggle("is-in",a),document.body.classList.toggle("bar-on",a),S.inert=!a};new IntersectionObserver(([a])=>{n=!a.isIntersecting,s()},{rootMargin:"-40% 0px 0px"}).observe(e),t&&new IntersectionObserver(([a])=>{o=a.isIntersecting,s()}).observe(t),s()}for(const e of p("[data-filter-box]")){const t=p("[data-filter]",e),n=u("[data-grid]"),o=[...n.children],s=u("[data-none]");t.forEach(a=>a.addEventListener("click",()=>{t.forEach(i=>i.setAttribute("aria-pressed",String(i===a)));let r=0;o.forEach(i=>{const h=a.dataset.filter==="all"||i.dataset.kind===a.dataset.filter;i.hidden=!h,i.classList.toggle("jr__lead",h&&r===0),h&&(r+=1)}),s&&(s.hidden=r>0),I.matches||n.animate([{opacity:.2},{opacity:1}],{duration:420,easing:"ease-out"})}))}const O=u("[data-prog]");if(O){const e=u(".prose"),t=()=>{const n=e.getBoundingClientRect();O.style.transform=`scaleX(${Math.max(0,Math.min(1,(innerHeight-n.top)/(n.height+innerHeight*.2)))})`};addEventListener("scroll",()=>requestAnimationFrame(t),{passive:!0}),t()}addEventListener("click",e=>{var n,o;const t=!e.button&&((o=(n=e.target).closest)==null?void 0:o.call(n,".play[data-go]"));t&&(e.preventDefault(),open(t.dataset.go,"_blank","noopener"))},!0);const A=p("[data-zoom]");if(A.length&&"HTMLDialogElement"in window){const e=!$.lang.startsWith("en"),t=document.createElement("dialog"),n=A.length;t.className="zoom",t.innerHTML=`<button type="button" aria-label="${e?"关闭大图":"Close image"}">×</button><img alt="">`+(n>1?`<button type="button" data-step="-1" aria-label="${e?"上一张":"Previous image"}"></button><button type="button" data-step="1" aria-label="${e?"下一张":"Next image"}"></button><p></p>`:""),document.body.append(t);const o=u("img",t),s=u("p",t),a=c=>c.dataset.zoom||c.currentSrc||c.src;let r=0,i=null;const h=c=>{r=(c+n)%n,o.src=a(A[r]),o.alt=A[r].alt,s&&(s.textContent=`${r+1} / ${n}${o.alt?` ${o.alt}`:""}`,new Image().src=a(A[(r+1)%n]))};t.addEventListener("click",c=>{const b=c.target.closest("[data-step]");b?h(r+ +b.dataset.step):t.close()}),t.addEventListener("keydown",c=>{n>1&&(c.key==="ArrowRight"||c.key==="ArrowLeft")&&(c.preventDefault(),h(r+(c.key==="ArrowRight"?1:-1)))}),t.addEventListener("touchstart",c=>{i=c.touches.length===1?c.touches[0].clientX:null},{passive:!0}),t.addEventListener("touchend",c=>{if(i===null||n<2)return;const b=c.changedTouches[0].clientX-i;Math.abs(b)>48&&(c.preventDefault(),h(r+(b<0?1:-1))),i=null}),A.forEach((c,b)=>{c.tabIndex=0,c.setAttribute("role","button"),c.setAttribute("aria-label",`${e?"放大查看：":"Enlarge: "}${c.alt||(e?"图片":"image")}`);const w=()=>{h(b),t.showModal()};c.addEventListener("click",w),c.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),w())})})}

;document.querySelectorAll("[data-rail]").forEach(box=>{const rail=box.querySelector(".ms-rail"),prev=box.querySelector("[data-rail-prev]"),next=box.querySelector("[data-rail-next]");if(!rail)return;const step=()=>Math.max(280,Math.round(rail.clientWidth*.75));prev&&prev.addEventListener("click",()=>rail.scrollBy({left:-step(),behavior:"smooth"}));next&&next.addEventListener("click",()=>rail.scrollBy({left:step(),behavior:"smooth"}))});document.querySelectorAll("[data-hpreset]").forEach(btn=>{btn.addEventListener("click",()=>{const inp=document.getElementById(btn.dataset.target);if(!inp)return;inp.value=btn.dataset.hpreset;inp.dispatchEvent(new Event("input",{bubbles:true}))})});

;
/* The same selection drives the photo, both store links and every Studio entry. */
document.querySelectorAll("[data-pdp]").forEach(root=>{
  const options = [...root.querySelectorAll("[data-pdp-opt]")];
  const paints = [...root.querySelectorAll("[data-pdp-paint]")];
  const links = [...document.querySelectorAll('a[href^="/configurator/?bike="]')];
  const photo = root.querySelector("[data-pdp-img]");
  const paintLabel = root.querySelector("[data-pdp-paint-label]");
  const chips = root.querySelector("[data-pdp-specs]");
  const finance = root.querySelector("[data-pdp-monthly]");
  const store = root.querySelector("[data-pdp-buy]");
  const sticky = document.querySelector("[data-sub-buy]");
  let active;
  const write = (node, text)=>{if(node && text) node.textContent = text};
  function renderPhoto(btn, label, preset){
    const data = btn.dataset;
    if(photo && data.img){
      if(data.srcset) photo.srcset = data.srcset;
      else photo.removeAttribute("srcset");
      photo.src = data.img;
      photo.alt = data.title || label || active.dataset.title || photo.alt;
    }
    write(paintLabel, label || "车架组实拍");
    links.forEach(link=>{
      const url = new URL(link.href);
      url.searchParams.set("build", active.dataset.buildId);
      if(preset) url.searchParams.set("paint", preset);
      else url.searchParams.delete("paint");
      link.setAttribute("href", url.pathname+url.search);
    });
  }
  function selectOption(btn){
    active = btn;
    const data = btn.dataset;
    options.forEach(el=>el.setAttribute("aria-pressed", String(el===btn)));
    const swatch = paints.find(el=>el.dataset.img === data.img) ||
      paints.find(el=>data.preset && el.dataset.preset === data.preset);
    paints.forEach(el=>el.setAttribute("aria-pressed", String(el===swatch)));
    renderPhoto(btn, swatch?.dataset.label, data.preset || swatch?.dataset.preset);
    write(root.querySelector("[data-pdp-price]"), data.price);
    write(document.querySelector("[data-sub-price]"), data.price);
    write(root.querySelector("[data-pdp-sub]"), data.sub);
    write(root.querySelector("[data-pdp-spec]"), data.spec);
    write(root.querySelector("[data-pdp-badge]"), data.badge);
    write(root.querySelector("[data-pdp-spec-title]"), btn.querySelector("b")?.textContent || data.title);
    // Only these Taobao listings have a current, verified limit. No assumed monthly bill.
    const terms = Date.now() < Date.UTC(2027,2,31,16) ? data.terms : "";
    write(finance, terms ? "淘宝至高"+terms+"期免息" : "淘宝分期");
    for(const link of [store,sticky]){
      if(!link || !data.url) continue;
      link.href = data.url;
      if(data.buyLabel) link.setAttribute("aria-label", data.buyLabel);
      if(link===sticky){link.target="_blank";link.rel="noopener noreferrer"}
    }
    if(chips && data.chips){
      chips.replaceChildren(...JSON.parse(data.chips).map(([key, value])=>{
        const row = document.createElement("div");
        row.className = "pdp-spec-chip";
        const title = document.createElement("span"), description = document.createElement("b");
        title.textContent = key;
        description.textContent = value;
        row.append(title,description);
        return row;
      }));
    }
  }
  if(!options.length) return;
  options.forEach(btn=>btn.addEventListener("click",()=>selectOption(btn)));
  paints.forEach(btn=>btn.addEventListener("click",()=>{
    paints.forEach(el=>el.setAttribute("aria-pressed",String(el===btn)));
    const same = active.dataset.preset && active.dataset.preset === btn.dataset.preset;
    renderPhoto(same ? active : btn, btn.dataset.label, btn.dataset.preset);
  }));
  selectOption(options.find(el=>el.getAttribute("aria-pressed")==="true") || options[0]);
});
