/*!
 * CosmosAdvisor — 宇宙E-BIKE「30秒帮我选」创始人逻辑交互选车顾问
 * Pure JS + self-contained scoped CSS, zero external dependencies.
 * Global API:
 *   window.CosmosAdvisor.open({ onApply, theme, mountEl })
 *   window.CosmosAdvisor.close()
 *   window.CosmosAdvisor.recommend({ scene, bar, budget })
 */
(function (root) {
  "use strict";

  var FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif';
  var STYLE_ID = "cosmos-advisor-style";
  var MODAL_ID = "cosmos-advisor-modal";

  /* =========================================================================
   * 1. Verified Build Reference Table (Aligned with /configurator/configurator.js)
   * ========================================================================= */
  var BUILDS = {
    "vapor-flat-mech": {
      bike: "vapor",
      bikeName: "VAPOR Super Light",
      buildId: "vapor-flat-mech",
      buildName: "平把机械",
      bar: "flat",
      price: 23999,
      weight: "9.9–12.8kg",
      range: "单电130km*",
      spec: "东丽 T800+T1000 碳架 · Shimano CUES 11速机械 · illusion 4550 碳轮"
    },
    "vapor-flat-elec": {
      bike: "vapor",
      bikeName: "VAPOR Super Light",
      buildId: "vapor-flat-elec",
      buildName: "平把电变",
      bar: "flat",
      price: 26999,
      weight: "9.9–12.8kg",
      range: "单电130km*",
      spec: "东丽 T800+T1000 碳架 · SRAM APEX 12速无线电变 · illusion 4550 碳轮"
    },
    "vapor-elite": {
      bike: "vapor",
      bikeName: "VAPOR Super Light",
      buildId: "vapor-elite",
      buildName: "Elite (105 Di2)",
      bar: "drop",
      price: 29999,
      weight: "9.9–12.8kg",
      range: "单电135km*",
      spec: "东丽 T800+T1000 碳架 · Shimano 105 Di2 12速电变 · illusion 4550 碳轮"
    },
    "vapor-pro": {
      bike: "vapor",
      bikeName: "VAPOR Super Light",
      buildId: "vapor-pro",
      buildName: "Pro (RIVAL 13速)",
      bar: "drop",
      price: 34999,
      weight: "9.9–12.8kg",
      range: "单电135km*",
      spec: "东丽 T800+T1000 碳架 · SRAM RIVAL XPLR AXS 13速 · 40mm胎容"
    },
    "vapor-max": {
      bike: "vapor",
      bikeName: "VAPOR Super Light",
      buildId: "vapor-max",
      buildName: "Max (ULTEGRA Di2)",
      bar: "drop",
      price: 36999,
      weight: "9.9–12.8kg",
      range: "单电135km*",
      spec: "Shimano ULTEGRA Di2 12速电变 · Shimano DURA-ACE C50/C60 碳轮"
    },
    "vapor-master": {
      bike: "vapor",
      bikeName: "VAPOR Super Light",
      buildId: "vapor-master",
      buildName: "Master (DURA-ACE Di2)",
      bar: "drop",
      price: 45999,
      weight: "9.9–12.8kg",
      range: "单电135km*",
      spec: "Shimano DURA-ACE Di2 12速电变 · Shimano DURA-ACE C50/C60 碳轮"
    },
    "vapor-frameset": {
      bike: "vapor",
      bikeName: "VAPOR Super Light",
      buildId: "vapor-frameset",
      buildName: "电助力车架组",
      bar: "frame",
      price: 21999,
      weight: "车架三电组",
      range: "单电135km*",
      spec: "东丽 T800+T1000 碳纤维车架、前叉及原厂八方 M820 PRO 定制三电体系"
    },
    "nomad-flat-alloy": {
      bike: "nomad",
      bikeName: "NOMAD",
      buildId: "nomad-flat-alloy",
      buildName: "平把铝轮",
      bar: "flat",
      price: 14999,
      weight: "13.8kg起",
      range: "单电125km*",
      spec: "航空铝合金车架 · 硬叉17个拓展孔位 · Shimano CUES 11速"
    },
    "nomad-pro-carbon": {
      bike: "nomad",
      bikeName: "NOMAD",
      buildId: "nomad-pro-carbon",
      buildName: "Pro 碳纤维瓜轮",
      bar: "flat",
      price: 18999,
      weight: "13.8kg起",
      range: "单电125km*",
      spec: "Selle Italia 坐垫 · ZOOM 四连杆避震座管 · illusion G45 碳纤维瓜轮"
    },
    "nomad-drop-elec": {
      bike: "nomad",
      bikeName: "NOMAD",
      buildId: "nomad-drop-elec",
      buildName: "弯把电变",
      bar: "drop",
      price: 23000,
      weight: "13.8kg起",
      range: "单电125km*",
      spec: "航空铝合金车架 · Shimano 105 Di2 12速分体弯把 · illusion 4550 碳轮"
    },
    "oi-elite": {
      bike: "oi",
      bikeName: "Oi!",
      buildId: "oi-elite",
      buildName: "Elite 平把",
      bar: "flat",
      price: 9999,
      weight: "约7kg",
      range: "纯人力骑行",
      spec: "东丽 T800+T1000 均衡版碳架（15孔位）· Shimano CUES 11速机械平把 · 40mm胎容"
    },
    "oi-pro": {
      bike: "oi",
      bikeName: "Oi!",
      buildId: "oi-pro",
      buildName: "Pro 弯把 (105 Di2)",
      bar: "drop",
      price: 14999,
      weight: "约7kg",
      range: "纯人力骑行",
      spec: "东丽 T800+T1000 碳架 · Shimano 105 Di2 12速电变 · 40mm胎容"
    },
    "oi-max": {
      bike: "oi",
      bikeName: "Oi!",
      buildId: "oi-max",
      buildName: "Max 弯把 (ULTEGRA Di2)",
      bar: "drop",
      price: 29999,
      weight: "约7kg",
      range: "纯人力骑行",
      spec: "东丽 T800+T1000 碳架 · Shimano ULTEGRA Di2 12速 · DURA-ACE C50 碳轮"
    },
    "oi-master": {
      bike: "oi",
      bikeName: "Oi!",
      buildId: "oi-master",
      buildName: "Master (DURA-ACE Di2)",
      bar: "drop",
      price: 36999,
      weight: "约7kg",
      range: "纯人力骑行",
      spec: "RS 竞技版碳架 · Shimano DURA-ACE Di2 12速 · DURA-ACE C50 碳轮"
    },
    "oi-frame-bal": {
      bike: "oi",
      bikeName: "Oi!",
      buildId: "oi-frame-bal",
      buildName: "均衡版车架组",
      bar: "frame",
      price: 6999,
      weight: "车架组",
      range: "纯人力骑行",
      spec: "东丽 T800+T1000 均衡版碳架与前叉 · 15个拓展孔位 · 40mm胎容"
    },
    "oi-frame-rs": {
      bike: "oi",
      bikeName: "Oi!",
      buildId: "oi-frame-rs",
      buildName: "竞技版 RS 车架组",
      bar: "frame",
      price: 7999,
      weight: "RS 车架组",
      range: "纯人力骑行",
      spec: "东丽 T800+T1000 RS 竞技版碳架与前叉 · 无孔位轻量化竞速取向"
    }
  };

  /* =========================================================================
   * 2. 3-Step Questions (Strictly Matching Cheng's Selection Framework)
   * ========================================================================= */
  var QUESTIONS = [
    {
      key: "scene",
      stepNum: "01",
      title: "你平时主要怎么骑？",
      subtitle: "按真实骑行场景选，稍后再比较车型配置。",
      options: [
        {
          id: "speed",
          title: "追求轻快速度、公路巡航与爬坡",
          desc: "铺装公路、爬坡拉扯，想要公路车般轻快直接的踩踏发力感"
        },
        {
          id: "touring",
          title: "长途骑旅、挂包装载、碎石与山路探索",
          desc: "百公里长骑、多日旅行、烂路砂石，看重久骑舒服和皮实省心"
        },
        {
          id: "pure",
          title: "以纯人力骑行为主",
          desc: "希望车身轻便，日常靠自己踩踏"
        }
      ]
    },
    {
      key: "bar",
      stepNum: "02",
      title: "更习惯哪种骑行姿势和把型？",
      subtitle: "同平台不同把型，坐姿舒适度和发力方式差异很明显。",
      options: [
        {
          id: "drop",
          title: "弯把（更气动、发力直接）",
          desc: "抓握位置多变，长距离顶风巡航和摇车爬坡效率高"
        },
        {
          id: "flat",
          title: "平把（腰背更直、日常休闲顺手）",
          desc: "上手快、视野开阔，不穿专业骑行服出门也很自在"
        },
        {
          id: "frame",
          title: "自己手上有套件，想单买车架组自组",
          desc: "已有心仪变速套件或轮组，单购原厂碳纤维车架组更划算"
        }
      ]
    },
    {
      key: "budget",
      stepNum: "03",
      title: "这台车的预算大概在哪个区间？",
      subtitle: "先看把型和用途，按预算上限筛选。车架组报价不含整车配件。",
      options: [
        {
          id: "u15",
          title: "¥15,000 以内",
          desc: "控制总价，把钱花在车架底子和核心体验上"
        },
        {
          id: "15_25",
          title: "¥15,000 – ¥25,000",
          desc: "可选电助力瓜车或碳纤维平把公路车"
        },
        {
          id: "25_35",
          title: "¥25,000 – ¥35,000",
          desc: "上碳纤维电助力整车或高阶电变，长期不折腾"
        },
        {
          id: "35_plus",
          title: "¥35,000 以上",
          desc: "重点对比套件、轮组和把型"
        }
      ]
    }
  ];

  /* =========================================================================
   * 3. Founder-Logic Decision Engine (Plain-Spoken, Decisive, Honest)
   * ========================================================================= */
  function formatPrice(num) {
    return "¥" + Math.round(Number(num) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function makeResult(buildKey, reason, tip) {
    var b = BUILDS[buildKey];
    return {
      bike: b.bike,
      bikeName: b.bikeName,
      buildId: b.buildId,
      buildName: b.buildName,
      bar: b.bar,
      price: b.price,
      priceFormatted: formatPrice(b.price),
      weight: b.weight,
      range: b.range,
      spec: b.spec,
      reason: reason,
      tip: tip || ""
    };
  }

  function recommend(answers) {
    var scene = (answers && answers.scene) || "speed";
    var bar = (answers && answers.bar) || "drop";
    var budget = (answers && answers.budget) || "25_35";

    /* --- Branch A: Frameset Self-Build --- */
    if (bar === "frame") {
      if (scene === "pure") {
        if (budget === "25_35" || budget === "35_plus") {
          return makeResult(
            "oi-frame-rs",
            "你已有套件，想组一台轻量公路车。Oi! 竞技版（RS）车架没有装载孔，适合以铺装路面骑行为主的装车方案。",
            "需要挂包时，可以比较有15个拓展孔位的均衡版。"
          );
        }
        return makeResult(
          "oi-frame-bal",
          "先用手头的套件装一台纯人力公路车，可以选 Oi! 均衡版车架。15个拓展孔位方便加装车包，最大胎容40mm。",
          "下单前请核对现有轮组、刹车和传动规格。"
        );
      }

      if (budget === "u15") {
        if (scene === "touring") {
          return makeResult(
            "oi-frame-bal",
            "预算内可选 Oi! 均衡版车架组。15个拓展孔位方便挂包，最大胎容40mm。这个报价不含电助力系统。",
            "需要现成电助力时，可以比较 NOMAD 平把铝轮整车。"
          );
        }
        return makeResult(
          "oi-frame-rs",
          "你已有套件，Oi! 竞技版（RS）适合装一台轻量纯人力公路车。若要装货架，可改选有15个拓展孔位的均衡版。",
          "需要原厂电助力系统时，VAPOR Super Light 车架组参考价为21,999元。"
        );
      }

      if (scene === "touring") {
        return makeResult(
          "vapor-frameset",
          "VAPOR Super Light 车架组包含碳纤维车架、前叉和原厂三电系统。最大胎容40mm，装车时可按常跑路面选外胎。",
          "如果需要较多挂包位置，建议同时看看 NOMAD 硬叉版整车。"
        );
      }

      return makeResult(
        "vapor-frameset",
        "你已有公路套件，想加上电助力。VAPOR Super Light 车架组包含碳纤维车架、前叉和原厂三电系统。",
        "装车前请核对现有轮组、平把或弯把和传动规格。"
      );
    }

    /* --- Branch B: Speed / Road / Climbing --- */
    if (scene === "speed") {
      if (bar === "flat") {
        if (budget === "u15") {
          return makeResult(
            "nomad-flat-alloy",
            "预算内想要平把和上坡助力，可先看 NOMAD 平把铝轮版。Shimano CUES 11速机械变速，硬叉款有17个拓展孔位，通勤也方便带行李。",
            "标配417Wh电池，使用配套快充从0充至80%约需100分钟。"
          );
        }
        if (budget === "15_25") {
          return makeResult(
            "vapor-flat-mech",
            "平把适合经常在市区起停的骑法。VAPOR Super Light 平把机械版搭配 Shimano CUES 11速和 illusion 4550 波浪碳轮。",
            "同款车架后续可换套件改弯把，改装前请确认适配。"
          );
        }
        return makeResult(
          "vapor-flat-elec",
          "平把适合视线经常要在路口和车流之间切换的骑法。这款配 SRAM APEX 12速无线电变和 illusion 4550 波浪碳轮。",
          "可以在套件栏切回平把机械版，直接比较两种配置。"
        );
      }

      /* speed + drop */
      if (budget === "u15") {
        return makeResult(
          "oi-pro",
          "你想在预算内骑弯把公路车。Oi! Pro 是纯人力车型，配 Shimano 105 Di2 12速电变。",
          "需要现成电助力时，预算内可改看 NOMAD 平把铝轮版。"
        );
      }
      if (budget === "15_25") {
        return makeResult(
          "nomad-drop-elec",
          "想在铺装路上巡航和爬坡，又希望长骑能换握姿，NOMAD 弯把电变版配 Shimano 105 Di2 12速和 illusion 4550 波浪碳轮。",
          "碳纤维硬叉版有17个拓展孔位，周末骑旅也能挂包。"
        );
      }
      if (budget === "25_35") {
        return makeResult(
          "vapor-elite",
          "你常骑铺装公路和长坡。VAPOR Super Light Elite 配 Shimano 105 Di2 12速电变和 illusion 4550 波浪碳轮。",
          "可在传动视角查看后拨，切换套件比较其他版本。"
        );
      }
      return makeResult(
        "vapor-max",
        "这款侧重公路巡航，配 ULTEGRA Di2 12速电变和 DURA-ACE 碳轮。",
        "C50 或 C60 的具体规格请在下单前确认。"
      );
    }

    /* --- Branch C: Long-Distance Touring / Gravel / Cargo --- */
    if (scene === "touring") {
      if (bar === "drop") {
        if (budget === "u15") {
          return makeResult(
            "oi-pro",
            "预算内想用弯把轻装出行，可选 Oi! Pro 均衡版。它是纯人力车型，15个拓展孔位方便挂包，最大胎容40mm。",
            "需要电助力时，同一预算可比较 NOMAD 平把铝轮版。"
          );
        }
        if (budget === "15_25") {
          return makeResult(
            "nomad-drop-elec",
            "长途骑行时可以换握姿，硬叉版17个拓展孔位便于挂包。NOMAD 弯把电变版搭配 Shimano 105 Di2 12速和 illusion 4550 波浪碳轮。",
            "在配件里可以预览车包，车包需另购。"
          );
        }
        return makeResult(
          "vapor-pro",
          "你偏好弯把，又常骑长坡。VAPOR Super Light Pro 配 SRAM RIVAL XPLR AXS 13速，最大胎容40mm。",
          "如果经常带较多行李，建议同时比较有17个拓展孔位的 NOMAD 硬叉版。"
        );
      }

      /* touring + flat */
      if (budget === "u15") {
        return makeResult(
          "nomad-flat-alloy",
          "NOMAD 平把铝轮版采用铝合金车架和碳纤维硬叉，全车17个拓展孔位。需要带行李时，可先在配件里预览挂包位置。",
          "硬叉版最大胎容为前55mm、后45mm。"
        );
      }
      return makeResult(
        "nomad-pro-carbon",
        "长途混合路面可选 NOMAD Pro 碳纤维瓜轮版。它配四连杆避震座管、Selle Italia 坐垫和 illusion G45 砾石碳轮。",
        "可以在配件里预览备用电池和车包，车包需另购。"
      );
    }

    /* --- Branch D: Pure Human First, Optional Future E-Assist (Oi!) --- */
    if (bar === "flat") {
      return makeResult(
        "oi-elite",
        "你想靠自己踩踏，日常又习惯平把。Oi! Elite 配 Shimano CUES 11速机械变速和 illusion 4550 波浪碳轮。",
        "均衡版车架有15个拓展孔位，方便加装车包。"
      );
    }

    /* pure + drop */
    if (budget === "u15" || budget === "15_25") {
      return makeResult(
        "oi-pro",
        "你想骑纯人力弯把公路车。Oi! Pro 搭配 Shimano 105 Di2 12速电变，最大胎容40mm。",
        "常挂包可以选均衡版，需要无孔车架可以比较竞技版（RS）。"
      );
    }
    if (budget === "25_35") {
      return makeResult(
        "oi-max",
        "以纯人力公路巡航为主，Oi! Max 配 ULTEGRA Di2 12速电变和 DURA-ACE C50 碳轮。",
        "在套件栏可以切到 105 Di2，比较版本、后拨和价格。"
      );
    }
    return makeResult(
      "oi-master",
      "你常骑铺装路面，侧重轻量化。Oi! Master 采用竞技版（RS）碳纤维车架，配 DURA-ACE Di2 12速电变和 C50 碳轮。",
      "竞技版车架没有装载孔，需要挂包时可比较均衡版。"
    );
  }

  /* =========================================================================
   * 4. Scoped Luxury UI (Apple × Porsche Minimal Aesthetic)
   * ========================================================================= */
  function injectStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = [
      ".ca-backdrop{position:fixed;inset:0;z-index:9998;background:rgba(10,11,14,0.58);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;font-family:" + FONT_SANS + ";animation:caFade .18s ease;}",
      "@keyframes caFade{from{opacity:0}to{opacity:1}}",
      ".ca-shell{width:min(540px,100%);max-height:92vh;border-radius:24px;overflow:hidden;display:flex;flex-direction:column;background:#ffffff;color:#0f1012;border:1px solid rgba(15,16,18,0.08);box-shadow:0 32px 84px rgba(10,12,18,0.28);}",
      ".ca-shell.is-dark{background:#12141a;color:#f5f5f3;border-color:rgba(255,255,255,0.12);box-shadow:0 32px 84px rgba(0,0,0,0.62);}",
      ".ca-head{padding:18px 24px 15px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(15,16,18,0.08);}",
      ".ca-shell.is-dark .ca-head{border-bottom-color:rgba(255,255,255,0.09);}",
      ".ca-brand-tag{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:0.06em;color:#0b7a64;text-transform:uppercase;}",
      ".ca-shell.is-dark .ca-brand-tag{color:#6fd4bc;}",
      ".ca-brand-dot{width:6px;height:6px;border-radius:50%;background:currentColor;}",
      ".ca-close{width:32px;height:32px;border-radius:999px;border:0;background:rgba(15,16,18,0.06);color:inherit;font-size:20px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:background .15s ease;}",
      ".ca-close:hover{background:rgba(15,16,18,0.12);}",
      ".ca-shell.is-dark .ca-close{background:rgba(255,255,255,0.08);}",
      ".ca-shell.is-dark .ca-close:hover{background:rgba(255,255,255,0.16);}",
      ".ca-progress{display:flex;gap:6px;padding:16px 24px 0;}",
      ".ca-progress__bar{flex:1;height:3px;border-radius:999px;background:rgba(15,16,18,0.10);overflow:hidden;transition:background .22s ease;}",
      ".ca-shell.is-dark .ca-progress__bar{background:rgba(255,255,255,0.12);}",
      ".ca-progress__bar.is-done,.ca-progress__bar.is-active{background:#0f1012;}",
      ".ca-shell.is-dark .ca-progress__bar.is-done,.ca-shell.is-dark .ca-progress__bar.is-active{background:#f5f5f3;}",
      ".ca-body{padding:22px 24px 24px;overflow-y:auto;flex:1 1 auto;}",
      ".ca-step-meta{font-size:12px;font-weight:600;letter-spacing:0.08em;color:#858a94;margin:0 0 6px;}",
      ".ca-q-title{font-size:22px;font-weight:700;line-height:1.3;margin:0 0 6px;letter-spacing:-0.015em;}",
      ".ca-q-sub{font-size:13px;color:#626771;margin:0 0 18px;}",
      ".ca-shell.is-dark .ca-q-sub{color:#9ca2ae;}",
      ".ca-options{display:flex;flex-direction:column;gap:10px;}",
      ".ca-opt{width:100%;text-align:left;padding:15px 18px;border-radius:14px;border:1.5px solid rgba(15,16,18,0.10);background:#fafaf9;color:inherit;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;transition:border-color .16s ease,background .16s ease,transform .12s ease;}",
      ".ca-opt:hover{border-color:rgba(15,16,18,0.34);background:#ffffff;}",
      ".ca-opt:active{transform:scale(0.99);}",
      ".ca-opt.is-selected{border-color:#0f1012;background:#ffffff;box-shadow:0 4px 16px rgba(15,16,18,0.08);}",
      ".ca-shell.is-dark .ca-opt{background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.11);}",
      ".ca-shell.is-dark .ca-opt:hover{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.28);}",
      ".ca-shell.is-dark .ca-opt.is-selected{border-color:#f5f5f3;background:rgba(255,255,255,0.10);}",
      ".ca-opt__main{display:flex;flex-direction:column;gap:3px;}",
      ".ca-opt__title{font-size:15px;font-weight:600;line-height:1.35;}",
      ".ca-opt__desc{font-size:12.5px;color:#666b75;line-height:1.45;}",
      ".ca-shell.is-dark .ca-opt__desc{color:#9da3af;}",
      ".ca-opt__arrow{font-size:16px;color:#8a8f98;flex-shrink:0;}",
      ".ca-nav{display:flex;align-items:center;justify-content:space-between;margin-top:18px;min-height:32px;}",
      ".ca-back{border:0;background:none;color:#626771;font-size:13px;font-weight:500;cursor:pointer;padding:6px 2px;}",
      ".ca-back:hover{color:inherit;}",
      ".ca-shell.is-dark .ca-back{color:#9ca2ae;}",
      ".ca-result-card{border-radius:18px;padding:20px;background:#f6f6f4;border:1px solid rgba(15,16,18,0.08);}",
      ".ca-shell.is-dark .ca-result-card{background:#191c24;border-color:rgba(255,255,255,0.10);}",
      ".ca-result-kicker{font-size:12px;font-weight:600;color:#0b7a64;letter-spacing:0.04em;margin:0 0 6px;}",
      ".ca-shell.is-dark .ca-result-kicker{color:#6fd4bc;}",
      ".ca-result-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;}",
      ".ca-result-bike{font-size:24px;font-weight:700;margin:0;letter-spacing:-0.02em;}",
      ".ca-result-price{font-size:22px;font-weight:700;font-variant-numeric:tabular-nums;}",
      ".ca-result-build{font-size:14px;font-weight:600;color:#3c4048;margin:4px 0 12px;}",
      ".ca-shell.is-dark .ca-result-build{color:#cfd3dc;}",
      ".ca-result-pills{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;}",
      ".ca-pill{font-size:12px;font-weight:500;padding:4px 10px;border-radius:999px;background:rgba(15,16,18,0.06);color:#2d3138;}",
      ".ca-shell.is-dark .ca-pill{background:rgba(255,255,255,0.09);color:#e4e6ec;}",
      ".ca-result-reason{font-size:14.5px;line-height:1.68;margin:0;color:#1b1d22;}",
      ".ca-shell.is-dark .ca-result-reason{color:#e7e9ee;}",
      ".ca-result-tip{margin:12px 0 0;padding-top:12px;border-top:1px solid rgba(15,16,18,0.08);font-size:12.5px;line-height:1.55;color:#626771;}",
      ".ca-shell.is-dark .ca-result-tip{border-top-color:rgba(255,255,255,0.09);color:#9ca2ae;}",
      ".ca-result-actions{display:flex;flex-direction:column;gap:10px;margin-top:18px;}",
      ".ca-cta{height:48px;width:100%;border:0;border-radius:999px;background:#111214;color:#ffffff;font-size:15px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:opacity .15s ease,transform .12s ease;}",
      ".ca-cta:hover{opacity:0.9;}",
      ".ca-cta:active{transform:scale(0.99);}",
      ".ca-shell.is-dark .ca-cta{background:#f5f5f3;color:#0f1012;}",
      ".ca-secondary-row{display:flex;align-items:center;justify-content:space-between;gap:10px;}",
      ".ca-reset-btn{border:0;background:none;color:#626771;font-size:13px;font-weight:500;cursor:pointer;padding:6px 4px;}",
      ".ca-reset-btn:hover{color:inherit;}",
      ".ca-shell.is-dark .ca-reset-btn{color:#9ca2ae;}",
      ".ca-footnote{font-size:11.5px;color:#8a8f98;margin:12px 0 0;line-height:1.5;}",
      "@media(max-width:480px){.ca-head{padding:15px 18px 13px;}.ca-progress{padding:12px 18px 0;}.ca-body{padding:18px;}.ca-q-title{font-size:19px;}.ca-opt{padding:13px 14px;}}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderAdvisorUI(container, opts) {
    var step = 0; // 0, 1, 2 = questions; 3 = result
    var answers = { scene: null, bar: null, budget: null };
    var isDark = opts.theme === "dark";
    var isModal = !opts.mountEl;

    var shell = document.createElement("div");
    shell.className = "ca-shell" + (isDark ? " is-dark" : "");
    container.innerHTML = "";
    container.appendChild(shell);

    function draw() {
      var progressHtml = '<div class="ca-progress" aria-hidden="true">';
      for (var p = 0; p < 3; p++) {
        var cls = "ca-progress__bar";
        if (step > p) cls += " is-done";
        else if (step === p) cls += " is-active";
        progressHtml += '<span class="' + cls + '"></span>';
      }
      progressHtml += "</div>";

      var headHtml = [
        '<div class="ca-head">',
        '  <span class="ca-brand-tag"><span class="ca-brand-dot"></span>30秒帮我选 · 宇宙E-BIKE</span>',
        isModal ? '  <button type="button" class="ca-close" data-ca-close aria-label="关闭选车顾问">×</button>' : "",
        "</div>"
      ].join("");

      var bodyHtml = "";
      if (step < 3) {
        var q = QUESTIONS[step];
        var optsHtml = q.options.map(function (o) {
          var selected = answers[q.key] === o.id ? " is-selected" : "";
          return [
            '<button type="button" class="ca-opt' + selected + '" data-ca-pick="' + escapeHtml(o.id) + '">',
            '  <span class="ca-opt__main">',
            '    <span class="ca-opt__title">' + escapeHtml(o.title) + "</span>",
            '    <span class="ca-opt__desc">' + escapeHtml(o.desc) + "</span>",
            "  </span>",
            '  <span class="ca-opt__arrow" aria-hidden="true">→</span>',
            "</button>"
          ].join("");
        }).join("");

        bodyHtml = [
          '<div class="ca-body">',
          '  <p class="ca-step-meta">问题 ' + q.stepNum + " / 03</p>",
          '  <h2 class="ca-q-title">' + escapeHtml(q.title) + "</h2>",
          '  <p class="ca-q-sub">' + escapeHtml(q.subtitle) + "</p>",
          '  <div class="ca-options">' + optsHtml + "</div>",
          '  <div class="ca-nav">',
          step > 0 ? '    <button type="button" class="ca-back" data-ca-back>← 返回上一题</button>' : "<span></span>",
          '    <span class="ca-step-meta" style="margin:0">' + (step + 1) + " / 3</span>",
          "  </div>",
          "</div>"
        ].join("");
      } else {
        var rec = recommend(answers);
        var hasRange = /\d+\s*km/i.test(rec.range);
        bodyHtml = [
          '<div class="ca-body">',
          '  <div class="ca-result-card">',
          '    <p class="ca-result-kicker">为你敲定的推荐方案</p>',
          '    <div class="ca-result-top">',
          '      <h2 class="ca-result-bike">' + escapeHtml(rec.bikeName) + "</h2>",
          '      <span class="ca-result-price">' + escapeHtml(rec.priceFormatted) + "</span>",
          "    </div>",
          '    <div class="ca-result-build">' + escapeHtml(rec.buildName) + "</div>",
          '    <div class="ca-result-pills">',
          '      <span class="ca-pill">' + escapeHtml(rec.weight) + "</span>",
          '      <span class="ca-pill">' + escapeHtml(rec.range) + "</span>",
          "    </div>",
          '    <p class="ca-result-reason">' + escapeHtml(rec.reason) + "</p>",
          rec.tip ? '    <p class="ca-result-tip">' + escapeHtml(rec.tip) + "</p>" : "",
          "  </div>",
          '  <div class="ca-result-actions">',
          '    <button type="button" class="ca-cta" data-ca-apply>立即在 3D 中查看此方案</button>',
          '    <div class="ca-secondary-row">',
          '      <button type="button" class="ca-reset-btn" data-ca-back>← 修改预算</button>',
          '      <button type="button" class="ca-reset-btn" data-ca-restart>重新测试</button>',
          "    </div>",
          "  </div>",
          hasRange
            ? '  <p class="ca-footnote">*参考续航，实际随体重、坡度、挡位及路况变化。测试基准：65kg车手、均速25km/h、1档助力、无起伏铺装路面。</p>'
            : '  <p class="ca-footnote">全系 Oi!（均衡版与 RS 竞技版）均支持未来无损升级电助力改装件，当前研发中。</p>',
          "</div>"
        ].join("");
      }

      shell.innerHTML = headHtml + progressHtml + bodyHtml;

      var closeBtn = shell.querySelector("[data-ca-close]");
      if (closeBtn) closeBtn.addEventListener("click", close);

      var backBtn = shell.querySelector("[data-ca-back]");
      if (backBtn) {
        backBtn.addEventListener("click", function () {
          if (step > 0) {
            step--;
            draw();
          }
        });
      }

      var restartBtn = shell.querySelector("[data-ca-restart]");
      if (restartBtn) {
        restartBtn.addEventListener("click", function () {
          answers = { scene: null, bar: null, budget: null };
          step = 0;
          draw();
        });
      }

      var pickBtns = shell.querySelectorAll("[data-ca-pick]");
      for (var i = 0; i < pickBtns.length; i++) {
        pickBtns[i].addEventListener("click", function (e) {
          var val = e.currentTarget.getAttribute("data-ca-pick");
          answers[QUESTIONS[step].key] = val;
          step++;
          draw();
        });
      }

      var applyBtn = shell.querySelector("[data-ca-apply]");
      if (applyBtn) {
        applyBtn.addEventListener("click", function () {
          var rec = recommend(answers);
          if (typeof opts.onApply === "function") {
            opts.onApply({
              bike: rec.bike,
              buildId: rec.buildId,
              bar: rec.bar,
              recommendation: rec
            });
          }
          if (isModal) close();
        });
      }
    }

    draw();
  }

  function open(options) {
    if (typeof document === "undefined") return;
    var opts = options || {};
    injectStyles();

    if (opts.mountEl) {
      renderAdvisorUI(opts.mountEl, opts);
      return;
    }

    close();
    var backdrop = document.createElement("div");
    backdrop.id = MODAL_ID;
    backdrop.className = "ca-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "30秒帮我选 选车顾问");

    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) close();
    });

    function onKeyDown(e) {
      if (e.key === "Escape") close();
    }
    backdrop._onKeyDown = onKeyDown;
    document.addEventListener("keydown", onKeyDown);

    document.body.appendChild(backdrop);
    renderAdvisorUI(backdrop, opts);
  }

  function close() {
    if (typeof document === "undefined") return;
    var el = document.getElementById(MODAL_ID);
    if (!el) return;
    if (el._onKeyDown) document.removeEventListener("keydown", el._onKeyDown);
    if (el.parentNode) el.parentNode.removeChild(el);
  }

  function createTriggerButton(options) {
    var opts = options || {};
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = opts.className || "cfg-top-btn";
    btn.textContent = opts.label || "30秒帮我选";
    btn.addEventListener("click", function () {
      open(opts);
    });
    return btn;
  }

  var CosmosAdvisor = {
    version: "1.1.0",
    QUESTIONS: QUESTIONS,
    BUILDS: BUILDS,
    recommend: recommend,
    open: open,
    close: close,
    createTriggerButton: createTriggerButton
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = CosmosAdvisor;
  }
  if (root) {
    root.CosmosAdvisor = CosmosAdvisor;
  }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
