/* prefetch58：放在通往 3D 的页面上（分步选车页、车型页、首页）。客人还在看页面时，后台把「看 3D」要下载的大文件
   （3D 引擎，以及已经能确定的那台车的模型）先放进浏览器缓存；点进 3D 后选配页直接从缓存取，不用再等下载。
   用法：</body> 前加 <script defer src="…/prefetch58.js"></script>，或原样内联。可选属性：
     data-wait="5000"   第一次操作后再等这么多毫秒才开始（默认不等）
     data-bike="vapor"  这个页面定不下来是哪台车时（比如首页），就取这一台的模型（默认不取模型，只取引擎）
   规则：
   1. 省流模式、浏览器报 2g 档的不取。
   2. 只在不花客人流量的网络上取：电脑；或手机连着 Wi-Fi（浏览器报 wifi/ethernet，或微信 UA 里的 NetType/WIFI）。
      判断不出网络类型的（比如 iPhone 上的 Safari）不取。
      第 1、2 两条不只在页面装进来时看：真要开始下载之前每次都再看一遍（页面开着的时候换成了流量、开了省流，就不取了）；
      量网速要花一两秒，量完、开下之前还要再看一遍。
      浏览器实时报的是流量时以它为准，不看微信 UA 里的那个字（那是页面装进来时的）。只有 UA 那个字可看的手机（iPhone 上的微信），
      页面切到后台、或者离开去了别的页面，超过一分钟再回来，就当作不知道现在连的是什么，不取。
   3. 客人在页面上有过一次操作之后才开始，纯路过的不取。
   4. 开始前先在这台设备上试：取了到底用不用得上。办法是直接问缓存「下一个页面要这个地址的话，有没有」
      （fetch 的 only-if-cached，不上网，不读内容）。拿一个几 KB 的小文件（脚本自己，地址后面多带一个参数）来试：
      - 缓存里还没有它（第一次来）：用和取大文件一样的方式（不带登录信息）取一次，再问。还是没有，说明这个浏览器把两种请求
        分开存（火狐就是这样）或者根本不存，大文件取了也白取：停手。
      - 缓存里已经有它（以前来过）：再问一个从没取过的地址，应该答没有。答有，说明这种问法在这个浏览器里不算数：同样停手。
      这一步停手只记到这次浏览结束（sessionStorage），下次来再试一遍，花的只是这几 KB。
      浏览器连事都记不住的（localStorage 或 sessionStorage 写不进去），一开始就不取：万一大文件取了用不上，下次还会再白取。
   5. 先引擎，后模型。引擎拆成「固定数据」和「代码」两个文件的站点（选配页 HTML 里有 studio-data-<摘要>.js），
      先数据、后代码，两个都在缓存里才算引擎取完；没拆的站点和以前一模一样。以前来过的设备，每个文件先问缓存，已经有就不取（也不用把几 MB 从磁盘读一遍）。
      真要下载之前先量一次网速：按段取一个模型文件开头的 192KB（服务器只发这一段，量完不留尾巴；这一段不进缓存），
      后 128KB 的速度不到 1.5 兆就不取。结果记在 sessionStorage 里：太慢的，这次浏览期间换了页面也不再试；够快的，换了页面不重量。
      不在大文件上边下边量，是因为慢网上下到一半再取消，服务器已经发出的部分（实测约 0.4–0.75MB）还得走完，反而拖慢客人接下来的页面。
      每取完一个文件都再问缓存「存住了没有」（立刻问，没有就过 0.3 秒、再过 1.2 秒各再问一次，三次都没有才算）：
      引擎没存住（缓存太小），停手，这台设备记 30 天不再取；模型没存住（有的浏览器单个文件超过 5MB 不存），记下这个地址，
      这台设备 30 天内不再取它。这样存不住东西的浏览器，每个大文件最多白下一次。
      一次浏览（一个标签页）里最多开始 4 次大文件下载（引擎加三台车正好 4 个文件）。数据文件取完并且存住了的那一次不占这个数
      （它以后每次发版都还用得上，不算白下；被打断的、没存住的照算）。客人在取完之前连着换页、引擎一次次从头取，
      或者缓存转眼就把文件丢掉的设备，到这个数就停，这次浏览不再取。
      存住了的文件也在这台设备上记一笔。下次来发现它不在缓存里了（缓存被清过，或者这个浏览器留不住东西），照样再取，
      但 30 天里这样的事超过 4 次（大约两轮）就停手，这台设备 30 天不再取。
      引擎没取成就整件事停手，不再取模型。模型只在车型已经确定时取，一次访问最多取一台：
      - 分步选车页：过了「车型」这一步，或者是带着 bike 参数进来的，才取。取哪台，等引擎取完、真要开始取模型的那一刻再看
        「看 3D」链接上是哪台（取引擎期间换过车，取的就是最后选的那台）；模型开始取以后再换车型不多取。
      - 其他页面：页面上带 bike 参数的 3D 链接只指向同一台车（车型页）就取那台；指向好几台（首页）或都不带（目录页）就只取引擎，
        除非脚本标签上写了 data-bike。
   6. 地址不写死：现读选配页 HTML 里的引擎（和数据文件，若有）和模型地址，和选配页自己要请求的逐字相同，发版后不用改这个文件。读不出来就什么都不做。
   7. 客人一点通往 3D 的链接就停手并取消正在取的文件，把网络让给选配页，不和它抢。
      客人离开这个页面去别处（pagehide）也一样停手并取消：网络让给下一个页面，浏览器也才能把这一页原样留着给「返回」用。
      按「返回」回到这一页时（页面被原样恢复），脚本重新开始：等客人下一次操作，再从问缓存开始，已经在缓存里的不重下。
      取到一半浏览器报网络变了（navigator.connection 的 change 事件；安卓上的 Chrome 会报，微信里没在真机上验过）：换成了流量或开了省流，
      同样马上停手并取消正在取的。2g 档只在开下之前看，取到一半不据它取消：那是浏览器按近期请求的快慢估的，
      中途取消，已经下的就白下了；下完手上这个文件、开下一个之前会再看。
   8. 取文件另开一条连接（credentials: 'omit'），不和页面自己的图片排同一条队。
   9. 不改页面上任何东西，不读 cookie，不发统计。只写两处，键名都是 prefetch58：sessionStorage 里一个词
      （pre / ok / slow / no-range / no-cache），后面可能跟着「:数字」（这次浏览里已经开始过几次大文件下载）；
      localStorage 里一小段 JSON，大文件取完以后才写：存住了记它的地址，没存住记原因和地址，存住过又不见了记次数
      （最后一次写入 30 天后作废；想让这台设备重新试，删掉 localStorage 的 prefetch58 就行）。
      开始前还会在这两处各试写、再删掉一个 prefetch58.w，只为确认写得进去；有一处写不进去就不取。
      脚本加载时什么都不读不写，客人有了第一次操作、浏览器空下来以后才开始。
      window.prefetch58 只是给测试看进度用的（mbps 是量出来的网速，kb 是正在取的那个文件已到的量）。
      已知的一点动静：问缓存落空时 Chromium 会在控制台记一行「Failed to load resource: net::ERR_CACHE_MISS」，
      正常情况每次浏览一行（这是「应该没有」的那次对照），不是报错，客人看不到。 */
(function () {
  'use strict';
  var me = document.currentScript, gen = 0;
  var away = document.visibilityState === 'hidden' ? Date.now() : 0, stale = false;   // away：页面切到后台或被离开的时刻；stale：离开超过一分钟又回来过
  function back() { if (away && Date.now() - away > 60000) stale = true; away = 0; }   // 客人回到这个页面了
  boot();
  // 一「轮」。页面装进来时跑一轮；客人离开这一页、又按「返回」回来（浏览器把页面原样恢复）时，上一轮已经停手作废，这里重新跑一轮：
  // 等客人下一次操作，再从问缓存开始，已经在缓存里的不会重下。每一轮的东西都关在这个函数里，上一轮没走完的步骤碰不到新一轮。
  function boot() {
    var my = ++gen;
    var S = window.prefetch58 = { state: 'off', engine: '', data: '', model: '', bike: '', why: '', kb: 0, mbps: 0 };
    var SEL = 'a[href*="/configurator/"]', view = document.getElementById('view');
    var attr = function (k) { return (me && me.getAttribute && me.getAttribute(k)) || ''; };
    var wait = Math.max(0, Number(attr('data-wait')) || 0), fallbackBike = attr('data-bike');
    if (!document.querySelector || !document.querySelector(SEL) || !window.fetch || !window.Promise || !window.URL || !window.WebGL2RenderingContext || !window.AbortController) { S.why = 'unsupported'; return; }
    var nav = navigator, ua = nav.userAgent || '', wx = /NetType\/([\w+]+)/i.exec(ua);
    var mobile = /Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1);
    function net(mid) {                                     // 按网络规则现在能不能取：能返回 ''，不能返回原因。装进来时看一次，真要下载之前每次再看。
                                                            // mid：取到一半时问的（浏览器报网络变了）。这时只认浏览器明说的两件事：换成了流量、开了省流
      var c = nav.connection || nav.mozConnection || nav.webkitConnection, t = (c && c.type) || '', live = t === 'wifi' || t === 'ethernet';
      // 浏览器的「3g」档和它报的下行速度主要是按延迟估的（隔得远或挂着 VPN 也会被归进去），不代表真的下得慢。
      // 所以这里只挡掉省流模式和 2g 档；真慢不慢，开始前自己量（见 probe）。
      if (c && (c.saveData === true || (!mid && /^(slow-2g|2g)$/.test(c.effectiveType || '')))) return 'saver-or-slow';
      if (/^(cellular|bluetooth|wimax)$/.test(t)) return 'metered-or-unknown';   // 浏览器实时报的是流量：以它为准
      if (mid) return '';
      // 微信：UA 里的字是页面装进来时的。浏览器实时也报 Wi-Fi、或者是电脑、或者页面没有长时间切走过，才信它
      return (wx ? /^wifi$/i.test(wx[1]) && (live || !mobile || !stale) : t ? live : !mobile) ? '' : 'metered-or-unknown';
    }
    S.why = net(); if (S.why) return;
    if (my === 1) document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') away = away || Date.now(); else back(); });
    var KEY = 'prefetch58', DAYS30 = 2592e6, MAX_STARTS = 4, MAX_LOST = 4;
    var memo = '';                                          // 这次浏览里记着的：pre（这台设备试过了，行）/ ok（网速也量过了，够快）/ slow / no-range / no-cache
    var starts = 0;                                         // 这次浏览里已经开始过几次大文件下载（到 MAX_STARTS 就不再取）
    var dev = { no: [], had: [] };                          // 这台设备上记着的：{t: 记的时间, off: 整件事不做的原因, no: [存不住的模型地址],
                                                            //   had: [取过并且存住了的文件地址], lost: 存住过的文件后来又不见了的次数}
    function recall() {                                     // 读出记着的事；有理由不取就返回那个理由，否则返回 ''
      var raw = null;
      try {
        var ss = window.sessionStorage, ls = window.localStorage, m = /^([a-z-]*):?(\d*)$/.exec(ss.getItem(KEY) || '') || [];
        memo = m[1] || ''; starts = Number(m[2]) || 0; raw = ls.getItem(KEY);
        ss.setItem(KEY + '.w', '1'); ss.removeItem(KEY + '.w'); ls.setItem(KEY + '.w', '1'); ls.removeItem(KEY + '.w');
      } catch (e) { return 'no-storage'; }                  // 记不住事的浏览器不取：万一取了用不上，下次还会再白取
      if (memo === 'slow' || memo === 'no-range' || memo === 'no-cache') return memo === 'slow' ? 'too-slow' : memo;
      if (starts >= MAX_STARTS) return 'session-budget';
      try { dev = JSON.parse(raw || '{}'); } catch (e) { dev = {}; }
      if (!dev || typeof dev !== 'object' || typeof dev.t !== 'number' || !(Date.now() - dev.t <= DAYS30) || Date.now() < dev.t) dev = {};
      if (!Array.isArray(dev.no)) dev.no = [];
      if (!Array.isArray(dev.had)) dev.had = [];
      dev.lost = Number(dev.lost) || 0;
      return typeof dev.off === 'string' ? dev.off : '';
    }
    function note(v) {                                      // 记到这次浏览结束：v 是新的词（不给就只更新下载次数）
      if (v) memo = v;
      try { window.sessionStorage.setItem(KEY, memo + (starts ? ':' + starts : '')); } catch (e) {}
    }
    function remember(k, v) {                               // k: 'off'（这台设备不再取，v 是原因）| 'no'（这个模型存不住，v 是地址）| 'had'（这个文件存住了）| 'lost'（存住过的这个文件不见了）
      var drop = function (x) { return x !== v; };
      if (k === 'off') dev.off = v;
      else if (k === 'lost') { dev.lost++; dev.had = dev.had.filter(drop); }
      else dev[k] = dev[k].filter(drop).concat([v]).slice(-6);
      dev.t = Date.now();
      try { window.localStorage.setItem(KEY, JSON.stringify(dev)); } catch (e) {}
    }
    function isNo(u) { return dev.no.indexOf(u) >= 0; }
    function had(u) { return dev.had.indexOf(u) >= 0; }
    var SELF = '/favicon.ico';                              // 试缓存用的小文件：脚本自己（带一个别处不会用的参数），内联时退回站点图标
    try { if (me && me.src && new URL(me.src, location.href).origin === location.origin) SELF = new URL(me.src, location.href).pathname + new URL(me.src, location.href).search; } catch (e) {}
    if (attr('data-self')) SELF = attr('data-self');

    var urls = null, engineAsked = false, stopped = false, hadBikeParam = /[?&]bike=/.test(location.search);
    var ctrl = new AbortController();                       // 脚本发的每个请求都挂在它上面：停手时一起取消
    function halt(state, why) {                             // 停手：取消正在取的东西，之后什么都不再做。只有第一次叫它算数
      if (stopped) return;
      stopped = true; S.state = state; if (why) S.why = why;
      try { ctrl.abort(); } catch (e) {}
    }
    function bikeOf(a) { try { return new URL(a.href, location.href).searchParams.get('bike') || ''; } catch (e) { return ''; } }
    function decidedBike() {                                // 现在能确定客人要看哪台车吗？能就返回车型，不能返回 ''
      if (view && document.body.hasAttribute('data-step')) return (hadBikeParam || Number(document.body.getAttribute('data-step')) >= 1) ? bikeOf(view) : '';
      var seen = {}, n = 0, last = '', list = document.querySelectorAll(SEL);
      for (var i = 0; i < list.length; i++) { var b = bikeOf(list[i]); if (b && !seen[b]) { seen[b] = 1; n++; last = b; } }
      return n === 1 ? last : fallbackBike;
    }
    var MIN_BPS = 187500, PROBE = 196608;                   // 每秒 187.5KB = 1.5 兆；量网速用的那一段 192KB
    function giveUp(why, memoWord) { if (memoWord) note(memoWord); halt('off', why); }
    function probe(url) {                                   // 量网速：够快返回 true。只取开头一段，服务器发完这段就停，不留尾巴。
                                                            // 不进缓存（cache: 'no-store'）：进了缓存，模型下到一半被打断时浏览器就续不上了（实测）
      if (stopped) return Promise.reject(new Error('stopped'));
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
              note('ok');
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
      S.kb = 0;
      return fetch(url, { credentials: 'omit', priority: 'low', signal: ctrl.signal }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        if (!r.body || !r.body.getReader) return r.arrayBuffer();
        var rd = r.body.getReader(), got = 0;
        return (function next() {
          return rd.read().then(function (x) { if (x.done) return; got += x.value ? x.value.length : 0; S.kb = Math.round(got / 1024); return next(); });
        })();
      });
    }
    function ask(url) {                                     // 直接问缓存：有就 true，没有就 false。不上网，也不把内容读出来
      return fetch(url, { cache: 'only-if-cached', mode: 'same-origin', signal: ctrl.signal }).then(function (r) {
        try { var p = r.body && r.body.cancel && r.body.cancel(); if (p && p.then) p.then(null, function () {}); } catch (e) {}
        return r.ok;
      }, function () { return false; });
    }
    function later(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
    function inCache(url) {                                 // 刚取完就问，可能赶在浏览器把它写完之前（慢的手机尤其）：没有就过 0.3 秒、再过 1.2 秒各再问一次
      return ask(url).then(function (has) {                 // 三次都没有才算没存住。宁可多等一秒半，也不要把存得住的设备错记成存不住（那样它 30 天都用不上）
        return has || later(300).then(function () { return ask(url); }).then(function (has2) {
          return has2 || later(1200).then(function () { return ask(url); });
        });
      });
    }
    var fresh = false;                                      // 这台设备第一次跑这个脚本（小文件还不在缓存里）：大文件就不用先问了，问了也是没有
    function preflight() {                                  // 取大文件之前先用小文件试：在这台设备上取了有没有用。返回 'ok' / 'no-shared-cache' / 'cannot-verify'
      var tiny = SELF + (SELF.indexOf('?') < 0 ? '?' : '&') + 'pf58=1';
      return ask(tiny).then(function (has) {
        if (has) {                                          // 以前来过。再问一个从没取过的地址：也说有，这种问法在这里就不算数
          return ask(tiny + '&never=' + Date.now().toString(36)).then(function (ghost) { return ghost ? 'cannot-verify' : 'ok'; });
        }
        if (stopped) throw new Error('stopped');
        fresh = true;                                       // 第一次来（这次「没有」本身就是对照）。照取大文件的方式取一次，再问
        return fetch(tiny, { credentials: 'omit', priority: 'low', signal: ctrl.signal }).then(function (r) {
          if (!r.ok) throw new Error('http ' + r.status);
          return r.arrayBuffer();
        }).then(function () { return inCache(tiny); }).then(function (has2) { return has2 ? 'ok' : 'no-shared-cache'; });
      });
    }
    var probeUrl = '', speed = null;
    function fastEnough() { return speed || (speed = memo === 'ok' ? Promise.resolve(true) : probe(probeUrl)); }   // 网速一次浏览只量一次
    function ensure(url) {                                  // 让这个文件待在缓存里。结果：true 在了 / false 取了但没存住
      return (fresh && !had(url) ? Promise.resolve(false) : ask(url)).then(function (has) {
        if (has) return true;
        // 真要下载了。先再看一遍：还在不花流量的网络上吗；这次浏览里开始过的下载是不是已经够多了
        var why = stopped ? 'stopped' : net() || (starts >= MAX_STARTS ? 'session-budget' : '');
        if (!why && had(url)) {                             // 这个文件以前取过、也存住了，现在却不在了：这台设备的缓存留不住东西
          remember('lost', url);                            // 记一次，照样再取；这样的事超过 MAX_LOST 次（大约两轮），这台设备 30 天不再取
          if (dev.lost > MAX_LOST) { remember('off', why = 'cache-forgets'); note('no-cache'); }
        }
        if (why) { giveUp(why); throw new Error(why); }
        return fastEnough().then(function (ok) {
          if (!ok || stopped) throw new Error('stopped');   // 网太慢或量不了：probe 里已经停手并记下了
          var late = net();                                 // 量网速花了一两秒，这期间网络也可能变（换成流量、开了省流、掉到 2g 档）：开下之前再看一遍
          if (late) { giveUp(late); throw new Error(late); }
          starts++; note();
          return drain(url).then(function () { return inCache(url); }).then(function (kept) {
            if (kept && !stopped) remember('had', url);
            if (kept && urls && url === urls.data && starts > 0) { starts--; note(); }   // 数据文件存住了：不占「最多 4 次」的名额
            return kept;
          });
        });
      });
    }
    function discover() {                                   // 从选配页 HTML 读出它要用的引擎和模型地址
      return fetch('/configurator/', { credentials: 'same-origin', signal: ctrl.signal }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
        var e = /\/products\/vapor\/studio\/studio\.js\?v=[0-9a-f]+/.exec(t), m = {}, re = /["']((vapor|nomad|oi)-[0-9a-f]{8,}\.bin)["']/g, x;
        var d = /\/products\/vapor\/studio\/studio-data-[0-9a-f]+\.js(\?v=[0-9a-f]+)?/.exec(t);   // 引擎拆出来的固定数据（没拆的站点没有这一项）
        while ((x = re.exec(t))) m[x[2]] = '/products/vapor/studio/' + x[1];
        return e ? { engine: e[0], data: d ? d[0] : '', models: m } : null;
      });
    }
    var engineDone = false, modelStarted = false;
    function step() {
      if (!urls || stopped) return;
      if (!engineAsked) {
        engineAsked = true; S.state = 'engine';
        (urls.data ? ensure(urls.data).then(function (has) { S.data = has ? 'done' : 'not-cached'; return has && ensure(urls.engine); }) : ensure(urls.engine)).then(function (has) {
          if (!has) {                                       // 取完了却没存住：这台设备存不下大文件，停手并记住，以后不再白下
            S.engine = 'not-cached';
            if (!stopped) { remember('off', 'engine-not-cached'); giveUp('engine-not-cached', 'no-cache'); }
            return;
          }
          S.engine = 'done'; engineDone = true;
          if (!stopped) { S.state = 'engine-done'; step(); }
        }, function () {                                    // 引擎没取成：整件事停手，不再去取模型
          if (stopped) return;                              // 是被打断的（客人点了 3D、离开了页面，或者网太慢、换了流量没开始）：状态已经记过了
          if (urls.data && !S.data) S.data = 'failed';
          S.engine = 'failed'; halt('off', 'engine-failed');
        });
        return;
      }
      if (!engineDone || modelStarted) return;
      var b = decidedBike(), u = b && urls.models[b];       // 真正要开始取模型的这一刻才看客人选的是哪台：取引擎期间换过车，就取最后选的那台
      if (!u) return;                                       // 车型还没定（分步页退回了「车型」这一步）：等客人往下走了再来
      S.bike = b;
      if (isNo(u)) { S.model = 'skipped'; S.state = 'done'; return; }   // 这台车的模型上次没存住：不取，也不占「最多取一台」的名额（客人换了别的车还可以取）
      modelStarted = true; S.model = ''; S.state = 'model'; // 一次访问只走到这里一次：最多取一台
      ensure(u).then(function (has) {
        if (!has && !stopped) remember('no', u);            // 模型没存住（比如超过这个浏览器单个文件的上限）：记下来，下次不取
        S.model = has ? 'done' : 'not-cached'; if (!stopped) S.state = 'done';
      }, function () { if (stopped) return; S.model = 'failed'; S.state = 'done'; });
    }
    function start() {
      if (stopped) return;
      var why = net() || recall();
      if (why) { S.state = 'off'; S.why = why; return; }
      S.state = 'discover';
      discover().then(function (u) {
        if (stopped) return;
        if (!u) { S.state = 'off'; S.why = 'no-urls'; return; }
        for (var k in u.models) { probeUrl = u.models[k]; break; }
        if (!probeUrl) { S.state = 'off'; S.why = 'no-urls'; return; }
        S.state = 'probe';
        return (memo === 'ok' || memo === 'pre' ? Promise.resolve('ok') : preflight()).then(function (pre) {
          if (stopped) return;
          if (pre !== 'ok') { giveUp(pre, 'no-cache'); return; }   // 只记到这次浏览结束：试一次才几 KB，下次来可以再试
          if (!memo) note('pre');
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
      if (e.target && e.target.closest && e.target.closest(SEL)) halt('stopped');
    }, true);
    // 客人离开这个页面去别处：同样停手。手里没有没做完的请求，浏览器才能把这一页原样留着，按「返回」时立刻回来
    addEventListener('pagehide', function () { if (my === gen) away = away || Date.now(); halt('stopped'); });
    addEventListener('pageshow', function (e) { if (e.persisted && my === gen) { back(); boot(); } });   // 按「返回」回来了：重新跑一轮
    // 取到一半浏览器报网络变了：换成了流量或开了省流就停手，取消正在取的（见 net 的 mid）。手上没有在取的东西时不管：下次真要下载之前本来就会再看
    var conn = nav.connection || nav.mozConnection || nav.webkitConnection;
    if (conn && conn.addEventListener) conn.addEventListener('change', function () {
      var why = !stopped && /^(discover|probe|engine|model)$/.test(S.state) && net(true);
      if (why) giveUp(why);
    });
    var evs = ['pointerdown', 'touchstart', 'keydown', 'wheel'], fired = false;
    function first() {
      if (fired) return; fired = true;
      evs.forEach(function (n) { removeEventListener(n, first, true); });
      setTimeout(function () { (window.requestIdleCallback || function (f) { setTimeout(f, 800); })(start, { timeout: 2000 }); }, wait);
    }
    S.state = 'armed';
    evs.forEach(function (n) { addEventListener(n, first, { capture: true, passive: true }); });
  }
})();
