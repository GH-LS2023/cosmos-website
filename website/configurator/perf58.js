/* perf58：真机计时回传（选配页用）。放在 </body> 前，原样内联或单独文件都行。
   只报时间、体积和设备档次，不含任何个人信息、不读 cookie、不带网址参数。
   走站里已有的统计（cosmos-metrics.js 的 umami.track），事件名 perf_3d；客人没等到 3D 就走的也报一条（ok=0）。 */
(function () {
  var P = window.performance, stage = document.getElementById('cfg-stage'), cover = document.getElementById('stage-cover');
  if (!P || !P.now || !stage || !cover || !window.MutationObserver) return;
  var sent = false, hadFail = 0, hidden = document.visibilityState === 'hidden' ? 1 : 0, ltMax = 0, ltSum = 0, lcp = 0;
  var R = function (x) { return Math.round(x || 0); };
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') hidden = 1; });
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { ltSum += e.duration; if (e.duration > ltMax) ltMax = e.duration; }); }).observe({ type: 'longtask', buffered: true }); } catch (e) {}
  try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { lcp = e.startTime; }); }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (e) {}
  function res(re, now) { // 某个资源的 [开始时间, 耗时, 传输 KB]（后面两格是内部用的）。now：访客离开时报的那条，传当时的时刻；3D 就绪时报的那条传 0
    // KB：正数 = 实传；0 = 来自缓存；
    //     -1 = 没有结果：开始时间也是 -1 就是没请求过；开始时间有数，就是访客离开时还在传（耗时 = 已经传了多久）；
    //     -2 = 请求过但都没成功（数据文件：页面自己的两次重试也都失败了才算）；
    //     -3 = 结果不清楚：有记录但分不清是缓存还是失败（Safari 不给状态码，这两种记录长得一样）；
    //          数据文件还多一种：离开时内页还没拿到数据、页面的重试也没试完（见 send 里的说明）
    // 同一个文件可能有好几条记录：本页的预载、3D 内页（同源 iframe）自己的请求、失败后的重试。
    // 取法：真的传完的里面取传得最多的一条；没有就取确定来自缓存的；再没有，依次是还在传的、分不清的、失败的。
    var wins = [window], f = document.getElementById('studio-frame'), best = null, cached = null, pending = null, unsure = null, failed = null;
    try { if (f && f.contentWindow && f.contentWindow !== window && f.contentWindow.performance) wins.push(f.contentWindow); } catch (e) {}
    for (var w = 0; w < wins.length; w++) {
      var list = [], off = 0;
      // 内页的时间从它自己打开算起，加上两页起点之差，换到本页的时间线上
      try { var p = wins[w].performance; list = p.getEntriesByType('resource'); off = (p.timeOrigin || 0) - (P.timeOrigin || 0); } catch (e) {}
      for (var i = 0; i < list.length; i++) {
        var e = list[i], st = e.responseStatus, tr = e.transferSize || 0, body = e.decodedBodySize || 0, kind;
        if (!re.test(e.name)) continue;
        var s0 = e.startTime + off, rec = [R(s0), R(e.duration), 0, tr, e.transferSize === undefined ? 1 : 0];
        // 访客离开的那一刻，浏览器把还在传的请求掐掉，当场记一条没有内容的记录，结束时刻就是现在。这是「还在传」，不是失败，也不是缓存。
        if (now && !body && s0 + e.duration > now - 200) kind = 'p';
        // 浏览器给状态码：400 以上、或者没有内容，是失败；其余的传了字节算实传，没传算缓存
        else if (st !== undefined) kind = st >= 400 || !body ? 'f' : tr > 0 ? 'b' : 'c';
        // 不给状态码：有正文的才认（传了字节 = 实传，没传 = 缓存）；只有几百字节正文的是出错页；没正文的分不清
        else kind = body >= 1024 ? (tr > 0 ? 'b' : 'c') : body > 0 ? 'f' : 'u';
        if (kind === 'b') { if (!best || tr > best[3]) best = rec; } else if (kind === 'c') cached = cached || rec; else if (kind === 'p') pending = pending || rec; else if (kind === 'u') unsure = unsure || rec; else failed = failed || rec;
      }
    }
    if (best) { best[2] = R(best[3] / 1024); return best; }
    if (cached) return cached;
    if (pending) { pending[2] = -1; return pending; }
    if (unsure) { unsure[2] = -3; return unsure; }
    if (failed) { failed[2] = -2; return failed; }
    return [-1, -1, -1, 0, 0];
  }
  function inner() { // 3D 内页里看得到的事实：[数据文件的下场, 引擎代码跑没跑]
    // 数据文件：1 = 到手了（内页已经执行）；-2 = 页面自己的两次重试都失败了；-3 = 重试失败过一次、还没试完；0 = 没有这些记号（还在路上，或者这个站没拆）
    var r = [0, 0];
    try {
      var f = document.getElementById('studio-frame'), w = f && f.contentWindow, s;
      if (!w) return r;
      if (w.__studioRun58 !== undefined) r[1] = 1;   // 拆开的引擎代码一执行、数据还没到，就会留下这个名字（等数据时是函数，数据到了改成 null）
      if (w.__studioData58) r[0] = 1;
      else { s = w.document.querySelector('script[src*="studio-data-"]'); if (s && s.n58 === 2) r[0] = -2; else if (s && s.n58 === 1) r[0] = -3; }   // n58：页面重试代码留在数据标签上的记号，第 n 次重试失败时记成 n，一共重试两次
    } catch (e) {}
    return r;
  }
  function device() {
    var u = navigator.userAgent || '', wx = /MicroMessenger/i.test(u), ios = /iPhone|iPad|iPod/i.test(u), and = /Android/i.test(u);
    var os = (u.match(/OS (\d+)_/) || u.match(/Android (\d+)/) || [])[1] || '';
    return (wx ? 'wx-' : '') + (ios ? 'ios' : and ? 'android' : /Mac OS X/.test(u) ? 'mac' : /Windows/.test(u) ? 'win' : 'other') + os;
  }
  function send(ok) {
    if (sent) return; sent = true;
    var nav = (P.getEntriesByType && P.getEntriesByType('navigation')[0]) || {}, fcp = 0, c = navigator.connection || {};
    (P.getEntriesByType ? P.getEntriesByType('paint') : []).forEach(function (e) { if (e.name === 'first-contentful-paint') fcp = e.startTime; });
    var now = ok ? 0 : P.now(), eng = res(/\/studio\.js(\?|$)/, now), dat = res(/\/studio-data-[0-9a-f]+\.js(\?|$)/, now), mdl = res(/\/studio\/[a-z]+-[0-9a-f]+\.bin(\?|$)/, now), img = res(/\/gallery\/[^?]+\.webp/, now);
    // 分不清的（-3）：有依据说文件肯定到手了（3D 已经能操作；或者内页里数据已经在、引擎代码已经跑过），又没有实传的记录，那就是缓存。
    // 浏览器连体积都不给的不算（那种分不清是缓存还是实传）。
    var st = inner(), settle = function (x, got) { if (x[2] === -3 && got && !x[4]) x[2] = 0; };
    settle(eng, ok || st[1]); settle(mdl, ok); settle(dat, ok || st[0] === 1);
    // 数据文件失败了页面会自己重试两次，单条记录说明不了最后成没成（传到一半断开的那条，浏览器照样记成状态 200、传了若干字节）。
    // 所以 3D 还没好、内页也还没拿到数据的时候，以页面自己的记号为准：
    //   有记号：两次重试都失败了报 -2；重试失败过一次、还没试完报 -3。
    //   没记号：传过字节的记录、失败的记录都还不算数，报 -3；离开时还在传的（-1）、确定来自缓存的（0）、没请求过的（-1）照原样。
    if (!ok && st[0] !== 1) {
      if (st[0]) dat[2] = st[0];
      else if (dat[2] > 0 || dat[2] === -2) dat[2] = -3;
    }
    var bike = (new URLSearchParams(location.search).get('bike') || 'vapor').slice(0, 8).replace(/[^a-z0-9]/gi, '');
    var d = {
      ok: ok, t: R(P.now()),                       // ok=1：3D 能操作了；t：从点开到这一刻（毫秒）
      ttfb: R(nav.responseStart), fcp: R(fcp), lcp: R(lcp), poster: img[0] < 0 ? -1 : img[0] + img[1],
      eng_s: eng[0], eng_d: eng[1], eng_kb: eng[2],  // 引擎脚本：开始、耗时、传输 KB（0=缓存，-1=没有结果：没请求过或离开时还在传，-2=没成功，-3=结果不清楚）
      dat_s: dat[0], dat_d: dat[1], dat_kb: dat[2],  // 引擎拆出来的固定数据文件：同上（没拆的站点没有这个文件，三项都是 -1）
      mdl_s: mdl[0], mdl_d: mdl[1], mdl_kb: mdl[2],  // 车型模型：同上
      lt_max: R(ltMax), lt_sum: R(ltSum),            // 最长一次卡顿、卡顿合计（只有安卓/Chrome 内核有）
      hid: hidden, bike: bike, dev: device(),
      mem: navigator.deviceMemory || 0, cpu: navigator.hardwareConcurrency || 0, dpr: R((window.devicePixelRatio || 1) * 10) / 10, w: screen.width,
      net: c.effectiveType || '', dl: c.downlink || 0, rtt: c.rtt || 0, back: nav.type === 'back_forward' ? 1 : 0,
      fail: hadFail
    };
    var go = function (n) { if (window.umami && umami.track) { try { umami.track('perf_3d', d); } catch (e) {} } else if (n > 0) setTimeout(function () { go(n - 1); }, 400); };
    go(ok ? 10 : 0);
  }
  function isReady() {
    return !stage.classList.contains('is-loading') && !stage.classList.contains('no-preview') && cover.hidden === true;
  }
  function check() {
    if (stage.classList.contains('no-preview')) hadFail = 1;
    if (isReady()) { mo.disconnect(); send(1); }
  }
  var mo = new MutationObserver(check);
  mo.observe(stage, { attributes: true, attributeFilter: ['class'] });
  mo.observe(cover, { attributes: true, attributeFilter: ['hidden'] });
  check();
  window.addEventListener('pagehide', function () { send(0); });
})();
