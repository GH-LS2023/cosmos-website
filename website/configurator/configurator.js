(function () {
  "use strict";

  /* =========================================================================
   * 1. Product Catalog & Options (3 Published Bikes ONLY — Zero Unreleased SKUs)
   * ========================================================================= */
  var EXTENDER_PRICE = 1999;
  var COMPARE_STORAGE_KEY = "cosmos_cfg_compare_v1";

  var WHEELS = {
    "illusion-4550": { id: "illusion-4550", label: "illusion 4550", shortLabel: "illusion 4550", code: "4550", studioWheel: "1" },
    "illusion-c50": { id: "illusion-c50", label: "illusion C50", shortLabel: "illusion C50", code: "C50", studioWheel: "0" },
    "illusion-c40": { id: "illusion-c40", label: "illusion C40", shortLabel: "illusion C40", code: "C40", studioWheel: "2" },
    "illusion-g45": { id: "illusion-g45", label: "illusion G45", shortLabel: "illusion G45", code: "G45", studioWheel: "3" },
    "da-c50-new": { id: "da-c50-new", label: "Shimano DURA-ACE C50 新款 R9370", shortLabel: "DURA-ACE C50 R9370", code: "DAC50N", studioWheel: "4" },
    "da-c50-classic": { id: "da-c50-classic", label: "Shimano DURA-ACE C50 经典款 R9270", shortLabel: "DURA-ACE C50 R9270", code: "DAC50C", studioWheel: "5" },
    "alloy-700": { id: "alloy-700", label: "700C 铝合金轮组", shortLabel: "700C 铝轮", code: "AL700", studioWheel: "6" },
    "zipp-353": { id: "zipp-353", label: "ZIPP 353 NSW 碳纤维轮组", shortLabel: "ZIPP 353 NSW", code: "Z353", studioWheel: "7" },
    "da-c60": { id: "da-c60", label: "Shimano DURA-ACE C60 HR", shortLabel: "DURA-ACE C60", code: "DAC60", studioWheel: "8" }
  };

  var TIRES = {
    "michelin-power-cup": {
      id: "michelin-power-cup",
      label: "米其林 Power Cup",
      shortLabel: "28mm",
      code: "MPC",
      width: "28",
      tread: "0",
      allowTanWall: true
    },
    "road-28": {
      id: "road-28",
      label: "公路竞赛黑边胎（28mm 光头）",
      shortLabel: "28mm",
      code: "R28",
      width: "28",
      tread: "0",
      allowTanWall: false
    },
    "gravel-35": {
      id: "gravel-35",
      label: "全路况砾石黑边胎（35mm 点点胎）",
      shortLabel: "35mm",
      code: "G35",
      width: "35",
      tread: "1",
      allowTanWall: false
    },
    "touring-40": {
      id: "touring-40",
      label: "长途探索黑边胎（40mm 齿胎）",
      shortLabel: "40mm",
      code: "T40",
      width: "40",
      tread: "2",
      allowTanWall: false
    }
  };

  var BAR_COLORS = {
    black: { id: "black", label: "黑色", hex: "#151618" },
    silver: { id: "silver", label: "银色", hex: "#c8cdd4" }
  };

  var BESPOKE_MODES = {
    solid: "纯色",
    fade: "双色渐变",
    split: "前后撞色"
  };

  var BESPOKE_ACCENTS = [
    { hex: "#151618", name: "曜石黑" },
    { hex: "#F2F3F5", name: "珍珠白" },
    { hex: "#C5CCD4", name: "液态银" },
    { hex: "#C89B54", name: "香槟金" },
    { hex: "#224E7A", name: "远洋蓝" },
    { hex: "#1E5B4C", name: "墨玉绿" },
    { hex: "#7D848E", name: "钛灰" },
    { hex: "#9E2A2B", name: "暗红" }
  ];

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

  var PAINT_FINISHES = {
    "夜空": "黑色白标 · 手工烤漆",
    "月光": "珍珠白 · 手工烤漆",
    "冰川": "碎冰银蓝标 · 手工烤漆",
    "海洋": "浅蓝白标 · 手工烤漆",
    "恒星": "黑金配色 · 手工烤漆",
    "镜面银": "镜面银蓝标 · 金属漆",
    "分裂": "激流碎冰 · 限定工艺",
    "收束": "激流碎冰 · 限定工艺",
    "银流": "激流银黑 · 限定工艺",
    "金银": "左金右银 · 双色手工",
    "冲刷": "激流银纹 · 限定工艺",
    "藏蓝": "深蓝车架 · 白前叉",
    "甲壳虫": "深红转绿 · 限定变色龙"
  };

  /* Curated automotive clearcoat CSS material swatches (fallback when studio getPaintSpecs58 is unavailable) */
  var PAINT_SWATCH_CRAFT = {
    "夜空": "radial-gradient(circle at 34% 28%, #3c4048 0%, #17181c 48%, #0a0b0d 100%)",
    "月光": "radial-gradient(circle at 35% 28%, #ffffff 0%, #f6f6f2 55%, #e2e3e6 100%)",
    "冰川": "linear-gradient(135deg, #f3f7fc 0%, #c6d0de 46%, #2f5fb0 52%, #1a3876 68%, #dbe2ee 74%)",
    "海洋": "radial-gradient(circle at 34% 26%, #cde9ff 0%, #7cb4dc 50%, #4b7da3 100%)",
    "恒星": "linear-gradient(135deg, #2b2d33 0%, #111215 47%, #eab15c 50%, #c58833 58%, #15161a 62%)",
    "镜面银": "linear-gradient(135deg, #9fa4ab 0%, #f7fbff 32%, #aeb4bd 54%, #5c6169 72%, #d5dbe4 100%)",
    "分裂": "linear-gradient(135deg, #1b1d20 0%, #2a2c30 34%, #dfe2e6 37%, #eef0f3 48%, #1c1e21 51%, #cdd1d6 56%, #9da2a9 100%)",
    "收束": "linear-gradient(140deg, #181a1e 0%, #181a1e 31%, #b2b6bc 34%, #1a1c20 39%, #dce0e5 44%, #a8adb4 100%)",
    "银流": "linear-gradient(135deg, #16181c 0%, #474a50 26%, #d9dce0 46%, #f5f6f8 56%, #2e3035 78%, #0d0e11 100%)",
    "金银": "linear-gradient(135deg, #7f6030 0%, #f1d18d 45%, #232222 49%, #f7f8fa 54%, #9aa0a8 100%)",
    "冲刷": "linear-gradient(135deg, #151619 0%, #151619 26%, #e7e8ea 30%, #18191c 38%, #eceeef 55%, #1d1f23 68%)",
    "藏蓝": "linear-gradient(135deg, #2d557a 0%, #0d2c49 52%, #f1f5fa 54%, #cfd6df 100%)",
    "甲壳虫": "radial-gradient(circle at 30% 26%, #7d1935 0%, #5c192b 38%, #7b6637 64%, #316440 88%, #1c3a27 100%)"
  };

  var DARK_SCENES = { "0": true, "4": true };
  var OUTDOOR_SCENES = { "7": true, "9": true };

  var FALLBACK_HERO_IMAGES = {
    vapor: "/assets/c26/img/bike-vapor-1.webp",
    nomad: "/assets/c26/img/bike-nomad-1.webp",
    oi: "/assets/c26/img/bike-oi-1.webp"
  };

  var BIKES = {
    vapor: {
      id: "vapor",
      code: "VSL",
      studioIndex: "1",
      studioBtn: "classic",
      studioNativeBar: "drop",
      name: "VAPOR Super Light",
      kicker: "碳纤维电助力公路车",
      tagline: "轻到像身体的延伸，把重量留给山风。",
      coreSpecs: "T800+T1000 碳纤维车架 · 八方 M820 PRO 中置电机（600W / 85N·m）· 417Wh 电池 · 100分钟充至80% · 40mm胎容",
      supportsExtender: true,
      supportsForkCargo: false,
      bagIds: ["0", "1", "2", "3"],
      defaultBuildId: "vapor-elite",
      rangeDual: "双电200km",
      geoNote: "身高适配以淘宝现行商品页为准；骑行姿势偏好可联系产品经理确认。",
      sizes: [
        { key: "S", label: "S", range: "157–170cm", min: 157, max: 170, ideal: 164, tt: "525mm", reach: "379mm", stack: "548mm" },
        { key: "M", label: "M", range: "168–180cm", min: 168, max: 180, ideal: 174, tt: "540mm", reach: "391mm", stack: "554mm" },
        { key: "L", label: "L", range: "175–185cm", min: 175, max: 185, ideal: 180, tt: "559mm", reach: "405mm", stack: "575mm" },
        { key: "XL", label: "XL", range: "178–188cm", min: 178, max: 188, ideal: 184, tt: "577mm", reach: "418mm", stack: "589mm" }
      ],
      builds: [
        {
          id: "vapor-flat-mech",
          kit: "cues",
          shortCode: "FM",
          barType: "flat",
          name: "平把机械",
          shortName: "平把机械",
          price: 23999,
          spec: "Shimano CUES 11速 · illusion 4550 碳轮",
          weight: "9.9–12.8kg",
          badgeWeight: "9.9–12.8kg",
          rangeSingle: "单电130km",
          rangeNum: "130km",
          rangeKm: 130,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1091916067361",
          defaults: { wheelId: "illusion-4550", tireId: "road-28", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 碳纤维", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["变速传动", "Shimano CUES 11速机械", false],
            ["轮组系统", "illusion 4550 碳纤维波浪轮", false]
          ]
        },
        {
          id: "vapor-flat-elec",
          kit: "apex",
          shortCode: "FE",
          barType: "flat",
          name: "平把电变",
          shortName: "平把电变",
          price: 26999,
          spec: "SRAM APEX 12速无线电变 · illusion 4550 碳轮",
          weight: "9.9–12.8kg",
          badgeWeight: "9.9–12.8kg",
          rangeSingle: "单电130km",
          rangeNum: "130km",
          rangeKm: 130,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1091916067361",
          defaults: { wheelId: "illusion-4550", tireId: "road-28", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 碳纤维", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["变速传动", "SRAM APEX 12速无线电变", false],
            ["轮组系统", "illusion 4550 碳纤维波浪轮", false]
          ]
        },
        {
          id: "vapor-elite",
          kit: "r7150",
          shortCode: "ELT",
          barType: "drop",
          name: "Elite (105 Di2)",
          shortName: "Elite",
          badge: "主推",
          price: 29999,
          spec: "Shimano 105 Di2 12速 · illusion 4550 碳轮",
          weight: "9.9–12.8kg",
          badgeWeight: "9.9–12.8kg",
          rangeSingle: "单电135km",
          rangeNum: "135km",
          rangeKm: 135,
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "illusion-4550", tireId: "road-28", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 碳纤维", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["变速传动", "Shimano 105 Di2 12速电变", false],
            ["轮组系统", "illusion 4550 碳纤维波浪轮", false]
          ]
        },
        {
          id: "vapor-pro",
          kit: "rival",
          wheelOptions: "illusion C40/C50/G45",
          shortCode: "PRO",
          barType: "drop",
          name: "Pro (RIVAL 13速)",
          shortName: "Pro",
          price: 34999,
          spec: "SRAM RIVAL XPLR 13速 · illusion C40/C50/G45 碳轮",
          weight: "9.9–12.8kg",
          badgeWeight: "9.9–12.8kg",
          rangeSingle: "单电135km",
          rangeNum: "135km",
          rangeKm: 135,
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "illusion-c50", tireId: "road-28", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 碳纤维", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["变速传动", "SRAM RIVAL XPLR AXS 13速", false],
            ["轮组系统", "illusion C40/C50/G45 碳轮", false]
          ]
        },
        {
          id: "vapor-max",
          kit: "r8150",
          wheelOptions: "DURA-ACE C50/C60",
          shortCode: "MAX",
          barType: "drop",
          name: "Max (ULTEGRA Di2)",
          shortName: "Max",
          price: 36999,
          spec: "ULTEGRA Di2 12速 · DURA-ACE C50/C60 碳轮",
          weight: "9.9–12.8kg",
          badgeWeight: "9.9–12.8kg",
          rangeSingle: "单电135km",
          rangeNum: "135km",
          rangeKm: 135,
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "da-c50-new", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 碳纤维", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["变速传动", "Shimano ULTEGRA Di2 12速", false],
            ["轮组系统", "Shimano DURA-ACE C50/C60 碳轮", false]
          ]
        },
        {
          id: "vapor-master",
          kit: "r9250",
          wheelOptions: "DURA-ACE C50/C60",
          shortCode: "MST",
          barType: "drop",
          name: "Master (DURA-ACE Di2)",
          shortName: "Master",
          price: 45999,
          spec: "DURA-ACE Di2 12速 · DURA-ACE C50/C60 碳轮",
          weight: "9.9–12.8kg",
          badgeWeight: "9.9–12.8kg",
          rangeSingle: "单电135km",
          rangeNum: "135km",
          rangeKm: 135,
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "da-c50-new", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 碳纤维", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["变速传动", "Shimano DURA-ACE Di2 12速", false],
            ["轮组系统", "Shimano DURA-ACE C50/C60 碳轮", false]
          ]
        },
        {
          id: "vapor-frameset",
          shortCode: "FRM",
          barType: "frame",
          name: "电助力车架组",
          shortName: "车架组",
          price: 21999,
          spec: "T800+T1000 碳架前叉 · 含原厂三电体系",
          weight: "车架三电组",
          badgeWeight: "车架组",
          rangeSingle: "单电135km",
          rangeNum: "135km",
          rangeKm: 135,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1050885530781",
          defaults: { wheelId: "illusion-4550", tireId: "road-28", wall: "0", drive: "0", frameOnly: true },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 碳纤维", false],
            ["原厂三电系统", "八方 M820 PRO · 417Wh 电池", false],
            ["变速与轮组", "按自选装车方案配置", true]
          ]
        }
      ]
    },

    nomad: {
      id: "nomad",
      code: "NMD",
      studioIndex: "2",
      studioBtn: "nomad",
      studioNativeBar: "flat",
      name: "NOMAD",
      kicker: "航空铝合金电助力瓜车",
      tagline: "柏油变砂石，砂石变群山。路有多远，走多远。",
      coreSpecs: "航空铝合金车架 · 八方 M820 PRO 中置电机（600W / 85N·m）· 417Wh 电池 · 硬叉17孔位 · 100分钟充至80%",
      supportsExtender: true,
      supportsForkCargo: true,
      bagIds: ["0", "1", "2", "3", "4", "5"],
      defaultBuildId: "nomad-pro-carbon",
      rangeDual: "双电200km",
      geoNote: "下表为硬叉版几何数据，选配40mm气压避震前叉车头高度不同，身高适配以淘宝商品页为准。",
      sizes: [
        { key: "S", label: "S", range: "160–170cm", min: 160, max: 170, ideal: 165, tt: "530mm", reach: "382mm", stack: "553mm" },
        { key: "M", label: "M", range: "168–176cm", min: 168, max: 176, ideal: 172, tt: "544mm", reach: "391mm", stack: "569mm" },
        { key: "L", label: "L", range: "176–182cm", min: 176, max: 182, ideal: 179, tt: "563mm", reach: "404mm", stack: "588mm" },
        { key: "XL", label: "XL", range: "182–188cm", min: 182, max: 188, ideal: 185, tt: "581mm", reach: "416mm", stack: "611mm" }
      ],
      builds: [
        {
          id: "nomad-flat-alloy",
          kit: "cues",
          shortCode: "FA",
          barType: "flat",
          name: "平把铝轮",
          shortName: "平把铝轮",
          price: 14999,
          spec: "Shimano CUES 11速 · 铝轮 · 硬叉17孔位",
          weight: "13.8kg起",
          badgeWeight: "13.8kg起",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          rangeKm: 125,
          taobaoUrl: "https://item.taobao.com/item.htm?id=922762728113",
          defaults: { wheelId: "alloy-700", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "航空铝合金硬叉（17孔位）", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["变速传动", "Shimano CUES 11速", false],
            ["轮组系统", "铝合金瓜车轮组", false]
          ]
        },
        {
          id: "nomad-flat-carbon",
          kit: "cues",
          shortCode: "FC",
          barType: "flat",
          name: "平把碳轮",
          shortName: "平把碳轮",
          price: 16999,
          spec: "Shimano CUES 11速 · illusion 4550 碳轮",
          weight: "13.8kg起",
          badgeWeight: "13.8kg起",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          rangeKm: 125,
          taobaoUrl: "https://item.taobao.com/item.htm?id=922762728113",
          defaults: { wheelId: "illusion-4550", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "航空铝合金硬叉（17孔位）", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["变速传动", "Shimano CUES 11速", false],
            ["轮组系统", "illusion 4550 碳纤维波浪轮", false]
          ]
        },
        {
          id: "nomad-flat-susp",
          kit: "cues",
          shortCode: "FS",
          barType: "flat",
          suspFork: true,
          name: "平把避震",
          shortName: "平把避震",
          price: 16999,
          spec: "CUES 11速 · 40mm气压避震前叉 · 11孔位 · illusion 4550",
          weight: "13.8kg起",
          badgeWeight: "13.8kg起",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          rangeKm: 125,
          taobaoUrl: "https://item.taobao.com/item.htm?id=922762728113",
          defaults: { wheelId: "illusion-4550", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "航空铝合金 · 40mm气压避震叉", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["变速传动", "Shimano CUES 11速", false],
            ["轮组系统", "illusion 4550 碳纤维波浪轮", false]
          ]
        },
        {
          id: "nomad-pro-alloy",
          kit: "cues",
          shortCode: "PA",
          barType: "flat",
          name: "Pro 铝轮",
          shortName: "Pro 铝轮",
          price: 16999,
          spec: "CUES 11速 · Selle Italia 坐垫 · 四连杆避震座管 · 铝轮",
          weight: "13.8kg起",
          badgeWeight: "13.8kg起",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          rangeKm: 125,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1102255882389",
          defaults: { wheelId: "alloy-700", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "航空铝合金硬叉（17孔位）", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["Pro 舒适升级", "CUES 11速 · Selle Italia 坐垫 · 避震座管", false],
            ["轮组系统", "铝合金瓜车轮组", false]
          ]
        },
        {
          id: "nomad-pro-carbon",
          kit: "cues",
          shortCode: "PC",
          barType: "flat",
          name: "Pro 碳纤维瓜轮",
          shortName: "Pro 碳轮",
          badge: "主推",
          price: 18999,
          spec: "CUES 11速 · Selle Italia 坐垫 · 避震座管 · illusion G45 碳轮",
          weight: "13.8kg起",
          badgeWeight: "13.8kg起",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          rangeKm: 125,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1102255882389",
          defaults: { wheelId: "illusion-g45", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "航空铝合金硬叉（17孔位）", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["Pro 舒适升级", "CUES 11速 · Selle Italia 坐垫 · 避震座管", false],
            ["轮组系统", "illusion G45 碳纤维瓜轮", false]
          ]
        },
        {
          id: "nomad-drop-elec",
          kit: "r7150",
          shortCode: "DE",
          barType: "drop",
          name: "弯把电变",
          shortName: "弯把电变",
          price: 23000,
          spec: "105 Di2 12速分体弯把 · illusion 4550 碳轮",
          weight: "13.8kg起",
          badgeWeight: "13.8kg起",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          rangeKm: 125,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1092488497898",
          defaults: { wheelId: "illusion-4550", tireId: "gravel-35", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "航空铝合金硬叉（17孔位）", false],
            ["电助力三电系统", "八方 M820 PRO · 417Wh", false],
            ["变速传动", "Shimano 105 Di2 分体弯把", false],
            ["轮组系统", "illusion 4550 碳纤维波浪轮", false]
          ]
        }
      ]
    },

    oi: {
      id: "oi",
      code: "OI",
      studioIndex: "3",
      studioBtn: "oi",
      studioNativeBar: "drop",
      name: "Oi!",
      kicker: "纯人力碳纤维公路瓜车",
      tagline: "一台公路车，三种骑法，场景之间随心所欲。",
      coreSpecs: "东丽 T800+T1000 碳纤维车架 · 整车约7kg · 最大40mm胎容 · UDH尾勾 · 全系预留无损升级电助力接口",
      supportsExtender: false,
      supportsForkCargo: true,
      bagIds: ["0", "1", "2", "3", "4", "5"],
      defaultBuildId: "oi-pro",
      rangeDual: "纯人力 · 可扩电助力",
      geoNote: "尺码并列标注 S(49)/M(52)/L(54)/XL(56)，身高适配以淘宝现行商品页为准。",
      sizes: [
        { key: "S", label: "S (49)", range: "159–170cm", min: 159, max: 170, ideal: 165, tt: "517.8mm", reach: "375mm", stack: "515mm" },
        { key: "M", label: "M (52)", range: "168–176cm", min: 168, max: 176, ideal: 172, tt: "535.4mm", reach: "382mm", stack: "535mm" },
        { key: "L", label: "L (54)", range: "176–182cm", min: 176, max: 182, ideal: 179, tt: "549.1mm", reach: "390mm", stack: "555mm" },
        { key: "XL", label: "XL (56)", range: "182–190cm", min: 182, max: 190, ideal: 186, tt: "569.8mm", reach: "398mm", stack: "580mm" }
      ],
      builds: [
        {
          id: "oi-elite",
          kit: "cues",
          shortCode: "ELT",
          barType: "flat",
          name: "Elite 平把",
          shortName: "Elite 平把",
          price: 9999,
          spec: "均衡版15孔位碳架 · Shimano CUES 11速机械",
          weight: "约7kg",
          badgeWeight: "约7kg",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          rangeKm: 0,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "illusion-4550", tireId: "gravel-35", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 均衡版（15孔）", false],
            ["变速传动", "Shimano CUES 11速机械", false],
            ["轮组系统", "illusion 4550 碳纤维波浪轮", false],
            ["电助力拓展接口", "预留无损加电（纯人力无电池）", false]
          ]
        },
        {
          id: "oi-pro",
          kit: "r7150",
          wheelOptions: "illusion C40/C50",
          shortCode: "PRO",
          barType: "drop",
          name: "Pro 弯把 (105 Di2)",
          shortName: "Pro 弯把",
          badge: "主推",
          price: 14999,
          spec: "105 Di2 12速电变 · 均衡版 / RS 车架可选",
          weight: "约7kg",
          badgeWeight: "约7kg",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          rangeKm: 0,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "illusion-c40", tireId: "road-28", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 碳纤维", false],
            ["变速传动", "Shimano 105 Di2 12速电变", false],
            ["轮组系统", "illusion C40/C50 气动碳轮", false],
            ["电助力拓展接口", "预留无损加电（纯人力无电池）", false]
          ]
        },
        {
          id: "oi-max",
          kit: "r8150",
          shortCode: "MAX",
          barType: "drop",
          name: "Max (ULTEGRA Di2)",
          shortName: "Max",
          price: 29999,
          spec: "ULTEGRA Di2 12速 · DURA-ACE C50（R9370）碳轮",
          weight: "约7kg",
          badgeWeight: "约7kg",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          rangeKm: 0,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "da-c50-new", tireId: "road-28", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 碳纤维", false],
            ["变速传动", "Shimano ULTEGRA Di2 12速", false],
            ["轮组系统", "Shimano DURA-ACE C50（R9370）碳轮", false],
            ["电助力拓展接口", "预留无损加电（纯人力无电池）", false]
          ]
        },
        {
          id: "oi-limited",
          kit: "rival",
          shortCode: "LTD",
          barType: "drop",
          name: "Limited 限定",
          shortName: "Limited",
          price: 32999,
          spec: "RS 竞技版碳架 · RIVAL XPLR 13速 · ZIPP 353 NSW",
          weight: "约7kg",
          badgeWeight: "约7kg",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          rangeKm: 0,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "zipp-353", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 RS 竞技版", false],
            ["变速传动", "SRAM RIVAL XPLR AXS 13速", false],
            ["轮组系统", "ZIPP 353 NSW 碳轮", false],
            ["电助力拓展接口", "全系 RS 版同享无损加电接口", false]
          ]
        },
        {
          id: "oi-master",
          kit: "r9250",
          shortCode: "MST",
          barType: "drop",
          name: "Master (DURA-ACE Di2)",
          shortName: "Master",
          price: 36999,
          spec: "RS 竞技版碳架 · DURA-ACE Di2 · C50 碳轮",
          weight: "约7kg",
          badgeWeight: "约7kg",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          rangeKm: 0,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "da-c50-new", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 RS 竞技版", false],
            ["变速传动", "Shimano DURA-ACE Di2 12速", false],
            ["轮组系统", "Shimano DURA-ACE C50（R9370）碳轮", false],
            ["电助力拓展接口", "全系 RS 版同享无损加电接口", false]
          ]
        },
        {
          id: "oi-frame-bal",
          shortCode: "FRB",
          barType: "frame",
          name: "均衡版车架组",
          shortName: "均衡车架组",
          price: 6999,
          spec: "T800+T1000 碳架前叉 · 15孔位 · 可扩电助力",
          weight: "车架组",
          badgeWeight: "车架组",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          rangeKm: 0,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1050885530781",
          defaults: { wheelId: "illusion-c40", tireId: "road-28", wall: "0", drive: "0", frameOnly: true },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 均衡版（15孔）", false],
            ["变速与轮组", "按自选装车方案配置", true]
          ]
        },
        {
          id: "oi-frame-rs",
          shortCode: "FRS",
          barType: "frame",
          name: "竞技版 RS 车架组",
          shortName: "RS 车架组",
          price: 7999,
          spec: "轻量化竞速取向（无挂包孔位）· 可扩电助力",
          weight: "RS 车架组",
          badgeWeight: "RS 车架组",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          rangeKm: 0,
          taobaoUrl: "https://item.taobao.com/item.htm?id=1050885530781",
          defaults: { wheelId: "illusion-c40", tireId: "road-28", wall: "0", drive: "0", frameOnly: true },
          weightBreakdown: [
            ["车架与前叉", "东丽 T800+T1000 RS 竞技版", false],
            ["变速与轮组", "按自选装车方案配置", true]
          ]
        }
      ]
    }
  };

  var LABELS = {
    barType: { flat: "平把", drop: "弯把", frame: "车架组" },
    drive: { "0": "碳纤维曲柄", "1": "铝合金曲柄" },
    wall: { "0": "黑边胎", "1": "黄边胎" },
    wallCode: { "0": "B", "1": "T" },
    scene: { "1": "白棚", "0": "暗棚", "4": "风洞", "7": "珠峰", "9": "大海道" },
    view: { default: "整车", front: "前斜", cockpit: "车头", drivetrain: "传动", wheels: "轮组", downtube: "电池", orbit: "自由" }
  };

  var SCENE_ORDER = ["1", "0", "4", "7", "9"];
  var VIEW_ORDER = ["default", "front", "cockpit", "drivetrain"];

  /* =========================================================================
   * 2. State & Full Deep-Link Hydration (P0-5)
   * ========================================================================= */
  function readUrlParams() {
    try {
      return new URLSearchParams(window.location.search);
    } catch (e) {
      return null;
    }
  }

  function normalizeHex(str) {
    if (!str) return null;
    var clean = String(str).trim().replace(/^#/, "");
    return /^[0-9a-fA-F]{6}$/.test(clean) ? "#" + clean.toUpperCase() : null;
  }

  var urlParams = readUrlParams();
  var qBike = urlParams && urlParams.get("bike");
  var initialBikeId = qBike && BIKES[qBike] ? qBike : "vapor";
  var initialBike = BIKES[initialBikeId];
  var qBuild = urlParams && urlParams.get("build");
  var initialBuild =
    (qBuild && initialBike.builds.find(function (b) { return b.id === qBuild; })) ||
    initialBike.builds.find(function (b) { return b.id === initialBike.defaultBuildId; }) ||
    initialBike.builds[0];

  var qExt = urlParams && urlParams.get("ext") === "1" && initialBike.supportsExtender && !initialBuild.defaults.frameOnly;
  var qSize = urlParams && urlParams.get("size");
  var initialSizeObj = qSize && initialBike.sizes.find(function (s) { return s.key === qSize; });

  var qPaint = urlParams && urlParams.get("paint");
  if (qPaint === "错位") qPaint = "分裂";
  if (qPaint === "变色龙") qPaint = "甲壳虫";
  var qHex = normalizeHex(urlParams && urlParams.get("hex"));
  var qFork = normalizeHex(urlParams && urlParams.get("fork"));
  var qBmodeRaw = urlParams && urlParams.get("bmode");
  var qBmode = (qBmodeRaw === "solid" || qBmodeRaw === "fade" || qBmodeRaw === "split") ? qBmodeRaw : null;
  var qAhex = normalizeHex(urlParams && urlParams.get("ahex"));
  var qBtexRaw = urlParams && urlParams.get("btex");
  var qBtex = qBtexRaw === "3" ? 3 : (qBtexRaw === "0" ? 0 : null);
  var qBar = urlParams && (urlParams.get("bar") || urlParams.get("barColor"));
  var qWheel = urlParams && urlParams.get("wheel");
  var qTire = urlParams && urlParams.get("tire");
  var qWall = urlParams && urlParams.get("wall");
  var qDrive = urlParams && urlParams.get("drive");
  var qBags = urlParams && urlParams.get("bags") === "1";
  var qScene = urlParams && urlParams.get("scene");

  var initialWheelId = (qWheel && WHEELS[qWheel]) ? qWheel : initialBuild.defaults.wheelId;
  var initialTireId = (qTire && TIRES[qTire]) ? qTire : initialBuild.defaults.tireId;
  var initialTireObj = TIRES[initialTireId];
  var initialWall = (qWall === "0" || qWall === "1")
    ? (initialTireObj && initialTireObj.allowTanWall ? qWall : "0")
    : initialBuild.defaults.wall;
  var initialDrive = (qDrive === "0" || qDrive === "1") ? qDrive : initialBuild.defaults.drive;
  var initialBarColor = (qBar && BAR_COLORS[qBar]) ? qBar : "black";
  var initialScene = (qScene && LABELS.scene[qScene]) ? qScene : "1";

  var pendingUrlHydration = {
    paint: qPaint || null,
    hex: qHex || null,
    fork: qFork || null,
    bmode: qBmode || null,
    ahex: qAhex || null,
    btex: qBtex,
    wheelId: (qWheel && WHEELS[qWheel]) ? qWheel : null,
    tireId: (qTire && TIRES[qTire]) ? qTire : null,
    wall: (qWall === "0" || qWall === "1") ? initialWall : null,
    drive: (qDrive === "0" || qDrive === "1") ? qDrive : null,
    bags: !!qBags,
    scene: (qScene && LABELS.scene[qScene]) ? qScene : null
  };

  var state = {
    bikeId: initialBikeId,
    buildId: initialBuild.id,
    barFilter: "all",
    paintIndex: -1,
    paintName: "官方涂装",
    paintFinish: "官方烤漆",
    paintBg: "#151618",
    paintHex: null,
    customPaintOpen: !!(qPaint === "custom" || qHex),
    customPaintHex: qHex || null,
    customForkHex: qFork || qHex || null,
    bespokeMode: qBmode || "solid",
    bespokeAccentHex: qAhex || "#151618",
    bespokeTexture: qBtex === 3 ? 3 : 0,
    barColor: initialBarColor,
    wheelId: initialWheelId,
    tireId: initialTireId,
    wall: initialWall,
    drive: initialDrive,
    pedals: false,
    bottles: { "0": false, "1": false, "2": !!qExt },
    fullBags: !!qBags,
    scene: initialScene,
    view: "default",
    exploded: false,
    weighing: false,
    turntable: false,
    kinetic: false,
    softboxAngle: 0,
    height: initialSizeObj ? initialSizeObj.ideal : 174,
    sizeKey: initialSizeObj ? initialSizeObj.key : "M",
    manualOrbit: false,
    lastCameraZone: "reset",
    mobTrayMode: null,
    sheetExpanded: false
  };

  /* =========================================================================
   * 3. Same-Origin 3D Studio Engine Bridge (Progressive RC3 11-API + v57 Fallback)
   * ========================================================================= */
  var EMBED_CSS = [
    "/* Injected by 宇宙E-BIKE 3D Configurator v6 */",
    "html, body, #studio40 { background: #f4f4f6 !important; overflow: hidden !important; }",
    "#studio40[data-studio=\"0\"], #studio40[data-lab] { background: #0d0e11 !important; }",
    "#studio40 header, #studio40 #models, #studio40 #detail, #studio40 #editor, #studio40 footer,",
    "#studio40 #info, #studio40 #choose28, #studio40 #lab28, #studio40 #rtDock34, #studio40 #faces,",
    "#studio40 #forkTool, #studio40 #aperture25, #studio40 #mixer37, #studio40 #hint39, #studio40 #sources45,",
    "#studio40 #preview, #studio40 #traceStatus28,",
    "#studio40 #finishBar58, #studio40 #mobileTop58, #studio40 #mobile58, #studio40 #shelf58,",
    "#studio40 #views58, #studio40 #presets58, #studio40 #lang58, #studio40 #langDesk58,",
    "#studio40 #film58, #studio40 #hand58, #studio40 #veil58, #studio40 #keysModal58, #studio40 #moreMenu58,",
    "#studio40 #softbox58, #studio40 #bespoke58, #studio40 #kinetic58, #studio40 #nomadForkBlock58,",
    "#studio40 #story60, #studio40 #cmp60 {",
    "  display: none !important; visibility: hidden !important; pointer-events: none !important; opacity: 0 !important;",
    "}",
    "#studio40 #framing21, #studio40 canvas, #studio40 #viewport21 {",
    "  transform: none !important; mask-image: none !important; -webkit-mask-image: none !important; inset: 0 !important;",
    "}",
    "#studio40.noGL #negative24 #fallback, #studio40.noGL #negative24 #optical25, #studio40.noGL #negative24 #sheet26 {",
    "  left: 50% !important; top: 50% !important; transform: translate(-50%, -50%) !important; mask-image: none !important;",
    "}",
    "#studio40 #status:not(:empty) {",
    "  background: radial-gradient(circle at 50% 48%, #ffffff 0%, #f4f4f6 70%, #eaecf0 100%) !important;",
    "  color: #111113 !important; font-size: 13px !important; letter-spacing: 0.04em !important;",
    "}",
    "#studio40 #status small { color: #6e6e73 !important; }",
    "#studio40 #status .retry40 { color: #111113 !important; background: #ffffff !important; border-color: #00000024 !important; }",
    "#studio40 #progress45, #studio40 #switchNotice {",
    "  display: none !important;",
    "}"
  ].join("\n");

  var TURNTABLE_PTR_ID = 9991;

  function StudioBridge(iframeEl, hooks) {
    this.iframe = iframeEl;
    $("studio-frame").dataset.saddle77 = /^vapor-(max|master)$/.test(state.buildId) ? "l3" : "base";
    this.hooks = hooks || {};
    this.ready = false;
    this.queue = [];
    this.pollTimer = 0;
    this.observers = [];
    this.initializedWhiteStudio = false;
    this.boundCanvas = null;
    this.turntableRaf = 0;
    this.turntableActive = false;
    this.turntableX = 0;
    this.turntableY = 0;
    this.turntableLastTime = 0;
    this.kineticActive = false;
    this.lastQualityTier = null;
    this._bindIframe();
  }

  StudioBridge.prototype.hasApi = function (name) {
    var win = this._win();
    return !!(win && typeof win[name] === "function");
  };

  StudioBridge.prototype.syncQuality = function (force) {
    var win = this._win();
    if (!win || typeof win.setQuality58 !== "function") return;
    var tier = window.innerWidth <= 959 ? "mobile" : "auto";
    if (!force && this.lastQualityTier === tier) return;
    this.lastQualityTier = tier;
    try {
      win.setQuality58(tier);
    } catch (e) {}
  };

  StudioBridge.prototype.setNomadFork = function (option) {
    var mode = option === "susp" ? "susp" : "rigid";
    this.enqueue(function (doc, win) {
      if (win && typeof win.setNomadFork58 === "function") {
        try { win.setNomadFork58(mode); } catch (e) {}
      }
    });
  };

  StudioBridge.prototype.pulseFork = function () {
    var win = this._win();
    if (win && typeof win.pulseFork58 === "function") {
      try { return !!win.pulseFork58(); } catch (e) { return false; }
    }
    return false;
  };

  StudioBridge.prototype.setKinetic = function (enable) {
    var self = this;
    this.enqueue(function (doc, win) {
      if (win && typeof win.setKinetic58 === "function") {
        try {
          var res = win.setKinetic58(!!enable);
          self.kineticActive = !!(res && res.on);
        } catch (e) {}
      }
    });
  };

  StudioBridge.prototype.setSoftboxAngle = function (deg) {
    var win = this._win();
    if (win && typeof win.setSoftboxAngle58 === "function") {
      try {
        return win.setSoftboxAngle58(deg);
      } catch (e) {}
    }
    return null;
  };

  StudioBridge.prototype._doc = function () {
    try { return this.iframe && this.iframe.contentDocument; } catch (e) { return null; }
  };

  StudioBridge.prototype._win = function () {
    try { return this.iframe && this.iframe.contentWindow; } catch (e) { return null; }
  };

  StudioBridge.prototype._bindIframe = function () {
    var self = this;

    function onLoad() {
      self._injectEmbedCSS();
      self._startReadyPoll();
    }

    this.iframe.addEventListener("load", onLoad);
    this.iframe.addEventListener("load", function () {
      var win=self._win();
      if (win) win.addEventListener("studio-ready-27", function () {
        var doc = self._doc();
        if (self.ready) return;
        // The first studio opening moves the camera. Keep its original timing.
        if (!win.k1Intro || win.k1Intro.active !== false) {
          self._startReadyPoll();
          return;
        }
        Promise.resolve().then(function () {
          if (doc && !self.ready && self._doc() === doc) self._startReadyPoll(true);
        });
      }, { once: true });
    });
    coverStage();
    $("retry-preview").addEventListener("click", function () {
      var win=self._win();
      if(win && typeof win.retryModel30==="function"){
        coverStage();
        win.retryModel30();
        self._startReadyPoll();
        return;
      }
      window.location.replace(buildShareUrl());
    });

    var targetSrc = "/products/vapor/studio/?bike=" + encodeURIComponent(state.bikeId) + "&lang=zh";
    if (this.iframe.getAttribute("src") !== targetSrc) {
      this.iframe.setAttribute("src", targetSrc);
    } else {
      var doc = this._doc();
      if (doc && doc.readyState === "complete" && doc.getElementById("studio40")) {
        onLoad();
      }
    }
  };

  StudioBridge.prototype._injectEmbedCSS = function () {
    var doc = this._doc();
    if (!doc || !doc.head) return;
    if (doc.getElementById("cfg-embed-css")) return;
    var style = doc.createElement("style");
    style.id = "cfg-embed-css";
    style.textContent = EMBED_CSS;
    doc.head.appendChild(style);
  };

  StudioBridge.prototype._bindCanvasInteraction = function () {
    var self = this;
    var doc = this._doc();
    if (!doc) return;
    var canvas = doc.querySelector("canvas");
    if (!canvas || canvas === this.boundCanvas) return;
    this.boundCanvas = canvas;

    /* Guard setPointerCapture/releasePointerCapture only for our synthetic 360° turntable ID */
    if (!canvas.__cfgCapturePatched) {
      canvas.__cfgCapturePatched = true;
      var origSet = canvas.setPointerCapture ? canvas.setPointerCapture.bind(canvas) : null;
      var origRel = canvas.releasePointerCapture ? canvas.releasePointerCapture.bind(canvas) : null;
      if (origSet) {
        canvas.setPointerCapture = function (id) {
          if (id === TURNTABLE_PTR_ID) return;
          return origSet(id);
        };
      }
      if (origRel) {
        canvas.releasePointerCapture = function (id) {
          if (id === TURNTABLE_PTR_ID) return;
          return origRel(id);
        };
      }
    }

    canvas.addEventListener("pointerdown", function (e) {
      if (e && e.isTrusted) {
        if (self.turntableActive) self.setTurntable(false, true);
        if (self.hooks.onUserOrbitStart) self.hooks.onUserOrbitStart();
      }
    }, { passive: true, capture: true });

    canvas.addEventListener("wheel", function (e) {
      if (e && e.isTrusted && self.turntableActive) {
        self.setTurntable(false, true);
      }
    }, { passive: true, capture: true });
  };

  StudioBridge.prototype._startReadyPoll = function (checkNow) {
    var self = this;
    clearInterval(this.pollTimer);
    var attempts = 0;

    function checkReady() {
      attempts++;
      self._injectEmbedCSS();
      var doc = self._doc();
      var win = self._win();
      if (!doc || !win) return;

      var status=doc.getElementById("status");
      var progress=status && status.dataset.modelLoad;
      if (progress && progress!==self.lastProgress) {
        self.lastProgress=progress;
        $("cover-message").textContent=progress;
        clearTimeout(coverTimeout);
        coverTimeout=setTimeout(showUnavailable,45000);
        attempts=0;
      }
      var paintCount = doc.querySelectorAll("#paints button").length;
      var noGL = doc.body && doc.body.classList.contains("noGL");
      if (noGL || doc.querySelector("#status .retry40")) {
        clearInterval(self.pollTimer);
        showUnavailable();
        if (win.retryModel30) {
          $("cover-message").textContent="模型下载中断，请继续载入";
          $("retry-preview").textContent="继续载入";
        } else if(noGL && doc.body.dataset.basic39!=="1"){
          $("cover-message").textContent="当前浏览器未启用 WebGL 2，可用静态图选配";
          $("retry-preview").hidden=true;
        }
        return;
      }
      if (win.ready && paintCount > 0 && doc.querySelector("canvas")) {
        clearInterval(self.pollTimer);
        self.ready = true;
        self._attachObservers();
        self._bindCanvasInteraction();
        self.syncQuality(true);

        if (!self.initializedWhiteStudio) {
          self.initializedWhiteStudio = true;
          var initScene = state.scene || "1";
          if ((initScene === "0" || initScene === "1") && typeof win.setStudioPreset58 === "function") {
            try {
              win.setStudioPreset58(initScene === "0" ? "dark" : "white");
            } catch (e) {
              self._clickSelector('[data-set="' + initScene + '"]');
            }
          } else {
            self._clickSelector('[data-set="' + initScene + '"]');
          }
          self._clickSelector('[data-transfer="0"]');
          self._forceRecenter();
        }

        if (self.hooks.onReady) self.hooks.onReady();
        self._flushQueue();
      } else if (attempts > 400) {
        clearInterval(self.pollTimer);
        showUnavailable();
      }
    }

    this.pollTimer = setInterval(checkReady, 150);
    if (checkNow) checkReady();
  };

  StudioBridge.prototype._attachObservers = function () {
    var self = this;
    this.observers.forEach(function (ob) { try { ob.disconnect(); } catch (e) {} });
    this.observers = [];

    var doc = this._doc();
    if (!doc || !doc.body) return;

    var explodeBtn = doc.getElementById("explode");
    if (explodeBtn) {
      var expObs = new MutationObserver(function () {
        var pressed = explodeBtn.getAttribute("aria-pressed") === "true";
        var text = explodeBtn.textContent.trim();
        if (self.hooks.onExplodeChange) self.hooks.onExplodeChange(pressed, text);
      });
      expObs.observe(explodeBtn, { attributes: true, characterData: true, subtree: true, attributeFilter: ["aria-pressed"] });
      this.observers.push(expObs);
    }

    var progressEl = doc.getElementById("progress45");
    var switchEl = doc.getElementById("switchNotice");
    function checkLoading() {
      var msg = "";
      if (switchEl && !switchEl.hidden && switchEl.textContent.trim()) {
        msg = switchEl.textContent.trim();
      } else if (progressEl && !progressEl.hidden) {
        var sp = progressEl.querySelector("span");
        msg = (sp && sp.textContent.trim()) || "正在载入场景…";
      }
      if (self.hooks.onLoadingChange) self.hooks.onLoadingChange(msg);
    }

    [progressEl, switchEl].forEach(function (el) {
      if (!el) return;
      var obs = new MutationObserver(checkLoading);
      obs.observe(el, { attributes: true, childList: true, subtree: true, characterData: true });
      self.observers.push(obs);
    });
  };

  StudioBridge.prototype._forceRecenter = function () {
    var win = this._win();
    if (!win) return;
    try { win.dispatchEvent(new Event("resize")); } catch (e) {}
  };

  StudioBridge.prototype.enqueue = function (fn) {
    if (this.ready) {
      try { fn(this._doc(), this._win()); } catch (e) {}
    } else {
      this.queue.push(fn);
    }
  };

  StudioBridge.prototype._flushQueue = function () {
    var items = this.queue.slice();
    this.queue.length = 0;
    var doc = this._doc();
    var win = this._win();
    for (var i = 0; i < items.length; i++) {
      try { items[i](doc, win); } catch (e) {}
    }
  };

  StudioBridge.prototype._clickSelector = function (selector) {
    var doc = this._doc();
    if (!doc) return false;
    var el = doc.querySelector(selector);
    if (!el || el.disabled) return false;
    el.click();
    return true;
  };

  StudioBridge.prototype.captureSnapshot = function () {
    var win = this._win();
    if (win && typeof win.captureStudio58 === "function") {
      try {
        var dataUrl = win.captureStudio58();
        if (dataUrl && dataUrl.length > 1500) return dataUrl;
      } catch (e) {}
    }
    return null;
  };

  StudioBridge.prototype.setTurntable = function (enable, silentCancel) {
    var self = this;
    var win = this._win();
    var doc = this._doc();

    if (win && typeof win.setTurntable58 === "function") {
      try {
        win.setTurntable58(!!enable);
        this.turntableActive = !!enable;
        if (!enable && silentCancel && this.hooks.onTurntableStop) this.hooks.onTurntableStop();
        return;
      } catch (e) {}
    }

    if (!enable) {
      if (this.turntableRaf) {
        cancelAnimationFrame(this.turntableRaf);
        this.turntableRaf = 0;
      }
      if (this.turntableActive && doc && win) {
        var cEnd = doc.querySelector("canvas");
        if (cEnd) {
          try {
            cEnd.dispatchEvent(new win.PointerEvent("pointerup", {
              bubbles: true,
              pointerId: TURNTABLE_PTR_ID,
              pointerType: "mouse",
              button: 0,
              buttons: 0,
              clientX: this.turntableX,
              clientY: this.turntableY
            }));
          } catch (e) {}
        }
      }
      this.turntableActive = false;
      if (silentCancel && this.hooks.onTurntableStop) this.hooks.onTurntableStop();
      return;
    }

    if (!doc || !win) return;
    this._bindCanvasInteraction();
    var canvas = doc.querySelector("canvas");
    if (!canvas) return;

    var rect = canvas.getBoundingClientRect();
    this.turntableX = Math.round(rect.left + rect.width * 0.5);
    this.turntableY = Math.round(rect.top + rect.height * 0.52);
    this.turntableActive = true;
    this.turntableLastTime = performance.now();

    try {
      canvas.dispatchEvent(new win.PointerEvent("pointerdown", {
        bubbles: true,
        pointerId: TURNTABLE_PTR_ID,
        pointerType: "mouse",
        button: 0,
        buttons: 1,
        clientX: this.turntableX,
        clientY: this.turntableY
      }));
    } catch (e) {
      this.turntableActive = false;
      return;
    }

    function step(now) {
      if (!self.turntableActive) return;
      var dt = Math.min(48, Math.max(8, now - self.turntableLastTime));
      self.turntableLastTime = now;
      /* Slow showroom orbit (~44px/sec horizontal drag) */
      self.turntableX += (dt / 1000) * 46;
      try {
        canvas.dispatchEvent(new win.PointerEvent("pointermove", {
          bubbles: true,
          pointerId: TURNTABLE_PTR_ID,
          pointerType: "mouse",
          button: 0,
          buttons: 1,
          clientX: self.turntableX,
          clientY: self.turntableY
        }));
      } catch (e) {
        self.setTurntable(false, true);
        return;
      }
      self.turntableRaf = requestAnimationFrame(step);
    }

    this.turntableRaf = requestAnimationFrame(step);
  };

  function buildPbrSwatchCss(spec) {
    if (!spec || !spec.hex) return null;
    var hex = spec.hex;
    var accent = spec.accentHex || hex;
    if (spec.flip) {
      return "radial-gradient(circle at 30% 26%, " + hex + " 0%, " + accent + " 82%, #111316 100%)";
    }
    if (typeof spec.metal === "number" && spec.metal >= 0.72) {
      return "linear-gradient(135deg, " + hex + " 0%, #f5f7fa 34%, " + hex + " 62%, " + accent + " 100%)";
    }
    return "radial-gradient(circle at 34% 28%, #ffffff38 0%, " + hex + " 46%, " + hex + " 100%)";
  }

  StudioBridge.prototype.getPaintPresets = function () {
    var doc = this._doc();
    var win = this._win();
    if (!doc) return [];
    var rc3ByName = {};
    var rc3ByIndex = {};
    if (win && typeof win.getPaintSpecs58 === "function") {
      try {
        var specs = win.getPaintSpecs58();
        if (Array.isArray(specs)) {
          specs.forEach(function (item) {
            if (!item) return;
            if (item.nameZh) rc3ByName[item.nameZh] = item;
            if (item.name) rc3ByName[item.name] = item;
            if (typeof item.index === "number") rc3ByIndex[item.index] = item;
          });
        } else if (specs && typeof specs === "object") {
          rc3ByName = specs;
        }
      } catch (e) {}
    }
    var buttons = doc.querySelectorAll("#paints button");
    var presets = [];
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      if (btn.id === "own" || btn.id === "luck" || btn.hidden) continue;
      var dot = btn.querySelector("i");
      var label = btn.textContent.trim();
      var spec = rc3ByName[label] || rc3ByIndex[i] || null;
      var bg =
        PAINT_SWATCH_CRAFT[label] ||
        (spec && (spec.swatch || spec.background || buildPbrSwatchCss(spec))) ||
        (dot ? dot.style.background || dot.style.backgroundImage || "#cccccc" : "#cccccc");
      var rawTitle = btn.getAttribute("title") || "";
      var finish =
        PAINT_FINISHES[label] ||
        (spec && (spec.tagZh || spec.finish || spec.subtitle)) ||
        (rawTitle && rawTitle !== label ? rawTitle : "官方烤漆");
      presets.push({
        index: i,
        name: label,
        finish: finish,
        background: bg,
        hex: (spec && spec.hex) || null,
        accentHex: (spec && spec.accentHex) || null,
        metal: spec && typeof spec.metal === "number" ? spec.metal : null,
        rough: spec && typeof spec.rough === "number" ? spec.rough : null,
        clearcoat: spec && typeof spec.clearcoat === "number" ? spec.clearcoat : null,
        flip: !!(spec && spec.flip),
        active: btn.getAttribute("aria-pressed") === "true"
      });
    }
    return presets;
  };

  StudioBridge.prototype.selectPaintPreset = function (domIndex) {
    this.enqueue(function (doc) {
      if (!doc) return;
      var buttons = doc.querySelectorAll("#paints button");
      var btn = buttons[domIndex];
      if (btn && !btn.hidden) btn.click();
    });
  };

  StudioBridge.prototype.applyCustomPaint = function (frameHex, forkHex, bespokeOpts) {
    this.enqueue(function (doc, win) {
      if (win && typeof win.setBespoke58 === "function") {
        var opts = bespokeOpts || {};
        var mode = (opts.mode === "fade" || opts.mode === "split") ? opts.mode : "solid";
        try {
          win.setBespoke58({
            mode: mode,
            primaryHex: frameHex,
            accentHex: opts.accentHex || frameHex,
            finish: opts.finish || "gloss",
            decalHex: opts.decalHex,
            split: typeof opts.split === "number" ? opts.split : 50,
            texture: typeof opts.texture === "number" ? opts.texture : 0
          });
          if (mode === "solid" && forkHex && forkHex !== frameHex && doc) {
            var fk = doc.getElementById("fork-body-hex");
            if (fk) {
              fk.value = forkHex;
              fk.dispatchEvent(new Event("change", { bubbles: true }));
            }
          }
          return;
        } catch (e) {}
      }

      if (!doc) return;
      var ownBtn = doc.getElementById("own");
      var frameInput = doc.getElementById("frame-body-hex");
      var forkInput = doc.getElementById("fork-body-hex");
      var doneBtn = doc.getElementById("done");

      if (ownBtn && ownBtn.getAttribute("aria-pressed") !== "true") {
        ownBtn.click();
      }
      if (frameInput && frameHex) {
        frameInput.value = frameHex;
        frameInput.dispatchEvent(new Event("change", { bubbles: true }));
      }
      if (forkInput && forkHex) {
        forkInput.value = forkHex;
        forkInput.dispatchEvent(new Event("change", { bubbles: true }));
      }
      if (doneBtn) {
        var editor = doc.getElementById("editor");
        if (editor && !editor.hidden) doneBtn.click();
      }
    });
  };

  StudioBridge.prototype.setHandlebarColor = function (hex) {
    this.enqueue(function (doc) {
      if (!doc) return;
      var barEl = doc.getElementById("barColor29");
      if (barEl && hex) {
        barEl.value = hex;
        barEl.dispatchEvent(new Event("input", { bubbles: true }));
      }
    });
  };

  StudioBridge.prototype.supportsBarSwitch = function () {
    var win = this._win();
    var doc = this._doc();
    return !!(win && typeof win.setBar58 === "function") || !!(doc && doc.querySelector('[data-bar="flat"]'));
  };

  StudioBridge.prototype.setBarType = function (barType) {
    if (barType !== "drop" && barType !== "flat") return;
    this.enqueue(function (doc, win) {
      if (win && typeof win.setBar58 === "function") {
        win.setBar58(barType);
        return;
      }
      if (doc) {
        var btn = doc.querySelector('[data-bar="' + barType + '"]');
        if (btn && btn.getAttribute("aria-pressed") !== "true") btn.click();
      }
    });
  };

  StudioBridge.prototype.focusZone = function (key) {
    this.enqueue(function (doc, win) {
      if (win && typeof win.focusPart58 === "function") {
        win.focusPart58(key);
        return;
      }
      if (win && typeof win.focusZone58 === "function") {
        win.focusZone58(key);
        return;
      }
      if (!doc) return;
      var map = {
        reset: "reset",
        frame: "front",
        cockpit: "barShot",
        wheels: "rimShot",
        drivetrain: "power",
        downtube: "bottleShot"
      };
      var id = map[key] || "reset";
      var btn = doc.getElementById(id);
      if (btn && !btn.hidden) btn.click();
    });
  };

  StudioBridge.prototype.switchBike = function (bikeId, onSettled) {
    var self = this;
    var bike = BIKES[bikeId];
    if (!bike) return;
    this.setTurntable(false, true);
    var turn = this.bikeTurn = (this.bikeTurn || 0) + 1;
    this.enqueue(async function (doc, win) {
      if (!doc || state.bikeId !== bikeId || turn !== self.bikeTurn) return;
      // Fetch first. A late response must not replace a newer user selection.
      if (win && win.ensureBike58) {
        try { await win.ensureBike58(Number(bike.studioIndex)); }
        catch (err) {
          if (turn === self.bikeTurn) showUnavailable();
          return;
        }
        if (turn !== self.bikeTurn || state.bikeId !== bikeId) return;
      }
      var targetBtn = doc.getElementById(bike.studioBtn);
      if (!targetBtn) return;

      if (doc.body && doc.body.dataset.bike === bike.studioIndex) {
        if (onSettled) onSettled();
        return;
      }

      var settled = false;
      var done = function () {
        if (settled) return;
        settled = true;
        clearInterval(waitTimer);
        self._bindCanvasInteraction();
        self._forceRecenter();
        if (onSettled) onSettled();
      };

      targetBtn.click();
      var ticks = 0;
      var waitTimer = setInterval(function () {
        ticks++;
        var notice = doc.getElementById("switchNotice");
        var busy = notice && !notice.hidden && notice.textContent.trim() !== "";
        if (turn !== self.bikeTurn || state.bikeId !== bikeId) { clearInterval(waitTimer); return; }
        if (doc.body && doc.body.dataset.bike === bike.studioIndex && !busy) {
          done();
        } else if (ticks > 350) {
          clearInterval(waitTimer);
          showUnavailable();
        }
      }, 120);
    });
  };

  StudioBridge.prototype.setFrameOnly = function (isFrameOnly) {
    this.enqueue(function (doc, win) {
      if (!doc) return;
      // Clear an inherited extender before switching to a bare frame. A bottle click can exit raw mode.
      if (isFrameOnly) {
        var ext77 = doc.querySelector('[data-bottle="2"][aria-pressed="true"]');
        if (ext77 && !ext77.hidden && !ext77.disabled) ext77.click();
      }
      // frameGuard76: a frameset must not inherit a previously selected flat cockpit.
      if (isFrameOnly && win && typeof win.setBar58 === "function" && doc.body.dataset.bar==="flat") win.setBar58("drop");
      var el = doc.getElementById(isFrameOnly ? "raw" : "bike");
      if (el && el.getAttribute("aria-pressed") !== "true") el.click();
    });
  };

  StudioBridge.prototype.setComponent = function (attr, val) {
    this.enqueue(function (doc) {
      if (!doc) return;
      var el = doc.querySelector("[" + attr + '="' + val + '"]');
      if (el && el.getAttribute("aria-pressed") !== "true") el.click();
    });
  };

  StudioBridge.prototype.setToggleAttr = function (attr, val, desired) {
    this.enqueue(function (doc) {
      if (!doc) return;
      if (attr === "data-bottle" && val === "2" && currentBuild().defaults.frameOnly) return;
      var el = doc.querySelector("[" + attr + '="' + val + '"]');
      if (!el || el.hidden) return;
      var current = el.getAttribute("aria-pressed") === "true";
      if (current !== desired) el.click();
    });
  };

  StudioBridge.prototype.setPedals = function (desired) {
    this.enqueue(function (doc) {
      if (!doc) return;
      var el = doc.getElementById("pedals");
      if (!el) return;
      var current = el.getAttribute("aria-pressed") === "true";
      if (current !== desired) el.click();
    });
  };

  StudioBridge.prototype.setFullBags = function (enable, bagIds) {
    this.enqueue(function (doc) {
      if (!doc) return;
      if (enable) {
        for (var i = 0; i < bagIds.length; i++) {
          var btn = doc.querySelector('#cargo [data-bag="' + bagIds[i] + '"]');
          if (btn && !btn.hidden && !btn.disabled && btn.getAttribute("aria-pressed") !== "true") {
            btn.click();
          }
        }
      } else {
        var clearBtn = doc.getElementById("noBags");
        if (clearBtn && !clearBtn.disabled) {
          clearBtn.click();
        } else {
          var pressed = doc.querySelectorAll('#cargo [data-bag][aria-pressed="true"]');
          for (var j = 0; j < pressed.length; j++) pressed[j].click();
        }
      }
    });
  };

  StudioBridge.prototype.setScene = function (sceneId) {
    var self = this;
    this.enqueue(function (doc, win) {
      if ((sceneId === "0" || sceneId === "1") && win && typeof win.setStudioPreset58 === "function") {
        try {
          var preset = sceneId === "0" ? "dark" : "white";
          var res = win.setStudioPreset58(preset);
          if (res && res.ok) {
            self._forceRecenter();
            return;
          }
        } catch (e) {}
      }
      if (!doc) return;
      var btn = doc.querySelector('[data-set="' + sceneId + '"]');
      if (btn) btn.click();
      self._forceRecenter();
    });
  };

  StudioBridge.prototype.setWeighMode = function (enable, fallbackScene) {
    var self = this;
    this.setTurntable(false, true);
    this.enqueue(function (doc) {
      if (!doc) return;
      if (enable) {
        var exp = doc.getElementById("explode");
        if (exp && exp.getAttribute("aria-pressed") === "true") exp.click();
        var scaleBtn = doc.querySelector('[data-set="3"]');
        if (scaleBtn) scaleBtn.click();
        setTimeout(function () {
          try {
            if (!state.weighing || currentBuild().defaults.frameOnly) return;
            var weightSwitch = doc.getElementById("weight37");
            if (weightSwitch && weightSwitch.getAttribute("aria-checked") !== "true") {
              weightSwitch.click();
            }
            self._forceRecenter();
          } catch (e) {}
        }, 160);
      } else {
        var targetScene = doc.querySelector('[data-set="' + (fallbackScene || "1") + '"]');
        if (targetScene) targetScene.click();
        self._forceRecenter();
      }
    });
  };

  StudioBridge.prototype.toggleExplode = function () {
    this.setTurntable(false, true);
    this.enqueue(function (doc) {
      if (!doc) return;
      var btn = doc.getElementById("explode");
      if (btn) btn.click();
    });
  };

  StudioBridge.prototype.setCameraView = function (viewId) {
    this.setTurntable(false, true);
    this.enqueue(function (doc) {
      if (!doc) return;
      var map = {
        default: "reset",
        front: "front",
        back: "back",
        drivetrain: "derailleur",
        cockpit: "barShot"
      };
      var id = map[viewId] || "reset";
      var btn = doc.getElementById(id);
      if (btn && !btn.hidden) btn.click();
    });
  };

  StudioBridge.prototype.readBottleStates = function () {
    var doc = this._doc();
    if (!doc) return null;
    var out = {};
    ["0", "1", "2"].forEach(function (k) {
      var el = doc.querySelector('[data-bottle="' + k + '"]');
      out[k] = !!(el && el.getAttribute("aria-pressed") === "true");
    });
    return out;
  };

  /* =========================================================================
   * 4. Helpers, Animated Price Roll & Whisper-Quiet Telemetry Delta Chips
   * ========================================================================= */
  var $ = function (id) { return document.getElementById(id); };

  function currentBike() { return BIKES[state.bikeId]; }

  function currentBuild() {
    var bike = currentBike();
    return bike.builds.find(function (b) { return b.id === state.buildId; }) || bike.builds[0];
  }

  function currentSize() {
    var bike = currentBike();
    return bike.sizes.find(function (s) { return s.key === state.sizeKey; }) || bike.sizes[1] || bike.sizes[0];
  }

  function currentWheel() { return WHEELS[state.wheelId] || WHEELS["illusion-4550"]; }
  function currentTire() { return TIRES[state.tireId] || TIRES["michelin-power-cup"]; }

  function isSuspForkBuild(bike, build) {
    return !!(bike && bike.id === "nomad" && build && (build.suspFork || build.id === "nomad-flat-susp" || build.id === "nomad-pro-susp"));
  }

  function contrastDecalHex(primaryHex) {
    var clean = String(primaryHex || "").replace("#", "");
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#F2F3F5";
    var r = parseInt(clean.slice(0, 2), 16) / 255;
    var g = parseInt(clean.slice(2, 4), 16) / 255;
    var b = parseInt(clean.slice(4, 6), 16) / 255;
    var luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return luma > 0.56 ? "#151618" : "#F2F3F5";
  }

  function bespokeAccentName(hex) {
    var norm = normalizeHex(hex);
    for (var i = 0; i < BESPOKE_ACCENTS.length; i++) {
      if (BESPOKE_ACCENTS[i].hex === norm) return BESPOKE_ACCENTS[i].name;
    }
    return "定制副色";
  }

  function isDarkStage() {
    return !state.weighing && !!DARK_SCENES[state.scene];
  }

  function currentTotalPrice() {
    var bike = currentBike();
    var build = currentBuild();
    var extenderFee = bike.supportsExtender && state.bottles["2"] ? EXTENDER_PRICE : 0;
    return build.price + extenderFee;
  }

  function formatPrice(num) {
    return "¥" + Math.round(Number(num)).toLocaleString("zh-CN");
  }

  function formatInstallmentShort() {
    return "分期以结算页为准";
  }

  function formatInstallmentFull() {
    return "实际价格和分期以淘宝结算页为准";
  }

  function formatSizeLabel(sz) {
    if (!sz) return "";
    return sz.label.indexOf("(") !== -1 ? sz.label : (sz.label + " 码");
  }

  function recommendedSizeForHeight(bike, cm) {
    var best = bike.sizes[0];
    var bestDist = Infinity;
    for (var i = 0; i < bike.sizes.length; i++) {
      var s = bike.sizes[i];
      if (cm >= s.min && cm <= s.max) {
        var d = Math.abs(cm - s.ideal);
        if (d < bestDist) {
          bestDist = d;
          best = s;
        }
      }
    }
    if (bestDist < Infinity) return best;
    return cm < bike.sizes[0].min ? bike.sizes[0] : bike.sizes[bike.sizes.length - 1];
  }

  var displayedPrice = currentTotalPrice();
  var priceAnimRaf = 0;

  function animateSummaryPrice(target) {
    var el = $("summary-price");
    if (!el) return;
    if (priceAnimRaf) cancelAnimationFrame(priceAnimRaf);

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || displayedPrice === target) {
      displayedPrice = target;
      el.textContent = formatPrice(target);
      return;
    }

    var startVal = displayedPrice;
    var diff = target - startVal;
    var startTime = performance.now();
    var duration = 240;

    function tick(now) {
      var t = Math.min(1, (now - startTime) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      var current = Math.round(startVal + diff * eased);
      el.textContent = formatPrice(current);
      if (t < 1) {
        priceAnimRaf = requestAnimationFrame(tick);
      } else {
        displayedPrice = target;
        el.textContent = formatPrice(target);
        priceAnimRaf = 0;
      }
    }

    priceAnimRaf = requestAnimationFrame(tick);
  }

  var deltaTimer = 0;
  function showDeltaChip(text, isNeutral) {
    var el = $("stage-delta-chip");
    if (!el || !text) return;
    clearTimeout(deltaTimer);
    el.hidden = true;
    el.textContent = text;
    el.classList.toggle("is-neutral", !!isNeutral);
    void el.offsetWidth; // restart CSS keyframe cleanly
    el.hidden = false;
    deltaTimer = setTimeout(function () {
      el.hidden = true;
    }, 1880);
  }

  var toastTimer = 0;
  function showToast(msg) {
    var el = $("cfg-toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2400);
  }

  function stillPaintRow(name) {
    var rows={"vapor": [[0, "夜空"], [1, "冰川"], [2, "海洋"], [3, "月光"], [4, "恒星"], [5, "镜面银"], [6, "银流"], [7, "金银"], [8, "冲刷"], [9, "分裂"], [10, "收束"], [11, "藏蓝"], [12, "甲壳虫"]], "nomad": [[11, "冰川"], [12, "夜空"]], "oi": [[9, "夜空"], [10, "冰川"], [11, "月光"], [12, "甲壳虫"]]}[state.bikeId];
    var fallback = state.buildId === "oi-limited" ? "甲壳虫" : rows[0][1];
    return rows.find(function (row) { return row[1] === name; }) ||
      rows.find(function (row) { return row[1] === fallback; });
  }

  // A share or a sheet can be created before WebGL ever becomes ready.
  function applyStillPaint(name) {
    if (state.customPaintOpen || state.customPaintHex) return;
    var row = stillPaintRow(name);
    state.paintIndex = row[0];
    updatePaintReadout(row[1], PAINT_FINISHES[row[1]], PAINT_SWATCH_CRAFT[row[1]], null);
  }

  function stillPhoto30(){
    var row = stillPaintRow((pendingUrlHydration && pendingUrlHydration.paint) || state.paintName);
    var ext=currentBike().supportsExtender && !currentBuild().defaults.frameOnly && state.bottles["2"];
    return "/preview/b/assets/gallery/"+state.buildId+"-"+row[0]+"-"+(ext?1:0)+"-0.webp?v=1231c";
  }
  var coverTimeout;
  function coverStage() {
    var stage = $("cfg-stage");
    stage.classList.add("is-loading");
    stage.classList.remove("no-preview");
    stage.setAttribute("aria-busy", "true");
    $("stage-cover").hidden = false;
    $("retry-preview").hidden = true;
    $("stage-placeholder").src = stillPhoto30();
    $("cover-message").textContent = "正在载入 " + currentBike().name + " 3D 预览…";
    clearTimeout(coverTimeout);
    coverTimeout = setTimeout(showUnavailable, 45000);
  }

  function showUnavailable() {
    clearTimeout(coverTimeout);
    var stage = $("cfg-stage");
    stage.classList.remove("is-loading");
    stage.classList.add("no-preview");
    stage.setAttribute("aria-busy", "false");
    $("stage-cover").hidden = false;
    $("stage-placeholder").src = stillPhoto30();
    $("cover-message").textContent = "3D 暂未载入，当前为车型示意图，可继续选配";
    $("retry-preview").hidden = false;
    $("bar-3d-note").hidden = true;
    if (!$("paint-grid").children.length) $("selected-paint-label").textContent = "官方涂装预览暂不可用";
  }

  function revealStage() {
    clearTimeout(coverTimeout);
    var stage = $("cfg-stage");
    stage.classList.remove("no-preview", "is-loading");
    stage.setAttribute("aria-busy", "false");
    $("stage-cover").hidden = true;
  }

  function setStageLoading(msg) {
    var el = $("stage-loading");
    var txt = $("stage-loading-text");
    if (!el || !txt) return;
    if (msg) {
      txt.textContent = msg;
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  }

  function choreographCamera(zone, viewTag) {
    if (state.manualOrbit || state.exploded || state.weighing || state.turntable) return;
    state.lastCameraZone = zone || "reset";
    if (viewTag || zone === "wheels" || zone === "downtube") {
      state.view = viewTag || zone;
      renderStageControls();
    }
    bridge.focusZone(zone);
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* =========================================================================
   * 5. Render Functions
   * ========================================================================= */
  var GEO_DIAGRAMS = {
    vapor: {
      title: "VAPOR Super Light 车架几何示意图",
      html: '<svg viewBox="0 0 640 390" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="VAPOR Super Light 车架几何尺寸标注示意图"><defs><pattern id="cfg-vg" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#ffffff" stroke-opacity=".045" stroke-width="1"/></pattern><marker id="cfg-va" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1.5L7 4L1 6.5" stroke="#a1a1a6" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></marker><marker id="cfg-vh" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1.5L7 4L1 6.5" stroke="#f5f5f7" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><rect width="640" height="390" rx="8" fill="#0a0b0d"/><rect width="640" height="390" rx="8" fill="url(#cfg-vg)"/><g stroke="#ffffff" stroke-opacity=".16" stroke-width="1.5"><circle cx="158" cy="252" r="92" stroke-dasharray="4 4"/><circle cx="158" cy="252" r="76" stroke-opacity=".08"/><circle cx="486" cy="252" r="92" stroke-dasharray="4 4"/><circle cx="486" cy="252" r="76" stroke-opacity=".08"/></g><line x1="56" y1="252" x2="586" y2="252" stroke="#ffffff" stroke-opacity=".1" stroke-dasharray="3 5"/><g stroke="#ffffff" stroke-opacity=".22" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="252" y1="126" x2="236" y2="76"/><path d="M206 76H264C268 76 270 72 262 70L226 70C214 70 206 72 206 76Z" fill="#ffffff" fill-opacity=".08"/><path d="M414 112L409 98H456C472 98 480 108 476 122C473 132 464 138 450 138H438"/></g><g stroke="#f5f5f7" stroke-linecap="round" stroke-linejoin="round"><line x1="158" y1="252" x2="296" y2="274" stroke-width="3.2"/><line x1="158" y1="252" x2="259" y2="150" stroke-width="2.4"/><line x1="296" y1="274" x2="252" y2="126" stroke-width="4.2"/><line x1="256" y1="138" x2="417" y2="120" stroke-width="3.6"/><line x1="296" y1="274" x2="424" y2="146" stroke-width="5.6"/><line x1="414" y1="112" x2="428" y2="152" stroke-width="5.2"/><path d="M428 152L464 216L486 252" stroke-width="3.4"/></g><circle cx="158" cy="252" r="4.5" fill="#0a0b0d" stroke="#f5f5f7" stroke-width="2"/><circle cx="486" cy="252" r="4.5" fill="#0a0b0d" stroke="#f5f5f7" stroke-width="2"/><circle cx="296" cy="274" r="14" fill="#14161a" stroke="#f5f5f7" stroke-width="2"/><circle cx="296" cy="274" r="4" fill="#f5f5f7"/><g stroke="#f5f5f7" stroke-width="1.25"><line x1="296" y1="256" x2="296" y2="115" marker-start="url(#cfg-vh)" marker-end="url(#cfg-vh)"/><line x1="299" y1="112" x2="411" y2="112" marker-start="url(#cfg-vh)" marker-end="url(#cfg-vh)"/></g><g stroke="#a1a1a6" stroke-width="1"><line x1="248" y1="112" x2="248" y2="50" stroke-dasharray="2 3" stroke-opacity=".55"/><line x1="414" y1="112" x2="414" y2="50" stroke-dasharray="2 3" stroke-opacity=".55"/><line x1="251" y1="56" x2="411" y2="56" marker-start="url(#cfg-va)" marker-end="url(#cfg-va)"/><line x1="158" y1="258" x2="158" y2="372" stroke-dasharray="2 3" stroke-opacity=".45"/><line x1="296" y1="290" x2="296" y2="334" stroke-dasharray="2 3" stroke-opacity=".45"/><line x1="486" y1="258" x2="486" y2="372" stroke-dasharray="2 3" stroke-opacity=".45"/><line x1="161" y1="326" x2="293" y2="326" marker-start="url(#cfg-va)" marker-end="url(#cfg-va)"/><line x1="161" y1="364" x2="483" y2="364" marker-start="url(#cfg-va)" marker-end="url(#cfg-va)"/></g><g font-family="Inter,PingFang SC,sans-serif" font-size="11.5" font-weight="600" text-anchor="middle"><rect x="303" y="42" width="60" height="20" rx="10" fill="#181a1f" stroke="#ffffff" stroke-opacity=".16"/><text x="333" y="56" fill="#d2d4d9">TT 上管</text><rect x="330" y="94" width="48" height="20" rx="10" fill="#ffffff"/><text x="354" y="108" fill="#0a0b0d">Reach</text><rect x="272" y="182" width="48" height="20" rx="10" fill="#ffffff"/><text x="296" y="196" fill="#0a0b0d">Stack</text><rect x="196" y="316" width="62" height="20" rx="10" fill="#181a1f" stroke="#ffffff" stroke-opacity=".16"/><text x="227" y="330" fill="#d2d4d9">C 后下叉</text><rect x="290" y="354" width="64" height="20" rx="10" fill="#181a1f" stroke="#ffffff" stroke-opacity=".16"/><text x="322" y="368" fill="#f5f5f7">WB 轴距</text></g></svg>'
    },
    nomad: {
      title: "NOMAD 硬叉版车架几何示意图",
      html: '<svg viewBox="0 0 880 468" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NOMAD 车架几何示意图"><defs><pattern id="cfg-ng" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="#ffffff0c" stroke-width="1"/></pattern><marker id="cfg-nw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 8 5 L 1 8" fill="none" stroke="#8fd3ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></marker><marker id="cfg-na" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 2 L 8 5 L 1 8" fill="none" stroke="#b4bac4" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><rect width="880" height="468" fill="#0a0b0d"/><rect width="880" height="468" fill="url(#cfg-ng)"/><line x1="64" y1="416" x2="816" y2="416" stroke="#ffffff1e" stroke-width="1"/><line x1="140" y1="312" x2="710" y2="312" stroke="#ffffff16" stroke-width="1" stroke-dasharray="4 4"/><g fill="none"><circle cx="196" cy="312" r="104" stroke="#ffffff26" stroke-width="7"/><circle cx="196" cy="312" r="89" stroke="#ffffff18" stroke-width="1.5"/><circle cx="654" cy="312" r="104" stroke="#ffffff26" stroke-width="7"/><circle cx="654" cy="312" r="89" stroke="#ffffff18" stroke-width="1.5"/></g><g fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="332" y1="172" x2="196" y2="312" stroke="#d5d8df" stroke-width="3.2"/><line x1="382" y1="347" x2="196" y2="312" stroke="#e2e5eb" stroke-width="4.5"/><line x1="328" y1="158" x2="558" y2="108" stroke="#f5f6f8" stroke-width="6"/><line x1="570" y1="144" x2="382" y2="347" stroke="#f5f6f8" stroke-width="11"/><line x1="325" y1="148" x2="382" y2="347" stroke="#f5f6f8" stroke-width="6.5"/><line x1="554" y1="97" x2="573" y2="151" stroke="#ffffff" stroke-width="9"/><path d="M 573 151 L 642 296 Q 648 308 654 312" stroke="#dfe2e8" stroke-width="5.5"/><circle cx="382" cy="347" r="19" fill="#14161a" stroke="#ffffffcc" stroke-width="2.2"/><circle cx="382" cy="347" r="5" fill="#8fd3ff"/></g><g stroke="#8fd3ff66" stroke-width="1" stroke-dasharray="4 4"><line x1="382" y1="54" x2="382" y2="347"/><line x1="554" y1="24" x2="554" y2="97"/><line x1="310" y1="24" x2="310" y2="97"/><line x1="310" y1="97" x2="554" y2="97"/><line x1="382" y1="347" x2="508" y2="347"/></g><line x1="314" y1="32" x2="550" y2="32" stroke="#b4bac4" stroke-width="1.3" marker-start="url(#cfg-na)" marker-end="url(#cfg-na)"/><rect x="380" y="21" width="104" height="20" rx="4" fill="#0a0b0d"/><text x="432" y="35" text-anchor="middle" fill="#e5e7ec" font-size="12.5" font-weight="600" font-family="Inter,PingFang SC,sans-serif">TT 上管 (O)</text><line x1="386" y1="62" x2="550" y2="62" stroke="#8fd3ff" stroke-width="1.6" marker-start="url(#cfg-nw)" marker-end="url(#cfg-nw)"/><rect x="436" y="51" width="64" height="20" rx="4" fill="#0a0b0d"/><text x="468" y="65" text-anchor="middle" fill="#8fd3ff" font-size="13" font-weight="700" font-family="Inter,PingFang SC,sans-serif">Reach</text><line x1="484" y1="101" x2="484" y2="343" stroke="#8fd3ff" stroke-width="1.6" marker-start="url(#cfg-nw)" marker-end="url(#cfg-nw)"/><rect x="454" y="210" width="60" height="22" rx="4" fill="#0a0b0d"/><text x="484" y="225" text-anchor="middle" fill="#8fd3ff" font-size="13" font-weight="700" font-family="Inter,PingFang SC,sans-serif">Stack</text><line x1="200" y1="384" x2="378" y2="384" stroke="#b4bac4" stroke-width="1.3" marker-start="url(#cfg-na)" marker-end="url(#cfg-na)"/><rect x="254" y="373" width="70" height="20" rx="4" fill="#0a0b0d"/><text x="289" y="387" text-anchor="middle" fill="#e5e7ec" font-size="12" font-weight="600" font-family="Inter,PingFang SC,sans-serif">C 后下叉</text><line x1="200" y1="440" x2="650" y2="440" stroke="#8fd3ff" stroke-width="1.5" marker-start="url(#cfg-nw)" marker-end="url(#cfg-nw)"/><rect x="386" y="429" width="78" height="20" rx="4" fill="#0a0b0d"/><text x="425" y="443" text-anchor="middle" fill="#8fd3ff" font-size="12.5" font-weight="700" font-family="Inter,PingFang SC,sans-serif">WB 轴距</text></svg>'
    },
    oi: {
      title: "Oi! 车架几何示意图",
      html: '<img src="/assets/c26/img/o-blueprint.webp" width="1080" height="620" alt="Oi! 车架几何尺寸标注示意图">'
    }
  };

  function renderTopBikes() {
    document.querySelectorAll("[data-bike-switch]").forEach(function (b) {
      b.setAttribute("aria-selected", String(b.dataset.bikeSwitch === state.bikeId));
    });
  }

  function renderGeoDiagram() {
    var d = GEO_DIAGRAMS[state.bikeId] || GEO_DIAGRAMS.vapor;
    $("geo-diagram-title").textContent = d.title;
    $("geo-diagram-stage").innerHTML = d.html;
  }

  function renderModelHeader() {
    var bike = currentBike();
    $("rail-kicker").textContent = bike.kicker;
    $("rail-bike-title").textContent = bike.name;
    $("rail-bike-tagline").textContent = bike.tagline;
    $("geo-note").textContent = bike.geoNote;
    renderGeoDiagram();

    $("btn-extender").hidden = !bike.supportsExtender;
    $("oi-upgrade-card").hidden = bike.supportsExtender;
  }

  function scrollActiveBuildIntoView(instant) {
    var scroller = $("cfg-rail-scroll");
    var list = $("build-list");
    if (!scroller || !list) return;
    var activeCard = list.querySelector('[aria-checked="true"]');
    if (!activeCard) return;

    requestAnimationFrame(function () {
      var scRect = scroller.getBoundingClientRect();
      var cardRect = activeCard.getBoundingClientRect();
      /* Only adjust if the active card is below the visible scroll fold */
      if (cardRect.bottom > scRect.bottom - 12 && !instant && window.innerWidth >= 960) {
        var delta = cardRect.bottom - scRect.bottom + 16;
        scroller.scrollTo({
          top: scroller.scrollTop + delta,
          behavior: instant ? "auto" : "smooth"
        });
      }
    });
  }

  // Choose a matching catalogue build, never fabricate a drivetrain surcharge.
  var KITS = {
    cues: { name: "Shimano CUES", spec: "11速机械", code: "CUES" },
    apex: { name: "SRAM APEX AXS", spec: "12速无线电变", code: "APEX" },
    r7150: { name: "Shimano 105 Di2", spec: "12速电变", code: "105 Di2" },
    rival: { name: "SRAM RIVAL XPLR", spec: "13速无线电变", code: "RIVAL XPLR" },
    r8150: { name: "Shimano ULTEGRA Di2", spec: "12速电变", code: "ULTEGRA Di2" },
    r9250: { name: "Shimano DURA-ACE Di2", spec: "12速电变", code: "DURA-ACE Di2" }
  };

  function kitLabel(build) {
    var kit = KITS[build.kit];
    return kit ? kit.name + " · " + kit.spec : "车架组不含套件";
  }

  function wheelNote(build, wheel) {
    if (build.defaults.frameOnly) return "";
    if (wheel.id !== build.defaults.wheelId) return "当前轮组仅作搭配预览，参考价按原版计算。更换前请确认适配、差价和交期。";
    if (build.wheelOptions) return "本版轮组为 " + build.wheelOptions + "，图示为搭配预览，具体型号与可选规格以下单时确认为准。";
    return "";
  }

  function renderKits() {
    var current = currentBuild(), list = $("kit-list"), bike = currentBike();
    var focusId = list.contains(document.activeElement) && document.activeElement.dataset.kitId;
    var byKit = {};
    list.innerHTML = "";
    bike.builds.forEach(function (b) {
      if (!b.kit) return;
      if (!byKit[b.kit]) byKit[b.kit] = [];
      byKit[b.kit].push(b);
    });
    $("step-kit-value").textContent = current.kit ? KITS[current.kit].code : "车架组";
    $("kit-hint").textContent = current.kit
      ? "选择套件会切换到对应的整车版本，并更新轮组、外胎和参考价。"
      : "车架组不含变速套件。选择下方套件可切换到对应的整车版本。";
    Object.keys(byKit).forEach(function (key) {
      var options = byKit[key];
      var chosen = options.find(function (b) {return current.id === b.id;});
      var target = chosen || options.find(function (b) {return b.id === bike.defaultBuildId;}) || options[0];
      var btn = document.createElement("button");
      var kit = KITS[key];
      btn.type = "button";
      btn.className = "cfg-choice-card cfg-kit";
      btn.dataset.kitId = key;
      btn.setAttribute("aria-pressed", String(!!chosen));
      btn.innerHTML = '<strong>' + kit.name + '</strong><small>' + kit.spec + ' · ' +
        LABELS.barType[target.barType] + '</small><span>' + target.shortName + ' · ' + formatPrice(target.price) + '</span>';
      btn.addEventListener("click", function () {
        var rail = $("cfg-rail-scroll");
        var start = $("step-kit").getBoundingClientRect().top;
        if (!chosen) {
          if (state.barFilter !== "all" && state.barFilter !== target.barType) state.barFilter = "all";
          selectBuild(target.id, true, true);
          rail.scrollTop += $("step-kit").getBoundingClientRect().top - start;
        }
        if (!state.exploded && !state.weighing) {
          state.manualOrbit = false;
          selectView("drivetrain");
        }
      });
      list.appendChild(btn);
    });
    if (focusId) {
      var next = list.querySelector('[data-kit-id="' + focusId + '"]');
      if (next) next.focus({ preventScroll: true });
    }
  }

  function renderBuilds() {
    renderKits();
    var bike = currentBike();
    var container = $("build-list");
    container.innerHTML = "";

    var hasDrop = bike.builds.some(function (b) { return b.barType === "drop"; });
    var hasFlat = bike.builds.some(function (b) { return b.barType === "flat"; });
    var hasFrame = bike.builds.some(function (b) { return b.barType === "frame"; });
    var tabAvailability = { all: true, drop: hasDrop, flat: hasFlat, frame: hasFrame };
    if (!tabAvailability[state.barFilter]) state.barFilter = "all";

    var visibleTabs = 0;
    document.querySelectorAll("[data-bar-filter]").forEach(function (tab) {
      var key = tab.dataset.barFilter;
      var avail = !!tabAvailability[key];
      tab.hidden = !avail;
      tab.setAttribute("aria-selected", String(key === state.barFilter));
      if (avail) visibleTabs++;
    });
    var tabsWrap = $("bar-filter-tabs");
    if (tabsWrap) {
      tabsWrap.style.gridTemplateColumns = "repeat(" + Math.max(1, visibleTabs) + ", minmax(0, 1fr))";
    }

    var filtered = bike.builds.filter(function (b) {
      return state.barFilter === "all" || b.barType === state.barFilter;
    });

    filtered.forEach(function (build) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cfg-build-card";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(build.id === state.buildId));
      btn.dataset.buildId = build.id;

      var tagHtml = build.badge ? '<span class="cfg-build-card__tag">' + build.badge + "</span>" : "";
      btn.innerHTML =
        '<div class="cfg-build-card__top">' +
          '<span class="cfg-build-card__name-wrap">' +
            '<span class="cfg-build-card__name">' + build.name + "</span>" +
            tagHtml +
          "</span>" +
          '<span class="cfg-build-card__price">' + formatPrice(build.price) + "</span>" +
        "</div>" +
        '<p class="cfg-build-card__spec">' + build.spec + "</p>";

      btn.addEventListener("click", function () {
        selectBuild(build.id, true, true);
      });

      container.appendChild(btn);
    });

    var activeBuild = currentBuild();
    $("step-1-value").textContent = activeBuild.shortName + " · " + formatPrice(activeBuild.price);

    var barNoteEl = $("bar-3d-note");
    if (barNoteEl) {
      var mismatch = bridge.ready && !bridge.supportsBarSwitch() && activeBuild.barType && activeBuild.barType !== "frame" && activeBuild.barType !== bike.studioNativeBar;
      if (mismatch) {
        barNoteEl.textContent = "提示：当前版本为「" + LABELS.barType[activeBuild.barType] + "」，3D 舞台暂以" + LABELS.barType[bike.studioNativeBar] + "基准模型示意。";
        barNoteEl.hidden = false;
      } else {
        barNoteEl.hidden = true;
      }
    }
  }

  function updatePaintReadout(name, finish, bg, hex) {
    state.paintName = name;
    state.paintFinish = finish || "官方烤漆";
    if (bg) state.paintBg = bg;
    if (hex !== undefined) state.paintHex = hex;
    var build = currentBuild();
    var bar = BAR_COLORS[state.barColor] || BAR_COLORS.black;
    /* Right header label shows only secondary bar finish — eliminates 3× paint-name repetition */
    $("selected-paint-label").textContent = build.defaults.frameOnly ? "车架组" : (bar.label + "车把");
    $("paint-readout-name").textContent = name;
    $("paint-readout-finish").textContent = state.paintFinish;
    $("paint-readout-dot").style.background = state.paintBg;
  }

  function renderBespokeControls() {
    var box = $("bespoke-rc3-controls");
    if (!box) return;
    var hasBespoke = bridge.hasApi("setBespoke58");
    box.hidden = !hasBespoke;

    var syncForkLabel = $("sync-fork-label");
    var forkRow = $("fork-color-row");
    var syncForkEl = $("sync-fork-color");
    var isTwoTone = hasBespoke && state.bespokeMode !== "solid";

    if (syncForkLabel) syncForkLabel.hidden = isTwoTone;
    if (forkRow) forkRow.hidden = isTwoTone || (syncForkEl && syncForkEl.checked);

    if (!hasBespoke) return;

    box.querySelectorAll("[data-bespoke-mode]").forEach(function (btn) {
      btn.setAttribute("aria-selected", String(btn.dataset.bespokeMode === state.bespokeMode));
    });

    var accentLabel = $("bespoke-accent-label");
    if (accentLabel) {
      accentLabel.textContent = bespokeAccentName(state.bespokeAccentHex) + " · " + state.bespokeAccentHex;
    }

    box.querySelectorAll("[data-accent-hex]").forEach(function (btn) {
      btn.setAttribute("aria-checked", String(normalizeHex(btn.dataset.accentHex) === normalizeHex(state.bespokeAccentHex)));
    });

    var carbonBtn = $("btn-bespoke-carbon");
    if (carbonBtn) {
      carbonBtn.setAttribute("aria-pressed", String(state.bespokeTexture === 3));
    }
  }

  function renderPaintSwatches() {
    var presets = bridge.getPaintPresets();
    var grid = $("paint-grid");
    grid.innerHTML = "";

    if (!presets.length) {
      updatePaintReadout("载入涂装中…", "官方烤漆", "#151618");
      return;
    }

    var activePreset = null;
    presets.forEach(function (preset) {
      if (preset.active && !state.customPaintHex && !state.customPaintOpen) {
        activePreset = preset;
      }

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cfg-paint-btn";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(!state.customPaintOpen && !state.customPaintHex && preset.active));
      btn.dataset.paintDomIndex = String(preset.index);
      btn.title = preset.name + " · " + preset.finish;
      btn.innerHTML =
        '<i class="cfg-paint-btn__swatch" style="background:' + preset.background + '" aria-hidden="true"></i>' +
        '<span class="cfg-paint-btn__name">' + preset.name + "</span>";

      btn.addEventListener("click", function () {
        state.customPaintOpen = false;
        state.customPaintHex = null;
        state.customForkHex = null;
        state.paintIndex = preset.index;
        $("custom-paint-panel").hidden = true;
        bridge.selectPaintPreset(preset.index);
        updatePaintActiveUI(preset.index, preset.name, preset.finish, preset.background, preset.hex);
        if (state.view === "cockpit" || state.view === "drivetrain") {
          choreographCamera("frame", "front");
        }
      });

      grid.appendChild(btn);
    });

    var customBtn = document.createElement("button");
    customBtn.type = "button";
    customBtn.className = "cfg-paint-btn";
    customBtn.id = "btn-custom-paint-swatch";
    customBtn.setAttribute("role", "radio");
    customBtn.setAttribute("aria-checked", String(state.customPaintOpen || !!state.customPaintHex));
    customBtn.innerHTML =
      '<i class="cfg-paint-btn__swatch cfg-paint-btn__swatch--custom" aria-hidden="true">' +
        '<svg viewBox="0 0 18 18"><path d="M9 4v10M4 9h10"/></svg>' +
      "</i>" +
      '<span class="cfg-paint-btn__name">自定义</span>';

    customBtn.addEventListener("click", function () {
      state.customPaintOpen = true;
      var panel = $("custom-paint-panel");
      panel.hidden = false;
      renderBespokeControls();
      commitCustomPaint();
      try {
        panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } catch (e) {}
    });

    grid.appendChild(customBtn);

    if (state.customPaintHex) {
      updateCustomPaintReadout();
    } else if (activePreset) {
      state.paintIndex = activePreset.index;
      updatePaintReadout(activePreset.name, activePreset.finish, activePreset.background, activePreset.hex);
    } else if (presets[0]) {
      state.paintIndex = presets[0].index;
      updatePaintReadout(presets[0].name, presets[0].finish, presets[0].background, presets[0].hex);
    }
    renderBespokeControls();
  }

  function updatePaintActiveUI(activeDomIndex, name, finish, bg, hex) {
    $("paint-grid").querySelectorAll(".cfg-paint-btn").forEach(function (btn) {
      if (btn.id === "btn-custom-paint-swatch") {
        btn.setAttribute("aria-checked", String(state.customPaintOpen || !!state.customPaintHex));
      } else {
        var idx = parseInt(btn.dataset.paintDomIndex, 10);
        btn.setAttribute("aria-checked", String(!state.customPaintOpen && !state.customPaintHex && idx === activeDomIndex));
      }
    });
    updatePaintReadout(name, finish, bg, hex);
  }

  function updateCustomPaintReadout() {
    var fHex = state.customPaintHex || "#D9DDE3";
    var aHex = state.bespokeAccentHex || "#151618";
    var hasBespoke = bridge.hasApi("setBespoke58");
    var mode = hasBespoke ? state.bespokeMode : "solid";
    var texSuffix = hasBespoke && state.bespokeTexture === 3 ? " · 3K斜纹碳" : "";
    var bg = fHex;
    var label = "自定义 " + fHex;
    var finish = "专属定制烤漆" + texSuffix;
    if (mode === "fade") {
      bg = "linear-gradient(135deg, " + fHex + " 0%, " + aHex + " 100%)";
      label = "自定义渐变 " + fHex;
      finish = "双色渐变 · " + bespokeAccentName(aHex) + texSuffix;
    } else if (mode === "split") {
      bg = "linear-gradient(135deg, " + fHex + " 0%, " + fHex + " 50%, " + aHex + " 50%, " + aHex + " 100%)";
      label = "自定义撞色 " + fHex;
      finish = "前后撞色 · " + bespokeAccentName(aHex) + texSuffix;
    }
    updatePaintActiveUI(-1, label, finish, bg, fHex);
  }

  function renderBarColorUI() {
    document.querySelectorAll("[data-bar-color]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.barColor === state.barColor));
    });
    if (state.paintName && state.paintName !== "官方涂装") {
      updatePaintReadout(state.paintName, state.paintFinish, state.paintBg);
    }
  }

  function renderComponentsUI() {
    var build = currentBuild();
    var isFrameOnly = !!build.defaults.frameOnly;
    $("frame-only-note").hidden = !isFrameOnly;
    $("components-controls").hidden = isFrameOnly;
    $("bar-color-group").hidden = isFrameOnly;

    var wheel = currentWheel();
    var tire = currentTire();
    $("step-3-value").textContent = isFrameOnly ? "车架组模式" : (wheel.shortLabel + " · " + tire.shortLabel);

    document.querySelectorAll("[data-wheel-id]").forEach(function (btn) {
      var id = btn.dataset.wheelId;
      btn.setAttribute("aria-pressed", String(id === state.wheelId));
      var stdBadge = btn.querySelector(".cfg-choice-card__std");
      if (stdBadge) {
        stdBadge.hidden = id !== build.defaults.wheelId || !!build.wheelOptions;
      }
    });

    var previewNote = $("wheel-preview-note");
    if (previewNote) {
      previewNote.textContent = wheelNote(build, wheel);
      previewNote.hidden = !previewNote.textContent;
    }

    document.querySelectorAll("[data-tire-id]").forEach(function (btn) {
      btn.setAttribute("aria-checked", String(btn.dataset.tireId === state.tireId));
    });

    $("michelin-wall-box").hidden = !tire.allowTanWall;
    document.querySelectorAll("[data-wall]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.wall === String(state.wall)));
    });

    document.querySelectorAll("[data-drive]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.drive === String(state.drive)));
    });
    $("btn-pedals").setAttribute("aria-pressed", String(state.pedals));
  }

  function renderAccessoriesUI() {
    var bike = currentBike();
    var build = currentBuild();
    var extenderOn = bike.supportsExtender && !!state.bottles["2"];

    $("btn-extender").hidden = !bike.supportsExtender || build.defaults.frameOnly;
    $("btn-extender").setAttribute("aria-pressed", String(extenderOn));
    if (bike.supportsExtender) {
      $("extender-desc").textContent = extenderOn
        ? "已选配下管水壶电池，双电参考续航200km*。"
        : "下管安装，单电" + build.rangeNum + "扩展至双电200km*。";
    }

    $("btn-full-bags").setAttribute("aria-pressed", String(state.fullBags));
    $("bags-desc").textContent = state.fullBags
      ? "已开启满载车包示意（车包另购，不计入整车总价）。"
      : "3D 预览旅行车包" + (bike.supportsForkCargo ? "与前货架" : "") + "装载效果，不计入整车总价。";

    var tags = [];
    if (extenderOn) tags.push("双电 +¥1,999");
    if (state.fullBags) tags.push("满载车包示意");
    $("step-4-value").textContent = tags.length ? tags.join(" · ") : "标准配置";
  }

  function renderSizes() {
    var bike = currentBike();
    var rec = recommendedSizeForHeight(bike, state.height);
    var grid = $("size-grid");
    grid.innerHTML = "";

    $("height-output").textContent = state.height + "cm";
    var fits = state.height >= rec.min && state.height <= rec.max;
    $("height-slider").value = String(state.height);
    $("height-rec-tag").textContent = fits ? ("推荐 " + formatSizeLabel(rec)) : "请咨询尺码";

    bike.sizes.forEach(function (sz) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cfg-size-btn" + (fits && sz.key === rec.key ? " is-recommended" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(sz.key === state.sizeKey));
      btn.innerHTML = "<strong>" + sz.label + "</strong><small>" + sz.range + "</small>";
      btn.addEventListener("click", function () {
        state.sizeKey = sz.key;
        renderSizes();
      });
      grid.appendChild(btn);
    });

    var active = currentSize();
    $("size-rec-badge").textContent = formatSizeLabel(active) + " · " + active.range;
    var mismatch = state.height < active.min || state.height > active.max;
    $("fit-check").hidden = !mismatch;
    $("fit-check").textContent = mismatch ? "参考身高超出所选尺码的建议范围。建议下单前联系产品经理核对跨高和骑姿。" : "";
    $("geo-tt").textContent = active.tt;
    $("geo-reach").textContent = active.reach;
    $("geo-stack").textContent = active.stack;
  }

  function renderMobTray() {
    var tray = $("mob-stage-tray");
    var btnView = $("mob-btn-view");
    var btnScene = $("mob-btn-scene");
    if (!tray) return;

    btnView.setAttribute("aria-expanded", String(state.mobTrayMode === "view"));
    btnScene.setAttribute("aria-expanded", String(state.mobTrayMode === "scene"));

    if (!state.mobTrayMode) {
      tray.hidden = true;
      tray.innerHTML = "";
      return;
    }

    tray.innerHTML = "";
    if (state.mobTrayMode === "scene") {
      SCENE_ORDER.forEach(function (id) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "cfg-mob-tray__btn";
        b.setAttribute("aria-pressed", String(!state.weighing && state.scene === id));
        b.textContent = LABELS.scene[id];
        b.addEventListener("click", function () {
          selectScene(id);
          state.mobTrayMode = null;
          renderMobTray();
        });
        tray.appendChild(b);
      });
    } else if (state.mobTrayMode === "view") {
      VIEW_ORDER.forEach(function (id) {
        if(currentBuild().defaults.frameOnly && id==="drivetrain") return;
        var b = document.createElement("button");
        b.type = "button";
        b.className = "cfg-mob-tray__btn";
        b.setAttribute("aria-pressed", String(!state.turntable && state.view === id));
        b.textContent = currentBuild().defaults.frameOnly && id==="default"?"车架":LABELS.view[id];
        b.addEventListener("click", function () {
          selectView(id);
          state.mobTrayMode = null;
          renderMobTray();
        });
        tray.appendChild(b);
      });
      var orb = document.createElement("button");
      orb.type = "button";
      orb.className = "cfg-mob-tray__btn";
      orb.setAttribute("aria-pressed", String(state.turntable));
      orb.textContent = state.turntable ? "停止 360°" : "360° 巡展";
      orb.addEventListener("click", function () {
        toggleTurntable();
        state.mobTrayMode = null;
        renderMobTray();
      });
      tray.appendChild(orb);

      if (bridge.hasApi("setKinetic58") && !currentBuild().defaults.frameOnly) {
        var kin = document.createElement("button");
        kin.type = "button";
        kin.className = "cfg-mob-tray__btn";
        kin.setAttribute("aria-pressed", String(state.kinetic));
        kin.textContent = state.kinetic ? "停止运转" : "动态运转";
        kin.addEventListener("click", function () {
          toggleKinetic();
          state.mobTrayMode = null;
          renderMobTray();
        });
        tray.appendChild(kin);
      }

      if (!state.weighing && (state.scene === "0" || state.scene === "1") && bridge.hasApi("setSoftboxAngle58")) {
        var sbx = document.createElement("button");
        sbx.type = "button";
        sbx.className = "cfg-mob-tray__btn";
        sbx.textContent = "扫光";
        sbx.addEventListener("click", function () {
          sweepSoftbox90();
          state.mobTrayMode = null;
          renderMobTray();
        });
        tray.appendChild(sbx);
      }

      if (isSuspForkBuild(currentBike(), currentBuild()) && bridge.hasApi("pulseFork58")) {
        var frk = document.createElement("button");
        frk.type = "button";
        frk.className = "cfg-mob-tray__btn";
        frk.textContent = "试压40mm避震";
        frk.addEventListener("click", function () {
          triggerPulseFork();
          state.mobTrayMode = null;
          renderMobTray();
        });
        tray.appendChild(frk);
      }
    }

    tray.hidden = false;
  }

  function renderStageControls() {
    document.querySelectorAll("[data-view]").forEach(function (btn) {
      if(btn.dataset.view==="drivetrain") {btn.hidden=!!currentBuild().defaults.frameOnly;btn.style.display=btn.hidden?"none":"";}
      if(btn.dataset.view==="default") btn.textContent=currentBuild().defaults.frameOnly?"车架":"整车";
      btn.setAttribute("aria-pressed", String(!state.turntable && btn.dataset.view === state.view));
    });

    document.querySelectorAll("[data-scene]").forEach(function (btn) {
      var isCurrent = !state.weighing && btn.dataset.scene === state.scene;
      btn.setAttribute("aria-pressed", String(isCurrent));
    });

    var isDark = isDarkStage();
    var isOutdoor = !state.weighing && !!OUTDOOR_SCENES[state.scene];
    $("cfg-stage").classList.toggle("stage--dark", isDark);
    $("cfg-stage").classList.toggle("stage--outdoor", isOutdoor);
    $("cfg-app").classList.toggle("app--dark-stage", isDark);

    $("btn-explode").setAttribute("aria-pressed", String(state.exploded));
    $("explode-label").textContent = state.exploded ? "复原" : "爆炸图";
    $("mob-btn-explode").setAttribute("aria-pressed", String(state.exploded));
    $("mob-btn-explode").textContent = state.exploded ? "复原" : "爆炸图";

    var ttBtn = $("btn-turntable");
    if (ttBtn) ttBtn.setAttribute("aria-pressed", String(state.turntable));

    var kinBtn = $("btn-kinetic");
    if (kinBtn) {
      var hasKinetic = bridge.hasApi("setKinetic58");
      kinBtn.hidden = !hasKinetic;
      kinBtn.setAttribute("aria-pressed", String(state.kinetic));
    }

    var softboxBtn = $("btn-softbox");
    if (softboxBtn) {
      var canSoftbox = !state.weighing && (state.scene === "0" || state.scene === "1") && bridge.hasApi("setSoftboxAngle58");
      softboxBtn.hidden = !canSoftbox;
    }

    var forkBtn = $("btn-pulse-fork");
    if (forkBtn) {
      var canPulseFork = isSuspForkBuild(currentBike(), currentBuild()) && bridge.hasApi("pulseFork58");
      forkBtn.hidden = !canPulseFork;
    }

    $("btn-weigh").setAttribute("aria-pressed", String(state.weighing));
    $("weigh-btn-label").textContent = state.weighing ? "退出 3D 称重预览" : "在 3D 舞台中开启称重预览";

    $("mob-scene-label").textContent = state.weighing ? "称重" : LABELS.scene[state.scene] || "白棚";
    $("mob-view-label").textContent = state.turntable ? "360°" : (currentBuild().defaults.frameOnly && state.view==="default"?"车架":LABELS.view[state.view] || "整车");
    renderMobTray();
  }

  function renderSummaryAndPills(animatePrice) {
    if (!$("stage-cover").hidden && $("stage-placeholder").getAttribute("src")!==stillPhoto30()) $("stage-placeholder").src=stillPhoto30();
    var bike = currentBike();
    var build = currentBuild();
    var dualOn = bike.supportsExtender && !!state.bottles["2"];
    var total = currentTotalPrice();

    $("pill-bike-name").textContent = bike.name;
    $("pill-build-name").textContent = build.shortName;
    $("pill-weight").textContent = build.badgeWeight;

    if (animatePrice) {
      animateSummaryPrice(total);
    } else {
      displayedPrice = total;
      $("summary-price").textContent = formatPrice(total);
    }

    $("summary-installment").textContent = formatInstallmentShort(total);

    var rangeText = bike.supportsExtender
      ? (dualOn ? bike.rangeDual + "*" : build.rangeSingle + "*")
      : build.rangeSingle;
    $("summary-meta").textContent = rangeText + " · " + (build.defaults.frameOnly ? "" : "整车") + build.weight;

    $("btn-taobao-order").href = build.taobaoUrl;
    $("modal-taobao-link").href = build.taobaoUrl;

    renderWeightPopover();
  }

  function renderWeightPopover() {
    var bike = currentBike();
    var build = currentBuild();
    $("weight-pop-sub").textContent = bike.name + " · " + build.name;
    $("weight-pop-total").textContent = build.weight;
    $("weight-pop-label").textContent = build.defaults.frameOnly ? "方案类型" : "系列整车参考重量";
    $("weight-pop-note").textContent = build.defaults.frameOnly ? "车架组不含完整零件，整车重量取决于组装方案。" : "按车型系列提供参考值。尺码、涂装和配件会影响重量，以实车称重为准。";
    $("btn-weigh").hidden = !!build.defaults.frameOnly;

    var list = $("weight-pop-list");
    list.innerHTML = "";

    var rows = build.weightBreakdown.slice();
    if (bike.supportsExtender && state.bottles["2"]) {
      rows.push(["选配：水壶增程电池", "下管增程电池（双电200km*）", false]);
    }
    if (state.fullBags) {
      rows.push(["示意：满载旅行车包（另购）", "不计入裸车重量", true]);
    }

    rows.forEach(function (item) {
      var div = document.createElement("div");
      div.className = "cfg-weight-list__row";
      var dt = document.createElement("dt");
      dt.textContent = item[0];
      var dd = document.createElement("dd");
      dd.textContent = item[1];
      if (item[2]) dd.className = "is-tbd";
      div.appendChild(dt);
      div.appendChild(dd);
      list.appendChild(div);
    });
  }

  function getSelectedAccessoryNames() {
    var bike = currentBike();
    var list = [];
    if (bike.supportsExtender && state.bottles["2"]) list.push("水壶增程电池（双电200km*，+¥1,999）");
    if (state.fullBags) list.push("满载车包示意（车包另购）");
    return list;
  }

  function describeTire() {
    var tire = currentTire();
    return tire.allowTanWall ? tire.label + " · " + LABELS.wall[state.wall] : tire.label;
  }

  function currentPaintCode() {
    if (state.customPaintHex) {
      return "C" + state.customPaintHex.replace("#", "").toUpperCase();
    }
    return PAINT_CODES[state.paintName] || "STD";
  }

  function generateConfigCode() {
    var bike = currentBike();
    var build = currentBuild();
    var wheel = currentWheel();
    var tire = currentTire();
    var parts = [
      bike.code,
      build.shortCode,
      currentPaintCode(),
      build.defaults.frameOnly ? "FRAME" : (wheel.code + "-" + tire.code + (tire.allowTanWall ? LABELS.wallCode[state.wall] : "B")),
      state.sizeKey
    ];
    if (bike.supportsExtender && state.bottles["2"]) parts.push("2BAT");
    if (state.fullBags) parts.push("BAG");
    if (!build.defaults.frameOnly) {
      if (state.barColor === "silver") parts.push("SLV");
      if (state.drive !== build.defaults.drive) parts.push(state.drive === "1" ? "AL" : "CF");
    }
    if (state.customPaintHex) {
      if (state.bespokeMode !== "solid") parts.push((state.bespokeMode === "split" ? "S" : "G") + state.bespokeAccentHex.slice(1));
      else if (state.customForkHex && state.customForkHex !== state.customPaintHex) parts.push("F" + state.customForkHex.slice(1));
      if (state.bespokeTexture === 3) parts.push("T3");
    }
    return parts.join("-");
  }

  function buildShareUrl() {
    try {
      var u = new URL(window.location.pathname, window.location.origin);
      u.searchParams.set("bike", state.bikeId);
      u.searchParams.set("build", state.buildId);
      if (state.customPaintHex) {
        u.searchParams.set("paint", "custom");
        u.searchParams.set("hex", state.customPaintHex.replace("#", ""));
        if (state.bespokeMode && state.bespokeMode !== "solid") {
          u.searchParams.set("bmode", state.bespokeMode);
          if (state.bespokeAccentHex) {
            u.searchParams.set("ahex", state.bespokeAccentHex.replace("#", ""));
          }
        } else if (state.customForkHex && state.customForkHex !== state.customPaintHex) {
          u.searchParams.set("fork", state.customForkHex.replace("#", ""));
        }
        if (state.bespokeTexture === 3) {
          u.searchParams.set("btex", "3");
        }
      } else if (state.paintName && state.paintName !== "官方涂装") {
        u.searchParams.set("paint", state.paintName);
      }
      if (!currentBuild().defaults.frameOnly) {
        u.searchParams.set("bar", state.barColor);
        u.searchParams.set("wheel", state.wheelId);
        u.searchParams.set("tire", state.tireId);
        if (currentTire().allowTanWall) u.searchParams.set("wall", String(state.wall));
        u.searchParams.set("drive", String(state.drive));
      }
      if (state.fullBags) u.searchParams.set("bags", "1");
      if (currentBike().supportsExtender && state.bottles["2"]) u.searchParams.set("ext", "1");
      u.searchParams.set("size", state.sizeKey);
      if (state.scene && state.scene !== "1") u.searchParams.set("scene", state.scene);
      return u.toString();
    } catch (e) {
      return window.location.href;
    }
  }

  function buildPlainTextSheet() {
    var bike = currentBike();
    var build = currentBuild();
    var sz = currentSize();
    var wheel = currentWheel();
    var bar = BAR_COLORS[state.barColor] || BAR_COLORS.black;
    var dualOn = bike.supportsExtender && state.bottles["2"];
    var total = currentTotalPrice();
    var acc = getSelectedAccessoryNames();
    var paintText = state.customPaintHex
      ? (state.bespokeMode !== "solid"
        ? "自定义" + (BESPOKE_MODES[state.bespokeMode] || "") + " " + state.customPaintHex + " / " + state.bespokeAccentHex + (state.bespokeTexture === 3 ? "（3K斜纹碳）" : "")
        : "自定义涂装 " + state.customPaintHex + (state.customForkHex && state.customForkHex !== state.customPaintHex ? " / 前叉 " + state.customForkHex : "") + (state.bespokeTexture === 3 ? "（3K斜纹碳）" : ""))
      : state.paintName + "（" + state.paintFinish + "）";

    var lines = [
      "【我的梦中情车 · 宇宙E-BIKE】",
      "配置编号：" + generateConfigCode(),
      "车型：" + bike.name,
      "版本：" + build.name + " · " + formatPrice(build.price),
      build.barType && build.barType !== "frame" ? "把型：" + LABELS.barType[build.barType] : "",
      "涂装：" + paintText,
      build.defaults.frameOnly ? "方案：车架组" : "车把配色：" + bar.label,
      build.defaults.frameOnly ? "" : "变速套件：" + kitLabel(build),
      build.defaults.frameOnly ? "" : "轮组：" + wheel.label,
      wheelNote(build, wheel),
      build.defaults.frameOnly ? "" : "外胎：" + describeTire(),
      build.defaults.frameOnly ? "" : "曲柄：" + LABELS.drive[state.drive],
      "配件与双电：" + (acc.length ? acc.join("、") : "标准配置"),
      "尺码：" + formatSizeLabel(sz) + "（参考身高" + state.height + "cm · TT " + sz.tt + " / Reach " + sz.reach + " / Stack " + sz.stack + "）",
      state.height < sz.min || state.height > sz.max ? "参考身高超出所选尺码建议范围，请先确认尺码。" : "",
      (build.defaults.frameOnly ? "方案类型：" : "系列整车参考重量：") + build.weight,
      "参考续航：" + (bike.supportsExtender ? (dualOn ? bike.rangeDual + "*" : build.rangeSingle + "*") : build.rangeSingle),
      "参考总价：" + formatPrice(total) + "（" + formatInstallmentFull(total) + "）",
      bike.supportsExtender ? "*参考续航按65kg专业车手、紧身骑行服、无额外负重、均速25km/h、1档助力、平坦铺装路面测算。实际续航受载重、路况、天气、电池状态、胎压与骑行习惯影响。" : "",
      "搭配仅作预览，参考总价不含改配差价或另购车包。实际配置请在下单前确认。",
      "选配链接：" + buildShareUrl(),
      "淘宝官方店：" + build.taobaoUrl
    ];
    return lines.filter(Boolean).join("\n");
  }

  function renderConfigModal() {
    var bike = currentBike();
    var build = currentBuild();
    var sz = currentSize();
    var wheel = currentWheel();
    var tire = currentTire();
    var bar = BAR_COLORS[state.barColor] || BAR_COLORS.black;
    var dualOn = bike.supportsExtender && !!state.bottles["2"];
    var total = currentTotalPrice();
    var acc = getSelectedAccessoryNames();
    var code = generateConfigCode();

    /* Live 16:9 Studio Snapshot Hero Strip (always ensure full-bike framing if previously zoomed into detail) */
    var heroStrip = $("modal-hero-strip");
    var heroImg = $("modal-hero-img");
    var heroDot = $("modal-hero-dot");
    var heroCaption = $("modal-hero-caption");
    $("modal-kit-label").textContent = kitLabel(build);
    $("modal-bike-title").textContent = bike.name;
    $("modal-wheel-label").textContent = build.defaults.frameOnly ? "独立车架方案" : wheel.shortLabel;
    var heroTag = $("modal-hero-tag");
    var isOutdoor = !state.weighing && !!OUTDOOR_SCENES[state.scene];

    function applyHeroSnap() {
      var liveSnap = bridge.ready && $("stage-cover").hidden && bridge.captureSnapshot();
      if (liveSnap) {
        heroImg.src = liveSnap;
        heroTag.textContent = "3D 实时快照 · " + (LABELS.scene[state.scene] || "白棚");
        heroStrip.classList.remove("is-fallback");
      } else {
        heroImg.src = stillPhoto30();
        heroTag.textContent = "棚拍官图预览";
        heroStrip.classList.add("is-fallback");
      }
      heroStrip.classList.toggle("is-dark", isDarkStage());
    }

    if (bridge.ready && state.lastCameraZone !== "reset" && !state.manualOrbit && !state.exploded && !state.weighing) {
      state.view = "default";
      state.lastCameraZone = "reset";
      renderStageControls();
      bridge.focusZone("reset");
      applyHeroSnap();
      setTimeout(function () {
        if (!$("config-modal").hidden) applyHeroSnap();
      }, 850);
    } else {
      applyHeroSnap();
    }
    heroDot.style.background = state.customPaintHex || state.paintBg || "#151618";
    heroCaption.textContent = build.shortName + " · " + (state.customPaintHex ? ("自定义 " + state.customPaintHex) : state.paintName);

    $("modal-config-code").textContent = code;
    $("modal-price").textContent = formatPrice(total);
    $("modal-range-note").hidden = !bike.supportsExtender;
    $("modal-installment").textContent = formatInstallmentFull(total);
    $("modal-taobao-link").href = build.taobaoUrl;

    var rangeDisplay = bike.supportsExtender ? (dualOn ? bike.rangeDual + "*" : build.rangeSingle + "*") : build.rangeSingle;
    $("modal-weight-range").textContent = (build.defaults.frameOnly ? "" : "整车") + build.weight + " · " + rangeDisplay;

    var paintText = state.customPaintHex
      ? (state.bespokeMode !== "solid"
        ? "自定义" + (BESPOKE_MODES[state.bespokeMode] || "") + " " + state.customPaintHex + " / " + state.bespokeAccentHex + (state.bespokeTexture === 3 ? " · 3K斜纹碳" : "")
        : "自定义 " + state.customPaintHex + (state.customForkHex && state.customForkHex !== state.customPaintHex ? " / 前叉 " + state.customForkHex : "") + (state.bespokeTexture === 3 ? " · 3K斜纹碳" : ""))
      : state.paintName + " · " + state.paintFinish;

    /* Compact 6-row merged spec grid (3 visual rows in 2 columns on desktop -> 0 scroll at 1440×900) */
    var rows = [
      ["车型版本", bike.name + " · " + build.name],
      ["涂装方案", paintText]
    ];

    if (!build.defaults.frameOnly) {
      var barStr = (build.barType && LABELS.barType[build.barType] ? LABELS.barType[build.barType] + " · " : "") + bar.label + "车把";
      var tireShort = tire.allowTanWall ? (tire.label + " · " + LABELS.wall[state.wall]) : tire.label;
      rows.push(["变速套件", kitLabel(build)]);
      rows.push(["车把配置", barStr]);
      rows.push(["轮组外胎", wheel.shortLabel + " · " + tireShort]);
      if (wheelNote(build, wheel)) rows.push(["轮组说明", wheelNote(build, wheel)]);
      rows.push(["曲柄配件", LABELS.drive[state.drive] + (acc.length ? " · " + acc.join(" · ") : "")]);
    } else {
      rows.push(["方案形态", "单独车架组（自选装车）"]);
      rows.push(["配件方案", acc.length ? acc.join("、") : "标准配置"]);
      rows.push(["核心平台", bike.id === "vapor" ? "碳架含原厂三电体系" : "预留无损加电接口"]);
    }

    if (state.height < sz.min || state.height > sz.max) rows.push(["尺码提醒", "参考身高超出所选尺码建议范围，请先确认尺码。"]);
    rows.push(["尺码几何", formatSizeLabel(sz) + " · TT " + sz.tt + " / R " + sz.reach + " / S " + sz.stack]);

    var dl = $("modal-spec-list");
    dl.innerHTML = "";
    rows.forEach(function (pair) {
      var row = document.createElement("div");
      row.className = "cfg-spec-dl__row";
      row.innerHTML = "<dt>" + escapeHtml(pair[0]) + "</dt><dd title=\"" + escapeHtml(pair[1]) + "\">" + escapeHtml(pair[1]) + "</dd>";
      dl.appendChild(row);
    });

    updateCompareBadges();
  }

  function renderWechatModal() {
    var bike = currentBike();
    var build = currentBuild();
    var total = currentTotalPrice();
    var paintLabel = state.customPaintHex ? ("自定义 " + state.customPaintHex) : state.paintName;
    var dualTag = (bike.supportsExtender && state.bottles["2"]) ? " · 双电" : "";
    $("wechat-config-summary").textContent =
      bike.name + " · " + build.shortName + " · " + paintLabel + dualTag + " · " + formatPrice(total);
  }

  /* =========================================================================
   * 6. Compare 2 Saved Builds (localStorage, 5-Row Side-by-Side Comparison)
   * ========================================================================= */
  function loadSavedBuilds() {
    try {
      var raw = localStorage.getItem(COMPARE_STORAGE_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.slice(0, 2) : [];
    } catch (e) {
      return [];
    }
  }

  function saveSavedBuilds(list) {
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(list.slice(0, 2)));
    } catch (e) {}
    updateCompareBadges();
  }

  function createCurrentSnapshot() {
    var bike = currentBike();
    var build = currentBuild();
    var wheel = currentWheel();
    var dualOn = bike.supportsExtender && !!state.bottles["2"];
    var rangeText = bike.supportsExtender ? (dualOn ? bike.rangeDual + "*" : build.rangeSingle + "*") : build.rangeSingle;
    var barLabel = build.defaults.frameOnly
      ? "独立车架组"
      : ((LABELS.barType[build.barType] || "") + " · " + (BAR_COLORS[state.barColor] ? BAR_COLORS[state.barColor].label : "黑色") + "车把");
    var paintLabel = state.customPaintHex ? ("自定义 " + state.customPaintHex) : state.paintName;

    return {
      code: generateConfigCode(),
      bikeId: state.bikeId,
      bikeName: bike.name,
      bikeKicker: bike.kicker,
      buildId: state.buildId,
      buildName: build.name,
      barTypeLabel: barLabel,
      paintName: paintLabel,
      paintBg: state.customPaintHex || state.paintBg || "#151618",
      customPaintHex: state.customPaintHex || null,
      customForkHex: state.customForkHex || null,
      bespokeMode: state.bespokeMode || "solid",
      bespokeAccentHex: state.bespokeAccentHex || "#151618",
      bespokeTexture: state.bespokeTexture === 3 ? 3 : 0,
      barColor: state.barColor,
      wheelId: state.wheelId,
      wheelLabel: build.defaults.frameOnly ? "自选轮组" : wheel.shortLabel,
      tireId: state.tireId,
      wall: state.wall,
      drive: state.drive,
      extender: dualOn,
      fullBags: !!state.fullBags,
      pedals: !!state.pedals,
      kitLabel: kitLabel(build),
      extras: getSelectedAccessoryNames().join("、"),
      sizeKey: state.sizeKey,
      height: state.height,
      price: currentTotalPrice(),
      weight: build.weight,
      range: rangeText
    };
  }

  function updateCompareBadges() {
    var list = loadSavedBuilds();
    var countText = list.length + "/2";
    var modalCount = $("modal-compare-count");
    if (modalCount) modalCount.textContent = countText;

    var dockBtn = $("btn-dock-compare");
    var dockCount = $("dock-compare-count");
    if (dockBtn && dockCount) {
      dockCount.textContent = countText;
      dockBtn.hidden = list.length === 0;
    }

    var pinBtn = $("btn-pin-compare");
    if (pinBtn) {
      var code = generateConfigCode();
      var alreadyPinned = list.some(function (item) { return item.code === code; });
      pinBtn.classList.toggle("is-pinned", alreadyPinned);
      pinBtn.textContent = alreadyPinned ? "已加入对比" : "+ 对比";
    }
  }

  function pinCurrentBuildToCompare() {
    var list = loadSavedBuilds();
    var snap = createCurrentSnapshot();
    var existsIdx = list.findIndex(function (item) { return item.code === snap.code; });
    if (existsIdx !== -1) {
      list[existsIdx] = snap;
      saveSavedBuilds(list);
      showToast("当前方案已在对比列表（" + list.length + "/2）");
      return;
    }
    if (list.length >= 2) {
      list.shift();
      list.push(snap);
      saveSavedBuilds(list);
      showToast("已更新对比方案（2/2）");
    } else {
      list.push(snap);
      saveSavedBuilds(list);
      showToast("已加入对比方案（" + list.length + "/2）");
    }
  }

  function applySavedSnapshot(snap) {
    if (!snap || !BIKES[snap.bikeId]) return;
    closeModal("compare-modal");
    closeModal("config-modal");

    var applyDetails = function () {
      state.barFilter = "all";
      selectBuild(snap.buildId, false, false);
      state.barColor = BAR_COLORS[snap.barColor] ? snap.barColor : "black";
      state.wheelId = WHEELS[snap.wheelId] ? snap.wheelId : currentBuild().defaults.wheelId;
      state.tireId = TIRES[snap.tireId] ? snap.tireId : currentBuild().defaults.tireId;
      state.wall = snap.wall === "1" && currentTire().allowTanWall ? "1" : "0";
      state.drive = snap.drive === "1" ? "1" : "0";
      state.bottles["2"] = !!(currentBike().supportsExtender && !currentBuild().defaults.frameOnly && snap.extender);
      state.fullBags = !!snap.fullBags;
      state.pedals = !currentBuild().defaults.frameOnly && !!snap.pedals;
      bridge.setPedals(state.pedals);
      state.sizeKey = snap.sizeKey || state.sizeKey;
      state.height = snap.height || state.height;

      if (snap.customPaintHex) {
        state.customPaintOpen = true;
        state.customPaintHex = snap.customPaintHex;
        state.customForkHex = snap.customForkHex || snap.customPaintHex;
        state.bespokeMode = snap.bespokeMode || "solid";
        state.bespokeAccentHex = snap.bespokeAccentHex || "#151618";
        state.bespokeTexture = snap.bespokeTexture === 3 ? 3 : 0;
        $("custom-paint-panel").hidden = false;
        $("custom-frame-color").value = state.customPaintHex;
        $("custom-frame-hex").value = state.customPaintHex;
        $("custom-fork-hex").value = state.customForkHex;
        $("custom-fork-color").value = state.customForkHex;
        $("sync-fork-color").checked = state.customForkHex === state.customPaintHex;
        $("fork-color-row").hidden = $("sync-fork-color").checked || state.bespokeMode !== "solid";
        commitCustomPaint();
      } else {
        state.customPaintOpen = false;
        state.customPaintHex = null;
        state.customForkHex = null;
        $("custom-paint-panel").hidden = true;
        var presets = bridge.getPaintPresets();
        var match = presets.find(function (p) { return p.name === snap.paintName; });
        if (!bridge.ready) {
          applyStillPaint(snap.paintName);
          pendingUrlHydration = { paint: state.paintName };
        } else if (match) {
          state.paintIndex = match.index;
          bridge.selectPaintPreset(match.index);
          updatePaintActiveUI(match.index, match.name, match.finish, match.background);
        }
      }

      renderBuilds();
      renderBarColorUI();
      renderComponentsUI();
      renderAccessoriesUI();
      renderSizes();
      renderSummaryAndPills(true);

      $("studio-frame").dataset.saddle77 = /^vapor-(max|master)$/.test(state.buildId) ? "l3" : "base";
      var b = currentBuild();
      bridge.setFrameOnly(!!b.defaults.frameOnly);
      if (currentBike().id === "nomad") bridge.setNomadFork(isSuspForkBuild(currentBike(), b) ? "susp" : "rigid");
      if (!b.defaults.frameOnly) {
        if (b.barType === "drop" || b.barType === "flat") bridge.setBarType(b.barType);
        syncWheelToStudio();
        syncTireToStudio();
        bridge.setComponent("data-drive", state.drive);
        bridge.setHandlebarColor((BAR_COLORS[state.barColor] || BAR_COLORS.black).hex);
      }
      if (currentBike().supportsExtender) {
        bridge.setToggleAttr("data-bottle", "2", !!state.bottles["2"]);
      }
      bridge.setFullBags(state.fullBags, currentBike().bagIds);
      showToast("已切换至 " + snap.bikeName + " · " + snap.buildName);
    };

    if (snap.bikeId !== state.bikeId) {
      selectBike(snap.bikeId, snap.buildId, applyDetails, snap);
    } else {
      applyDetails();
    }
  }

  function renderCompareModal() {
    var body = $("compare-modal-body");
    if (!body) return;
    var list = loadSavedBuilds();

    if (list.length === 0) {
      body.innerHTML =
        '<div class="cfg-compare-empty">' +
          "<p>还没有加入对比的方案。</p>" +
          "<p>点击下方按钮，将当前选配的车型与配置固定到对比栏，最多支持 2 套方案同屏对比。</p>" +
        "</div>";
      return;
    }

    var grid = document.createElement("div");
    grid.className = "cfg-compare-grid";

    list.forEach(function (item, idx) {
      var card = document.createElement("div");
      card.className = "cfg-compare-card";
      card.innerHTML =
        '<div class="cfg-compare-card__head">' +
          "<div>" +
            '<span class="cfg-compare-card__bike">' + escapeHtml(item.bikeName) + "</span>" +
            '<h3 class="cfg-compare-card__title">' + escapeHtml(item.buildName) + "</h3>" +
            '<span class="cfg-compare-card__code">' + escapeHtml(item.code) + "</span>" +
          "</div>" +
          '<button type="button" class="cfg-icon-close" data-remove-compare="' + idx + '" aria-label="移除此对比方案">×</button>' +
        "</div>" +
        '<dl class="cfg-compare-dl">' +
          '<div class="cfg-compare-dl__row"><dt>参考总价</dt><dd>' + escapeHtml(formatPrice(item.price)) + "</dd></div>" +
          '<div class="cfg-compare-dl__row"><dt>参考重量</dt><dd>' + escapeHtml(item.weight) + "</dd></div>" +
          '<div class="cfg-compare-dl__row"><dt>参考续航</dt><dd>' + escapeHtml(item.range) + "</dd></div>" +
          '<div class="cfg-compare-dl__row"><dt>车架与把型</dt><dd>' + escapeHtml(item.barTypeLabel) + "</dd></div>" +
          (item.kitLabel ? '<div class="cfg-compare-dl__row"><dt>变速套件</dt><dd>' + escapeHtml(item.kitLabel) + '</dd></div>' : '') +
          (item.extras ? '<div class="cfg-compare-dl__row"><dt>配件</dt><dd>' + escapeHtml(item.extras) + '</dd></div>' : '') +
          '<div class="cfg-compare-dl__row"><dt>涂装与轮组</dt><dd>' + escapeHtml(item.paintName + " · " + item.wheelLabel) + "</dd></div>" +
        "</dl>" +
        '<button type="button" class="cfg-compare-card__apply" data-apply-compare="' + idx + '">切换为此方案</button>';

      grid.appendChild(card);
    });

    if (list.length === 1) {
      var emptySlot = document.createElement("div");
      emptySlot.className = "cfg-compare-card cfg-compare-card--empty";
      emptySlot.innerHTML =
        "<p>再配置一套方案加入对比<br>即可并排查看价格、套件和轮组</p>" +
        '<button type="button" class="cfg-btn-copy cfg-btn-copy--ghost" id="btn-slot-pin-current">+ 加入当前配置</button>';
      grid.appendChild(emptySlot);
    }

    body.innerHTML = "";
    body.appendChild(grid);

    body.querySelectorAll("[data-remove-compare]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.dataset.removeCompare, 10);
        var next = loadSavedBuilds();
        next.splice(i, 1);
        saveSavedBuilds(next);
        renderCompareModal();
      });
    });

    body.querySelectorAll("[data-apply-compare]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.dataset.applyCompare, 10);
        var arr = loadSavedBuilds();
        if (arr[i]) applySavedSnapshot(arr[i]);
      });
    });

    var slotPin = $("btn-slot-pin-current");
    if (slotPin) {
      slotPin.addEventListener("click", function () {
        pinCurrentBuildToCompare();
        renderCompareModal();
      });
    }
  }

  /* =========================================================================
   * 7. Sticky Step Jump-Nav Scroll Spy
   * ========================================================================= */
  var STEP_IDS = ["step-build", "step-kit", "step-paint", "step-wheels", "step-accessories", "step-size"];

  function setActiveStepNav(stepId) {
    document.querySelectorAll("[data-jump-step]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.jumpStep === stepId);
    });
  }

  function initStepNavSpy() {
    var scroller = $("cfg-rail-scroll");
    if (!scroller) return;

    function updateActiveFromScroll() {
      var scrollTop = scroller.scrollTop;
      var anchor = scrollTop + 110;
      var current = STEP_IDS[0];
      for (var i = 0; i < STEP_IDS.length; i++) {
        var el = $(STEP_IDS[i]);
        if (el && el.offsetTop <= anchor) {
          current = STEP_IDS[i];
        }
      }
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 24) {
        current = STEP_IDS[STEP_IDS.length - 1];
      }
      setActiveStepNav(current);
    }

    var ticking = false;
    scroller.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        updateActiveFromScroll();
        ticking = false;
      });
    }, { passive: true });

    document.querySelectorAll("[data-jump-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.dataset.jumpStep;
        var target = $(targetId);
        if (!target) return;
        setActiveStepNav(targetId);
        scroller.scrollTo({ top: Math.max(0, target.offsetTop - 52), behavior: "smooth" });
      });
    });
  }

  /* =========================================================================
   * 8. Actions
   * ========================================================================= */
  function syncTireToStudio() {
    var tire = currentTire();
    var effectiveWall = tire.allowTanWall ? state.wall : "0";
    state.wall = effectiveWall;
    bridge.setComponent("data-width", tire.width);
    bridge.setComponent("data-tread", tire.tread);
    bridge.setComponent("data-wall", effectiveWall);
  }

  function syncWheelToStudio() {
    var wheel = currentWheel();
    var build = currentBuild();
    if (build.kit) bridge.setComponent("data-groupset", build.kit);
    bridge.setComponent("data-wheel", wheel.studioWheel);
    if (Number(wheel.studioWheel) < 3) bridge.setComponent("data-transfer", "0");
    bridge.setPedals(state.pedals);
  }

  function commitCustomPaint() {
    var frameColorEl = $("custom-frame-color");
    var frameHexEl = $("custom-frame-hex");
    var forkColorEl = $("custom-fork-color");
    var forkHexEl = $("custom-fork-hex");
    var syncForkEl = $("sync-fork-color");

    var fHex = normalizeHex(frameHexEl.value) || frameColorEl.value.toUpperCase();
    var kHex = syncForkEl.checked ? fHex : (normalizeHex(forkHexEl.value) || forkColorEl.value.toUpperCase());
    state.customPaintHex = fHex;
    state.customForkHex = kHex;
    frameColorEl.value = fHex;
    frameHexEl.value = fHex;
    forkColorEl.value = kHex;
    forkHexEl.value = kHex;
    bridge.applyCustomPaint(fHex, kHex, {
      mode: state.bespokeMode,
      primaryHex: fHex,
      accentHex: state.bespokeAccentHex,
      finish: "gloss",
      decalHex: contrastDecalHex(fHex),
      split: 50,
      texture: state.bespokeTexture
    });
    renderBespokeControls();
    updateCustomPaintReadout();
  }

  function selectBuild(buildId, sync3D, isUserClick) {
    var bike = currentBike();
    var prevBuild = currentBuild();
    var build = bike.builds.find(function (b) { return b.id === buildId; });
    if (!build) return;

    var barTypeChanged = prevBuild && prevBuild.barType !== build.barType && build.barType !== "frame";

    state.buildId = build.id;
    $("studio-frame").dataset.saddle77 = /^vapor-(max|master)$/.test(state.buildId) ? "l3" : "base";
    if (isUserClick || !prevBuild || prevBuild.id !== build.id) {
      state.wheelId = build.defaults.wheelId;
      state.tireId = build.defaults.tireId;
      state.wall = build.defaults.wall;
      state.drive = build.defaults.drive;
    }

    if (build.defaults.frameOnly) {
      state.bottles["2"] = false;
      state.pedals = false;
      if (sync3D) bridge.setPedals(false);
    }
    if (build.defaults.frameOnly && state.weighing) toggleWeighMode(false);
    if (build.defaults.frameOnly && state.kinetic) {
      state.kinetic = false;
      bridge.setKinetic(false);
    }

    renderBuilds();
    renderComponentsUI();
    renderAccessoriesUI();
    renderStageControls();
    renderSummaryAndPills(!!isUserClick);

    if (sync3D) {
      bridge.setFrameOnly(!!build.defaults.frameOnly);
      if (bike.id === "oi" && build.id !== "oi-limited" && !state.customPaintHex && !(pendingUrlHydration && pendingUrlHydration.paint)) {
        var choices = bridge.getPaintPresets();
        if (choices.some(function (paint) { return paint.active && paint.name === "甲壳虫"; })) {
          var ordinary = choices.find(function (paint) { return paint.name === (build.id === "oi-elite" ? "夜空" : "冰川"); });
          if (ordinary) {
            bridge.selectPaintPreset(ordinary.index);
            state.paintIndex = ordinary.index;
            updatePaintActiveUI(ordinary.index, ordinary.name, ordinary.finish, ordinary.background, ordinary.hex);
          }
        }
      }
      if (build.id === "oi-limited" && (!prevBuild || prevBuild.id !== build.id || !isUserClick) &&
          !state.customPaintHex && !(pendingUrlHydration && pendingUrlHydration.paint)) {
        var limited = bridge.getPaintPresets().find(function (paint) { return paint.name === "甲壳虫"; });
        if (limited && !limited.active) {
          bridge.selectPaintPreset(limited.index);
          state.paintIndex = limited.index;
          updatePaintActiveUI(limited.index, limited.name, limited.finish, limited.background, limited.hex);
        }
      }
      if (bike.id === "nomad") {
        bridge.setNomadFork(isSuspForkBuild(bike, build) ? "susp" : "rigid");
      }
      if (!build.defaults.frameOnly) {
        if (build.barType === "drop" || build.barType === "flat") {
          bridge.setBarType(build.barType);
        }
        syncWheelToStudio();
        syncTireToStudio();
        bridge.setComponent("data-drive", state.drive);
        bridge.setHandlebarColor((BAR_COLORS[state.barColor] || BAR_COLORS.black).hex);
        if (isUserClick && barTypeChanged) {
          choreographCamera("frame", "front");
        }
      } else if (isUserClick) {
        choreographCamera("reset", "default");
      }
    }
  }

  // switchPaint31: the studio remembers each bike's preset independently.
  // Save only a settled model. A pending thumbnail is not a paint choice.
  var lastStudioPaint31 = Object.create(null);
  // Mirror the studio's temporary removal of an already selected extender on Oi!.
  // Per page only. A bare frame clears it, and a stored build has priority.
  var parkedExtender31 = false;
  function nextStudioPaint31(bikeId, build, saved) {
    if ($("cfg-stage").classList.contains("no-preview")) return state.paintName;
    var doc = bridge._doc();
    if (bridge.ready && $("stage-cover").hidden && doc && doc.body &&
        doc.body.dataset.bike === currentBike().studioIndex &&
        !state.customPaintOpen && !state.customPaintHex) {
      var active = bridge.getPaintPresets().find(function (p) { return p.active; });
      if (active) lastStudioPaint31[state.bikeId] = active.name;
    }
    if (saved && saved.paintName && !saved.customPaintHex) {
      if (saved.paintName === "错位") return "分裂";
      if (saved.paintName === "变色龙") return "甲壳虫";
      return saved.paintName;
    }
    var paint = lastStudioPaint31[bikeId];
    // Match selectBuild's Limited / regular Oi! rule without clicking a preset.
    if (build.id === "oi-limited") return "甲壳虫";
    if (bikeId === "oi" && paint === "甲壳虫") return build.id === "oi-elite" ? "夜空" : "冰川";
    return paint; // stillPaintRow supplies the first preset on a new bike.
  }

  function selectBike(bikeId, overrideBuildId, afterSettled, saved31) {
    if (!BIKES[bikeId]) return;
    if (bikeId === state.bikeId) {
      if (overrideBuildId) {
        state.barFilter = "all";
        selectBuild(overrideBuildId, true, true);
        scrollActiveBuildIntoView(false);
      }
      if (afterSettled) afterSettled();
      return;
    }

    pendingUrlHydration = null;
    var nextBike = BIKES[bikeId];
    var targetBuild =
      (overrideBuildId && nextBike.builds.find(function (b) { return b.id === overrideBuildId; })) ||
      nextBike.builds.find(function (b) { return b.id === nextBike.defaultBuildId; }) ||
      nextBike.builds[0];

    var targetPaint31 = nextStudioPaint31(bikeId, targetBuild, saved31);
    state.bikeId = bikeId;
    state.buildId = targetBuild.id;
    $("studio-frame").dataset.saddle77 = /^vapor-(max|master)$/.test(state.buildId) ? "l3" : "base";
    state.barFilter = "all";
    state.customPaintOpen = false;
    state.customPaintHex = null;
    state.customForkHex = null;
    applyStillPaint(targetPaint31);
    $("custom-paint-panel").hidden = true;
    state.exploded = false;
    state.fullBags = false;
    state.turntable = false;
    if (state.kinetic) {
      state.kinetic = false;
      bridge.setKinetic(false);
    }
    state.view = "default";
    state.manualOrbit = false;
    state.mobTrayMode = null;

    if (!nextBike.supportsExtender) {
      parkedExtender31 = !!(bridge.ready && !$("cfg-stage").classList.contains("no-preview") && state.bottles["2"]);
      state.bottles["2"] = false;
    } else {
      if (targetBuild.defaults.frameOnly) state.bottles["2"] = false;
      else if (saved31) state.bottles["2"] = !!saved31.extender;
      else if (parkedExtender31) state.bottles["2"] = true;
      parkedExtender31 = false;
    }

    var rec = recommendedSizeForHeight(nextBike, state.height);
    state.sizeKey = rec.key;

    try {
      var u = new URL(window.location.href);
      u.searchParams.set("bike", bikeId);
      if (overrideBuildId) u.searchParams.set("build", targetBuild.id);
      else u.searchParams.delete("build");
      window.history.replaceState(null, "", u.pathname + u.search);
    } catch (e) {}

    var scroller = $("cfg-rail-scroll");
    if (scroller) scroller.scrollTo({ top: 0, behavior: "auto" });
    setActiveStepNav("step-build");

    renderTopBikes();
    renderModelHeader();
    renderBuilds();
    renderSizes();
    renderStageControls();
    selectBuild(targetBuild.id, false, true);
    if ($("cfg-stage").classList.contains("no-preview")) {
      showUnavailable();
      if (afterSettled) afterSettled();
      return;
    }
    coverStage();
    setStageLoading("正在载入 " + nextBike.name + "…");

    bridge.switchBike(bikeId, function () {
      if (state.bikeId !== bikeId) return;
      setStageLoading("");
      var presets = bridge.getPaintPresets();
      var hasActivePreset = presets.some(function (p) { return p.active; });
      if (!hasActivePreset && presets[0]) {
        bridge.selectPaintPreset(presets[0].index);
      }
      renderPaintSwatches();
      if (state.weighing) {
        bridge.setWeighMode(true, state.scene);
      } else {
        bridge.setScene(state.scene || "1");
      }
      bridge.setFullBags(false, nextBike.bagIds);
      selectBuild(state.buildId, true, false);
      // fitAfterModel31: align the settled configuration with its full-bike label before uncovering it.
      // This is confined to the configurator. The standalone studio keeps its matched close-up.
      if (state.view === "default" && !state.manualOrbit && !state.weighing && !state.exploded && !state.turntable && !state.kinetic) {
        var viewer31 = bridge._win();
        if (viewer31 && viewer31.ready && typeof viewer31.view === "function") {
          viewer31.view();
          state.lastCameraZone = "reset";
        }
      }
      // A user can turn the extender on or off while the target model is loading.
      // Apply that current choice before reading back the mounted bike.
      if (nextBike.supportsExtender && !currentBuild().defaults.frameOnly) {
        bridge.setToggleAttr("data-bottle", "2", !!state.bottles["2"]);
      }
      var liveBottles = bridge.readBottleStates();
      if (liveBottles) {
        state.bottles["0"] = liveBottles["0"];
        state.bottles["1"] = liveBottles["1"];
        state.bottles["2"] = nextBike.supportsExtender && !currentBuild().defaults.frameOnly && liveBottles["2"];
        renderAccessoriesUI();
        renderSummaryAndPills(false);
      }
      if (afterSettled) afterSettled();
      requestAnimationFrame(function () {
        if (state.bikeId === bikeId) revealStage();
      });
    });
  }

  function setWeightPopoverOpen(open) {
    var pop = $("weight-popover");
    var chip = $("btn-weight-detail");
    pop.hidden = !open;
    chip.setAttribute("aria-expanded", String(open));
    if (open) {
      pop.scrollTop = 0;
      renderWeightPopover();
    }
  }

  function toggleWeighMode(forceState) {
    var next = typeof forceState === "boolean" ? forceState : !state.weighing;
    if (next && currentBuild().defaults.frameOnly) return;
    state.weighing = next;
    state.turntable = false;
    if (next) {
      state.exploded = false;
      if (state.kinetic) {
        state.kinetic = false;
        bridge.setKinetic(false);
      }
    }
    renderStageControls();
    bridge.setWeighMode(next, state.scene);
  }

  function toggleKinetic(forceState) {
    if (!bridge.hasApi("setKinetic58")) return;
    var next = typeof forceState === "boolean" ? forceState : !state.kinetic;
    if (next) {
      if (currentBuild().defaults.frameOnly) {
        showToast("车架组模式下暂无轮组与传动可运转");
        return;
      }
      if (state.exploded) {
        state.exploded = false;
        bridge.toggleExplode();
      }
      if (state.weighing) {
        state.weighing = false;
        bridge.setScene(state.scene);
      }
    }
    state.kinetic = next;
    renderStageControls();
    bridge.setKinetic(next);
  }

  var softboxRaf = 0;
  function sweepSoftbox90() {
    if (!bridge.hasApi("setSoftboxAngle58")) return;
    if (softboxRaf) cancelAnimationFrame(softboxRaf);
    var startDeg = state.softboxAngle || 0;
    var targetDeg = (startDeg + 90) % 360;
    var btn = $("btn-softbox");
    if (btn) {
      btn.classList.remove("is-sweeping");
      void btn.offsetWidth;
      btn.classList.add("is-sweeping");
    }
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      state.softboxAngle = targetDeg;
      bridge.setSoftboxAngle(targetDeg);
      showDeltaChip("扫光 " + targetDeg + "°", true);
      return;
    }
    var startTime = performance.now();
    var duration = 480;
    function step(now) {
      var t = Math.min(1, (now - startTime) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      var cur = (startDeg + 90 * eased) % 360;
      bridge.setSoftboxAngle(cur);
      if (t < 1) {
        softboxRaf = requestAnimationFrame(step);
      } else {
        softboxRaf = 0;
        state.softboxAngle = targetDeg;
        bridge.setSoftboxAngle(targetDeg);
        if (btn) btn.classList.remove("is-sweeping");
      }
    }
    softboxRaf = requestAnimationFrame(step);
    showDeltaChip("扫光 " + targetDeg + "°", true);
  }

  function triggerPulseFork() {
    if (!isSuspForkBuild(currentBike(), currentBuild()) || !bridge.hasApi("pulseFork58")) return;
    if (state.exploded) {
      state.exploded = false;
      bridge.toggleExplode();
      renderStageControls();
    }
    if (state.weighing) {
      state.weighing = false;
      bridge.setScene(state.scene);
      renderStageControls();
    }
    var btn = $("btn-pulse-fork");
    if (btn) {
      btn.classList.remove("is-pulsing");
      void btn.offsetWidth;
      btn.classList.add("is-pulsing");
      setTimeout(function () { btn.classList.remove("is-pulsing"); }, 600);
    }
    bridge.pulseFork();
    showDeltaChip("40mm 气压避震行程", false);
  }

  function selectScene(sceneId) {
    state.scene = sceneId;
    if (state.weighing) {
      state.weighing = false;
    }
    renderStageControls();
    bridge.setScene(sceneId);
  }

  function selectView(viewId) {
    if(currentBuild().defaults.frameOnly && viewId==="drivetrain")return;
    state.view = viewId;
    state.turntable = false;
    state.lastCameraZone = viewId === "default" ? "reset" : viewId;
    state.manualOrbit = false;
    renderStageControls();
    bridge.setCameraView(viewId);
  }

  function toggleTurntable(forceState) {
    var next = typeof forceState === "boolean" ? forceState : !state.turntable;
    if (next && state.weighing) {
      state.weighing = false;
      bridge.setScene(state.scene);
    }
    state.turntable = next;
    renderStageControls();
    bridge.setTurntable(next, false);
  }

  function setSheetExpanded(expanded) {
    state.sheetExpanded = !!expanded;
    $("cfg-app").classList.toggle("is-sheet-expanded", state.sheetExpanded);
    $("cfg-rail").classList.toggle("is-expanded", state.sheetExpanded);
    var handle = $("btn-sheet-toggle");
    if (handle) handle.setAttribute("aria-expanded", String(state.sheetExpanded));
    if (state.sheetExpanded) {
      state.mobTrayMode = null;
      renderMobTray();
    }
    setTimeout(function () { bridge._forceRecenter(); }, 300);
  }

  function openAdvisor() {
    if (!window.CosmosAdvisor || typeof window.CosmosAdvisor.open !== "function") {
      showToast("选车顾问模块加载中，请稍候再试");
      return;
    }
    window.CosmosAdvisor.open({
      theme: isDarkStage() ? "dark" : "light",
      onApply: function (pick) {
        if (!pick || !pick.bike) return;
        var bikeObj = BIKES[pick.bike];
        var buildObj = bikeObj && bikeObj.builds.find(function (b) { return b.id === pick.buildId; });
        selectBike(pick.bike, pick.buildId, function () {
          if (buildObj && (buildObj.barType === "drop" || buildObj.barType === "flat")) {
            bridge.setBarType(buildObj.barType);
          }
          choreographCamera("frame", "front");
        });
        if (bikeObj && buildObj) {
          showToast("已为你切换至 " + bikeObj.name + " · " + buildObj.name);
        }
      }
    });
  }

  // Read at click time so a previous WeChat dialog cannot supply a stale build.
  window.CosmosCurrentBuild = function () {
    var b = currentBuild();
    return {
      bikeId: currentBike().id,
      summary: currentBike().name + " · " + b.shortName + " · " + formatSizeLabel(currentSize()) + " · " + formatPrice(currentTotalPrice()),
      sheet: buildPlainTextSheet()
    };
  };

  var dialogStack = [];
  function openModal(id) {
    var el = $(id);
    if (!el) return;
    if (id === "config-modal") renderConfigModal();
    if (id === "wechat-modal") renderWechatModal();
    if (id === "compare-modal") renderCompareModal();
    if (el.hidden) {
      el.returnFocus = document.activeElement;
      dialogStack.push(el);
    }
    el.hidden = false;
    var inner = el.querySelector(".cfg-modal__body");
    if (inner) inner.scrollTop = 0;
    var first = el.querySelector("[data-close-modal]");
    if (first) first.focus({preventScroll:true});
  }

  function closeModal(id) {
    var el = $(id);
    if (!el || el.hidden) return;
    el.hidden = true;
    dialogStack = dialogStack.filter(function (d) {return d !== el;});
    if (el.returnFocus && el.returnFocus.isConnected) el.returnFocus.focus({preventScroll:true});
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  function hydrateUrlOverridesOnReady() {
    var h = pendingUrlHydration;
    if (!h) return;
    pendingUrlHydration = null;

    if (h.scene && h.scene !== "1") {
      bridge.setScene(h.scene);
    }

    if (h.paint === "custom" || h.hex) {
      var fHex = h.hex || "#D9DDE3";
      var kHex = h.fork || fHex;
      if (h.bmode) state.bespokeMode = h.bmode;
      if (h.ahex) state.bespokeAccentHex = h.ahex;
      if (h.btex === 3 || h.btex === 0) state.bespokeTexture = h.btex;
      $("custom-frame-color").value = fHex;
      $("custom-frame-hex").value = fHex;
      $("custom-fork-color").value = kHex;
      $("custom-fork-hex").value = kHex;
      $("sync-fork-color").checked = (kHex === fHex);
      $("fork-color-row").hidden = (kHex === fHex) || (bridge.hasApi("setBespoke58") && state.bespokeMode !== "solid");
      $("custom-paint-panel").hidden = false;
      state.customPaintOpen = true;
      state.customPaintHex = fHex;
      state.customForkHex = kHex;
      commitCustomPaint();
    } else if (h.paint) {
      var presets = bridge.getPaintPresets();
      var match = presets.find(function (p) { return p.name === h.paint; });
      if (match) {
        state.paintIndex = match.index;
        bridge.selectPaintPreset(match.index);
        updatePaintActiveUI(match.index, match.name, match.finish, match.background, match.hex);
      }
    }

    if (!currentBuild().defaults.frameOnly) {
      syncWheelToStudio();
      syncTireToStudio();
      bridge.setComponent("data-drive", state.drive);
      bridge.setHandlebarColor((BAR_COLORS[state.barColor] || BAR_COLORS.black).hex);
      renderComponentsUI();
      renderBarColorUI();
    }

    if (state.fullBags) {
      bridge.setFullBags(true, currentBike().bagIds);
      renderAccessoriesUI();
    }
  }

  /* =========================================================================
   * 9. Boot & Event Bindings
   * ========================================================================= */
  applyStillPaint(qPaint);
  var bridge = new StudioBridge($("studio-frame"), {
    onReady: function () {
      var currentDoc=bridge._doc();
      if(currentDoc && currentDoc.body.dataset.bike!==currentBike().studioIndex){
        bridge.switchBike(state.bikeId,bridge.hooks.onReady);
        return;
      }
      setStageLoading("");
      renderPaintSwatches();
      renderStageControls();
      renderBespokeControls();
      selectBuild(state.buildId, true, false);
      if (state.bottles["2"] && currentBike().supportsExtender) {
        bridge.setToggleAttr("data-bottle", "2", true);
      }
      hydrateUrlOverridesOnReady();
      requestAnimationFrame(function () {
        var doc = bridge._doc();
        if (doc && doc.body && doc.body.dataset.bike === currentBike().studioIndex) revealStage();
      });
    },
    onExplodeChange: function (pressed, text) {
      state.exploded = pressed;
      if (pressed && state.kinetic) {
        state.kinetic = false;
        bridge.setKinetic(false);
      }
      if (text === "准备中…") {
        setStageLoading("正在载入爆炸图模型…");
      } else {
        setStageLoading("");
      }
      renderStageControls();
    },
    onLoadingChange: function (msg) {
      setStageLoading(msg);
    },
    onUserOrbitStart: function () {
      state.manualOrbit = true;
      state.view = "orbit";
      renderStageControls();
    },
    onTurntableStop: function () {
      if (state.turntable) {
        state.turntable = false;
        renderStageControls();
      }
    }
  });

  function bindEvents() {
    document.querySelectorAll("[data-bike-switch]").forEach(function (btn) {
      btn.addEventListener("click", function () { selectBike(btn.dataset.bikeSwitch); });
    });

    document.querySelectorAll("[data-bar-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.dataset.barFilter;
        state.barFilter = filter;
        var bike = currentBike();
        var cur = currentBuild();
        if (filter !== "all" && cur.barType !== filter) {
          var firstMatch = bike.builds.find(function (b) { return b.barType === filter; });
          if (firstMatch) {
            selectBuild(firstMatch.id, true, true);
            return;
          }
        }
        renderBuilds();
      });
    });

    /* Advisor triggers (topbar + Step 01) */
    var topAdvisor = $("btn-top-advisor");
    var stepAdvisor = $("btn-step-advisor");
    if (topAdvisor) topAdvisor.addEventListener("click", openAdvisor);
    if (stepAdvisor) stepAdvisor.addEventListener("click", openAdvisor);

    /* P0-1: Both topbar 咨询 and bottom dock 微信咨询 open upgraded wechat-modal directly! */
    $("btn-pm-wechat").addEventListener("click", function () { openModal("wechat-modal"); });
    $("btn-footer-wechat").addEventListener("click", function () { openModal("wechat-modal"); });
    $("btn-open-sheet").addEventListener("click", function () { openModal("config-modal"); });

    /* Compare modal triggers */
    var dockCompare = $("btn-dock-compare");
    if (dockCompare) dockCompare.addEventListener("click", function () { openModal("compare-modal"); });
    var modalCompare = $("btn-modal-compare");
    if (modalCompare) modalCompare.addEventListener("click", function () { openModal("compare-modal"); });
    var pinCompareBtn = $("btn-pin-compare");
    if (pinCompareBtn) pinCompareBtn.addEventListener("click", pinCurrentBuildToCompare);
    var comparePinCurrent = $("btn-compare-pin-current");
    if (comparePinCurrent) {
      comparePinCurrent.addEventListener("click", function () {
        pinCurrentBuildToCompare();
        renderCompareModal();
      });
    }

    /* 1080×1920 Studio Poster Generator */
    var savePosterBtn = $("btn-save-poster");
    if (savePosterBtn) {
      savePosterBtn.addEventListener("click", function () {
        if (!window.CosmosPoster || typeof window.CosmosPoster.generate !== "function") {
          showToast("海报生成模块加载中，请稍候");
          return;
        }
        var labelSpan = savePosterBtn.querySelector("span");
        var origLabel = labelSpan ? labelSpan.textContent : "保存专属海报";
        savePosterBtn.disabled = true;
        if (labelSpan) labelSpan.textContent = "正在生成海报…";

        window.CosmosPoster.generate(state, $("studio-frame"), {
          buildCode: generateConfigCode(),
          fallbackImageUrl: stillPhoto30(),
          shareUrl: buildShareUrl(),
          theme: isDarkStage() ? "dark" : "light"
        }).then(function () {
          savePosterBtn.disabled = false;
          if (labelSpan) labelSpan.textContent = origLabel;
        }).catch(function () {
          savePosterBtn.disabled = false;
          if (labelSpan) labelSpan.textContent = origLabel;
          showToast("海报生成失败，请重试");
        });
      });
    }

    document.querySelectorAll("[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () { selectView(btn.dataset.view); });
    });

    document.querySelectorAll("[data-scene]").forEach(function (btn) {
      btn.addEventListener("click", function () { selectScene(btn.dataset.scene); });
    });

    var ttBtn = $("btn-turntable");
    if (ttBtn) ttBtn.addEventListener("click", function () { toggleTurntable(); });

    var kinBtn = $("btn-kinetic");
    if (kinBtn) kinBtn.addEventListener("click", function () { toggleKinetic(); });

    var softboxBtn = $("btn-softbox");
    if (softboxBtn) softboxBtn.addEventListener("click", function () { sweepSoftbox90(); });

    var forkBtn = $("btn-pulse-fork");
    if (forkBtn) forkBtn.addEventListener("click", function () { triggerPulseFork(); });

    var onExplodeClick = function () {
      if (state.weighing) {
        state.weighing = false;
        bridge.setScene(state.scene);
      }
      state.turntable = false;
      var nextExplode = !state.exploded;
      if (nextExplode && state.kinetic) {
        state.kinetic = false;
        bridge.setKinetic(false);
      }
      state.exploded = nextExplode;
      renderStageControls();
      bridge.toggleExplode();
    };
    $("btn-explode").addEventListener("click", onExplodeClick);
    $("mob-btn-explode").addEventListener("click", onExplodeClick);

    $("btn-weigh").addEventListener("click", function () {
      setWeightPopoverOpen(false);
      $("btn-weight-detail").focus({ preventScroll: true });
      toggleWeighMode();
    });

    /* P1-5: Mobile Floating Horizontal Picker Trays (zero blind cycling!) */
    $("mob-btn-scene").addEventListener("click", function (e) {
      e.stopPropagation();
      state.mobTrayMode = state.mobTrayMode === "scene" ? null : "scene";
      renderMobTray();
    });

    $("mob-btn-view").addEventListener("click", function (e) {
      e.stopPropagation();
      state.mobTrayMode = state.mobTrayMode === "view" ? null : "view";
      renderMobTray();
    });

    document.addEventListener("click", function (e) {
      if (!state.mobTrayMode) return;
      var tray = $("mob-stage-tray");
      var dock = document.querySelector(".cfg-mob-dock");
      if (tray && !tray.contains(e.target) && dock && !dock.contains(e.target)) {
        state.mobTrayMode = null;
        renderMobTray();
      }
    });

    /* P0-3: Interactive Mobile Sheet Handle (Tap + Vertical Swipe) */
    var sheetHandle = $("btn-sheet-toggle");
    if (sheetHandle) {
      var touchStartY = 0;
      var swiped = false;
      sheetHandle.addEventListener("click", function () {
        if (swiped) {
          swiped = false;
          return;
        }
        setSheetExpanded(!state.sheetExpanded);
      });
      sheetHandle.addEventListener("touchstart", function (e) {
        if (e.touches && e.touches[0]) {
          touchStartY = e.touches[0].clientY;
          swiped = false;
        }
      }, { passive: true });
      sheetHandle.addEventListener("touchend", function (e) {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dy) > 24) {
          swiped = true;
          setSheetExpanded(dy < 0);
        }
      }, { passive: true });
    }

    $("btn-weight-detail").addEventListener("click", function () {
      setWeightPopoverOpen($("weight-popover").hidden);
    });
    $("btn-close-weight-pop").addEventListener("click", function () {
      setWeightPopoverOpen(false);
    });

    // Step 02: Custom Paint, Progressive RC3 Bespoke & Handlebar Color
    document.querySelectorAll("[data-bespoke-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.dataset.bespokeMode;
        if (mode !== "solid" && mode !== "fade" && mode !== "split") return;
        state.bespokeMode = mode;
        state.customPaintOpen = true;
        commitCustomPaint();
      });
    });

    document.querySelectorAll("[data-accent-hex]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var hex = normalizeHex(btn.dataset.accentHex);
        if (!hex) return;
        state.bespokeAccentHex = hex;
        if (state.bespokeMode === "solid") {
          state.bespokeMode = "fade";
        }
        state.customPaintOpen = true;
        commitCustomPaint();
      });
    });

    var carbonTexBtn = $("btn-bespoke-carbon");
    if (carbonTexBtn) {
      carbonTexBtn.addEventListener("click", function () {
        state.bespokeTexture = state.bespokeTexture === 3 ? 0 : 3;
        state.customPaintOpen = true;
        commitCustomPaint();
      });
    }

    window.addEventListener("resize", function () {
      bridge.syncQuality(false);
    }, { passive: true });

    var frameColorEl = $("custom-frame-color");
    var frameHexEl = $("custom-frame-hex");
    var forkColorEl = $("custom-fork-color");
    var forkHexEl = $("custom-fork-hex");
    var syncForkEl = $("sync-fork-color");

    frameColorEl.addEventListener("input", function () {
      frameHexEl.value = frameColorEl.value.toUpperCase();
      commitCustomPaint();
    });
    frameHexEl.addEventListener("change", function () {
      var valid = normalizeHex(frameHexEl.value);
      if (valid) {
        frameHexEl.value = valid;
        frameColorEl.value = valid;
        commitCustomPaint();
      } else {
        frameHexEl.value = frameColorEl.value.toUpperCase();
      }
    });
    syncForkEl.addEventListener("change", function () {
      $("fork-color-row").hidden = syncForkEl.checked;
      if (state.customPaintHex || state.customPaintOpen) commitCustomPaint();
    });
    forkColorEl.addEventListener("input", function () {
      forkHexEl.value = forkColorEl.value.toUpperCase();
      commitCustomPaint();
    });
    forkHexEl.addEventListener("change", function () {
      var valid = normalizeHex(forkHexEl.value);
      if (valid) {
        forkHexEl.value = valid;
        forkColorEl.value = valid;
        commitCustomPaint();
      } else {
        forkHexEl.value = forkColorEl.value.toUpperCase();
      }
    });

    document.querySelectorAll("[data-bar-color]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.dataset.barColor;
        if (!BAR_COLORS[key]) return;
        state.barColor = key;
        renderBarColorUI();
        bridge.setHandlebarColor(BAR_COLORS[key].hex);
        choreographCamera("cockpit", "cockpit");
      });
    });

    // Step 03: Wheels, Tires, Crankset, Pedals
    document.querySelectorAll("[data-wheel-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.dataset.wheelId;
        if (!WHEELS[id]) return;
        state.wheelId = id;
        renderComponentsUI();
        syncWheelToStudio();
        choreographCamera("wheels");
      });
    });

    document.querySelectorAll("[data-tire-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.dataset.tireId;
        if (!TIRES[id]) return;
        state.tireId = id;
        if (!TIRES[id].allowTanWall) state.wall = "0";
        renderComponentsUI();
        syncTireToStudio();
        choreographCamera("wheels");
      });
    });

    document.querySelectorAll("[data-wall]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!currentTire().allowTanWall) return;
        state.wall = btn.dataset.wall;
        renderComponentsUI();
        syncTireToStudio();
        choreographCamera("wheels");
      });
    });

    document.querySelectorAll("[data-drive]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.drive = btn.dataset.drive;
        renderComponentsUI();
        bridge.setComponent("data-drive", state.drive);
        choreographCamera("drivetrain", "drivetrain");
      });
    });

    $("btn-pedals").addEventListener("click", function () {
      state.pedals = !state.pedals;
      renderComponentsUI();
      bridge.setPedals(state.pedals);
      if (state.pedals) choreographCamera("drivetrain", "drivetrain");
    });

    // Step 04: Dual Battery (+¥1,999, down-tube mounted) & Full Bags
    $("btn-extender").addEventListener("click", function () {
      if (!currentBike().supportsExtender || currentBuild().defaults.frameOnly) return;
      var next = !state.bottles["2"];
      state.bottles["2"] = next;
      var build = currentBuild();
      var addedKm = build.rangeKm ? (200 - build.rangeKm) : 65;
      showDeltaChip(next ? ("+" + addedKm + "km 双电") : "单电模式", !next);
      renderAccessoriesUI();
      renderSummaryAndPills(true);
      bridge.setToggleAttr("data-bottle", "2", next);
      if (next) choreographCamera("downtube");
    });

    $("btn-full-bags").addEventListener("click", function () {
      var next = !state.fullBags;
      state.fullBags = next;
      renderAccessoriesUI();
      renderWeightPopover();
      bridge.setFullBags(next, currentBike().bagIds);
      if (next) choreographCamera("frame", "front");
    });

    // Step 05: Height slider
    $("height-slider").addEventListener("input", function (e) {
      state.height = parseInt(e.target.value, 10) || 174;
      var rec = recommendedSizeForHeight(currentBike(), state.height);
      state.sizeKey = rec.key;
      renderSizes();
    });

    // Modal copy actions
    $("btn-copy-config").addEventListener("click", function () {
      copyText(buildPlainTextSheet()).then(function () {
        showToast("已复制完整配置单，可直接发给产品经理");
      });
    });

    $("btn-wechat-copy").addEventListener("click", function () {
      copyText(buildPlainTextSheet()).then(function () {
        showToast("已复制配置单，微信扫码发送给产品经理");
      });
    });

    $("btn-copy-link").addEventListener("click", function () {
      copyText(buildShareUrl()).then(function () {
        showToast("已复制当前完整选配链接");
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () { closeModal(btn.dataset.closeModal); });
    });

    ["config-modal", "wechat-modal", "compare-modal"].forEach(function (id) {
      var backdrop = $(id);
      if (!backdrop) return;
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) closeModal(id);
      });
    });

    document.addEventListener("keydown", function (e) {
      if ($("cp-close-btn") || document.querySelector(".ca-backdrop")) return;
      var top = dialogStack[dialogStack.length - 1];
      if (top && e.key === "Tab") {
        var buttons = Array.from(top.querySelectorAll("button:not([disabled]), a[href], input:not([disabled])")).filter(function (b) {return b.getClientRects().length;});
        var first = buttons[0], last = buttons[buttons.length - 1];
        if (first && (e.shiftKey ? document.activeElement === first : document.activeElement === last)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
      if (e.key === "Escape") {
        if (top) { closeModal(top.id); return; }
        setWeightPopoverOpen(false);
        if (state.mobTrayMode) {
          state.mobTrayMode = null;
          renderMobTray();
        }
      }
    });
  }

  function init() {
    if (!initialSizeObj) {
      var rec = recommendedSizeForHeight(currentBike(), state.height);
      state.sizeKey = rec.key;
    }

    renderTopBikes();
    renderModelHeader();
    renderBuilds();
    renderBarColorUI();
    renderComponentsUI();
    renderAccessoriesUI();
    renderSizes();
    renderStageControls();
    renderSummaryAndPills(false);
    updateCompareBadges();
    initStepNavSpy();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
