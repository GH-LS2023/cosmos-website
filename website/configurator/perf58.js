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
  function res(re) { // 某个资源的开始时间、耗时、传输字节（0 = 来自缓存）
    var list = P.getEntriesByType ? P.getEntriesByType('resource') : [], hit = null;
    for (var i = 0; i < list.length; i++) if (re.test(list[i].name)) { hit = list[i]; break; }
    return hit ? [R(hit.startTime), R(hit.duration), R((hit.transferSize || 0) / 1024)] : [-1, -1, -1];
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
    var eng = res(/\/studio\.js(\?|$)/), mdl = res(/\/studio\/[a-z]+-[0-9a-f]+\.bin(\?|$)/), img = res(/\/gallery\/[^?]+\.webp/);
    var bike = (new URLSearchParams(location.search).get('bike') || 'vapor').slice(0, 8).replace(/[^a-z0-9]/gi, '');
    var d = {
      ok: ok, t: R(P.now()),                       // ok=1：3D 能操作了；t：从点开到这一刻（毫秒）
      ttfb: R(nav.responseStart), fcp: R(fcp), lcp: R(lcp), poster: img[0] < 0 ? -1 : img[0] + img[1],
      eng_s: eng[0], eng_d: eng[1], eng_kb: eng[2],  // 引擎脚本：开始、耗时、传输 KB（0=缓存）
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
