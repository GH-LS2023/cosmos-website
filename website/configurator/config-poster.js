/*!
 * CosmosPoster — 宇宙E-BIKE 3D 选配中心高清配置海报生成器 (1080×1920)
 * Pure HTML5 Canvas, zero external dependencies, iOS Safari / Chrome / WeChat compatible.
 * Priority live capture via iframe.contentWindow.captureStudio58(), graceful fallback to studio webp.
 * Global API: window.CosmosPoster.generate(state, iframeEl, options)
 */
(function (root) {
  "use strict";

  var W = 1080;
  var H = 1920;
  var EXTENDER_PRICE = 1999;

  var FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", "HarmonyOS Sans SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif';
  var FONT_MONO = '"SF Mono", ui-monospace, Menlo, Monaco, "Cascadia Mono", Consolas, monospace';

  var DEFAULT_ASSETS = {
    qrUrl: "/assets/customer-support/qr-wechat.png",
    fallbackImages: {
      vapor: "/assets/c26/img/bike-vapor-1.webp",
      nomad: "/assets/c26/img/bike-nomad-1.webp",
      oi: "/assets/c26/img/bike-oi-1.webp"
    }
  };

  var PAINT_CODES = {
    "夜空": "YK",
    "冰川": "BC",
    "海洋": "HY",
    "月光": "YG",
    "恒星": "HX",
    "镜面银": "MS",
    "银流": "YL",
    "金银": "JY",
    "冲刷": "CS",
    "分裂": "CW",
    "收束": "SS",
    "藏蓝": "ZL",
    "甲壳虫": "BTL"
  };

  /* Built-in catalog mirror of /configurator/configurator.js so callers can pass raw `state` directly */
  var CATALOG = {
    wheels: {
      "illusion-4550": { label: "illusion 4550 碳纤维波浪轮", shortLabel: "illusion 4550", code: "4550" },
      "illusion-c50": { label: "illusion C50 气动碳轮", shortLabel: "illusion C50", code: "C50" },
      "illusion-c40": { label: "illusion C40 轻量化碳轮", shortLabel: "illusion C40", code: "C40" },
      "illusion-g45": { label: "illusion G45 碳纤维瓜轮", shortLabel: "illusion G45", code: "G45" },
      "da-c50-new": { label: "Shimano DURA-ACE C50 新款 R9370", shortLabel: "DURA-ACE C50 R9370", code: "DAC50N" },
      "da-c50-classic": { label: "Shimano DURA-ACE C50 经典款 R9270", shortLabel: "DURA-ACE C50 R9270", code: "DAC50C" },
      "alloy-700": { label: "700C 铝合金轮组", shortLabel: "700C 铝轮", code: "AL700" },
      "zipp-353": { label: "ZIPP 353 NSW 碳纤维轮组", shortLabel: "ZIPP 353 NSW", code: "Z353" },
      "da-c60": { label: "Shimano DURA-ACE C60 HR", shortLabel: "DURA-ACE C60", code: "DAC60" }
    },
    tires: {
      "michelin-power-cup": { label: "米其林 Power Cup 28mm", code: "MPC", allowTanWall: true },
      "road-28": { label: "公路竞赛黑边胎 28mm", code: "R28", allowTanWall: false },
      "gravel-35": { label: "全路况砾石胎 35mm", code: "G35", allowTanWall: false },
      "touring-40": { label: "长途探索齿胎 40mm", code: "T40", allowTanWall: false }
    },
    barColors: {
      black: { label: "黑色车把", hex: "#151618" },
      silver: { label: "银色车把", hex: "#c8cdd4" }
    },
    barTypes: { flat: "平把", drop: "弯把", frame: "车架组" },
    walls: { "0": "黑边胎", "1": "黄边胎" },
    scenes: {
      "1": { label: "极简白棚", dark: false },
      "0": { label: "暗黑展厅", dark: true },
      "4": { label: "风洞实验室", dark: true },
      "7": { label: "珠峰大本营", dark: false },
      "9": { label: "罗布泊大海道", dark: false }
    },
    bikes: {
      vapor: {
        id: "vapor",
        code: "VSL",
        name: "VAPOR Super Light",
        kicker: "碳纤维电助力公路车",
        supportsExtender: true,
        rangeDual: "双电200km",
        sizes: {
          S: { label: "S 码", range: "157–170cm", reach: "379mm", stack: "548mm" },
          M: { label: "M 码", range: "168–180cm", reach: "391mm", stack: "554mm" },
          L: { label: "L 码", range: "175–185cm", reach: "405mm", stack: "575mm" },
          XL: { label: "XL 码", range: "178–188cm", reach: "418mm", stack: "589mm" }
        },
        builds: {
          "vapor-flat-mech": { shortCode: "FM", barType: "flat", name: "平把机械", drivetrain: "Shimano CUES 11速机械", price: 23999, weight: "9.9–12.8kg", rangeSingle: "单电130km", frameOnly: false },
          "vapor-flat-elec": { shortCode: "FE", barType: "flat", name: "平把电变", drivetrain: "SRAM APEX 12速无线电变", price: 26999, weight: "9.9–12.8kg", rangeSingle: "单电130km", frameOnly: false },
          "vapor-elite": { shortCode: "ELT", barType: "drop", name: "Elite (105 Di2)", drivetrain: "Shimano 105 Di2 12速电变", price: 29999, weight: "9.9–12.8kg", rangeSingle: "单电135km", frameOnly: false },
          "vapor-pro": { shortCode: "PRO", barType: "drop", name: "Pro (RIVAL 13速)", drivetrain: "SRAM RIVAL XPLR AXS 13速", price: 34999, weight: "9.9–12.8kg", rangeSingle: "单电135km", frameOnly: false },
          "vapor-max": { shortCode: "MAX", barType: "drop", name: "Max (ULTEGRA Di2)", drivetrain: "Shimano ULTEGRA Di2 12速", price: 36999, weight: "9.9–12.8kg", rangeSingle: "单电135km", frameOnly: false },
          "vapor-master": { shortCode: "MST", barType: "drop", name: "Master (DURA-ACE Di2)", drivetrain: "Shimano DURA-ACE Di2 12速", price: 45999, weight: "9.9–12.8kg", rangeSingle: "单电135km", frameOnly: false },
          "vapor-frameset": { shortCode: "FRM", barType: "frame", name: "电助力车架组", drivetrain: "T800+T1000 碳架含原厂三电", price: 21999, weight: "车架三电组", rangeSingle: "单电135km", frameOnly: true }
        }
      },
      nomad: {
        id: "nomad",
        code: "NMD",
        name: "NOMAD",
        kicker: "航空铝合金电助力瓜车",
        supportsExtender: true,
        rangeDual: "双电200km",
        sizes: {
          S: { label: "S 码", range: "160–170cm", reach: "382mm", stack: "553mm" },
          M: { label: "M 码", range: "168–176cm", reach: "391mm", stack: "569mm" },
          L: { label: "L 码", range: "176–182cm", reach: "404mm", stack: "588mm" },
          XL: { label: "XL 码", range: "182–188cm", reach: "416mm", stack: "611mm" }
        },
        builds: {
          "nomad-flat-alloy": { shortCode: "FA", barType: "flat", name: "平把铝轮", drivetrain: "Shimano CUES 11速 · 硬叉17孔", price: 14999, weight: "13.8kg起", rangeSingle: "单电125km", frameOnly: false },
          "nomad-flat-carbon": { shortCode: "FC", barType: "flat", name: "平把碳轮", drivetrain: "Shimano CUES 11速 · 硬叉17孔", price: 16999, weight: "13.8kg起", rangeSingle: "单电125km", frameOnly: false },
          "nomad-flat-susp": { shortCode: "FS", barType: "flat", name: "平把避震", drivetrain: "Shimano CUES 11速 · 40mm避震叉", price: 16999, weight: "13.8kg起", rangeSingle: "单电125km", frameOnly: false },
          "nomad-pro-alloy": { shortCode: "PA", barType: "flat", name: "Pro 铝轮", drivetrain: "Shimano CUES 11速 · 避震座管", price: 16999, weight: "13.8kg起", rangeSingle: "单电125km", frameOnly: false },
          "nomad-pro-carbon": { shortCode: "PC", barType: "flat", name: "Pro 碳纤维瓜轮", drivetrain: "Shimano CUES 11速 · 避震座管", price: 18999, weight: "13.8kg起", rangeSingle: "单电125km", frameOnly: false },
          "nomad-drop-elec": { shortCode: "DE", barType: "drop", name: "弯把电变", drivetrain: "Shimano 105 Di2 分体弯把", price: 23000, weight: "13.8kg起", rangeSingle: "单电125km", frameOnly: false }
        }
      },
      oi: {
        id: "oi",
        code: "OI",
        name: "Oi!",
        kicker: "纯人力碳纤维公路瓜车 · 预留无损加电",
        supportsExtender: false,
        rangeDual: "纯人力 · 预留无损加电",
        sizes: {
          S: { label: "S (49)", range: "159–170cm", reach: "375mm", stack: "515mm" },
          M: { label: "M (52)", range: "168–176cm", reach: "382mm", stack: "535mm" },
          L: { label: "L (54)", range: "176–182cm", reach: "390mm", stack: "555mm" },
          XL: { label: "XL (56)", range: "182–190cm", reach: "398mm", stack: "580mm" }
        },
        builds: {
          "oi-elite": { shortCode: "ELT", barType: "flat", name: "Elite 平把", drivetrain: "Shimano CUES 11速机械", price: 9999, weight: "约7kg", rangeSingle: "纯人力 · 预留加电", frameOnly: false },
          "oi-pro": { shortCode: "PRO", barType: "drop", name: "Pro 弯把 (105 Di2)", drivetrain: "Shimano 105 Di2 12速电变", price: 14999, weight: "约7kg", rangeSingle: "纯人力 · 预留加电", frameOnly: false },
          "oi-max": { shortCode: "MAX", barType: "drop", name: "Max 弯把 (ULTEGRA Di2)", drivetrain: "Shimano ULTEGRA Di2 12速", price: 29999, weight: "约7kg", rangeSingle: "纯人力 · 预留加电", frameOnly: false },
          "oi-limited": { shortCode: "LTD", barType: "drop", name: "Limited 限定", drivetrain: "SRAM RIVAL XPLR AXS 13速", price: 32999, weight: "约7kg", rangeSingle: "纯人力 · 预留加电", frameOnly: false },
          "oi-master": { shortCode: "MST", barType: "drop", name: "Master (DURA-ACE Di2)", drivetrain: "Shimano DURA-ACE Di2 12速", price: 36999, weight: "约7kg", rangeSingle: "纯人力 · 预留加电", frameOnly: false },
          "oi-frame-bal": { shortCode: "FRB", barType: "frame", name: "均衡版车架组", drivetrain: "T800+T1000 碳架 · 15孔位", price: 6999, weight: "车架组", rangeSingle: "纯人力 · 预留加电", frameOnly: true },
          "oi-frame-rs": { shortCode: "FRS", barType: "frame", name: "竞技版 RS 车架组", drivetrain: "T800+T1000 轻量化竞技架", price: 7999, weight: "RS 车架组", rangeSingle: "纯人力 · 预留加电", frameOnly: true }
        }
      }
    }
  };

  var THEMES = {
    light: {
      id: "light",
      bg: "#f4f4f2",
      bgAccent: "#ecece8",
      surface: "#ffffff",
      cardBg: "#ffffff",
      cardBorder: "rgba(13, 14, 17, 0.09)",
      hairline: "rgba(13, 14, 17, 0.11)",
      hairlineStrong: "rgba(13, 14, 17, 0.22)",
      ink: "#0d0e11",
      ink2: "#50555e",
      ink3: "#858a94",
      accent: "#0b7a64",
      dotAccent: "#0d0e11",
      pillBg: "rgba(13, 14, 17, 0.05)",
      pillText: "#23262c",
      stageBgTop: "#ffffff",
      stageBgBottom: "#fafaf8",
      stageBorder: "rgba(13, 14, 17, 0.08)",
      shadowAlpha: 0.12,
      qrFrameBg: "#ffffff",
      qrFrameBorder: "rgba(13, 14, 17, 0.08)"
    },
    dark: {
      id: "dark",
      bg: "#0b0c0f",
      bgAccent: "#13161d",
      surface: "#12141a",
      cardBg: "#13161d",
      cardBorder: "rgba(255, 255, 255, 0.10)",
      hairline: "rgba(255, 255, 255, 0.10)",
      hairlineStrong: "rgba(255, 255, 255, 0.22)",
      ink: "#f5f5f3",
      ink2: "#a2a7b2",
      ink3: "#686e7a",
      accent: "#6fd4bc",
      dotAccent: "#c8b89a",
      pillBg: "rgba(255, 255, 255, 0.08)",
      pillText: "#e6e8ec",
      stageBgTop: "#14171f",
      stageBgBottom: "#0e1015",
      stageBorder: "rgba(255, 255, 255, 0.10)",
      shadowAlpha: 0.48,
      qrFrameBg: "#ffffff",
      qrFrameBorder: "rgba(255, 255, 255, 0.14)"
    }
  };

  /* =========================================================================
   * Helpers
   * ========================================================================= */
  function formatPrice(num) {
    var n = Math.round(Number(num) || 0);
    return "¥" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function formatDateStamp(dateObj) {
    var d = dateObj instanceof Date ? dateObj : new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "." + m + "." + day;
  }

  function sanitizeFilenamePart(str) {
    return String(str || "custom")
      .trim()
      .replace(/[\\/:*?"<>|#%&\s]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40) || "custom";
  }

  function extractHexFromCss(bg) {
    if (!bg) return null;
    var hexMatch = String(bg).match(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/);
    if (hexMatch) return hexMatch[0];
    var rgbMatch = String(bg).match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (rgbMatch) {
      var r = Math.min(255, parseInt(rgbMatch[1], 10));
      var g = Math.min(255, parseInt(rgbMatch[2], 10));
      var b = Math.min(255, parseInt(rgbMatch[3], 10));
      return "#" + [r, g, b].map(function (x) { return x.toString(16).padStart(2, "0"); }).join("");
    }
    return null;
  }

  function readLivePaintFromIframe(iframeEl) {
    try {
      var doc = iframeEl && iframeEl.contentDocument;
      if (!doc) return null;
      var activeBtn = doc.querySelector('#paints button[aria-pressed="true"]');
      if (!activeBtn) return null;
      var dot = activeBtn.querySelector("i");
      var bg = dot ? (dot.style.background || dot.style.backgroundColor || dot.style.backgroundImage) : "";
      var hex = extractHexFromCss(bg);
      var name = activeBtn.textContent ? activeBtn.textContent.trim() : "";
      return { name: name, hex: hex, rawBg: bg };
    } catch (e) {
      return null;
    }
  }

  function resolveConfig(state, iframeEl, options) {
    var st = state || {};
    var opts = options || {};
    var bikeId = CATALOG.bikes[st.bikeId] ? st.bikeId : (CATALOG.bikes[st.bike] ? st.bike : "vapor");
    var bike = CATALOG.bikes[bikeId];
    var buildKeys = Object.keys(bike.builds);
    var buildId = bike.builds[st.buildId] ? st.buildId : buildKeys[0];
    var build = bike.builds[buildId];

    var dualOn = !!(bike.supportsExtender && ((st.bottles && st.bottles["2"]) || st.extender));
    var basePrice = typeof st.price === "number" ? st.price : build.price;
    var totalPrice = typeof st.totalPrice === "number"
      ? st.totalPrice
      : (basePrice + (dualOn ? EXTENDER_PRICE : 0));

    var wheel = CATALOG.wheels[st.wheelId] || CATALOG.wheels["illusion-4550"];
    var tire = CATALOG.tires[st.tireId] || CATALOG.tires["michelin-power-cup"];
    var wallLabel = tire.allowTanWall ? (CATALOG.walls[String(st.wall)] || "黑边胎") : "黑边胎";
    var wheelText = build.frameOnly ? "单购车架组" : wheel.label;
    var tireSubText = build.frameOnly
      ? "自选轮组与外胎方案"
      : (tire.label + (tire.allowTanWall ? " · " + wallLabel : ""));
    var wheelTireText = build.frameOnly
      ? "单购车架组（自选轮组外胎）"
      : (wheel.shortLabel + " · " + tire.label + (tire.allowTanWall ? "（" + wallLabel + "）" : ""));

    var barColorObj = CATALOG.barColors[st.barColor] || CATALOG.barColors.black;
    var barTypeLabel = CATALOG.barTypes[build.barType] || "";

    var livePaint = readLivePaintFromIframe(iframeEl);
    var bespokeMode = st.bespokeMode || "solid";
    var bespokeTexLabel = Number(st.bespokeTexture) === 3 ? " · 3K斜纹碳" : "";
    var customPrefix = bespokeMode === "fade" ? "自定义渐变 " : (bespokeMode === "split" ? "自定义撞色 " : "自定义涂装 ");
    var paintName = st.customPaintHex
      ? (customPrefix + String(st.customPaintHex).toUpperCase() + bespokeTexLabel)
      : (st.paintName || (livePaint && livePaint.name) || "官方涂装");
    var paintHex = st.customPaintHex ||
      st.paintHex ||
      extractHexFromCss(st.paintBg) ||
      (livePaint && livePaint.hex) ||
      (bikeId === "vapor" ? "#1d2026" : bikeId === "nomad" ? "#7a8592" : "#22252b");

    var accMain = "标准配置";
    var accSub = bikeId === "oi"
      ? "预留无损加装电助力接口"
      : "标配 417Wh 电池 · 6pin 氮化镓快充";
    if (dualOn) {
      accMain = "水壶电池双电 (+¥1,999)";
      accSub = st.fullBags ? "下管安装 · 含满载车包示意" : "下管安装 · 双电拓展至200km*";
    } else if (st.fullBags) {
      accMain = "满载旅行车包示意";
      accSub = "车包另购 · 不计入整车报价";
    }

    var sizeKey = (st.sizeKey && bike.sizes[st.sizeKey]) ? st.sizeKey : "M";
    var sizeInfo = bike.sizes[sizeKey];
    var heightNum = st.height ? parseInt(st.height, 10) : null;
    var sizeText = sizeInfo.label + (heightNum ? (" · 身高" + heightNum + "cm") : (" · " + sizeInfo.range));
    var sizeBounds = sizeInfo.range.match(/[0-9]+/g) || [];
    var needCheck = heightNum && sizeBounds.length >= 2 && (heightNum < Number(sizeBounds[0]) || heightNum > Number(sizeBounds[1]));
    var sizeSubText = needCheck ? "超出参考范围，请确认尺码" : "Reach " + sizeInfo.reach + " / Stack " + sizeInfo.stack;

    var rangeText = bike.supportsExtender
      ? (dualOn ? bike.rangeDual : build.rangeSingle)
      : build.rangeSingle;
    var hasRangeNumber = /\d+\s*km/i.test(rangeText);

    var sceneId = String(st.scene !== undefined ? st.scene : "1");
    var sceneMeta = CATALOG.scenes[sceneId] || CATALOG.scenes["1"];
    var themeKey = opts.theme === "dark" || opts.theme === "light"
      ? opts.theme
      : (st.theme === "dark" || st.theme === "light" ? st.theme : (sceneMeta.dark ? "dark" : "light"));

    var paintCode = st.customPaintHex
      ? ("C" + String(st.customPaintHex).replace("#", "").toUpperCase())
      : (PAINT_CODES[paintName] || "STD");
    var wheelTireCode = build.frameOnly
      ? "FRAME"
      : (wheel.code + "-" + tire.code + (tire.allowTanWall ? (String(st.wall) === "1" ? "T" : "B") : "B"));
    var codeParts = [bike.code, build.shortCode, paintCode, wheelTireCode, sizeKey];
    if (dualOn) codeParts.push("2BAT");
    var buildCode = opts.buildCode || st.buildCode || codeParts.join("-");

    var shareUrl = opts.shareUrl || buildShareUrl(st, bikeId, buildId, sizeKey, dualOn, sceneId);

    return {
      bikeId: bikeId,
      bikeCode: bike.code,
      bikeName: st.bikeName || bike.name,
      kicker: st.kicker || bike.kicker,
      buildId: buildId,
      buildName: st.buildName || build.name,
      drivetrainText: build.drivetrain || "",
      barTypeLabel: barTypeLabel,
      frameOnly: !!build.frameOnly,
      paintName: paintName,
      paintHex: paintHex,
      barColorLabel: build.frameOnly ? "独立车架方案" : barColorObj.label,
      wheelText: wheelText,
      tireSubText: tireSubText,
      wheelTireText: st.wheelTireText || wheelTireText,
      accessoriesText: st.accessoriesText || accMain,
      accessoriesSubText: st.accessoriesSubText || accSub,
      weightText: st.weightText || build.weight,
      rangeText: rangeText,
      hasRangeNumber: hasRangeNumber,
      sizeText: st.sizeText || sizeText,
      sizeSubText: sizeSubText,
      totalPrice: totalPrice,
      priceFormatted: formatPrice(totalPrice),
      installmentText: "实际价格和分期以淘宝结算页为准",
      buildCode: buildCode,
      dateStamp: formatDateStamp(opts.date),
      sceneLabel: sceneMeta.label,
      themeKey: themeKey,
      shareUrl: shareUrl,
      qrUrl: opts.qrUrl || st.qrUrl || DEFAULT_ASSETS.qrUrl,
      fallbackImageUrl: opts.fallbackImageUrl || st.fallbackImageUrl || DEFAULT_ASSETS.fallbackImages[bikeId] || DEFAULT_ASSETS.fallbackImages.vapor,
      filename: "我的梦中情车-COSMOS-" + sanitizeFilenamePart(bike.name) + "-" + sanitizeFilenamePart(paintName) + ".png"
    };
  }

  function buildShareUrl(st, bikeId, buildId, sizeKey, dualOn, sceneId) {
    try {
      var base = (typeof window !== "undefined" && window.location && /^https?:/i.test(window.location.origin))
        ? (window.location.origin + window.location.pathname)
        : "https://cosmosebike.com/configurator/";
      var u = new URL(base);
      u.searchParams.set("bike", bikeId);
      u.searchParams.set("build", buildId);
      if (st.customPaintHex) {
        u.searchParams.set("paint", "custom");
        u.searchParams.set("hex", String(st.customPaintHex).replace("#", "").toUpperCase());
        if (st.bespokeMode && st.bespokeMode !== "solid") {
          u.searchParams.set("bmode", st.bespokeMode);
          if (st.bespokeAccentHex) {
            u.searchParams.set("ahex", String(st.bespokeAccentHex).replace("#", "").toUpperCase());
          }
        } else if (st.customForkHex && st.customForkHex !== st.customPaintHex) {
          u.searchParams.set("fork", String(st.customForkHex).replace("#", "").toUpperCase());
        }
        if (Number(st.bespokeTexture) === 3) {
          u.searchParams.set("btex", "3");
        }
      } else if (st.paintName && st.paintName !== "官方涂装") {
        u.searchParams.set("paint", st.paintName);
      }
      if (st.barColor && st.barColor !== "black") u.searchParams.set("bar", st.barColor);
      if (st.wheelId) u.searchParams.set("wheel", st.wheelId);
      if (st.tireId) u.searchParams.set("tire", st.tireId);
      if (String(st.wall) === "1") u.searchParams.set("wall", "1");
      if (st.drive !== undefined && String(st.drive) !== "") u.searchParams.set("drive", String(st.drive));
      if (st.fullBags) u.searchParams.set("bags", "1");
      if (dualOn) u.searchParams.set("ext", "1");
      if (sizeKey) u.searchParams.set("size", sizeKey);
      if (sceneId && sceneId !== "1") u.searchParams.set("scene", sceneId);
      return u.toString();
    } catch (e) {
      return "https://cosmosebike.com/configurator/?bike=" + encodeURIComponent(bikeId);
    }
  }

  /* =========================================================================
   * Image Loading & Live WebGL2 Capture (captureStudio58 First + Graceful Fallback)
   * ========================================================================= */
  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      if (!src) {
        reject(new Error("Empty image source"));
        return;
      }
      var img = new Image();
      if (/^https?:/i.test(src)) {
        try {
          if (typeof window !== "undefined" && window.location && !src.startsWith(window.location.origin)) {
            img.crossOrigin = "anonymous";
          }
        } catch (e) {}
      }
      img.onload = function () {
        if (img.naturalWidth > 0 && img.naturalHeight > 0) {
          resolve(img);
        } else {
          reject(new Error("Zero-dimension image: " + src));
        }
      };
      img.onerror = function () {
        reject(new Error("Failed to load image: " + src));
      };
      img.src = src;
    });
  }

  function analyzeImageFrame(imgOrCanvas) {
    try {
      var probe = document.createElement("canvas");
      probe.width = 48;
      probe.height = 32;
      var pctx = probe.getContext("2d", { willReadFrequently: true });
      if (!pctx) {
        return {
          blank: false,
          cornerLuma: 255,
          cornerAlpha: 255,
          cornerRgb: "rgb(244,244,246)",
          isTransparentBackdrop: false,
          isLightBackdrop: true,
          isDarkBackdrop: false
        };
      }
      pctx.clearRect(0, 0, 48, 32);
      pctx.drawImage(imgOrCanvas, 0, 0, 48, 32);
      var data = pctx.getImageData(0, 0, 48, 32).data;

      var nonTransparent = 0;
      var minLuma = 255;
      var maxLuma = 0;
      for (var i = 0; i < data.length; i += 4) {
        var a = data[i + 3];
        if (a > 12) {
          nonTransparent++;
          var lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          if (lum < minLuma) minLuma = lum;
          if (lum > maxLuma) maxLuma = lum;
        }
      }
      var variance = maxLuma - minLuma;
      var blank = nonTransparent < 36 || variance < 6;

      /* Sample 4 outer corners to detect transparent vs white vs dark studio backdrop */
      var corners = [
        [2, 2], [45, 2], [2, 29], [45, 29]
      ];
      var cR = 0, cG = 0, cB = 0, cAlphaSum = 0;
      for (var c = 0; c < corners.length; c++) {
        var idx = (corners[c][1] * 48 + corners[c][0]) * 4;
        cR += data[idx];
        cG += data[idx + 1];
        cB += data[idx + 2];
        cAlphaSum += data[idx + 3];
      }
      var rAvg = Math.round(cR / corners.length);
      var gAvg = Math.round(cG / corners.length);
      var bAvg = Math.round(cB / corners.length);
      var cornerAlpha = cAlphaSum / corners.length;
      var cornerLuma = 0.299 * rAvg + 0.587 * gAvg + 0.114 * bAvg;

      return {
        blank: blank,
        cornerLuma: cornerLuma,
        cornerAlpha: cornerAlpha,
        cornerRgb: "rgb(" + rAvg + "," + gAvg + "," + bAvg + ")",
        isTransparentBackdrop: cornerAlpha < 200,
        isLightBackdrop: cornerAlpha >= 200 && cornerLuma > 185,
        isDarkBackdrop: cornerAlpha >= 200 && cornerLuma < 85
      };
    } catch (e) {
      return {
        blank: true,
        tainted: true,
        cornerLuma: 255,
        cornerAlpha: 255,
        cornerRgb: "rgb(255,255,255)",
        isTransparentBackdrop: false,
        isLightBackdrop: true,
        isDarkBackdrop: false
      };
    }
  }

  function triggerStudioRender(win) {
    if (!win) return;
    try {
      var hooks = [
        win.renderNow,
        win.renderFrame,
        win.forceRender,
        win.drawFrame,
        win.__studio && win.__studio.render,
        win.studio && win.studio.render
      ];
      for (var i = 0; i < hooks.length; i++) {
        if (typeof hooks[i] === "function") {
          hooks[i]();
          return;
        }
      }
      if (typeof win.dispatchEvent === "function") {
        win.dispatchEvent(new Event("resize"));
      }
    } catch (e) {}
  }

  function captureLiveWebGL(iframeEl) {
    return new Promise(function (resolve) {
      if (!iframeEl) {
        resolve(null);
        return;
      }
      var doc, win;
      try {
        doc = iframeEl.contentDocument;
        win = iframeEl.contentWindow;
      } catch (e) {
        resolve(null);
        return;
      }
      if (!doc || !win || !win.ready || document.getElementById("stage-cover")?.hidden === false) {
        resolve(null);
        return;
      }

      /* 1. Primary path: synchronous captureStudio58() right inside WebGL2 render tick */
      if (typeof win.captureStudio58 === "function") {
        try {
          var liveDataUrl = win.captureStudio58("image/png", undefined, 1080);
          if (liveDataUrl && liveDataUrl.length > 1500) {
            loadImage(liveDataUrl).then(function (img) {
              var imgStats = analyzeImageFrame(img);
              if (!imgStats.blank) {
                resolve({ image: img, stats: imgStats, isLive3D: true });
              } else {
                resolve(null);
              }
            }).catch(function () {
              resolve(null);
            });
            return;
          }
        } catch (err) {}
      }

      /* 2. Legacy fallback: rAF readback on studio canvas */
      var glCanvas = doc.querySelector("canvas");
      if (!glCanvas || !glCanvas.width || !glCanvas.height) {
        resolve(null);
        return;
      }

      var raf = typeof win.requestAnimationFrame === "function"
        ? win.requestAnimationFrame.bind(win)
        : function (fn) { return setTimeout(fn, 16); };

      raf(function () {
        triggerStudioRender(win);
        raf(function () {
          try {
            var snap = document.createElement("canvas");
            snap.width = glCanvas.width;
            snap.height = glCanvas.height;
            var sctx = snap.getContext("2d");
            if (!sctx) {
              resolve(null);
              return;
            }
            sctx.drawImage(glCanvas, 0, 0);
            var stats = analyzeImageFrame(snap);
            if (stats.blank || stats.tainted) {
              var url = glCanvas.toDataURL("image/png");
              if (!url || url.length < 1500) {
                resolve(null);
                return;
              }
              loadImage(url).then(function (img) {
                var imgStats = analyzeImageFrame(img);
                resolve(imgStats.blank ? null : { image: img, stats: imgStats, isLive3D: true });
              }).catch(function () { resolve(null); });
              return;
            }
            resolve({ image: snap, stats: stats, isLive3D: true });
          } catch (err) {
            resolve(null);
          }
        });
      });
    });
  }

  /* =========================================================================
   * Canvas Drawing Primitives (Museum-Grade Precision)
   * ========================================================================= */
  function roundRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawTrackedText(ctx, text, x, y, tracking, align) {
    var chars = Array.from(String(text || ""));
    if (!chars.length) return 0;
    var totalWidth = 0;
    var widths = [];
    for (var i = 0; i < chars.length; i++) {
      var cw = ctx.measureText(chars[i]).width;
      widths.push(cw);
      totalWidth += cw + (i < chars.length - 1 ? tracking : 0);
    }
    var curX = x;
    if (align === "right") curX = x - totalWidth;
    else if (align === "center") curX = x - totalWidth / 2;

    var prevAlign = ctx.textAlign;
    ctx.textAlign = "left";
    for (var j = 0; j < chars.length; j++) {
      ctx.fillText(chars[j], curX, y);
      curX += widths[j] + tracking;
    }
    ctx.textAlign = prevAlign;
    return totalWidth;
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    var str = String(text || "").trim();
    if (!str) return [""];
    if (ctx.measureText(str).width <= maxWidth) return [str];

    var tokens = str.match(/[A-Za-z0-9._+-]+|\s+|[^\sA-Za-z0-9._+-]/g) || Array.from(str);
    var lines = [];
    var current = "";
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      var test = current + tk;
      if (ctx.measureText(test).width > maxWidth && current.trim().length > 0) {
        lines.push(current.trim());
        current = /^\s+$/.test(tk) ? "" : tk;
        if (maxLines && lines.length >= maxLines) {
          var last = lines[maxLines - 1];
          while (last.length > 1 && ctx.measureText(last + "…").width > maxWidth) {
            last = last.slice(0, -1);
          }
          lines[maxLines - 1] = last.trim() + "…";
          return lines;
        }
      } else {
        current = test;
      }
    }
    if (current.trim()) lines.push(current.trim());
    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var tail = lines[maxLines - 1];
      while (tail.length > 1 && ctx.measureText(tail + "…").width > maxWidth) {
        tail = tail.slice(0, -1);
      }
      lines[maxLines - 1] = tail.trim() + "…";
    }
    return lines;
  }

  function drawPaintChip(ctx, cx, cy, radius, hex, theme) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 3.5, 0, Math.PI * 2);
    ctx.strokeStyle = theme.hairlineStrong;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = hex || "#22252b";
    ctx.fill();

    var grad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    grad.addColorStop(0, "rgba(255,255,255,0.34)");
    grad.addColorStop(0.45, "rgba(255,255,255,0.04)");
    grad.addColorStop(1, "rgba(0,0,0,0.18)");
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = theme.id === "dark" ? "rgba(255,255,255,0.20)" : "rgba(0,0,0,0.14)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  /* =========================================================================
   * Core 1080×1920 Poster Renderer
   * ========================================================================= */
  function renderPosterCanvas(cfg, bikeAsset, qrImg) {
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");
    var theme = THEMES[cfg.themeKey] || THEMES.light;

    var M = 72; // outer horizontal margin -> 936px grid width
    var CW = W - M * 2; // 936px

    /* 1. Architectural Background Canvas */
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, W, H);

    var bgWash = ctx.createRadialGradient(W * 0.5, 580, 60, W * 0.5, 680, 920);
    if (theme.id === "dark") {
      bgWash.addColorStop(0, "rgba(255, 255, 255, 0.045)");
      bgWash.addColorStop(0.55, "rgba(255, 255, 255, 0.012)");
      bgWash.addColorStop(1, "rgba(0, 0, 0, 0)");
    } else {
      bgWash.addColorStop(0, "rgba(255, 255, 255, 0.72)");
      bgWash.addColorStop(0.65, "rgba(244, 244, 242, 0.10)");
      bgWash.addColorStop(1, "rgba(225, 224, 219, 0.25)");
    }
    ctx.fillStyle = bgWash;
    ctx.fillRect(0, 0, W, H);

    /* Subtle perimeter gallery frame mark */
    ctx.strokeStyle = theme.id === "dark" ? "rgba(255,255,255,0.05)" : "rgba(13,14,17,0.045)";
    ctx.lineWidth = 1;
    ctx.strokeRect(28.5, 28.5, W - 57, H - 57);

    /* 2. Top Header Bar (Y = 74 .. 144) */
    ctx.save();
    ctx.beginPath();
    ctx.arc(M + 6, 98, 5, 0, Math.PI * 2);
    ctx.fillStyle = theme.dotAccent;
    ctx.fill();

    ctx.fillStyle = theme.ink;
    ctx.font = "600 20px " + FONT_SANS;
    ctx.textBaseline = "middle";
    var cwWidth = drawTrackedText(ctx, "COSMOSWORKS", M + 24, 98, 4.2, "left");

    var dotX = M + 24 + cwWidth + 16;
    ctx.fillStyle = theme.ink3;
    ctx.font = "400 20px " + FONT_SANS;
    ctx.fillText("·", dotX, 97);

    ctx.fillStyle = theme.ink2;
    ctx.font = "500 20px " + FONT_SANS;
    drawTrackedText(ctx, "宇宙E-BIKE", dotX + 18, 98, 1.6, "left");

    ctx.fillStyle = theme.ink3;
    ctx.font = "500 18px " + FONT_MONO;
    var rightStamp = cfg.buildCode + "  ·  " + cfg.dateStamp;
    var room = W - M - (dotX + 181);
    if (ctx.measureText(rightStamp).width + rightStamp.length <= room) {
      drawTrackedText(ctx, rightStamp, W - M, 98, 1.0, "right");
    } else {
      drawTrackedText(ctx, cfg.dateStamp, W - M, 98, 1.0, "right");
      ctx.textAlign = "left";
      ctx.font = "500 17px " + FONT_MONO;
      ctx.fillText(cfg.buildCode, M, 124, CW);
    }

    ctx.beginPath();
    ctx.moveTo(M, 136);
    ctx.lineTo(W - M, 136);
    ctx.strokeStyle = theme.hairline;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    /* 3. Hero Model Title + Build + Paint Chip (Y = 172 .. 346) */
    ctx.save();
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";

    ctx.fillStyle = theme.ink3;
    ctx.font = "500 22px " + FONT_SANS;
    drawTrackedText(ctx, "我的梦中情车  ·  " + cfg.kicker, M, 188, 1.5, "left");

    var titleFontSize = cfg.bikeName.length > 14 ? 64 : 74;
    ctx.fillStyle = theme.ink;
    ctx.font = "700 " + titleFontSize + "px " + FONT_SANS;
    drawTrackedText(ctx, cfg.bikeName, M, 266, -1.2, "left");

    var subY = 324;
    var buildLabel = cfg.buildName + (cfg.barTypeLabel && cfg.buildName.indexOf(cfg.barTypeLabel) === -1 ? " · " + cfg.barTypeLabel : "");
    ctx.fillStyle = theme.ink2;
    ctx.font = "500 26px " + FONT_SANS;
    ctx.fillText(buildLabel, M, subY);
    var buildLabelW = ctx.measureText(buildLabel).width;

    var sepX = M + buildLabelW + 24;
    ctx.beginPath();
    ctx.moveTo(sepX, subY - 21);
    ctx.lineTo(sepX, subY + 4);
    ctx.strokeStyle = theme.hairlineStrong;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    var chipX = sepX + 34;
    var chipY = subY - 9;
    drawPaintChip(ctx, chipX, chipY, 11, cfg.paintHex, theme);

    ctx.fillStyle = theme.ink;
    ctx.font = "500 26px " + FONT_SANS;
    var maxPaintW = (W - M) - (chipX + 24);
    var paintLine = wrapLines(ctx, cfg.paintName, maxPaintW, 1)[0];
    ctx.fillText(paintLine, chipX + 24, subY);
    ctx.restore();

    /* 4. Center Hero 3D Bike Showcase Frame (Y = 368 .. 1044, height = 676px) */
    var stageX = M;
    var stageY = 368;
    var stageW = CW;
    var stageH = 676;
    var stageR = 26;

    ctx.save();
    roundRectPath(ctx, stageX, stageY, stageW, stageH, stageR);
    ctx.clip();

    var img = bikeAsset && bikeAsset.image;
    var stats = (bikeAsset && bikeAsset.stats) || {
      isTransparentBackdrop: false,
      isLightBackdrop: true,
      isDarkBackdrop: false,
      cornerRgb: "rgb(255,255,255)"
    };
    var isLiveOpaque = !!(bikeAsset && bikeAsset.isLive3D && !stats.isTransparentBackdrop);
    var isLiveTransparent = !!(bikeAsset && bikeAsset.isLive3D && stats.isTransparentBackdrop);
    var useLightPlinth = theme.id === "light" || (theme.id === "dark" && !isLiveTransparent && stats.isLightBackdrop);

    /* Stage Backdrop Fill — matched cleanly so dark 3D frames NEVER have white edges */
    if (isLiveOpaque) {
      ctx.fillStyle = stats.cornerRgb || (useLightPlinth ? "#f4f4f6" : "#101218");
      ctx.fillRect(stageX, stageY, stageW, stageH);
    } else {
      var stageGrad = ctx.createLinearGradient(stageX, stageY, stageX, stageY + stageH);
      if (useLightPlinth) {
        stageGrad.addColorStop(0, "#ffffff");
        stageGrad.addColorStop(0.76, "#fcfcfa");
        stageGrad.addColorStop(1, "#f3f3ef");
      } else {
        stageGrad.addColorStop(0, "#1a1d24");
        stageGrad.addColorStop(0.55, "#11141a");
        stageGrad.addColorStop(1, "#090a0e");
      }
      ctx.fillStyle = stageGrad;
      ctx.fillRect(stageX, stageY, stageW, stageH);

      var spot = ctx.createRadialGradient(
        stageX + stageW * 0.5, stageY + stageH * 0.46, 40,
        stageX + stageW * 0.5, stageY + stageH * 0.48, stageW * 0.58
      );
      if (useLightPlinth) {
        spot.addColorStop(0, "rgba(255,255,255,0.95)");
        spot.addColorStop(0.7, "rgba(255,255,255,0.2)");
        spot.addColorStop(1, "rgba(225,224,218,0.22)");
      } else {
        spot.addColorStop(0, "rgba(255,255,255,0.12)");
        spot.addColorStop(0.55, "rgba(255,255,255,0.03)");
        spot.addColorStop(1, "rgba(0,0,0,0.40)");
      }
      ctx.fillStyle = spot;
      ctx.fillRect(stageX, stageY, stageW, stageH);

      var floorY = stageY + stageH - 84;
      ctx.beginPath();
      ctx.moveTo(stageX + 48, floorY);
      ctx.lineTo(stageX + stageW - 48, floorY);
      ctx.strokeStyle = useLightPlinth ? "rgba(13,14,17,0.05)" : "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    if (img) {
      var srcW = img.naturalWidth || img.width;
      var srcH = img.naturalHeight || img.height;
      var drawW, drawH, drawX, drawY;

      if (isLiveOpaque) {
        /* Full-bleed studio scene (White Studio / Wind Tunnel / Everest / Dahaidao):
           contain cleanly with matched backdrop fill so bike is NEVER cropped and zero edges show */
        var coverScale = Math.max(stageW / srcW, stageH / srcH);
        var containScale = Math.min(stageW / srcW, stageH / srcH);
        /* Gentle zoom up to 1.15x of contain if it cleanly fills edge-to-edge without clipping bike margins */
        var fitScale = coverScale <= containScale * 1.24 ? coverScale : containScale;
        drawW = srcW * fitScale;
        drawH = srcH * fitScale;
        drawX = stageX + (stageW - drawW) / 2;
        drawY = stageY + (stageH - drawH) / 2;
      } else {
        /* Transparent live 3D (Dark Studio) or static studio cutout */
        var padX = bikeAsset.isLive3D ? 10 : 34;
        var padTop = bikeAsset.isLive3D ? 14 : 34;
        var padBottom = bikeAsset.isLive3D ? 30 : 58;
        var availW = stageW - padX * 2;
        var availH = stageH - padTop - padBottom;
        var scale = Math.min(availW / srcW, availH / srcH);
        drawW = srcW * scale;
        drawH = srcH * scale;
        drawX = stageX + (stageW - drawW) / 2;
        drawY = stageY + padTop + (availH - drawH) / 2;

        /* Ground shadow for static fallback images only (live 3D already has real WebGL shadows) */
        if (!bikeAsset.isLive3D) {
          var shY = drawY + drawH - 10;
          var shadowGrad = ctx.createRadialGradient(
            stageX + stageW * 0.5, shY, 20,
            stageX + stageW * 0.5, shY, drawW * 0.44
          );
          shadowGrad.addColorStop(0, useLightPlinth ? "rgba(15, 18, 24, 0.14)" : "rgba(0, 0, 0, 0.65)");
          shadowGrad.addColorStop(0.6, useLightPlinth ? "rgba(15, 18, 24, 0.04)" : "rgba(0, 0, 0, 0.22)");
          shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

          ctx.save();
          ctx.translate(stageX + stageW * 0.5, shY);
          ctx.scale(1, 0.085);
          ctx.beginPath();
          ctx.arc(0, 0, drawW * 0.45, 0, Math.PI * 2);
          ctx.fillStyle = shadowGrad;
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.save();
      if (useLightPlinth && !bikeAsset.isLive3D && stats.isLightBackdrop) {
        ctx.globalCompositeOperation = "multiply";
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();

      /* Subtle perimeter vignette for live 3D captures */
      if (bikeAsset.isLive3D) {
        var vig = ctx.createRadialGradient(
          stageX + stageW * 0.5, stageY + stageH * 0.5, stageW * 0.36,
          stageX + stageW * 0.5, stageY + stageH * 0.5, stageW * 0.70
        );
        vig.addColorStop(0, "rgba(0,0,0,0)");
        vig.addColorStop(1, useLightPlinth ? "rgba(13,14,17,0.04)" : "rgba(7,8,11,0.44)");
        ctx.fillStyle = vig;
        ctx.fillRect(stageX, stageY, stageW, stageH);
      }
    }

    /* Micro gallery metadata inside bottom corners of hero stage */
    var capColor = useLightPlinth ? "rgba(13, 14, 17, 0.38)" : "rgba(255, 255, 255, 0.40)";
    ctx.fillStyle = capColor;
    ctx.font = "500 16px " + FONT_MONO;
    ctx.textBaseline = "alphabetic";
    drawTrackedText(ctx, bikeAsset && bikeAsset.isLive3D ? "3D REALTIME STUDIO" : "COSMOS STUDIO EDITION", stageX + 30, stageY + stageH - 26, 2.0, "left");
    drawTrackedText(ctx, cfg.sceneLabel, stageX + stageW - 30, stageY + stageH - 26, 1.4, "right");

    ctx.restore();

    /* Crisp Hairline Stage Border */
    ctx.save();
    roundRectPath(ctx, stageX + 0.75, stageY + 0.75, stageW - 1.5, stageH - 1.5, stageR);
    ctx.strokeStyle = theme.stageBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    /* 5. Structured 2×3 Spec Grid (Y = 1084 .. 1444, height = 360px -> 3 rows × 120px) */
    var gridX = M;
    var gridY = 1084;
    var gridW = CW;
    var rowH = 120;
    var colW = gridW / 2;
    var colPadR = 28;
    var col2OffsetX = 32;

    var specs = [
      {
        label: "版本",
        value: cfg.buildName + (cfg.barTypeLabel && cfg.buildName.indexOf(cfg.barTypeLabel) === -1 ? " · " + cfg.barTypeLabel : ""),
        sub: cfg.drivetrainText || (cfg.frameOnly ? "独立车架方案" : "")
      },
      {
        label: "涂装",
        value: cfg.paintName,
        sub: cfg.barColorLabel,
        chipHex: cfg.paintHex
      },
      {
        label: cfg.frameOnly ? "轮组外胎" : "轮组外胎预览",
        value: cfg.wheelText,
        sub: cfg.tireSubText
      },
      {
        label: "配件方案",
        value: cfg.accessoriesText,
        sub: cfg.accessoriesSubText
      },
      {
        label: cfg.frameOnly ? "方案类型" : "系列参考重量",
        value: cfg.weightText,
        sub: cfg.rangeText + (cfg.hasRangeNumber ? "*" : "")
      },
      {
        label: "所选尺码",
        value: cfg.sizeText,
        sub: cfg.sizeSubText
      }
    ];

    ctx.save();
    ctx.strokeStyle = theme.hairline;
    ctx.lineWidth = 1.5;
    for (var r = 0; r <= 3; r++) {
      var ly = gridY + r * rowH;
      ctx.beginPath();
      ctx.moveTo(gridX, ly);
      ctx.lineTo(gridX + gridW, ly);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(gridX + colW, gridY + 14);
    ctx.lineTo(gridX + colW, gridY + rowH * 3 - 14);
    ctx.stroke();

    for (var idx = 0; idx < specs.length; idx++) {
      var item = specs[idx];
      var rowIdx = Math.floor(idx / 2);
      var colIdx = idx % 2;
      var cellX = gridX + (colIdx === 0 ? 0 : colW + col2OffsetX);
      var cellY = gridY + rowIdx * rowH;
      var cellMaxW = colW - (colIdx === 0 ? colPadR : col2OffsetX);

      ctx.fillStyle = theme.ink3;
      ctx.font = "500 19px " + FONT_SANS;
      ctx.textBaseline = "alphabetic";
      ctx.textAlign = "left";
      drawTrackedText(ctx, item.label, cellX, cellY + 34, 1.5, "left");

      var valX = cellX;
      var valMaxW = cellMaxW;
      if (item.chipHex) {
        drawPaintChip(ctx, cellX + 9, cellY + 67, 8, item.chipHex, theme);
        valX = cellX + 26;
        valMaxW = cellMaxW - 26;
      }

      ctx.fillStyle = theme.ink;
      ctx.font = "600 25px " + FONT_SANS;
      var valLines = wrapLines(ctx, item.value, valMaxW, item.sub ? 1 : 2);
      for (var vl = 0; vl < valLines.length; vl++) {
        ctx.fillText(valLines[vl], valX, cellY + 74 + vl * 31);
      }

      if (item.sub) {
        ctx.fillStyle = item.label === "预估整重" ? theme.accent : theme.ink2;
        ctx.font = "500 19px " + FONT_SANS;
        var subLine = wrapLines(ctx, item.sub, cellMaxW, 1)[0];
        ctx.fillText(subLine, cellX, cellY + 104);
      }
    }
    ctx.restore();

    /* 6. Bottom Price & QR Conversion Block (Y = 1482 .. 1782, height = 300px) */
    var cardX = M;
    var cardY = 1482;
    var cardW = CW;
    var cardH = 300;
    var cardR = 26;

    ctx.save();
    roundRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.fillStyle = theme.cardBg;
    ctx.fill();
    ctx.strokeStyle = theme.cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    var pLeft = cardX + 44;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    ctx.fillStyle = theme.ink3;
    ctx.font = "500 20px " + FONT_SANS;
    drawTrackedText(ctx, "官方零售参考价", pLeft, cardY + 56, 1.8, "left");

    ctx.fillStyle = theme.ink;
    ctx.font = "700 78px " + FONT_SANS;
    drawTrackedText(ctx, cfg.priceFormatted, pLeft - 2, cardY + 142, -1.5, "left");

    ctx.fillStyle = theme.accent;
    ctx.font = "600 24px " + FONT_SANS;
    ctx.fillText(cfg.installmentText, pLeft, cardY + 188);

    ctx.beginPath();
    ctx.moveTo(pLeft, cardY + 218);
    ctx.lineTo(cardX + 584, cardY + 218);
    ctx.strokeStyle = theme.hairline;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = theme.ink2;
    ctx.font = "500 21px " + FONT_SANS;
    ctx.fillText("选择宇宙E-BIKE，一步到位。", pLeft, cardY + 258);

    var qrBoxSize = 186;
    var qrAreaCenterX = cardX + cardW - 148;
    var qrBoxX = Math.round(qrAreaCenterX - qrBoxSize / 2);
    var qrBoxY = cardY + 34;

    ctx.beginPath();
    ctx.moveTo(cardX + 626, cardY + 34);
    ctx.lineTo(cardX + 626, cardY + cardH - 34);
    ctx.strokeStyle = theme.hairline;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    roundRectPath(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 16);
    ctx.fillStyle = theme.qrFrameBg;
    ctx.fill();
    ctx.strokeStyle = theme.qrFrameBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    if (qrImg) {
      var qrPad = 14;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(qrImg, qrBoxX + qrPad, qrBoxY + qrPad, qrBoxSize - qrPad * 2, qrBoxSize - qrPad * 2);
      ctx.restore();
    } else {
      ctx.fillStyle = "#999999";
      ctx.font = "500 18px " + FONT_SANS;
      ctx.textAlign = "center";
      ctx.fillText("微信扫码咨询", qrAreaCenterX, qrBoxY + qrBoxSize / 2 + 6);
    }

    ctx.fillStyle = theme.ink2;
    ctx.font = "500 18px " + FONT_SANS;
    ctx.textAlign = "center";
    ctx.fillText("扫码发给产品经理", qrAreaCenterX, qrBoxY + qrBoxSize + 30);
    ctx.fillStyle = theme.ink3;
    ctx.font = "400 17px " + FONT_SANS;
    ctx.fillText("核对现货与尺码", qrAreaCenterX, qrBoxY + qrBoxSize + 54);
    ctx.restore();

    /* 7. Footer & Compliance Range Footnote (Y = 1812 .. 1882) */
    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = theme.ink3;
    ctx.font = "400 15.5px " + FONT_SANS;

    if (cfg.hasRangeNumber) {
      var footNote = "*参考续航，实际随体重、坡度、挡位及路况变化。测试基准：65kg车手、均速25km/h、1档助力、无起伏铺装路面。";
      var footLines = wrapLines(ctx, footNote, CW, 2);
      for (var f = 0; f < footLines.length; f++) {
        ctx.fillText(footLines[f], M, 1830 + f * 22);
      }
    } else {
      ctx.fillText("全系 Oi!（均衡版与 RS 竞技版）均预留无损升级电助力接口，改装件研发中。", M, 1830);
    }

    ctx.fillStyle = theme.ink3;
    ctx.font = "500 15.5px " + FONT_MONO;
    drawTrackedText(ctx, "COSMOSEBIKE.COM/CONFIGURATOR", M, 1874, 1.8, "left");
    ctx.font = "400 15.5px " + FONT_SANS;
    ctx.textAlign = "right";
    ctx.fillText("搭配仅作预览，改配差价与实物请在下单前确认", W - M, 1874);
    ctx.restore();

    return canvas;
  }

  /* =========================================================================
   * Self-Contained Preview Modal + Download + Copy Link
   * ========================================================================= */
  var MODAL_STYLE_ID = "cosmos-poster-style";
  var MODAL_ID = "cosmos-poster-modal";

  function injectModalStyles() {
    if (typeof document === "undefined" || document.getElementById(MODAL_STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = MODAL_STYLE_ID;
    style.textContent = [
      ".cp-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(10,11,14,0.72);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;font-family:" + FONT_SANS + ";animation:cpFade .18s ease;}",
      "@keyframes cpFade{from{opacity:0}to{opacity:1}}",
      ".cp-dialog{width:min(460px,100%);max-height:92vh;background:#14161b;color:#f5f5f3;border:1px solid rgba(255,255,255,0.12);border-radius:22px;box-shadow:0 28px 80px rgba(0,0,0,0.52);display:flex;flex-direction:column;overflow:hidden;}",
      ".cp-head{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid rgba(255,255,255,0.08);}",
      ".cp-head-left{display:flex;flex-direction:column;gap:2px;}",
      ".cp-title{font-size:15px;font-weight:600;letter-spacing:0.01em;margin:0;color:#f5f5f3;}",
      ".cp-sub{font-size:12px;color:#8e94a0;margin:0;}",
      ".cp-head-right{display:flex;align-items:center;gap:8px;}",
      ".cp-theme-btn{height:30px;padding:0 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.06);color:#e4e6eb;font-size:12px;font-weight:500;cursor:pointer;transition:background .15s ease;}",
      ".cp-theme-btn:hover{background:rgba(255,255,255,0.14);}",
      ".cp-close{width:32px;height:32px;border-radius:999px;border:0;background:rgba(255,255,255,0.08);color:#f5f5f3;font-size:20px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;}",
      ".cp-close:hover{background:rgba(255,255,255,0.16);}",
      ".cp-body{flex:1 1 auto;overflow:auto;padding:18px 20px 14px;display:flex;flex-direction:column;align-items:center;background:#0d0e12;}",
      ".cp-preview-wrap{width:100%;max-width:320px;aspect-ratio:9/16;border-radius:14px;overflow:hidden;box-shadow:0 16px 44px rgba(0,0,0,0.55);border:1px solid rgba(255,255,255,0.10);background:#0b0c0f;}",
      ".cp-preview-img{display:block;width:100%;height:100%;object-fit:contain;-webkit-touch-callout:default;}",
      ".cp-tip{margin:10px 0 0;font-size:12px;color:#8a909c;text-align:center;}",
      ".cp-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:14px 20px 18px;border-top:1px solid rgba(255,255,255,0.08);background:#14161b;}",
      ".cp-btn{height:44px;border-radius:12px;font-size:14px;font-weight:600;cursor:pointer;border:0;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:transform .12s ease,opacity .15s ease,background .15s ease;}",
      ".cp-btn:active{transform:scale(0.98);}",
      ".cp-btn--primary{background:#f5f5f3;color:#0d0e11;}",
      ".cp-btn--primary:hover{opacity:0.92;}",
      ".cp-btn--ghost{background:rgba(255,255,255,0.08);color:#f5f5f3;border:1px solid rgba(255,255,255,0.14);}",
      ".cp-btn--ghost:hover{background:rgba(255,255,255,0.14);}",
      ".cp-toast{position:fixed;left:50%;bottom:32px;transform:translateX(-50%);z-index:10001;background:rgba(17,18,22,0.95);color:#fff;padding:10px 18px;border-radius:999px;font-size:13px;font-weight:500;border:1px solid rgba(255,255,255,0.14);box-shadow:0 12px 32px rgba(0,0,0,0.35);pointer-events:none;font-family:" + FONT_SANS + ";}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function showToast(msg) {
    if (typeof document === "undefined") return;
    var old = document.querySelector(".cp-toast");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var t = document.createElement("div");
    t.className = "cp-toast";
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () {
      if (t.parentNode) t.parentNode.removeChild(t);
    }, 2400);
  }

  function copyString(text) {
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  function fallbackCopy(text) {
    if (typeof document === "undefined") return;
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  function triggerDownload(blob, dataUrl, filename) {
    var ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
    var isWeChat = /MicroMessenger/i.test(ua);
    if (isWeChat) {
      showToast("微信内请长按上方海报图片保存到相册");
      return;
    }
    try {
      var a = document.createElement("a");
      var href = blob ? URL.createObjectURL(blob) : dataUrl;
      a.href = href;
      a.download = filename || "COSMOS-poster.png";
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      if (blob) {
        setTimeout(function () { URL.revokeObjectURL(href); }, 5000);
      }
      showToast("已开始下载高清海报（1080×1920）");
    } catch (e) {
      showToast("可长按或右键海报图片保存到本地");
    }
  }

  function openPreviewModal(result, onSwitchTheme) {
    if (typeof document === "undefined") return;
    injectModalStyles();
    closePreviewModal();

    var current = result;
    var backdrop = document.createElement("div");
    backdrop.id = MODAL_ID;
    backdrop.className = "cp-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "我的梦中情车");

    var isDark = current.theme === "dark";
    backdrop.innerHTML = [
      '<div class="cp-dialog">',
      '  <div class="cp-head">',
      '    <div class="cp-head-left">',
      '      <h3 class="cp-title">我的梦中情车</h3>',
      '      <p class="cp-sub">1080×1920 高清竖版 · 适配微信与小红书分享</p>',
      '    </div>',
      '    <div class="cp-head-right">',
      '      <button type="button" class="cp-theme-btn" id="cp-toggle-theme">' + (isDark ? "切极简白棚" : "切暗黑展厅") + "</button>",
      '      <button type="button" class="cp-close" id="cp-close-btn" aria-label="关闭预览">×</button>',
      '    </div>',
      '  </div>',
      '  <div class="cp-body">',
      '    <div class="cp-preview-wrap">',
      '      <img class="cp-preview-img" id="cp-preview-img" alt="我的梦中情车 · 宇宙E-BIKE">',
      '    </div>',
      '    <p class="cp-tip">手机端可直接长按海报保存，或点击下方按钮下载原图</p>',
      '  </div>',
      '  <div class="cp-actions">',
      '    <button type="button" class="cp-btn cp-btn--primary" id="cp-download-btn">下载高清海报</button>',
      '    <button type="button" class="cp-btn cp-btn--ghost" id="cp-copy-link-btn">复制当前配置链接</button>',
      '  </div>',
      '</div>'
    ].join("");

    document.body.appendChild(backdrop);

    var imgEl = backdrop.querySelector("#cp-preview-img");
    var toggleBtn = backdrop.querySelector("#cp-toggle-theme");
    var closeBtn = backdrop.querySelector("#cp-close-btn");
    var dlBtn = backdrop.querySelector("#cp-download-btn");
    var copyBtn = backdrop.querySelector("#cp-copy-link-btn");

    imgEl.src = current.dataUrl;

    function onKeyDown(e) {
      if (e.key === "Escape") closePreviewModal();
    }
    backdrop._onKeyDown = onKeyDown;
    document.addEventListener("keydown", onKeyDown);

    closeBtn.addEventListener("click", closePreviewModal);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closePreviewModal();
    });

    dlBtn.addEventListener("click", function () {
      triggerDownload(current.blob, current.dataUrl, current.filename);
    });

    copyBtn.addEventListener("click", function () {
      copyString(current.shareUrl).then(function () {
        showToast("已复制当前配置链接");
      });
    });

    toggleBtn.addEventListener("click", function () {
      var nextTheme = current.theme === "dark" ? "light" : "dark";
      toggleBtn.disabled = true;
      onSwitchTheme(nextTheme).then(function (updated) {
        current = updated;
        imgEl.src = current.dataUrl;
        toggleBtn.textContent = current.theme === "dark" ? "切极简白棚" : "切暗黑展厅";
        toggleBtn.disabled = false;
      }).catch(function () {
        toggleBtn.disabled = false;
      });
    });
  }

  function closePreviewModal() {
    if (typeof document === "undefined") return;
    var el = document.getElementById(MODAL_ID);
    if (!el) return;
    if (el._onKeyDown) document.removeEventListener("keydown", el._onKeyDown);
    if (el.parentNode) el.parentNode.removeChild(el);
  }

  function exportCanvas(canvas) {
    var dataUrl = canvas.toDataURL("image/png");
    return new Promise(function (resolve) {
      if (typeof canvas.toBlob === "function") {
        canvas.toBlob(function (blob) {
          resolve({ blob: blob, dataUrl: dataUrl });
        }, "image/png");
      } else {
        resolve({ blob: null, dataUrl: dataUrl });
      }
    });
  }

  /* =========================================================================
   * Main Public API: window.CosmosPoster.generate(state, iframeEl, options)
   * ========================================================================= */
  function generate(state, iframeEl, options) {
    var opts = options || {};
    var cfg = resolveConfig(state, iframeEl, opts);

    var bikeAssetPromise = captureLiveWebGL(iframeEl).then(function (captured) {
      if (captured) return captured;
      return loadImage(cfg.fallbackImageUrl).then(function (img) {
        return { image: img, stats: analyzeImageFrame(img), isLive3D: false };
      }).catch(function () {
        return { image: null, stats: { isTransparentBackdrop: false, isLightBackdrop: true, isDarkBackdrop: false }, isLive3D: false };
      });
    });

    var qrPromise = loadImage(cfg.qrUrl).catch(function () { return null; });

    return Promise.all([bikeAssetPromise, qrPromise]).then(function (assets) {
      var bikeAsset = assets[0];
      var qrImg = assets[1];

      function buildForTheme(themeKey) {
        var themedCfg = Object.assign({}, cfg, { themeKey: themeKey });
        var canvas = renderPosterCanvas(themedCfg, bikeAsset, qrImg);
        return exportCanvas(canvas).then(function (out) {
          return {
            blob: out.blob,
            dataUrl: out.dataUrl,
            canvas: canvas,
            filename: themedCfg.filename,
            shareUrl: themedCfg.shareUrl,
            width: W,
            height: H,
            theme: themeKey,
            usedFallback: !bikeAsset.isLive3D,
            config: themedCfg
          };
        });
      }

      return buildForTheme(cfg.themeKey).then(function (result) {
        if (opts.showModal !== false && typeof document !== "undefined") {
          openPreviewModal(result, buildForTheme);
        }
        return result;
      });
    });
  }

  var CosmosPoster = {
    version: "1.1.0",
    WIDTH: W,
    HEIGHT: H,
    generate: generate,
    closeModal: closePreviewModal,
    resolveConfig: resolveConfig
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = CosmosPoster;
  }
  if (root) {
    root.CosmosPoster = CosmosPoster;
  }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
