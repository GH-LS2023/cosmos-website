/* prefetch58：放在通往 3D 的页面上（分步选车页、车型页、首页）。客人还在看页面时，后台把「看 3D」要下载的大文件
   （3D 引擎，以及已经能确定的那台车的模型）先放进浏览器缓存；点进 3D 后选配页直接从缓存取，不用再等下载。
   用法：</body> 前加 <script defer src="…/prefetch58.js"></script>，或原样内联。可选属性：
     data-wait="5000"   第一次操作后再等这么多毫秒才开始（默认不等）
     data-bike="vapor"  这个页面定不下来是哪台车时（比如首页），就取这一台的模型（默认不取模型，只取引擎）
   规则：
   1. 省流模式、浏览器报 2g 档的不取。
   2. 只在不花客人流量的网络上取：电脑；或手机连着 Wi-Fi（浏览器报 wifi/ethernet，或微信 UA 里的 NetType/WIFI）。
      判断不出网络类型的（比如 iPhone 上的 Safari）不取。
   3. 客人在页面上有过一次操作之后才开始，纯路过的不取。
   4. 开始前先量网速：按段取一个模型文件开头的 192KB（服务器只发这一段，量完不留尾巴；这一段不进缓存），
      后 128KB 的速度不到 1.5 兆就不取。结果记在 sessionStorage 里：太慢的，这次浏览期间换了页面也不再试；够快的，换了页面不重量。
      不在大文件上边下边量，是因为慢网上下到一半再取消，服务器已经发出的部分（实测约 0.4–0.75MB）还得走完，反而拖慢客人接下来的页面。
   5. 先取引擎，再取模型。引擎没取成就整件事停手，不再取模型。模型只在车型已经确定时取，一次访问最多取一台：
      - 分步选车页：过了「车型」这一步，或者是带着 bike 参数进来的，才取。取哪台，等引擎取完、真要开始取模型的那一刻再看
        「看 3D」链接上是哪台（取引擎期间换过车，取的就是最后选的那台）；模型开始取以后再换车型不多取。
      - 其他页面：页面上带 bike 参数的 3D 链接只指向同一台车（车型页）就取那台；指向好几台（首页）或都不带（目录页）就只取引擎，
        除非脚本标签上写了 data-bike。
   6. 地址不写死：现读选配页 HTML 里的引擎和模型地址，和选配页自己要请求的逐字相同，发版后不用改这个文件。读不出来就什么都不做。
   7. 客人一点通往 3D 的链接就停手并取消正在取的文件，把网络让给选配页，不和它抢。
   8. 取文件另开一条连接（credentials: 'omit'），不和页面自己的图片排同一条队。
   9. 不改页面上任何东西，不读 cookie，不发统计。只往 sessionStorage 写一个 prefetch58（值是 ok / slow / no-range）。
      window.prefetch58 只是给测试看进度用的（mbps 是量出来的网速，kb 是正在取的那个文件已到的量）。 */
(function () {
  'use strict';
  var S = window.prefetch58 = { state: 'off', engine: '', model: '', bike: '', why: '', kb: 0, mbps: 0 };
  var SEL = 'a[href*="/configurator/"]', view = document.getElementById('view');
  var me = document.currentScript, attr = function (k) { return (me && me.getAttribute && me.getAttribute(k)) || ''; };
  var wait = Math.max(0, Number(attr('data-wait')) || 0), fallbackBike = attr('data-bike');
  if (!document.querySelector || !document.querySelector(SEL) || !window.fetch || !window.Promise || !window.URL || !window.WebGL2RenderingContext || !window.AbortController) { S.why = 'unsupported'; return; }
  var nav = navigator, c = nav.connection || nav.mozConnection || nav.webkitConnection, ua = nav.userAgent || '';
  // 浏览器的「3g」档和它报的下行速度主要是按延迟估的（隔得远或挂着 VPN 也会被归进去），不代表真的下得慢。
  // 所以这里只挡掉省流模式和 2g 档；真慢不慢，开始前自己量（见 probe）。
  if (c && (c.saveData === true || /^(slow-2g|2g)$/.test(c.effectiveType || ''))) { S.why = 'saver-or-slow'; return; }
  var wx = /NetType\/([\w+]+)/i.exec(ua);
  var mobile = /Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1);
  var unmetered = wx ? /^wifi$/i.test(wx[1]) : (c && c.type) ? (c.type === 'wifi' || c.type === 'ethernet') : !mobile;
  if (!unmetered) { S.why = 'metered-or-unknown'; return; }
  var memo = ''; try { memo = window.sessionStorage.getItem('prefetch58') || ''; } catch (e) {}                 // 这次浏览里量过的结果
  if (memo === 'slow' || memo === 'no-range') { S.why = memo === 'slow' ? 'too-slow' : memo; return; }

  var urls = null, engineAsked = false, stopped = false, ctrl = null, hadBikeParam = /[?&]bike=/.test(location.search);
  function bikeOf(a) { try { return new URL(a.href, location.href).searchParams.get('bike') || ''; } catch (e) { return ''; } }
  function decidedBike() {                                // 现在能确定客人要看哪台车吗？能就返回车型，不能返回 ''
    if (view && document.body.hasAttribute('data-step')) return (hadBikeParam || Number(document.body.getAttribute('data-step')) >= 1) ? bikeOf(view) : '';
    var seen = {}, n = 0, last = '', list = document.querySelectorAll(SEL);
    for (var i = 0; i < list.length; i++) { var b = bikeOf(list[i]); if (b && !seen[b]) { seen[b] = 1; n++; last = b; } }
    return n === 1 ? last : fallbackBike;
  }
  var MIN_BPS = 187500, PROBE = 196608;                   // 每秒 187.5KB = 1.5 兆；量网速用的那一段 192KB
  function giveUp(why, remember) {
    stopped = true; S.state = 'off'; S.why = why;
    if (remember) { try { window.sessionStorage.setItem('prefetch58', remember); } catch (e) {} }
    if (ctrl) { try { ctrl.abort(); } catch (e) {} }
  }
  function probe(url) {                                   // 量网速：够快返回 true。只取开头一段，服务器发完这段就停，不留尾巴。
                                                          // 不进缓存（cache: 'no-store'）：进了缓存，模型下到一半被打断时浏览器就续不上了（实测）
    if (stopped) return Promise.reject(new Error('stopped'));
    ctrl = new AbortController();
    return fetch(url, { credentials: 'omit', priority: 'low', cache: 'no-store', signal: ctrl.signal, headers: { Range: 'bytes=0-' + (PROBE - 1) } }).then(function (r) {
      if (r.status !== 206 || !r.body || !r.body.getReader) { giveUp('no-range', 'no-range'); return false; }   // 服务器没按段给：量不了，不取
      var rd = r.body.getReader(), got = 0, mark = 0, t1 = 0, last = 0;
      return (function next() {
        return rd.read().then(function (x) {
          if (x.done) {
            // 前 64KB 不算（新连接起步慢），看其余部分用了多久。剩下不到 16KB 说明数据是成块到的，网很快
            var bytes = got - mark, ms = last - t1;
            S.mbps = ms > 0 ? Math.round(bytes * 8 / ms) / 1000 : 999;
            if (got < PROBE) { giveUp('probe-short'); return false; }
            if (bytes >= 16384 && bytes * 1000 < ms * MIN_BPS) { giveUp('too-slow', 'slow'); return false; }
            try { window.sessionStorage.setItem('prefetch58', 'ok'); } catch (e) {}
            return true;
          }
          got += x.value ? x.value.length : 0; last = Date.now();
          if (!t1 && got >= PROBE / 3) { t1 = last; mark = got; }
          return next();
        });
      })();
    });
  }
  function drain(url) {                                   // 把文件完整下进缓存，自己不留着
    if (stopped) return Promise.reject(new Error('stopped'));
    ctrl = new AbortController(); S.kb = 0;
    return fetch(url, { credentials: 'omit', priority: 'low', signal: ctrl.signal }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      if (!r.body || !r.body.getReader) return r.arrayBuffer();
      var rd = r.body.getReader(), got = 0;
      return (function next() {
        return rd.read().then(function (x) { if (x.done) return; got += x.value ? x.value.length : 0; S.kb = Math.round(got / 1024); return next(); });
      })();
    });
  }
  function discover() {                                   // 从选配页 HTML 读出它要用的引擎和模型地址
    return fetch('/configurator/', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var e = /\/products\/vapor\/studio\/studio\.js\?v=[0-9a-f]+/.exec(t), m = {}, re = /["']((vapor|nomad|oi)-[0-9a-f]{8,}\.bin)["']/g, x;
      while ((x = re.exec(t))) m[x[2]] = '/products/vapor/studio/' + x[1];
      return e ? { engine: e[0], models: m } : null;
    });
  }
  var engineDone = false, modelStarted = false;
  function step() {
    if (!urls || stopped) return;
    if (!engineAsked) {
      engineAsked = true; S.state = 'engine';
      drain(urls.engine).then(function () {
        S.engine = 'done'; engineDone = true;
        if (!stopped) { S.state = 'engine-done'; step(); }
      }, function () {                                    // 引擎没取成：整件事停手，不再去取模型
        S.engine = 'failed';
        if (!stopped) { stopped = true; S.state = 'off'; S.why = 'engine-failed'; }
      });
      return;
    }
    if (!engineDone || modelStarted) return;
    var b = decidedBike(), u = b && urls.models[b];       // 真正要开始取模型的这一刻才看客人选的是哪台：取引擎期间换过车，就取最后选的那台
    if (!u) return;                                       // 车型还没定（分步页退回了「车型」这一步）：等客人往下走了再来
    modelStarted = true; S.bike = b; S.state = 'model';   // 一次访问只走到这里一次：最多取一台
    drain(u).then(function () { S.model = 'done'; S.state = 'done'; }, function () { S.model = 'failed'; if (!stopped) S.state = 'done'; });
  }
  function start() {
    if (stopped) return;
    S.state = 'discover';
    discover().then(function (u) {
      if (!u) { S.state = 'off'; S.why = 'no-urls'; return; }
      var pu = ''; for (var k in u.models) { pu = u.models[k]; break; }
      if (!pu) { S.state = 'off'; S.why = 'no-urls'; return; }
      S.state = 'probe';
      return (memo === 'ok' ? Promise.resolve(true) : probe(pu)).then(function (ok) {
        if (!ok || stopped) return;
        urls = u; step();
        if (view && window.MutationObserver) {                  // 分步页：客人每走一步、每换一次车页面都会重画，重画时再看一次该不该取模型
          var mo = new MutationObserver(function () { step(); if (modelStarted || stopped) mo.disconnect(); });
          mo.observe(document.body, { attributes: true, attributeFilter: ['data-step'] });
        }
      });
    }).then(null, function () { if (!stopped) { S.state = 'off'; S.why = 'failed'; } });
  }
  // 客人点了通往 3D 的链接：马上停手，把网络让给选配页自己（它会接着下，模型已下的部分浏览器能续上）。不然两边会抢同一条网线。
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest(SEL) : null;
    if (!a) return;
    stopped = true; S.state = 'stopped'; if (ctrl) { try { ctrl.abort(); } catch (err) {} }
  }, true);
  var evs = ['pointerdown', 'touchstart', 'keydown', 'wheel'], fired = false;
  function first() {
    if (fired) return; fired = true;
    evs.forEach(function (n) { removeEventListener(n, first, true); });
    setTimeout(function () { (window.requestIdleCallback || function (f) { setTimeout(f, 800); })(start, { timeout: 2000 }); }, wait);
  }
  S.state = 'armed';
  evs.forEach(function (n) { addEventListener(n, first, { capture: true, passive: true }); });
})();
