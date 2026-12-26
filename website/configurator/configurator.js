(function () {
  "use strict";

  /* =========================================================================
   * 1. Product Catalog & Options (3 Published Bikes ONLY — Zero Unreleased SKUs)
   * ========================================================================= */
  var EXTENDER_PRICE = 1999;

  var WHEELS = {
    "illusion-4550": { id: "illusion-4550", label: "illusion 4550", shortLabel: "illusion 4550", code: "4550", studioWheel: "1" },
    "illusion-c50": { id: "illusion-c50", label: "illusion C50", shortLabel: "illusion C50", code: "C50", studioWheel: "0" },
    "illusion-c40": { id: "illusion-c40", label: "illusion C40", shortLabel: "illusion C40", code: "C40", studioWheel: "2" },
    "illusion-g45": { id: "illusion-g45", label: "illusion G45", shortLabel: "illusion G45", code: "G45", studioWheel: "3" },
    "da-c50-new": { id: "da-c50-new", label: "SHIMANO DURA-ACE C50（新款）", shortLabel: "DURA-ACE C50", code: "DAC50N", studioWheel: "0" },
    "da-c50-classic": { id: "da-c50-classic", label: "SHIMANO DURA-ACE C50（经典款）", shortLabel: "DURA-ACE C50 经典", code: "DAC50C", studioWheel: "0" }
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

  var PAINT_FINISHES = {
    "夜空": "黑色白标 · 手工烤漆",
    "月光": "珍珠白 · 手工烤漆",
    "冰川": "碎冰银蓝标 · 手工烤漆",
    "海洋": "浅蓝白标 · 手工烤漆",
    "恒星": "黑金配色 · 手工烤漆",
    "镜面银": "镜面银蓝标 · 金属漆",
    "错位": "激流碎冰 · 限定工艺",
    "收束": "激流碎冰 · 限定工艺",
    "银流": "激流银黑 · 限定工艺",
    "金银": "左金右银 · 双色手工",
    "冲刷": "激流银纹 · 限定工艺",
    "藏蓝": "深蓝车架 · 白前叉",
    "甲壳虫": "深红转绿 · 限定变色龙"
  };

  var DARK_SCENES = { "0": true, "4": true };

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
        { key: "S", label: "S", range: "157–170cm", min: 157, max: 170, ideal: 164, reach: "379mm", stack: "548mm" },
        { key: "M", label: "M", range: "168–180cm", min: 168, max: 180, ideal: 174, reach: "391mm", stack: "554mm" },
        { key: "L", label: "L", range: "175–185cm", min: 175, max: 185, ideal: 180, reach: "405mm", stack: "575mm" },
        { key: "XL", label: "XL", range: "178–188cm", min: 178, max: 188, ideal: 184, reach: "418mm", stack: "589mm" }
      ],
      builds: [
        {
          id: "vapor-flat-mech",
          shortCode: "FM",
          barType: "flat",
          name: "平把机械",
          shortName: "平把机械",
          price: 23999,
          spec: "Shimano CUES 11速 · illusion 4550 碳轮",
          weight: "约11.2kg",
          badgeWeight: "11.2kg",
          rangeSingle: "单电130km",
          rangeNum: "130km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1091916067361",
          defaults: { wheelId: "illusion-4550", tireId: "road-28", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano CUES 11速平把机械套件", "待实测回填", true],
            ["illusion 4550 碳纤维波浪轮组", "待实测回填", true]
          ]
        },
        {
          id: "vapor-flat-elec",
          shortCode: "FE",
          barType: "flat",
          name: "平把电变",
          shortName: "平把电变",
          price: 26999,
          spec: "SRAM APEX 12速无线电变 · illusion 4550 碳轮",
          weight: "约11.0kg",
          badgeWeight: "11.0kg",
          rangeSingle: "单电130km",
          rangeNum: "130km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1091916067361",
          defaults: { wheelId: "illusion-4550", tireId: "road-28", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["SRAM APEX 12速无线电变套件", "待实测回填", true],
            ["illusion 4550 碳纤维波浪轮组", "待实测回填", true]
          ]
        },
        {
          id: "vapor-elite",
          shortCode: "ELT",
          barType: "drop",
          name: "Elite (105 Di2)",
          shortName: "Elite",
          badge: "主推",
          price: 29999,
          spec: "Shimano 105 Di2 12速 · illusion 4550 碳轮",
          weight: "约10.6kg",
          badgeWeight: "10.6kg",
          rangeSingle: "单电135km",
          rangeNum: "135km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "illusion-4550", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano 105 Di2 12速电变套件", "待实测回填", true],
            ["illusion 4550 碳纤维波浪轮组", "待实测回填", true]
          ]
        },
        {
          id: "vapor-pro",
          shortCode: "PRO",
          barType: "drop",
          name: "Pro (RIVAL 13速)",
          shortName: "Pro",
          price: 34999,
          spec: "SRAM RIVAL XPLR 13速 · illusion 碳轮",
          weight: "约10.5kg",
          badgeWeight: "10.5kg",
          rangeSingle: "单电135km",
          rangeNum: "135km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "illusion-c50", tireId: "gravel-35", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["SRAM RIVAL XPLR AXS 13速套件", "待实测回填", true],
            ["illusion 碳纤维轮组", "待实测回填", true]
          ]
        },
        {
          id: "vapor-max",
          shortCode: "MAX",
          barType: "drop",
          name: "Max (ULTEGRA Di2)",
          shortName: "Max",
          price: 36999,
          spec: "ULTEGRA Di2 12速 · DURA-ACE C50 碳轮",
          weight: "约10.2kg",
          badgeWeight: "10.2kg",
          rangeSingle: "单电135km",
          rangeNum: "135km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "da-c50-new", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano ULTEGRA Di2 12速电变套件", "待实测回填", true],
            ["SHIMANO DURA-ACE C50 碳轮", "待实测回填", true]
          ]
        },
        {
          id: "vapor-master",
          shortCode: "MST",
          barType: "drop",
          name: "Master (DURA-ACE Di2)",
          shortName: "Master",
          price: 45999,
          spec: "DURA-ACE Di2 12速 · DURA-ACE C50 碳轮",
          weight: "约9.9kg",
          badgeWeight: "9.9kg",
          rangeSingle: "单电135km",
          rangeNum: "135km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "da-c50-new", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano DURA-ACE Di2 12速旗舰套件", "待实测回填", true],
            ["SHIMANO DURA-ACE C50 旗舰碳轮", "待实测回填", true]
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
          taobaoUrl: "https://item.taobao.com/item.htm?id=1050885530781",
          defaults: { wheelId: "illusion-4550", tireId: "road-28", wall: "0", drive: "0", frameOnly: true },
          weightBreakdown: [
            ["碳纤维车架与前叉（含三电系统）", "待实测回填", true],
            ["变速套件与轮组", "按自选装车方案决定", true]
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
        { key: "S", label: "S", range: "160–170cm", min: 160, max: 170, ideal: 165, reach: "382mm", stack: "553mm" },
        { key: "M", label: "M", range: "168–176cm", min: 168, max: 176, ideal: 172, reach: "391mm", stack: "569mm" },
        { key: "L", label: "L", range: "176–182cm", min: 176, max: 182, ideal: 179, reach: "404mm", stack: "588mm" },
        { key: "XL", label: "XL", range: "182–188cm", min: 182, max: 188, ideal: 185, reach: "416mm", stack: "611mm" }
      ],
      builds: [
        {
          id: "nomad-flat-alloy",
          shortCode: "FA",
          barType: "flat",
          name: "平把铝轮",
          shortName: "平把铝轮",
          price: 14999,
          spec: "Shimano CUES 11速 · 铝轮 · 硬叉17孔位",
          weight: "约14.6kg",
          badgeWeight: "14.6kg",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=922762728113",
          defaults: { wheelId: "illusion-c40", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架与硬叉", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano CUES 11速传动套件", "待实测回填", true],
            ["铝合金瓜车轮组", "待实测回填", true]
          ]
        },
        {
          id: "nomad-flat-carbon",
          shortCode: "FC",
          barType: "flat",
          name: "平把碳轮",
          shortName: "平把碳轮",
          price: 16999,
          spec: "Shimano CUES 11速 · illusion G45 碳轮",
          weight: "约14.0kg",
          badgeWeight: "14.0kg",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=922762728113",
          defaults: { wheelId: "illusion-g45", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架与硬叉", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano CUES 11速传动套件", "待实测回填", true],
            ["illusion G45 碳纤维瓜轮", "待实测回填", true]
          ]
        },
        {
          id: "nomad-flat-susp",
          shortCode: "FS",
          barType: "flat",
          name: "平把避震",
          shortName: "平把避震",
          price: 16999,
          spec: "CUES 11速 · 40mm气压避震前叉 · 11孔位",
          weight: "约15.1kg",
          badgeWeight: "15.1kg",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=922762728113",
          defaults: { wheelId: "illusion-c40", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架 + 40mm气压避震前叉", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano CUES 11速传动套件", "待实测回填", true],
            ["铝合金瓜车轮组", "待实测回填", true]
          ]
        },
        {
          id: "nomad-pro-alloy",
          shortCode: "PA",
          barType: "flat",
          name: "Pro 铝轮",
          shortName: "Pro 铝轮",
          price: 16999,
          spec: "Selle Italia 坐垫 · 四连杆避震座管 · 铝轮",
          weight: "约14.5kg",
          badgeWeight: "14.5kg",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1102255882389",
          defaults: { wheelId: "illusion-c40", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架与硬叉", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Pro 升级件（Selle Italia 坐垫 + 避震座管）", "待实测回填", true],
            ["铝合金瓜车轮组", "待实测回填", true]
          ]
        },
        {
          id: "nomad-pro-carbon",
          shortCode: "PC",
          barType: "flat",
          name: "Pro 碳纤维瓜轮",
          shortName: "Pro 碳轮",
          badge: "主推",
          price: 18999,
          spec: "Selle Italia 坐垫 · 避震座管 · G45 碳轮",
          weight: "约13.8kg",
          badgeWeight: "13.8kg",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1102255882389",
          defaults: { wheelId: "illusion-g45", tireId: "touring-40", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架与硬叉", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Pro 升级件（Selle Italia 坐垫 + 避震座管）", "待实测回填", true],
            ["illusion G45 碳纤维瓜轮", "待实测回填", true]
          ]
        },
        {
          id: "nomad-drop-elec",
          shortCode: "DE",
          barType: "drop",
          name: "弯把电变",
          shortName: "弯把电变",
          price: 23000,
          spec: "105 Di2 12速分体弯把 · illusion G45 碳轮",
          weight: "约13.9kg",
          badgeWeight: "13.9kg",
          rangeSingle: "单电125km",
          rangeNum: "125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1092488497898",
          defaults: { wheelId: "illusion-g45", tireId: "gravel-35", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架与硬叉", "待实测回填", true],
            ["八方 M820 PRO 中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano 105 Di2 12速分体弯把套件", "待实测回填", true],
            ["illusion G45 碳纤维瓜轮", "待实测回填", true]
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
        { key: "S", label: "S (49)", range: "159–170cm", min: 159, max: 170, ideal: 165, reach: "375mm", stack: "515mm" },
        { key: "M", label: "M (52)", range: "168–176cm", min: 168, max: 176, ideal: 172, reach: "382mm", stack: "535mm" },
        { key: "L", label: "L (54)", range: "176–182cm", min: 176, max: 182, ideal: 179, reach: "390mm", stack: "555mm" },
        { key: "XL", label: "XL (56)", range: "182–190cm", min: 182, max: 190, ideal: 186, reach: "398mm", stack: "580mm" }
      ],
      builds: [
        {
          id: "oi-elite",
          shortCode: "ELT",
          barType: "flat",
          name: "Elite 平把",
          shortName: "Elite 平把",
          price: 9999,
          spec: "均衡版15孔位碳架 · Shimano 11速机械平把",
          weight: "约7.8kg",
          badgeWeight: "7.8kg",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "illusion-c40", tireId: "gravel-35", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["东丽 T800+T1000 碳纤维车架（均衡版）", "待实测回填", true],
            ["Shimano 11速机械平把套件", "待实测回填", true],
            ["轮组与外胎组件", "待实测回填", true],
            ["预留电助力改装接口", "纯人力无电池负重", false]
          ]
        },
        {
          id: "oi-pro",
          shortCode: "PRO",
          barType: "drop",
          name: "Pro 弯把 (105 Di2)",
          shortName: "Pro 弯把",
          badge: "主推",
          price: 14999,
          spec: "105 Di2 12速电变 · 均衡版 / RS 车架可选",
          weight: "约7.4kg",
          badgeWeight: "7.4kg",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "illusion-c40", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["东丽 T800+T1000 碳纤维车架", "待实测回填", true],
            ["Shimano 105 Di2 12速电变套件", "待实测回填", true],
            ["illusion 碳纤维轮组", "待实测回填", true],
            ["预留电助力改装接口", "纯人力无电池负重", false]
          ]
        },
        {
          id: "oi-max",
          shortCode: "MAX",
          barType: "drop",
          name: "Max (ULTEGRA Di2)",
          shortName: "Max",
          price: 29999,
          spec: "ULTEGRA Di2 12速 · DURA-ACE C50 碳轮",
          weight: "约7.1kg",
          badgeWeight: "7.1kg",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "da-c50-new", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["东丽 T800+T1000 碳纤维车架", "待实测回填", true],
            ["Shimano ULTEGRA Di2 12速套件", "待实测回填", true],
            ["SHIMANO DURA-ACE C50 碳轮", "待实测回填", true]
          ]
        },
        {
          id: "oi-limited",
          shortCode: "LTD",
          barType: "drop",
          name: "Limited 限定",
          shortName: "Limited",
          price: 32999,
          spec: "RS 竞技版碳架 · RIVAL 13速 · 首发限定涂装",
          weight: "约7.1kg",
          badgeWeight: "7.1kg",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "illusion-4550", tireId: "gravel-35", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["东丽 T800+T1000 RS 竞技版车架", "待实测回填", true],
            ["SRAM Rival XPLR AXS 13速套件", "待实测回填", true],
            ["illusion 4550 碳纤维波浪轮组", "待实测回填", true]
          ]
        },
        {
          id: "oi-master",
          shortCode: "MST",
          barType: "drop",
          name: "Master (DURA-ACE Di2)",
          shortName: "Master",
          price: 36999,
          spec: "RS 竞技版碳架 · DURA-ACE Di2 · C50 碳轮",
          weight: "约6.9kg",
          badgeWeight: "6.9kg",
          rangeSingle: "纯人力 · 可扩电助力",
          rangeNum: "",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "da-c50-new", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["东丽 T800+T1000 RS 竞技版车架", "待实测回填", true],
            ["Shimano DURA-ACE Di2 12速套件", "待实测回填", true],
            ["SHIMANO DURA-ACE C50 旗舰碳轮", "待实测回填", true]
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
          taobaoUrl: "https://item.taobao.com/item.htm?id=1050885530781",
          defaults: { wheelId: "illusion-c40", tireId: "road-28", wall: "0", drive: "0", frameOnly: true },
          weightBreakdown: [
            ["东丽 T800+T1000 均衡版车架与前叉", "待实测回填", true],
            ["变速套件与轮组", "按自选装车方案决定", true]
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
          taobaoUrl: "https://item.taobao.com/item.htm?id=1050885530781",
          defaults: { wheelId: "illusion-c40", tireId: "road-28", wall: "0", drive: "0", frameOnly: true },
          weightBreakdown: [
            ["东丽 T800+T1000 RS 竞技版车架与前叉", "待实测回填", true],
            ["变速套件与轮组", "按自选装车方案决定", true]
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
    view: { default: "整车", front: "前斜", cockpit: "车头", drivetrain: "传动" }
  };

  var SCENE_ORDER = ["1", "0", "4", "7", "9"];
  var VIEW_ORDER = ["default", "front", "cockpit", "drivetrain"];

  /* =========================================================================
   * 2. State & Deep-Link Bootstrapping
   * ========================================================================= */
  function readUrlParams() {
    try {
      return new URLSearchParams(window.location.search);
    } catch (e) {
      return null;
    }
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
  var qExt = urlParams && urlParams.get("ext") === "1" && initialBike.supportsExtender;
  var qSize = urlParams && urlParams.get("size");
  var initialSizeObj = qSize && initialBike.sizes.find(function (s) { return s.key === qSize; });

  var state = {
    bikeId: initialBikeId,
    buildId: initialBuild.id,
    barFilter: "all",
    paintIndex: -1,
    paintName: "官方涂装",
    paintFinish: "官方烤漆",
    paintBg: "#151618",
    customPaintOpen: false,
    customPaintHex: null,
    customForkHex: null,
    barColor: "black",
    wheelId: initialBuild.defaults.wheelId,
    tireId: initialBuild.defaults.tireId,
    wall: initialBuild.defaults.wall,
    drive: initialBuild.defaults.drive,
    pedals: false,
    bottles: { "0": false, "1": false, "2": !!qExt },
    fullBags: false,
    scene: "1",
    view: "default",
    exploded: false,
    weighing: false,
    height: initialSizeObj ? initialSizeObj.ideal : 174,
    sizeKey: initialSizeObj ? initialSizeObj.key : "M",
    manualOrbit: false
  };

  /* =========================================================================
   * 3. Same-Origin 3D Studio Engine Bridge
   * ========================================================================= */
  var EMBED_CSS = [
    "/* Injected by 宇宙E-BIKE 3D Configurator v4 */",
    "html, body, #studio40 { background: #f4f4f6 !important; overflow: hidden !important; }",
    "#studio40 header, #studio40 #models, #studio40 #detail, #studio40 #editor, #studio40 footer,",
    "#studio40 #info, #studio40 #choose28, #studio40 #lab28, #studio40 #rtDock34, #studio40 #faces,",
    "#studio40 #forkTool, #studio40 #aperture25, #studio40 #mixer37, #studio40 #hint39, #studio40 #sources45,",
    "#studio40 #preview, #studio40 #traceStatus28 {",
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

  function StudioBridge(iframeEl, hooks) {
    this.iframe = iframeEl;
    this.hooks = hooks || {};
    this.ready = false;
    this.queue = [];
    this.pollTimer = 0;
    this.observers = [];
    this.initializedWhiteStudio = false;
    this.boundCanvas = null;
    this._bindIframe();
  }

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

    var targetSrc = "/products/vapor/studio/?bike=" + encodeURIComponent(state.bikeId);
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
    canvas.addEventListener("pointerdown", function () {
      if (self.hooks.onUserOrbitStart) self.hooks.onUserOrbitStart();
    }, { passive: true });
  };

  StudioBridge.prototype._startReadyPoll = function () {
    var self = this;
    clearInterval(this.pollTimer);
    var attempts = 0;

    this.pollTimer = setInterval(function () {
      attempts++;
      self._injectEmbedCSS();
      var doc = self._doc();
      var win = self._win();
      if (!doc || !win) return;

      var statusEl = doc.getElementById("status");
      var statusEmpty = !statusEl || statusEl.textContent.trim() === "";
      var paintCount = doc.querySelectorAll("#paints button").length;
      var hasCanvas = !!doc.querySelector("canvas") || (doc.body && doc.body.classList.contains("noGL"));

      if ((win.ready || (statusEmpty && hasCanvas)) && paintCount > 0) {
        clearInterval(self.pollTimer);
        self.ready = true;
        self._attachObservers();
        self._bindCanvasInteraction();

        if (!self.initializedWhiteStudio) {
          self.initializedWhiteStudio = true;
          self._clickSelector('[data-set="1"]');
          self._clickSelector('[data-transfer="0"]');
          self._forceRecenter();
        }

        if (self.hooks.onReady) self.hooks.onReady();
        self._flushQueue();
      } else if (attempts > 200) {
        clearInterval(self.pollTimer);
      }
    }, 150);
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

  StudioBridge.prototype.getPaintPresets = function () {
    var doc = this._doc();
    var win = this._win();
    if (!doc) return [];
    var rc2Specs = {};
    if (win && typeof win.getPaintSpecs58 === "function") {
      try {
        var specs = win.getPaintSpecs58();
        if (Array.isArray(specs)) {
          specs.forEach(function (item) {
            if (item && item.name) rc2Specs[item.name] = item;
          });
        } else if (specs && typeof specs === "object") {
          rc2Specs = specs;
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
      var spec = rc2Specs[label] || null;
      var bg = (spec && (spec.swatch || spec.background)) || (dot ? dot.style.background || dot.style.backgroundImage || "#cccccc" : "#cccccc");
      var rawTitle = btn.getAttribute("title") || "";
      var finish = (spec && (spec.finish || spec.subtitle)) || PAINT_FINISHES[label] || (rawTitle && rawTitle !== label ? rawTitle : "官方烤漆");
      presets.push({
        index: i,
        name: label,
        finish: finish,
        background: bg,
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

  StudioBridge.prototype.applyCustomPaint = function (frameHex, forkHex) {
    this.enqueue(function (doc) {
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
    this.enqueue(function (doc) {
      if (!doc) return;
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
        if (doc.body && doc.body.dataset.bike === bike.studioIndex && !busy) {
          done();
        } else if (ticks > 120) {
          done();
        }
      }, 120);
    });
  };

  StudioBridge.prototype.setFrameOnly = function (isFrameOnly) {
    this.enqueue(function (doc) {
      if (!doc) return;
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
          if (btn && !btn.hidden && btn.getAttribute("aria-pressed") !== "true") {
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
    this.enqueue(function (doc) {
      if (!doc) return;
      var btn = doc.querySelector('[data-set="' + sceneId + '"]');
      if (btn) btn.click();
      self._forceRecenter();
    });
  };

  StudioBridge.prototype.setWeighMode = function (enable, fallbackScene) {
    var self = this;
    this.enqueue(function (doc) {
      if (!doc) return;
      if (enable) {
        var exp = doc.getElementById("explode");
        if (exp && exp.getAttribute("aria-pressed") === "true") exp.click();
        var scaleBtn = doc.querySelector('[data-set="3"]');
        if (scaleBtn) scaleBtn.click();
        setTimeout(function () {
          try {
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
    this.enqueue(function (doc) {
      if (!doc) return;
      var btn = doc.getElementById("explode");
      if (btn) btn.click();
    });
  };

  StudioBridge.prototype.setCameraView = function (viewId) {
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
   * 4. Helpers & Animated Price Roll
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

  function currentTotalPrice() {
    var bike = currentBike();
    var build = currentBuild();
    var extenderFee = bike.supportsExtender && state.bottles["2"] ? EXTENDER_PRICE : 0;
    return build.price + extenderFee;
  }

  function formatPrice(num) {
    return "¥" + Math.round(Number(num)).toLocaleString("zh-CN");
  }

  function formatInstallmentShort(totalPrice) {
    var monthly = Math.round(totalPrice / 24);
    return "24期免息 · 约 ¥" + monthly.toLocaleString("zh-CN") + "/期";
  }

  function formatInstallmentFull(totalPrice) {
    var monthly = Math.round(totalPrice / 24);
    return "24期免息 · 约 ¥" + monthly.toLocaleString("zh-CN") + "/期";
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

  function normalizeHex(str) {
    if (!str) return null;
    var clean = str.trim().replace(/^#/, "");
    return /^[0-9a-fA-F]{6}$/.test(clean) ? "#" + clean.toUpperCase() : null;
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

  var toastTimer = 0;
  function showToast(msg) {
    var el = $("cfg-toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2400);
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
    if (state.manualOrbit || state.exploded || state.weighing) return;
    if (viewTag) {
      state.view = viewTag;
      renderStageControls();
    }
    bridge.focusZone(zone);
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

  function renderBuilds() {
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
      var mismatch = !bridge.supportsBarSwitch() && activeBuild.barType && activeBuild.barType !== "frame" && activeBuild.barType !== bike.studioNativeBar;
      if (mismatch) {
        barNoteEl.textContent = "提示：当前版本为「" + LABELS.barType[activeBuild.barType] + "」，3D 舞台暂以" + LABELS.barType[bike.studioNativeBar] + "基准模型示意。";
        barNoteEl.hidden = false;
      } else {
        barNoteEl.hidden = true;
      }
    }
  }

  function updatePaintReadout(name, finish, bg) {
    state.paintName = name;
    state.paintFinish = finish || "官方烤漆";
    if (bg) state.paintBg = bg;
    var build = currentBuild();
    var bar = BAR_COLORS[state.barColor] || BAR_COLORS.black;
    $("selected-paint-label").textContent = build.defaults.frameOnly ? name : (name + " · " + bar.label + "车把");
    $("paint-readout-name").textContent = name;
    $("paint-readout-finish").textContent = state.paintFinish;
    $("paint-readout-dot").style.background = state.paintBg;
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
        updatePaintActiveUI(preset.index, preset.name, preset.finish, preset.background);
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
      '<i class="cfg-paint-btn__swatch cfg-paint-btn__swatch--custom" aria-hidden="true"></i>' +
      '<span class="cfg-paint-btn__name">自定义</span>';

    customBtn.addEventListener("click", function () {
      state.customPaintOpen = true;
      $("custom-paint-panel").hidden = false;
      commitCustomPaint();
    });

    grid.appendChild(customBtn);

    if (state.customPaintHex) {
      updatePaintReadout("自定义 " + state.customPaintHex, "专属定制烤漆", state.customPaintHex);
    } else if (activePreset) {
      state.paintIndex = activePreset.index;
      updatePaintReadout(activePreset.name, activePreset.finish, activePreset.background);
    } else if (presets[0]) {
      state.paintIndex = presets[0].index;
      updatePaintReadout(presets[0].name, presets[0].finish, presets[0].background);
    }
  }

  function updatePaintActiveUI(activeDomIndex, name, finish, bg) {
    $("paint-grid").querySelectorAll(".cfg-paint-btn").forEach(function (btn) {
      if (btn.id === "btn-custom-paint-swatch") {
        btn.setAttribute("aria-checked", String(state.customPaintOpen || !!state.customPaintHex));
      } else {
        var idx = parseInt(btn.dataset.paintDomIndex, 10);
        btn.setAttribute("aria-checked", String(!state.customPaintOpen && !state.customPaintHex && idx === activeDomIndex));
      }
    });
    updatePaintReadout(name, finish, bg);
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
      btn.setAttribute("aria-pressed", String(btn.dataset.wheelId === state.wheelId));
    });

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
    $("height-rec-tag").textContent = "推荐 " + rec.label + " 码";

    bike.sizes.forEach(function (sz) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cfg-size-btn" + (sz.key === rec.key ? " is-recommended" : "");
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
    $("size-rec-badge").textContent = active.label + " 码 · " + active.range;
    $("geo-height").textContent = active.range;
    $("geo-reach").textContent = active.reach;
    $("geo-stack").textContent = active.stack;
  }

  function renderStageControls() {
    document.querySelectorAll("[data-view]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.view === state.view));
    });

    document.querySelectorAll("[data-scene]").forEach(function (btn) {
      var isCurrent = !state.weighing && btn.dataset.scene === state.scene;
      btn.setAttribute("aria-pressed", String(isCurrent));
    });

    var isDark = !state.weighing && !!DARK_SCENES[state.scene];
    $("cfg-stage").classList.toggle("stage--dark", isDark);

    $("btn-explode").setAttribute("aria-pressed", String(state.exploded));
    $("explode-label").textContent = state.exploded ? "复原" : "爆炸图";
    $("mob-btn-explode").setAttribute("aria-pressed", String(state.exploded));
    $("mob-btn-explode").textContent = state.exploded ? "复原" : "爆炸图";

    $("btn-weigh").setAttribute("aria-pressed", String(state.weighing));
    $("weigh-btn-label").textContent = state.weighing ? "退出 3D 称重预览" : "在 3D 舞台中开启称重预览";

    $("mob-scene-label").textContent = LABELS.scene[state.scene] || "白棚";
    $("mob-view-label").textContent = LABELS.view[state.view] || "整车";
  }

  function renderSummaryAndPills(animatePrice) {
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
    $("summary-meta").textContent = rangeText + " · " + build.weight;

    $("btn-taobao-order").href = build.taobaoUrl;
    $("modal-taobao-link").href = build.taobaoUrl;

    renderWeightPopover();
  }

  function renderWeightPopover() {
    var bike = currentBike();
    var build = currentBuild();
    $("weight-pop-sub").textContent = bike.name + " · " + build.name;
    $("weight-pop-total").textContent = build.weight;

    var list = $("weight-pop-list");
    list.innerHTML = "";

    var rows = build.weightBreakdown.slice();
    if (bike.supportsExtender && state.bottles["2"]) {
      rows.push(["选配：下管水壶增程电池", "待实测回填", true]);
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
    if (bike.supportsExtender && state.bottles["2"]) list.push("水壶增程电池（下管安装 · 双电200km*，+¥1,999）");
    if (state.pedals) list.push("脚踏预览");
    if (state.fullBags) list.push("满载车包示意（车包另购）");
    return list;
  }

  function describeTire() {
    var tire = currentTire();
    return tire.allowTanWall ? tire.label + " · " + LABELS.wall[state.wall] : tire.label;
  }

  function generateConfigCode() {
    var bike = currentBike();
    var build = currentBuild();
    var wheel = currentWheel();
    var tire = currentTire();
    var parts = [
      bike.code,
      build.shortCode,
      build.defaults.frameOnly ? "FRAME" : (wheel.code + "-" + tire.code + (tire.allowTanWall ? LABELS.wallCode[state.wall] : "B")),
      state.sizeKey
    ];
    if (bike.supportsExtender && state.bottles["2"]) parts.push("2BAT");
    if (state.customPaintHex) parts.push(state.customPaintHex.replace("#", ""));
    return parts.join("-");
  }

  function buildShareUrl() {
    try {
      var u = new URL(window.location.href);
      u.searchParams.set("bike", state.bikeId);
      u.searchParams.set("build", state.buildId);
      u.searchParams.set("size", state.sizeKey);
      if (currentBike().supportsExtender && state.bottles["2"]) {
        u.searchParams.set("ext", "1");
      } else {
        u.searchParams.delete("ext");
      }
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
      ? "自定义涂装 " + state.customPaintHex + (state.customForkHex && state.customForkHex !== state.customPaintHex ? " / 前叉 " + state.customForkHex : "")
      : state.paintName + "（" + state.paintFinish + "）";

    var lines = [
      "【宇宙E-BIKE 选配清单】",
      "配置编号：" + generateConfigCode(),
      "车型：" + bike.name,
      "版本：" + build.name + "（" + formatPrice(build.price) + "）",
      build.barType && build.barType !== "frame" ? "把型：" + LABELS.barType[build.barType] : "",
      "涂装：" + paintText,
      build.defaults.frameOnly ? "方案：车架组" : "车把配色：" + bar.label,
      build.defaults.frameOnly ? "" : "轮组：" + wheel.label + "（亮银标）",
      build.defaults.frameOnly ? "" : "外胎：" + describeTire(),
      build.defaults.frameOnly ? "" : "曲柄：" + LABELS.drive[state.drive],
      "配件与双电：" + (acc.length ? acc.join("、") : "标准配置"),
      "尺码：" + sz.label + "（身高" + state.height + "cm · Reach " + sz.reach + " / Stack " + sz.stack + "）",
      "参考重量：" + build.weight,
      "参考续航：" + (bike.supportsExtender ? (dualOn ? bike.rangeDual : build.rangeSingle) : build.rangeSingle),
      "参考总价：" + formatPrice(total) + "（" + formatInstallmentFull(total) + "）",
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
    var bar = BAR_COLORS[state.barColor] || BAR_COLORS.black;
    var dualOn = bike.supportsExtender && !!state.bottles["2"];
    var total = currentTotalPrice();
    var acc = getSelectedAccessoryNames();

    $("modal-config-code").textContent = generateConfigCode();
    $("modal-price").textContent = formatPrice(total);
    $("modal-installment").textContent = formatInstallmentFull(total);
    $("modal-taobao-link").href = build.taobaoUrl;
    $("modal-core-specs").textContent = "车型平台：" + bike.coreSpecs;

    var paintText = state.customPaintHex
      ? "自定义涂装 " + state.customPaintHex + (state.customForkHex && state.customForkHex !== state.customPaintHex ? " / 前叉 " + state.customForkHex : "")
      : state.paintName + " · " + state.paintFinish;

    var rows = [
      ["车型", bike.name],
      ["版本", build.name + "（" + formatPrice(build.price) + "）"],
      ["涂装", paintText]
    ];

    if (!build.defaults.frameOnly) {
      if (build.barType && LABELS.barType[build.barType]) rows.push(["把型", LABELS.barType[build.barType]]);
      rows.push(["车把配色", bar.label]);
      rows.push(["轮组", wheel.label]);
      rows.push(["外胎", describeTire()]);
      rows.push(["曲柄", LABELS.drive[state.drive]]);
    } else {
      rows.push(["方案形态", "单独车架组"]);
    }

    rows.push(["配件与双电", acc.length ? acc.join("、") : "标准配置"]);
    rows.push(["尺码与几何", sz.label + "（Reach " + sz.reach + " / Stack " + sz.stack + "）"]);
    rows.push(["参考重量 / 续航", build.weight + " · " + (bike.supportsExtender ? (dualOn ? bike.rangeDual + "*" : build.rangeSingle + "*") : build.rangeSingle)]);

    var dl = $("modal-spec-list");
    dl.innerHTML = "";
    rows.forEach(function (pair) {
      var row = document.createElement("div");
      row.className = "cfg-spec-dl__row";
      row.innerHTML = "<dt>" + pair[0] + "</dt><dd>" + pair[1] + "</dd>";
      dl.appendChild(row);
    });
  }

  /* =========================================================================
   * 6. Sticky Step Jump-Nav Scroll Spy
   * ========================================================================= */
  var STEP_IDS = ["step-build", "step-paint", "step-wheels", "step-accessories", "step-size"];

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
   * 7. Actions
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
    bridge.setComponent("data-wheel", wheel.studioWheel);
    bridge.setComponent("data-transfer", "0");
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
    bridge.applyCustomPaint(fHex, kHex);
    updatePaintActiveUI(-1, "自定义 " + fHex, "专属定制烤漆", fHex);
  }

  function selectBuild(buildId, sync3D, isUserClick) {
    var bike = currentBike();
    var prevBuild = currentBuild();
    var build = bike.builds.find(function (b) { return b.id === buildId; });
    if (!build) return;

    var barTypeChanged = prevBuild && prevBuild.barType !== build.barType && build.barType !== "frame";

    state.buildId = build.id;
    state.wheelId = build.defaults.wheelId;
    state.tireId = build.defaults.tireId;
    state.wall = build.defaults.wall;
    state.drive = build.defaults.drive;

    renderBuilds();
    renderComponentsUI();
    renderAccessoriesUI();
    renderSummaryAndPills(!!isUserClick);

    if (sync3D) {
      bridge.setFrameOnly(!!build.defaults.frameOnly);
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

  function selectBike(bikeId) {
    if (!BIKES[bikeId] || bikeId === state.bikeId) return;
    var nextBike = BIKES[bikeId];
    var defaultBuild = nextBike.builds.find(function (b) { return b.id === nextBike.defaultBuildId; }) || nextBike.builds[0];

    state.bikeId = bikeId;
    state.buildId = defaultBuild.id;
    state.barFilter = "all";
    state.customPaintOpen = false;
    state.customPaintHex = null;
    state.customForkHex = null;
    $("custom-paint-panel").hidden = true;
    state.exploded = false;
    state.fullBags = false;
    state.view = "default";
    state.manualOrbit = false;

    if (!nextBike.supportsExtender) {
      state.bottles["2"] = false;
    }

    var rec = recommendedSizeForHeight(nextBike, state.height);
    state.sizeKey = rec.key;

    try {
      var u = new URL(window.location.href);
      u.searchParams.set("bike", bikeId);
      u.searchParams.delete("build");
      window.history.replaceState(null, "", u.pathname + u.search);
    } catch (e) {}

    var scroller = $("cfg-rail-scroll");
    if (scroller) scroller.scrollTo({ top: 0, behavior: "smooth" });
    setActiveStepNav("step-build");

    renderTopBikes();
    renderModelHeader();
    renderBuilds();
    renderSizes();
    renderStageControls();
    selectBuild(defaultBuild.id, false, true);

    setStageLoading("正在载入 " + nextBike.name + "…");

    bridge.switchBike(bikeId, function () {
      setStageLoading("");
      renderPaintSwatches();
      if (state.weighing) {
        bridge.setWeighMode(true, state.scene);
      } else {
        bridge.setScene(state.scene || "1");
      }
      bridge.setFullBags(false, nextBike.bagIds);
      selectBuild(state.buildId, true, false);
      var liveBottles = bridge.readBottleStates();
      if (liveBottles) {
        state.bottles["0"] = liveBottles["0"];
        state.bottles["1"] = liveBottles["1"];
        state.bottles["2"] = nextBike.supportsExtender && liveBottles["2"];
        renderAccessoriesUI();
        renderSummaryAndPills(false);
      }
    });
  }

  function setWeightPopoverOpen(open) {
    var pop = $("weight-popover");
    var chip = $("btn-weight-detail");
    pop.hidden = !open;
    chip.setAttribute("aria-expanded", String(open));
    if (open) renderWeightPopover();
  }

  function toggleWeighMode(forceState) {
    var next = typeof forceState === "boolean" ? forceState : !state.weighing;
    state.weighing = next;
    if (next) state.exploded = false;
    renderStageControls();
    bridge.setWeighMode(next, state.scene);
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
    state.view = viewId;
    if (viewId === "default") state.manualOrbit = false;
    renderStageControls();
    bridge.setCameraView(viewId);
  }

  function openModal(id) {
    var el = $(id);
    if (!el) return;
    if (id === "config-modal") renderConfigModal();
    el.hidden = false;
  }

  function closeModal(id) {
    var el = $(id);
    if (el) el.hidden = true;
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

  /* =========================================================================
   * 8. Boot & Event Bindings
   * ========================================================================= */
  var bridge = new StudioBridge($("studio-frame"), {
    onReady: function () {
      setStageLoading("");
      renderPaintSwatches();
      selectBuild(state.buildId, true, false);
      if (state.bottles["2"] && currentBike().supportsExtender) {
        bridge.setToggleAttr("data-bottle", "2", true);
      }
    },
    onExplodeChange: function (pressed, text) {
      state.exploded = pressed;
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

    $("btn-pm-wechat").addEventListener("click", function () { openModal("wechat-modal"); });
    $("btn-footer-wechat").addEventListener("click", function () { openModal("config-modal"); });
    $("btn-open-sheet").addEventListener("click", function () { openModal("config-modal"); });

    document.querySelectorAll("[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () { selectView(btn.dataset.view); });
    });

    document.querySelectorAll("[data-scene]").forEach(function (btn) {
      btn.addEventListener("click", function () { selectScene(btn.dataset.scene); });
    });

    var onExplodeClick = function () {
      if (state.weighing) {
        state.weighing = false;
        bridge.setScene(state.scene);
      }
      state.exploded = !state.exploded;
      renderStageControls();
      bridge.toggleExplode();
    };
    $("btn-explode").addEventListener("click", onExplodeClick);
    $("mob-btn-explode").addEventListener("click", onExplodeClick);

    $("btn-weigh").addEventListener("click", function () { toggleWeighMode(); });

    $("mob-btn-scene").addEventListener("click", function () {
      var idx = SCENE_ORDER.indexOf(state.scene);
      selectScene(SCENE_ORDER[(idx + 1) % SCENE_ORDER.length]);
    });

    $("mob-btn-view").addEventListener("click", function () {
      var idx = VIEW_ORDER.indexOf(state.view);
      selectView(VIEW_ORDER[(idx + 1) % VIEW_ORDER.length]);
    });

    $("btn-weight-detail").addEventListener("click", function () {
      setWeightPopoverOpen($("weight-popover").hidden);
    });
    $("btn-close-weight-pop").addEventListener("click", function () {
      setWeightPopoverOpen(false);
    });

    // Step 02: Custom Paint & Handlebar Color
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
      if (!currentBike().supportsExtender) return;
      var next = !state.bottles["2"];
      state.bottles["2"] = next;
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

    $("btn-copy-link").addEventListener("click", function () {
      copyText(buildShareUrl()).then(function () {
        showToast("已复制当前选配链接");
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () { closeModal(btn.dataset.closeModal); });
    });

    ["config-modal", "wechat-modal"].forEach(function (id) {
      var backdrop = $(id);
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) closeModal(id);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal("config-modal");
        closeModal("wechat-modal");
        setWeightPopoverOpen(false);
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
    initStepNavSpy();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
