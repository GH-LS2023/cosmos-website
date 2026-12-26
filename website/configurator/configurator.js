(function () {
  "use strict";

  /* =========================================================================
   * 1. Product Catalog & Options (Founder Spec Final — 3 Published Bikes ONLY)
   * ========================================================================= */
  var EXTENDER_PRICE = 1999;

  var WHEELS = {
    "illusion-4550": { id: "illusion-4550", label: "illusion 4550", code: "4550", studioWheel: "1" },
    "illusion-c50": { id: "illusion-c50", label: "illusion C50", code: "C50", studioWheel: "0" },
    "illusion-c40": { id: "illusion-c40", label: "illusion C40", code: "C40", studioWheel: "2" },
    "illusion-g45": { id: "illusion-g45", label: "illusion G45", code: "G45", studioWheel: "3" },
    "da-c50-new": { id: "da-c50-new", label: "SHIMANO DURA-ACE C50（新款）", code: "DAC50N", studioWheel: "0" },
    "da-c50-classic": { id: "da-c50-classic", label: "SHIMANO DURA-ACE C50（经典款）", code: "DAC50C", studioWheel: "0" }
  };

  var TIRES = {
    "michelin-power-cup": {
      id: "michelin-power-cup",
      label: "米其林 Power Cup",
      code: "MPC",
      width: "28",
      tread: "0",
      allowTanWall: true
    },
    "road-28": {
      id: "road-28",
      label: "公路竞赛黑边胎（28mm 光头）",
      code: "R28",
      width: "28",
      tread: "0",
      allowTanWall: false
    },
    "gravel-35": {
      id: "gravel-35",
      label: "全路况砾石黑边胎（35mm 点点胎）",
      code: "G35",
      width: "35",
      tread: "1",
      allowTanWall: false
    },
    "touring-40": {
      id: "touring-40",
      label: "长途探索黑边胎（40mm 齿胎）",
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

  var BIKES = {
    vapor: {
      id: "vapor",
      code: "VSL",
      studioIndex: "1",
      studioBtn: "classic",
      studioNativeBar: "drop",
      name: "VAPOR Super Light",
      kicker: "碳纤维电助力公路车",
      meta: "东丽 T800+T1000 碳纤维车架 · 八方 M820 PRO 定制中置电机（峰值600W / 85N·m）· DARK STAR 02 417Wh 电池 · 100分钟充至80%",
      supportsExtender: true,
      supportsForkCargo: false,
      bagIds: ["0", "1", "2", "3"],
      defaultBuildId: "vapor-elite",
      rangeDual: "双电 200km",
      geoNote: "身高适配最终以淘宝现行商品页为准；骑行姿势偏好（激进/舒适）可联系产品经理确认尺码。",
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
          price: 23999,
          spec: "Shimano CUES 11速机械 · illusion 4550 碳纤维波浪轮 · 40mm胎容",
          weight: "约 11.2kg",
          rangeSingle: "单电 130km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1091916067361",
          defaults: { wheelId: "illusion-4550", tireId: "road-28", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano CUES 11速平把机械套件", "精确克重待实测回填", true],
            ["illusion 4550 碳纤维波浪轮组", "精确克重待实测回填", true]
          ]
        },
        {
          id: "vapor-flat-elec",
          shortCode: "FE",
          barType: "flat",
          name: "平把电变",
          price: 26999,
          spec: "SRAM APEX 12速无线电变 · illusion 4550 碳纤维波浪轮 · 40mm胎容",
          weight: "约 11.0kg",
          rangeSingle: "单电 130km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1091916067361",
          defaults: { wheelId: "illusion-4550", tireId: "road-28", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["SRAM APEX 12速无线电变套件", "精确克重待实测回填", true],
            ["illusion 4550 碳纤维波浪轮组", "精确克重待实测回填", true]
          ]
        },
        {
          id: "vapor-elite",
          shortCode: "ELT",
          barType: "drop",
          name: "Elite (105 Di2)",
          badge: "主推",
          price: 29999,
          spec: "Shimano 105 Di2 12速电变 · illusion 4550 碳纤维波浪轮 · 40mm胎容",
          weight: "约 10.6kg",
          rangeSingle: "单电 135km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "illusion-4550", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano 105 Di2 12速电变套件", "精确克重待实测回填", true],
            ["illusion 4550 碳纤维波浪轮组", "精确克重待实测回填", true]
          ]
        },
        {
          id: "vapor-pro",
          shortCode: "PRO",
          barType: "drop",
          name: "Pro (RIVAL 13速)",
          price: 34999,
          spec: "SRAM RIVAL XPLR AXS 13速 · illusion C50/C40/G45 碳轮 · 40mm胎容",
          weight: "约 10.5kg",
          rangeSingle: "单电 135km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "illusion-c50", tireId: "gravel-35", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["SRAM RIVAL XPLR AXS 13速套件", "精确克重待实测回填", true],
            ["illusion 碳纤维轮组", "精确克重待实测回填", true]
          ]
        },
        {
          id: "vapor-max",
          shortCode: "MAX",
          barType: "drop",
          name: "Max (ULTEGRA Di2)",
          price: 36999,
          spec: "Shimano ULTEGRA Di2 12速电变 · SHIMANO DURA-ACE C50 碳轮",
          weight: "约 10.2kg",
          rangeSingle: "单电 135km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "da-c50-new", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano ULTEGRA Di2 12速电变套件", "精确克重待实测回填", true],
            ["SHIMANO DURA-ACE C50 碳轮", "精确克重待实测回填", true]
          ]
        },
        {
          id: "vapor-master",
          shortCode: "MST",
          barType: "drop",
          name: "Master (DURA-ACE Di2)",
          price: 45999,
          spec: "Shimano DURA-ACE Di2 12速旗舰电变 · SHIMANO DURA-ACE C50 碳轮",
          weight: "约 9.9kg",
          rangeSingle: "单电 135km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=985603784269",
          defaults: { wheelId: "da-c50-new", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["碳纤维车架与前叉（T800+T1000）", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano DURA-ACE Di2 12速旗舰套件", "精确克重待实测回填", true],
            ["SHIMANO DURA-ACE C50 旗舰碳轮", "精确克重待实测回填", true]
          ]
        },
        {
          id: "vapor-frameset",
          shortCode: "FRM",
          barType: "frame",
          name: "电助力车架组",
          price: 21999,
          spec: "东丽 T800+T1000 碳纤维车架、前叉及原厂三电体系（支持自选装车）",
          weight: "车架三电组",
          rangeSingle: "单电 135km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1050885530781",
          defaults: { wheelId: "illusion-4550", tireId: "road-28", wall: "0", drive: "0", frameOnly: true },
          weightBreakdown: [
            ["碳纤维车架与前叉（含三电系统）", "精确克重待实测回填", true],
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
      meta: "八方 M820 PRO 定制中置电机（峰值600W / 85N·m）· DARK STAR 02 417Wh 电池 · 硬叉版17个拓展孔位 · 100分钟充至80%",
      supportsExtender: true,
      supportsForkCargo: true,
      bagIds: ["0", "1", "2", "3", "4", "5"],
      defaultBuildId: "nomad-pro-carbon",
      rangeDual: "双电 200km",
      geoNote: "下表为硬叉版几何数据，选配40mm气压避震前叉车头高度不同，身高适配最终以淘宝现行商品页为准。",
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
          price: 14999,
          spec: "Shimano CUES 11速 · 铝合金轮组 · 硬叉17个拓展孔位",
          weight: "约 14.6kg",
          rangeSingle: "单电 125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=922762728113",
          defaults: { wheelId: "illusion-c40", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架与硬叉", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano CUES 11速传动套件", "精确克重待实测回填", true],
            ["铝合金瓜车轮组", "精确克重待实测回填", true]
          ]
        },
        {
          id: "nomad-flat-carbon",
          shortCode: "FC",
          barType: "flat",
          name: "平把碳轮",
          price: 16999,
          spec: "Shimano CUES 11速 · 升级 illusion G45 碳纤维瓜轮 · 硬叉17孔位",
          weight: "约 14.0kg",
          rangeSingle: "单电 125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=922762728113",
          defaults: { wheelId: "illusion-g45", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架与硬叉", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano CUES 11速传动套件", "精确克重待实测回填", true],
            ["illusion G45 碳纤维瓜轮", "精确克重待实测回填", true]
          ]
        },
        {
          id: "nomad-flat-susp",
          shortCode: "FS",
          barType: "flat",
          name: "平把避震",
          price: 16999,
          spec: "Shimano CUES 11速 · 40mm气压避震前叉（油压锁死）· 11个拓展孔位",
          weight: "约 15.1kg",
          rangeSingle: "单电 125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=922762728113",
          defaults: { wheelId: "illusion-c40", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架 + 40mm气压避震前叉", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano CUES 11速传动套件", "精确克重待实测回填", true],
            ["铝合金瓜车轮组", "精确克重待实测回填", true]
          ]
        },
        {
          id: "nomad-pro-alloy",
          shortCode: "PA",
          barType: "flat",
          name: "Pro 铝轮",
          price: 16999,
          spec: "Selle Italia SLR 坐垫 · ZOOM 四连杆避震座管 · 铝合金轮组",
          weight: "约 14.5kg",
          rangeSingle: "单电 125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1102255882389",
          defaults: { wheelId: "illusion-c40", tireId: "touring-40", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架与硬叉", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Pro 升级套件（Selle Italia 坐垫 + 避震座管）", "精确克重待实测回填", true],
            ["铝合金瓜车轮组", "精确克重待实测回填", true]
          ]
        },
        {
          id: "nomad-pro-carbon",
          shortCode: "PC",
          barType: "flat",
          name: "Pro 碳纤维瓜轮",
          badge: "主推",
          price: 18999,
          spec: "Selle Italia SLR 坐垫 · ZOOM 四连杆避震座管 · illusion G45 碳纤维瓜轮",
          weight: "约 13.8kg",
          rangeSingle: "单电 125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1102255882389",
          defaults: { wheelId: "illusion-g45", tireId: "touring-40", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架与硬叉", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Pro 升级套件（Selle Italia 坐垫 + 避震座管）", "精确克重待实测回填", true],
            ["illusion G45 碳纤维瓜轮", "精确克重待实测回填", true]
          ]
        },
        {
          id: "nomad-drop-elec",
          shortCode: "DE",
          barType: "drop",
          name: "弯把电变",
          price: 23000,
          spec: "Shimano 105 Di2 12速分体弯把 · illusion G45 碳纤维瓜轮",
          weight: "约 13.9kg",
          rangeSingle: "单电 125km",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1092488497898",
          defaults: { wheelId: "illusion-g45", tireId: "gravel-35", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["航空铝合金车架与硬叉", "精确克重待实测回填", true],
            ["八方 M820 PRO 定制中置电机 + 417Wh 电池", "三电一体集成", false],
            ["Shimano 105 Di2 12速分体弯把套件", "精确克重待实测回填", true],
            ["illusion G45 碳纤维瓜轮", "精确克重待实测回填", true]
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
      kicker: "不带电碳纤维公路瓜车 · 预留无损升级电助力",
      meta: "东丽 T800+T1000 碳纤维车架 · 整车约7kg · 40mm胎容 · UDH尾勾 · 全系预留无损升级电助力接口",
      supportsExtender: false,
      supportsForkCargo: true,
      bagIds: ["0", "1", "2", "3", "4", "5"],
      defaultBuildId: "oi-pro",
      rangeDual: "纯人力 · 预留无损升级电助力",
      geoNote: "尺码并列标注 S(49)/M(52)/L(54)/XL(56)，身高适配最终以淘宝现行商品页为准。",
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
          price: 9999,
          spec: "均衡版15孔位碳纤维车架 · Shimano 11速机械平把 · 40mm胎容",
          weight: "约 7.8kg",
          rangeSingle: "纯人力 · 预留无损升级电助力",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "illusion-c40", tireId: "gravel-35", wall: "0", drive: "1", frameOnly: false },
          weightBreakdown: [
            ["东丽 T800+T1000 碳纤维车架（均衡版）", "精确克重待实测回填", true],
            ["Shimano 11速机械平把套件", "精确克重待实测回填", true],
            ["轮组与外胎组件", "精确克重待实测回填", true],
            ["预留电助力改装接口", "纯人力状态无电池负重", false]
          ]
        },
        {
          id: "oi-pro",
          shortCode: "PRO",
          barType: "drop",
          name: "Pro 弯把 (105 Di2)",
          badge: "主推",
          price: 14999,
          spec: "东丽 T800+T1000 碳架 · Shimano 105 Di2 12速电变 · 均衡版/RS可选",
          weight: "约 7.4kg",
          rangeSingle: "纯人力 · 预留无损升级电助力",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "illusion-c40", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["东丽 T800+T1000 碳纤维车架", "精确克重待实测回填", true],
            ["Shimano 105 Di2 12速电变套件", "精确克重待实测回填", true],
            ["illusion 碳纤维轮组", "精确克重待实测回填", true],
            ["预留电助力改装接口", "纯人力状态无电池负重", false]
          ]
        },
        {
          id: "oi-max",
          shortCode: "MAX",
          barType: "drop",
          name: "Max 弯把 (ULTEGRA Di2)",
          price: 29999,
          spec: "Shimano ULTEGRA Di2 12速电变 · SHIMANO DURA-ACE C50 碳轮",
          weight: "约 7.1kg",
          rangeSingle: "纯人力 · 预留无损升级电助力",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "da-c50-new", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["东丽 T800+T1000 碳纤维车架", "精确克重待实测回填", true],
            ["Shimano ULTEGRA Di2 12速套件", "精确克重待实测回填", true],
            ["SHIMANO DURA-ACE C50 碳轮", "精确克重待实测回填", true]
          ]
        },
        {
          id: "oi-limited",
          shortCode: "LTD",
          barType: "drop",
          name: "Limited 限定",
          price: 32999,
          spec: "RS 竞技版车架 · SRAM Rival XPLR AXS 13速 · 首发限定涂装",
          weight: "约 7.1kg",
          rangeSingle: "纯人力 · 预留无损升级电助力",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "illusion-4550", tireId: "gravel-35", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["东丽 T800+T1000 RS 竞技版车架", "精确克重待实测回填", true],
            ["SRAM Rival XPLR AXS 13速套件", "精确克重待实测回填", true],
            ["illusion 4550 碳纤维波浪轮组", "精确克重待实测回填", true]
          ]
        },
        {
          id: "oi-master",
          shortCode: "MST",
          barType: "drop",
          name: "Master (DURA-ACE Di2)",
          price: 36999,
          spec: "RS 竞技版车架 · Shimano DURA-ACE Di2 12速 · SHIMANO DURA-ACE C50 碳轮",
          weight: "约 6.9kg",
          rangeSingle: "纯人力 · 预留无损升级电助力",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1028959150304",
          defaults: { wheelId: "da-c50-new", tireId: "michelin-power-cup", wall: "0", drive: "0", frameOnly: false },
          weightBreakdown: [
            ["东丽 T800+T1000 RS 竞技版车架", "精确克重待实测回填", true],
            ["Shimano DURA-ACE Di2 12速套件", "精确克重待实测回填", true],
            ["SHIMANO DURA-ACE C50 旗舰碳轮", "精确克重待实测回填", true]
          ]
        },
        {
          id: "oi-frame-bal",
          shortCode: "FRB",
          barType: "frame",
          name: "均衡版车架组",
          price: 6999,
          spec: "东丽 T800+T1000 碳纤维车架与前叉 · 15个拓展孔位 · 兼容电助力升级",
          weight: "车架组",
          rangeSingle: "纯人力 · 预留无损升级电助力",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1050885530781",
          defaults: { wheelId: "illusion-c40", tireId: "road-28", wall: "0", drive: "0", frameOnly: true },
          weightBreakdown: [
            ["东丽 T800+T1000 均衡版车架与前叉", "精确克重待实测回填", true],
            ["变速套件与轮组", "按自选装车方案决定", true]
          ]
        },
        {
          id: "oi-frame-rs",
          shortCode: "FRS",
          barType: "frame",
          name: "竞技版 RS 车架组",
          price: 7999,
          spec: "轻量化竞速取向（无挂包孔位）· 同样支持无损加装电助力改装件",
          weight: "RS 车架组",
          rangeSingle: "纯人力 · 预留无损升级电助力",
          taobaoUrl: "https://item.taobao.com/item.htm?id=1050885530781",
          defaults: { wheelId: "illusion-c40", tireId: "road-28", wall: "0", drive: "0", frameOnly: true },
          weightBreakdown: [
            ["东丽 T800+T1000 RS 竞技版车架与前叉", "精确克重待实测回填", true],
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
    scene: { "1": "极简白棚", "0": "暗黑展厅", "4": "风洞", "7": "珠峰大本营", "9": "大海道" },
    view: { default: "整车", front: "前斜", back: "后斜", drivetrain: "传动", cockpit: "车头" }
  };

  var SCENE_ORDER = ["1", "0", "4", "7", "9"];
  var VIEW_ORDER = ["default", "front", "back", "drivetrain", "cockpit"];

  /* =========================================================================
   * 2. State
   * ========================================================================= */
  function readInitialBike() {
    try {
      var q = new URLSearchParams(window.location.search).get("bike");
      if (q && BIKES[q]) return q;
    } catch (e) {}
    return "vapor";
  }

  var initialBikeId = readInitialBike();
  var initialBike = BIKES[initialBikeId];
  var initialBuild = initialBike.builds.find(function (b) { return b.id === initialBike.defaultBuildId; }) || initialBike.builds[0];

  var state = {
    bikeId: initialBikeId,
    buildId: initialBuild.id,
    barFilter: "all",
    paintIndex: -1,
    paintName: "官方涂装",
    customPaintOpen: false,
    customPaintHex: null,
    customForkHex: null,
    barColor: "black",
    wheelId: initialBuild.defaults.wheelId,
    tireId: initialBuild.defaults.tireId,
    wall: initialBuild.defaults.wall,
    drive: initialBuild.defaults.drive,
    pedals: false,
    bottles: { "0": false, "1": false, "2": false },
    fullBags: false,
    scene: "1",
    view: "default",
    closeup: null,
    exploded: false,
    weighing: false,
    height: 174,
    sizeKey: "M"
  };

  /* =========================================================================
   * 3. Same-Origin 3D Studio Engine Bridge
   * ========================================================================= */
  var EMBED_CSS = [
    "/* Injected by 宇宙E-BIKE 3D Configurator */",
    "html, body, #studio40 { background: #f5f5f7 !important; overflow: hidden !important; }",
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
    "  background: radial-gradient(circle at 50% 48%, #ffffff 0%, #f5f5f7 68%, #eceef1 100%) !important;",
    "  color: #1d1f23 !important; font-size: 13px !important; letter-spacing: 0.04em !important;",
    "}",
    "#studio40 #status small { color: #6c7079 !important; }",
    "#studio40 #status .retry40 { color: #111214 !important; background: #ffffff !important; border-color: #00000024 !important; }",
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
    this._bindIframe();
  }

  StudioBridge.prototype._doc = function () {
    try {
      return this.iframe && this.iframe.contentDocument;
    } catch (e) {
      return null;
    }
  };

  StudioBridge.prototype._win = function () {
    try {
      return this.iframe && this.iframe.contentWindow;
    } catch (e) {
      return null;
    }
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
    try {
      win.dispatchEvent(new Event("resize"));
    } catch (e) {}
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
    if (!doc) return [];
    var buttons = doc.querySelectorAll("#paints button");
    var presets = [];
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      if (btn.id === "own" || btn.id === "luck" || btn.hidden) continue;
      var dot = btn.querySelector("i");
      var bg = dot ? dot.style.background || dot.style.backgroundImage || "#cccccc" : "#cccccc";
      var label = btn.textContent.trim();
      var title = btn.getAttribute("title") || label;
      presets.push({
        index: i,
        name: label,
        title: title,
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
        side: "side",
        front: "front",
        back: "back",
        drivetrain: "derailleur",
        cockpit: "barShot",
        derailleur: "derailleur",
        barShot: "barShot",
        power: "power",
        motor: "motor",
        rimShot: "rimShot"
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
   * 4. DOM References & Helpers
   * ========================================================================= */
  var $ = function (id) { return document.getElementById(id); };

  function currentBike() {
    return BIKES[state.bikeId];
  }

  function currentBuild() {
    var bike = currentBike();
    return bike.builds.find(function (b) { return b.id === state.buildId; }) || bike.builds[0];
  }

  function currentSize() {
    var bike = currentBike();
    return bike.sizes.find(function (s) { return s.key === state.sizeKey; }) || bike.sizes[1] || bike.sizes[0];
  }

  function currentWheel() {
    return WHEELS[state.wheelId] || WHEELS["illusion-4550"];
  }

  function currentTire() {
    return TIRES[state.tireId] || TIRES["michelin-power-cup"];
  }

  function currentTotalPrice() {
    var bike = currentBike();
    var build = currentBuild();
    var extenderFee = bike.supportsExtender && state.bottles["2"] ? EXTENDER_PRICE : 0;
    return build.price + extenderFee;
  }

  function formatPrice(num) {
    return "¥" + Number(num).toLocaleString("zh-CN");
  }

  function formatInstallment(totalPrice) {
    var monthly = Math.round(totalPrice / 24);
    return "24期免息约 ¥" + monthly.toLocaleString("zh-CN") + "/期（以结算页为准）";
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
    if (/^[0-9a-fA-F]{6}$/.test(clean)) {
      return "#" + clean.toUpperCase();
    }
    return null;
  }

  var toastTimer = 0;
  function showToast(msg) {
    var el = $("cfg-toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2400);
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

  /* =========================================================================
   * 5. Render Functions
   * ========================================================================= */
  function renderTopBikes() {
    var btns = document.querySelectorAll("[data-bike-switch]");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      b.setAttribute("aria-selected", String(b.dataset.bikeSwitch === state.bikeId));
    }
  }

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

  function renderGeoDiagram() {
    var d = GEO_DIAGRAMS[state.bikeId] || GEO_DIAGRAMS.vapor;
    var titleEl = $("geo-diagram-title");
    var stageEl = $("geo-diagram-stage");
    if (titleEl) titleEl.textContent = d.title;
    if (stageEl) stageEl.innerHTML = d.html;
  }

  function renderModelHeader() {
    var bike = currentBike();
    $("rail-kicker").textContent = bike.kicker;
    $("rail-bike-title").textContent = bike.name;
    $("rail-bike-meta").textContent = bike.meta;
    $("geo-note").textContent = bike.geoNote;
    renderGeoDiagram();

    var motorBtn = $("closeup-motor");
    if (motorBtn) motorBtn.hidden = !bike.supportsExtender;

    $("btn-extender").hidden = !bike.supportsExtender;
    $("oi-upgrade-card").hidden = bike.supportsExtender;
  }

  function renderBuilds() {
    var bike = currentBike();
    var container = $("build-list");
    container.innerHTML = "";

    // Update bar filter tabs visibility & active state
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
      var barTag = build.barType && build.barType !== "frame"
        ? '<span class="cfg-build-card__tag cfg-build-card__tag--bar">' + LABELS.barType[build.barType] + "</span>"
        : "";
      btn.innerHTML =
        '<div class="cfg-build-card__top">' +
          '<span class="cfg-build-card__name-wrap">' +
            '<span class="cfg-build-card__name">' + build.name + "</span>" +
            barTag +
            tagHtml +
          "</span>" +
          '<span class="cfg-build-card__price">' + formatPrice(build.price) + "</span>" +
        "</div>" +
        '<p class="cfg-build-card__spec">' + build.spec + "</p>";

      btn.addEventListener("click", function () {
        selectBuild(build.id, true);
      });

      container.appendChild(btn);
    });

    var activeBuild = currentBuild();
    var barNoteEl = $("bar-3d-note");
    if (barNoteEl) {
      var mismatch = !bridge.supportsBarSwitch() && activeBuild.barType && activeBuild.barType !== "frame" && activeBuild.barType !== bike.studioNativeBar;
      if (mismatch) {
        barNoteEl.textContent = "提示：当前选配为「" + LABELS.barType[activeBuild.barType] + "」版本，专属" + LABELS.barType[activeBuild.barType] + " 3D 车头模型正在合入中，舞台暂以" + LABELS.barType[bike.studioNativeBar] + "基准模型示意。";
        barNoteEl.hidden = false;
      } else {
        barNoteEl.hidden = true;
      }
    }
  }

  function renderPaintSwatches() {
    var presets = bridge.getPaintPresets();
    var grid = $("paint-grid");
    grid.innerHTML = "";

    if (!presets.length) {
      $("selected-paint-label").textContent = "载入涂装中…";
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
      btn.title = preset.title;
      btn.innerHTML =
        '<i class="cfg-paint-btn__swatch" style="background:' + preset.background + '" aria-hidden="true"></i>' +
        '<span class="cfg-paint-btn__name">' + preset.name + "</span>";

      btn.addEventListener("click", function () {
        state.customPaintOpen = false;
        state.customPaintHex = null;
        state.customForkHex = null;
        state.paintIndex = preset.index;
        state.paintName = preset.name;
        $("custom-paint-panel").hidden = true;
        bridge.selectPaintPreset(preset.index);
        updatePaintActiveUI(preset.index, preset.name);
      });

      grid.appendChild(btn);
    });

    // Dedicated 1 自定义涂装 option
    var customBtn = document.createElement("button");
    customBtn.type = "button";
    customBtn.className = "cfg-paint-btn";
    customBtn.id = "btn-custom-paint-swatch";
    customBtn.setAttribute("role", "radio");
    customBtn.setAttribute("aria-checked", String(state.customPaintOpen || !!state.customPaintHex));
    customBtn.innerHTML =
      '<i class="cfg-paint-btn__swatch cfg-paint-btn__swatch--custom" aria-hidden="true"></i>' +
      '<span class="cfg-paint-btn__name">自定义涂装</span>';

    customBtn.addEventListener("click", function () {
      state.customPaintOpen = true;
      $("custom-paint-panel").hidden = false;
      commitCustomPaint();
    });

    grid.appendChild(customBtn);

    if (state.customPaintHex) {
      $("selected-paint-label").textContent = "自定义涂装 " + state.customPaintHex;
    } else if (activePreset) {
      state.paintIndex = activePreset.index;
      state.paintName = activePreset.name;
      $("selected-paint-label").textContent = activePreset.name;
    } else if (presets[0]) {
      state.paintIndex = presets[0].index;
      state.paintName = presets[0].name;
      $("selected-paint-label").textContent = presets[0].name;
    }
  }

  function updatePaintActiveUI(activeDomIndex, label) {
    var btns = $("paint-grid").querySelectorAll(".cfg-paint-btn");
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      if (btn.id === "btn-custom-paint-swatch") {
        btn.setAttribute("aria-checked", String(state.customPaintOpen || !!state.customPaintHex));
      } else {
        var idx = parseInt(btn.dataset.paintDomIndex, 10);
        btn.setAttribute("aria-checked", String(!state.customPaintOpen && !state.customPaintHex && idx === activeDomIndex));
      }
    }
    $("selected-paint-label").textContent = label;
  }

  function renderBarColorUI() {
    var bar = BAR_COLORS[state.barColor] || BAR_COLORS.black;
    $("bar-color-value").textContent = bar.label;
    var btns = document.querySelectorAll("[data-bar-color]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", String(btns[i].dataset.barColor === state.barColor));
    }
  }

  function renderComponentsUI() {
    var build = currentBuild();
    var isFrameOnly = !!build.defaults.frameOnly;
    $("frame-only-note").hidden = !isFrameOnly;
    $("components-controls").hidden = isFrameOnly;
    $("bar-color-group").hidden = isFrameOnly;

    // Wheels
    var wheelBtns = document.querySelectorAll("[data-wheel-id]");
    for (var i = 0; i < wheelBtns.length; i++) {
      wheelBtns[i].setAttribute("aria-pressed", String(wheelBtns[i].dataset.wheelId === state.wheelId));
    }

    // Tires
    var tire = currentTire();
    var tireCards = document.querySelectorAll("[data-tire-id]");
    for (var j = 0; j < tireCards.length; j++) {
      tireCards[j].setAttribute("aria-checked", String(tireCards[j].dataset.tireId === state.tireId));
    }

    // ONLY Michelin allows 黑边/黄边 toggle
    $("michelin-wall-box").hidden = !tire.allowTanWall;
    var wallBtns = document.querySelectorAll("[data-wall]");
    for (var k = 0; k < wallBtns.length; k++) {
      wallBtns[k].setAttribute("aria-pressed", String(wallBtns[k].dataset.wall === String(state.wall)));
    }

    // Crankset & pedals
    var driveBtns = document.querySelectorAll("[data-drive]");
    for (var m = 0; m < driveBtns.length; m++) {
      driveBtns[m].setAttribute("aria-pressed", String(driveBtns[m].dataset.drive === String(state.drive)));
    }
    $("btn-pedals").setAttribute("aria-pressed", String(state.pedals));
  }

  function renderAccessoriesUI() {
    var bike = currentBike();
    var build = currentBuild();
    var extenderOn = bike.supportsExtender && !!state.bottles["2"];
    $("btn-extender").setAttribute("aria-pressed", String(extenderOn));

    if (bike.supportsExtender) {
      $("extender-desc").textContent = extenderOn
        ? "已加选水壶电池（+¥1,999，下管安装），参考续航扩展至200km（双电）。"
        : "另购增程电池（安装于车架下管），参考续航可由" + build.rangeSingle.replace("单电 ", "") + "扩展至200km（双电）。";
    }

    $("btn-full-bags").setAttribute("aria-pressed", String(state.fullBags));
    $("bags-desc").textContent = state.fullBags
      ? "已开启满载车包示意（车包另购，不计入整车总价）。再次点击即可全部卸下。"
      : "示意装包效果（车包另购，不计入下方整车总价）。一键装载当前车型全部可用旅行车包" + (bike.supportsForkCargo ? "与前货架。" : "。");
  }

  function renderSizes() {
    var bike = currentBike();
    var rec = recommendedSizeForHeight(bike, state.height);
    var grid = $("size-grid");
    grid.innerHTML = "";

    $("height-output").textContent = state.height + "cm";
    $("size-rec-badge").textContent = state.height + "cm · 推荐 " + rec.label + " 码";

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
    $("geo-height").textContent = active.range;
    $("geo-reach").textContent = active.reach;
    $("geo-stack").textContent = active.stack;
  }

  function renderStageControls() {
    var viewBtns = document.querySelectorAll("[data-view]");
    for (var i = 0; i < viewBtns.length; i++) {
      viewBtns[i].setAttribute("aria-pressed", String(viewBtns[i].dataset.view === state.view));
    }

    var showCloseups = state.view === "drivetrain" || state.view === "cockpit";
    $("closeup-bar").hidden = !showCloseups;
    var closeupBtns = document.querySelectorAll("[data-closeup]");
    for (var j = 0; j < closeupBtns.length; j++) {
      closeupBtns[j].setAttribute("aria-pressed", String(closeupBtns[j].dataset.closeup === state.closeup));
    }

    var sceneBtns = document.querySelectorAll("[data-scene]");
    for (var k = 0; k < sceneBtns.length; k++) {
      var isCurrent = !state.weighing && sceneBtns[k].dataset.scene === state.scene;
      sceneBtns[k].setAttribute("aria-pressed", String(isCurrent));
    }

    $("btn-explode").setAttribute("aria-pressed", String(state.exploded));
    $("explode-label").textContent = state.exploded ? "收起爆炸" : "零件爆炸";
    $("mob-btn-explode").setAttribute("aria-pressed", String(state.exploded));
    $("mob-btn-explode").textContent = state.exploded ? "收起爆炸" : "零件爆炸";

    $("btn-weigh").setAttribute("aria-pressed", String(state.weighing));
    $("mob-btn-weigh").setAttribute("aria-pressed", String(state.weighing));

    $("mob-scene-label").textContent = LABELS.scene[state.scene] || "极简白棚";
    $("mob-view-label").textContent = LABELS.view[state.view] || "整车";
  }

  function renderSummaryAndPills() {
    var bike = currentBike();
    var build = currentBuild();
    var dualOn = bike.supportsExtender && !!state.bottles["2"];
    var total = currentTotalPrice();

    $("pill-bike-name").textContent = bike.name;
    $("pill-build-name").textContent = build.name;
    $("pill-weight").textContent = build.weight;

    $("summary-price").textContent = formatPrice(total);
    $("summary-installment").textContent = formatInstallment(total);
    $("summary-weight").textContent = build.weight;

    var rangeEl = $("summary-range");
    if (bike.supportsExtender) {
      rangeEl.textContent = dualOn ? bike.rangeDual : build.rangeSingle;
      rangeEl.classList.toggle("is-dual", dualOn);
    } else {
      rangeEl.textContent = build.rangeSingle;
      rangeEl.classList.remove("is-dual");
    }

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
      rows.push(["选配：水壶电池（双电增程）", "精确克重待实测回填", true]);
    }
    if (state.fullBags) {
      rows.push(["示意：满载旅行车包（车包另购）", "不计入裸车参考重量", true]);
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
    if (bike.supportsExtender && state.bottles["2"]) list.push("水壶电池（下管安装 · 双电至200km，+¥1,999）");
    if (state.pedals) list.push("脚踏预览");
    if (state.fullBags) list.push("满载车包示意（车包另购）");
    return list;
  }

  function describeTire() {
    var tire = currentTire();
    if (tire.allowTanWall) {
      return tire.label + " · " + LABELS.wall[state.wall];
    }
    return tire.label;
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
      : state.paintName;

    var lines = [
      "【宇宙E-BIKE 3D 选配清单】",
      "配置编号：" + generateConfigCode(),
      "车型：" + bike.name,
      "版本：" + build.name + "（" + formatPrice(build.price) + "）",
      build.barType && build.barType !== "frame" ? "把型：" + LABELS.barType[build.barType] : "",
      "涂装：" + paintText,
      build.defaults.frameOnly ? "车架方案：单购车架组" : "车把颜色：" + bar.label,
      build.defaults.frameOnly ? "" : "轮组：" + wheel.label + "（亮银标）",
      build.defaults.frameOnly ? "" : "外胎：" + describeTire(),
      build.defaults.frameOnly ? "" : "曲柄：" + LABELS.drive[state.drive],
      "选配与示意：" + (acc.length ? acc.join("、") : "标准配置"),
      "尺码：" + sz.label + "（参考身高 " + state.height + "cm / Reach " + sz.reach + " / Stack " + sz.stack + "）",
      "参考重量：" + build.weight,
      "参考续航：" + (bike.supportsExtender ? (dualOn ? bike.rangeDual : build.rangeSingle) : build.rangeSingle),
      "当前参考总价：" + formatPrice(total) + "（" + formatInstallment(total) + "）",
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
    var dualOn = bike.supportsExtender && state.bottles["2"];
    var total = currentTotalPrice();
    var acc = getSelectedAccessoryNames();

    $("modal-config-code").textContent = generateConfigCode();
    $("modal-price").textContent = formatPrice(total);
    $("modal-installment").textContent = formatInstallment(total);
    $("modal-taobao-link").href = build.taobaoUrl;

    var paintText = state.customPaintHex
      ? "自定义涂装 " + state.customPaintHex + (state.customForkHex && state.customForkHex !== state.customPaintHex ? " / 前叉 " + state.customForkHex : "")
      : state.paintName;

    var rows = [
      ["车型", bike.name],
      ["版本配置", build.name + "（" + formatPrice(build.price) + "）"],
      ["涂装颜色", paintText]
    ];

    if (!build.defaults.frameOnly) {
      if (build.barType && LABELS.barType[build.barType]) rows.push(["把型", LABELS.barType[build.barType]]);
      rows.push(["车把颜色", bar.label]);
      rows.push(["轮组", wheel.label]);
      rows.push(["外胎", describeTire()]);
      rows.push(["曲柄", LABELS.drive[state.drive]]);
    } else {
      rows.push(["方案形态", "单独车架组"]);
    }

    rows.push(["加装配件与双电", acc.length ? acc.join("、") : "标准配置"]);
    rows.push(["推荐尺码", sz.label + "（参考身高 " + state.height + "cm · Reach " + sz.reach + " / Stack " + sz.stack + "）"]);
    rows.push(["参考重量 / 续航", build.weight + " · " + (bike.supportsExtender ? (dualOn ? bike.rangeDual : build.rangeSingle) : build.rangeSingle)]);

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
   * 6. Actions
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
    // Always enforce bright/silver logo (银标)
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
    updatePaintActiveUI(-1, "自定义涂装 " + fHex);
  }

  function selectBuild(buildId, sync3D) {
    var bike = currentBike();
    var build = bike.builds.find(function (b) { return b.id === buildId; });
    if (!build) return;

    state.buildId = build.id;
    state.wheelId = build.defaults.wheelId;
    state.tireId = build.defaults.tireId;
    state.wall = build.defaults.wall;
    state.drive = build.defaults.drive;

    renderBuilds();
    renderComponentsUI();
    renderAccessoriesUI();
    renderSummaryAndPills();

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
    state.closeup = null;

    if (!nextBike.supportsExtender) {
      state.bottles["2"] = false;
    }

    var rec = recommendedSizeForHeight(nextBike, state.height);
    state.sizeKey = rec.key;

    try {
      var u = new URL(window.location.href);
      u.searchParams.set("bike", bikeId);
      window.history.replaceState(null, "", u.pathname + u.search);
    } catch (e) {}

    renderTopBikes();
    renderModelHeader();
    renderBuilds();
    renderSizes();
    renderStageControls();
    selectBuild(defaultBuild.id, false);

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
      selectBuild(state.buildId, true);
      var liveBottles = bridge.readBottleStates();
      if (liveBottles) {
        state.bottles["0"] = liveBottles["0"];
        state.bottles["1"] = liveBottles["1"];
        state.bottles["2"] = nextBike.supportsExtender && liveBottles["2"];
        renderAccessoriesUI();
        renderSummaryAndPills();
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
    setWeightPopoverOpen(next);
    bridge.setWeighMode(next, state.scene);
  }

  function selectScene(sceneId) {
    state.scene = sceneId;
    if (state.weighing) {
      state.weighing = false;
      setWeightPopoverOpen(false);
    }
    renderStageControls();
    bridge.setScene(sceneId);
  }

  function selectView(viewId) {
    state.view = viewId;
    if (viewId === "drivetrain") {
      state.closeup = "derailleur";
    } else if (viewId === "cockpit") {
      state.closeup = "barShot";
    } else {
      state.closeup = null;
    }
    renderStageControls();
    bridge.setCameraView(viewId);
  }

  function selectCloseup(closeupId) {
    state.closeup = closeupId;
    renderStageControls();
    bridge.setCameraView(closeupId);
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
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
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
   * 7. Boot & Event Bindings
   * ========================================================================= */
  var bridge = new StudioBridge($("studio-frame"), {
    onReady: function () {
      setStageLoading("");
      renderPaintSwatches();
      selectBuild(state.buildId, true);
    },
    onExplodeChange: function (pressed, text) {
      state.exploded = pressed;
      if (text === "准备中…") {
        setStageLoading("正在载入零件拆解模型…");
      } else {
        setStageLoading("");
      }
      renderStageControls();
    },
    onLoadingChange: function (msg) {
      setStageLoading(msg);
    }
  });

  function bindEvents() {
    document.querySelectorAll("[data-bike-switch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectBike(btn.dataset.bikeSwitch);
      });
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
            selectBuild(firstMatch.id, true);
            return;
          }
        }
        renderBuilds();
      });
    });

    $("btn-pm-wechat").addEventListener("click", function () {
      openModal("wechat-modal");
    });

    document.querySelectorAll("[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectView(btn.dataset.view);
      });
    });

    document.querySelectorAll("[data-closeup]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectCloseup(btn.dataset.closeup);
      });
    });

    document.querySelectorAll("[data-scene]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectScene(btn.dataset.scene);
      });
    });

    var onExplodeClick = function () {
      if (state.weighing) {
        state.weighing = false;
        setWeightPopoverOpen(false);
        bridge.setScene(state.scene);
      }
      state.exploded = !state.exploded;
      renderStageControls();
      bridge.toggleExplode();
    };
    $("btn-explode").addEventListener("click", onExplodeClick);
    $("mob-btn-explode").addEventListener("click", onExplodeClick);

    $("btn-weigh").addEventListener("click", function () { toggleWeighMode(); });
    $("mob-btn-weigh").addEventListener("click", function () { toggleWeighMode(); });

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

    // Step 2: Custom paint & Handlebar color (black / silver ONLY)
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
      });
    });

    // Step 3: Wheels (6 options, silver logo always), Tires (Michelin-only sidewall), Crankset, Pedals
    document.querySelectorAll("[data-wheel-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.dataset.wheelId;
        if (!WHEELS[id]) return;
        state.wheelId = id;
        renderComponentsUI();
        syncWheelToStudio();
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
      });
    });

    document.querySelectorAll("[data-wall]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!currentTire().allowTanWall) return;
        state.wall = btn.dataset.wall;
        renderComponentsUI();
        syncTireToStudio();
      });
    });

    document.querySelectorAll("[data-drive]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.drive = btn.dataset.drive;
        renderComponentsUI();
        bridge.setComponent("data-drive", state.drive);
      });
    });

    $("btn-pedals").addEventListener("click", function () {
      state.pedals = !state.pedals;
      renderComponentsUI();
      bridge.setPedals(state.pedals);
    });

    // Step 4: Dual Battery (+¥1,999, down-tube mounted), One-Click Full Bags Preview
    $("btn-extender").addEventListener("click", function () {
      if (!currentBike().supportsExtender) return;
      var next = !state.bottles["2"];
      state.bottles["2"] = next;
      renderAccessoriesUI();
      renderSummaryAndPills();
      bridge.setToggleAttr("data-bottle", "2", next);
    });

    $("btn-full-bags").addEventListener("click", function () {
      var next = !state.fullBags;
      state.fullBags = next;
      renderAccessoriesUI();
      renderWeightPopover();
      bridge.setFullBags(next, currentBike().bagIds);
    });

    // Step 5: Height slider
    $("height-slider").addEventListener("input", function (e) {
      state.height = parseInt(e.target.value, 10) || 174;
      var rec = recommendedSizeForHeight(currentBike(), state.height);
      state.sizeKey = rec.key;
      renderSizes();
    });

    // Private order modal & copy
    $("btn-open-sheet").addEventListener("click", function () {
      openModal("config-modal");
    });

    $("btn-copy-config").addEventListener("click", function () {
      var text = buildPlainTextSheet();
      copyText(text).then(function () {
        showToast("已复制完整配置单，可直接粘贴发送给产品经理");
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeModal(btn.dataset.closeModal);
      });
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
    var rec = recommendedSizeForHeight(currentBike(), state.height);
    state.sizeKey = rec.key;

    renderTopBikes();
    renderModelHeader();
    renderBuilds();
    renderBarColorUI();
    renderComponentsUI();
    renderAccessoriesUI();
    renderSizes();
    renderStageControls();
    renderSummaryAndPills();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
