/* COSMOSWORKS Unified Assistant + Taobao/WeChat Conversion Widget
 * - Built-in authoritative KB aligned with 宇宙E-BIKE 13号库 (2026-12-10 redlines)
 * - Plug-and-play remote KB/LLM API hook via window.COSMOS_ASSISTANT.setEndpoint(url)
 * - Zero unreleased-bike mentions; conservative range disclaimers enforced
 */
(() => {
  if (window.__cosmosAssistantMounted) return;
  window.__cosmosAssistantMounted = true;

  const IS_EN = (document.documentElement.lang || "").toLowerCase().startsWith("en");
  const IS_TOPBAR_MODE = document.body?.dataset?.assistantMode === "topbar";
  const IS_CONFIGURATOR = location.pathname.startsWith("/configurator");
  const STORAGE_KEY = IS_EN ? "cosmos.assistant.en.v1" : "cosmos.assistant.zh.v1";

  const LINKS = {
    taobaoShop: "https://shop385886763.taobao.com/",
    jdShop: "https://mall.jd.com/index-17141861.html",
    vaporFlat: "https://item.taobao.com/item.htm?id=1091916067361",
    vaporDrop: "https://item.taobao.com/item.htm?id=985603784269",
    vaporFrame: "https://item.taobao.com/item.htm?id=1050885530781",
    nomadFlat: "https://item.taobao.com/item.htm?id=922762728113",
    nomadPro: "https://item.taobao.com/item.htm?id=1102255882389",
    nomadDrop: "https://item.taobao.com/item.htm?id=1092488497898",
    oiBike: "https://item.taobao.com/item.htm?id=1028959150304",
    oiFrame: "https://item.taobao.com/item.htm?id=1050885530781",
    configurator: "/configurator/",
    compare: IS_EN ? "/en/products/" : "/products/",
    service: IS_EN ? "/en/service/" : "/service/",
    qrPng: "/assets/customer-support/qr-wechat.png"
  };

  const RANGE_NOTE_ZH = "续航测试基准：专业车手65kg、无额外负重、紧身骑行服、平路均速25km/h、1档助力偏保守测试数据；实际续航受助力档位、体重与载重、路况、天气、胎压及骑行习惯影响，以实际骑行情况为准。";
  const RANGE_NOTE_EN = "Range test baseline: 65kg pro rider, no extra load, flat paved road, 25km/h average speed in Level 1 assist (conservative benchmark). Real-world range varies by assist mode, rider/cargo weight, terrain, weather, tire pressure, and riding style.";

  const UI = IS_EN ? {
    aiBtn: "AI Assistant",
    aiLabel: "Open COSMOSWORKS AI Assistant",
    wxBtn: "WeChat us",
    wxLabel: "Open the product manager’s WeChat QR code",
    wxTitle: "Talk to our product manager",
    wxScan: "Scan with WeChat to add us",
    wxPhone: "Save the code, then scan it from your album in WeChat",
    wxSave: "Save QR code",
    wxAlt: "WeChat QR code of the COSMOSWORKS product manager",
    close: "Close",
    reset: "Clear chat",
    chatTitle: "COSMOSWORKS Assistant",
    chatSub: "Instant product Q&A · Direct to Taobao & WeChat support",
    placeholder: "Ask about bikes, range, sizing, pricing, warranty…",
    sendLabel: "Send message",
    tbCS: "Taobao Store / CS",
    wxCS: "WeChat Advisor",
    cfgLink: "3D Configurator",
    askBuildBtn: "Ask about this build",
    welcome: "Hi! I’m the COSMOSWORKS Assistant. Ask me anything about VAPOR Super Light, NOMAD, or Oi! — sizing, range, pricing, warranty, or test rides. You can also reach our Taobao online support or product manager on WeChat in one tap.",
    chips: [
      "Compare the 3 bikes",
      "Range & charging",
      "Size & height guide",
      "Pricing & warranty",
      "Oi! electric kit",
      "Talk to a human"
    ],
    inlineQrTitle: "Add our product manager on WeChat",
    inlineQrDesc: "Scan to check live paint stock, frame sizing, custom builds, or book a Hangzhou showroom visit.",
    copyBuild: "Copy current build",
    copied: "Copied"
  } : {
    aiBtn: "智能助手",
    aiLabel: "打开宇宙智能助手对话窗",
    tbBtn: "淘宝购买",
    tbLabel: "前往宇宙E-BIKE淘宝官方店",
    wxBtn: "微信咨询",
    wxLabel: "打开产品经理微信二维码",
    wxTitle: "加产品经理微信",
    wxScan: "微信扫一扫，直接问车",
    wxPhone: "在微信里长按识别，或存图后用微信扫",
    wxSave: "保存二维码",
    wxAlt: "宇宙E-BIKE产品经理微信二维码",
    close: "关闭",
    reset: "清空对话",
    chatTitle: "宇宙智能助手",
    chatSub: "在线问答 · 随时转淘宝线上客服或微信顾问",
    placeholder: "问三车区别、续航、身高尺码、价格或售后…",
    sendLabel: "发送消息",
    tbCS: "淘宝线上客服",
    wxCS: "微信1对1顾问",
    cfgLink: "3D选配中心",
    askBuildBtn: "带当前配置问顾问",
    welcome: "你好，我是宇宙智能助手。关于 VAPOR Super Light、NOMAD、Oi! 的选车对比、续航充电、身高尺码、价格分期、质保售后或杭州看车，直接问我就行；需要查实时现货或一对一配车，也可以随时转淘宝线上客服或加产品经理微信。",
    chips: [
      "三款车怎么选？",
      "续航和充电怎么样？",
      "身高尺码怎么选？",
      "价格与分期",
      "质保、发货与售后",
      "Oi! 怎么加装电助力？",
      "来杭州展厅看车",
      "直接找人工客服"
    ],
    inlineQrTitle: "扫码加产品经理微信（1对1答疑）",
    inlineQrDesc: "可直接核对实时现货涂装、身高跨高选码、双电装配、发货排期或预约杭州展厅试骑。",
    copyBuild: "复制当前配置单",
    copied: "已复制"
  };

  function getConfiguratorBuild() {
    if (!IS_CONFIGURATOR) return null;
    const summaryEl = document.getElementById("wechat-config-summary");
    const bikeEl = document.getElementById("pill-bike-name");
    const buildEl = document.getElementById("pill-build-name");
    const weightEl = document.getElementById("pill-weight");
    const summary = window.CosmosCurrentBuild?.()?.summary || summaryEl?.textContent?.trim() || "";
    const bike = bikeEl?.textContent?.trim() || "";
    const build = buildEl?.textContent?.trim() || "";
    const weight = weightEl?.textContent?.trim() || "";
    if (!bike && !summary) return null;
    return {
      bike,
      build,
      weight,
      summary: summary || [bike, build, weight].filter(Boolean).join(" · ")
    };
  }

  function extractHeightCm(q) {
    const m1 = q.match(/\b(1[456789]\d|20\d)\s*(?:cm|厘米|公分)?\b/i);
    if (m1) return parseInt(m1[1], 10);
    const m2 = q.match(/1\s*[.点米m]\s*([56789]\d?)/i);
    if (m2) {
      const dec = m2[1].length === 1 ? m2[1] + "0" : m2[1];
      return 100 + parseInt(dec, 10);
    }
    return null;
  }

  function answerZh(raw) {
    const q = raw.trim();
    const ql = q.toLowerCase();
    const heightCm = extractHeightCm(q);

    // 1. Direct human support / Taobao / WeChat handoff
    if (/(人工|客服|真人|找人|怎么联系|加微信|二维码|私域|电话|咨询)/.test(q) && !/(质保|坏了|维修|退货|展厅|试骑)/.test(q)) {
      return {
        reply: "可以直接按你的需要选下面任意一种人工通道：\n• **找淘宝线上客服**：查实时库存、当前实付价、分期免息与下单发货。\n• **加产品经理微信**：一对一选车型、核对身高跨高尺码、看现货涂装与预约杭州展厅看车。",
        showWechatQr: true,
        actions: [
          { type: "tb", label: "前往淘宝官方店 / 找线上客服", url: LINKS.taobaoShop },
          { type: "link", label: "京东旗舰店", url: LINKS.jdShop }
        ]
      };
    }

    // 2. Unreleased model / 4th bike guard (never disclose unreleased bike)
    if (/(第四款|第4款|新款车|未发布|新车计划|新品预告|fm1190|slr|999g)/i.test(ql)) {
      return {
        reply: "目前宇宙E-BIKE在售的主力车型为三款：**VAPOR Super Light**（碳纤维电助力公路车）、**NOMAD**（电助力瓜车）与 **Oi!**（不带电公路车，未来可无损升级电助力）。未官宣的新品进展统一以宇宙E-BIKE官方社交媒体发布为准；想看现役三款的实时配置与现货，可以逛逛 3D 选配中心或找人工客服。",
        actions: [
          { type: "cfg", label: "去3D选配中心看在售三车", url: LINKS.configurator },
          { type: "tb", label: "去淘宝官方店看现货", url: LINKS.taobaoShop },
          { type: "wx", label: "加产品经理微信" }
        ]
      };
    }

    // 3. Height / sizing (with smart height cm matching)
    if (heightCm || /(尺码|身高|多大码|选码|车架尺寸|腿长|跨高|\bs码|\bm码|\bl码|\bxl码)/i.test(ql)) {
      let fitLine = "";
      if (heightCm) {
        const sizes = {
          vapor: ["VAPOR Super Light", [[157,170],[168,180],[175,185],[178,188]]],
          nomad: ["NOMAD", [[160,170],[168,176],[176,182],[182,188]]],
          oi: ["Oi!", [[159,170],[168,176],[176,182],[182,190]]]
        };
        const requested = /nomad|诺玛/.test(ql) ? "nomad" : /vapor|超轻/.test(ql) ? "vapor" : /\boi!?/.test(ql) ? "oi" : "";
        const current = requested || window.CosmosCurrentBuild?.()?.bikeId || location.pathname.split("/")[2];
        const keys = Object.hasOwn(sizes,current) ? [current] : Object.keys(sizes);
        const lines = keys.map(key=>{
          const [name,ranges] = sizes[key];
          const labels = key==="oi" ? ["S(49)","M(52)","L(54)","XL(56)"] : ["S","M","L","XL"];
          const matches = labels.filter((_,index)=>heightCm>=ranges[index][0] && heightCm<=ranges[index][1]);
          return name + " " + (matches.length ? "**" + matches.join(" 或 ") + "**" : "超出建议身高范围，建议先试骑");
        });
        fitLine = "按你填写的 **" + heightCm + "cm** 初选，" + lines.join("，") + "。";
      }
      return {
        reply: `${fitLine ? fitLine + "\n\n" : ""}全系主力车型均提供 **S / M / L / XL** 四个尺码（Oi! 标注为 S(49) / M(52) / L(54) / XL(56)）。\n不同车型的几何和把立长度有差异，最终尺码对应范围以**淘宝现行商品页**为准。下单前可以把身高和跨高发给产品经理确认。`,
        showWechatQr: Boolean(heightCm),
        actions: [
          { type: "wx", label: "发身高给产品经理1对1选码" },
          { type: "tb", label: "去淘宝核对尺码与现货", url: LINKS.taobaoShop },
          ...(!IS_CONFIGURATOR ? [{ type: "cfg", label: "在3D选配中心试尺码", url: LINKS.configurator }] : [])
        ]
      };
    }

    // 4. Oi! electric conversion kit
    if (/(改装|加装|装电|轮毂电机|水壶电池)/.test(q) || (/(oi!?)/.test(ql) && /(电助力|带电|电池|电机|升级)/.test(q))) {
      return {
        reply: "**Oi!** 出厂是不带电的碳纤维公路车（整车约7kg），但预留了无损升级电助力的能力：\n• **全系适配**：均衡版（15孔位）与竞技版 RS（无孔位）均可无损加装 `illusion` 后驱电助力改装件（轮毂电机＋250Wh 水壶电池，额定250W / 峰值350W / 30N·m / 3档助力 / 续航60km / 充电120分钟）。\n• **上市进度**：目前正与八方深度联合研发中，暂不承诺具体上市日期，后续进展会在宇宙E-BIKE官方社交媒体第一时间同步。",
        note: RANGE_NOTE_ZH,
        actions: [
          { type: "tb", label: "淘宝看 Oi! 整车 / 找客服", url: LINKS.oiBike },
          { type: "wx", label: "加微信关注改装件进展" },
          ...(!IS_CONFIGURATOR ? [{ type: "cfg", label: "3D看 Oi! 涂装与配置", url: "/configurator/?bike=oi" }] : [])
        ]
      };
    }

    // 5. Range / battery / charging / dual battery
    if (/(续航|电池|充电|双电|公里|km|快充|多少wh|电机|功率|扭矩|爬坡)/i.test(ql)) {
      return {
        reply: "核心三电与续航口径（均为偏保守厂方测试数据）：\n• **VAPOR Super Light**：弯把版 **135km** / 平把版 **130km**\n• **NOMAD（含 Pro）**：**125km**\n• **电池与双电**：DARK STAR 02 自研电池 **417Wh**，现役车架兼容双电拓展（兼容不含随车赠送第二块电池，车架与电池一一对应不可混用）。\n• **充电时间**：标配 6pin 氮化镓 4A 快充，**100分钟充至80%**，完全充满约 120分钟。\n• **电机动力**：八方 M820 PRO 宇宙定制调校版中置电机，额定250W / 峰值600W / 峰值扭矩85N·m / 5档助力（踩踏才输出助力）。",
        note: RANGE_NOTE_ZH,
        actions: [
          { type: "tb", label: "去淘宝问双电与现货", url: LINKS.taobaoShop },
          { type: "wx", label: "加微信问产品经理" },
          ...(!IS_CONFIGURATOR ? [{ type: "cfg", label: "去3D选配中心看双电效果", url: LINKS.configurator }] : [])
        ]
      };
    }

    // 6. Warranty / repair / delivery / return / care / waterproof
    if (/(质保|保修|售后|维修|坏了|退货|退款|发货|安装|下雨|防水|进水|保养|快递|多久到)/.test(q)) {
      return {
        reply: "售后与交付规则（与官网服务页一致）：\n• **质保**：车架**终身质保**；电池、电机、仪表、传动、刹车、前叉 **12个月质保**（自购买之日起；正常磨损、摔车碰撞、泡水或高压水枪冲洗、电池长期亏电或私拆改装不当不在免费范围）。\n• **坏了怎么修**：微信发照片/视频给产品经理 → 技师远程诊断或寄回检测 → 质保内修换，质保外先报价同意再修；电池老化可检测更换。\n• **发货与安装**：出厂装调检测好再装箱，平把到手装前轮和脚踏（配视频教程，也可连线技师指导）。\n• **退货**：按法规与购买平台规则，开箱检查不影响退货，骑过或装过留明显痕迹会影响无理由退货；质量问题支持修、换或退。",
        actions: [
          { type: "wx", label: "微信联系产品经理 / 售后" },
          { type: "tb", label: "淘宝线上客服查发货期", url: LINKS.taobaoShop },
          { type: "link", label: "查看完整质保与服务页", url: LINKS.service }
        ]
      };
    }

    // 7. Showroom / Hangzhou / test ride
    if (/(试骑|看车|展厅|门店|线下|杭州|地址|总部|实体店)/.test(q)) {
      return {
        reply: "欢迎来杭州总部展厅看实车、当面交流：\n• **展厅地址**：浙江省杭州市滨江区启智街35号鸿泉大厦4楼\n• **预约方式**：来之前先加产品经理微信约好时间，我们提前把你想看的车型和尺码准备好。",
        showWechatQr: true,
        actions: [
          { type: "tb", label: "先去淘宝看车型配置", url: LINKS.taobaoShop },
          { type: "link", label: "查看展厅与服务说明", url: LINKS.service + "#showroom" }
        ]
      };
    }

    // 8. Pricing / installment / 24期免息 / budget
    if (/(价格|多少钱|售价|报价|分期|免息|24期|12期|优惠|活动|预算|怎么买|在哪买|购买|京东|淘宝)/.test(q)) {
      return {
        reply: "三款主力车型官方常驻零售价：\n• **VAPOR Super Light**：机械平把 **23,999元** / 电变平把 **26,999元** / Elite 弯把 **29,999元** / Pro **34,999元** / Max **36,999元** / Master **45,999元** / 单独车架组 **21,999元**\n• **NOMAD**：标准款平把 **14,999元起**（碳轮16,999元） / NOMAD Pro **16,999元起**（碳轮18,999元）\n• **Oi!**：Elite **9,999元** / Pro **14,999元** / Max **29,999元** / Limited **32,999元** / Master **36,999元** / 车架组 **6,999元起**\n\n**分期**" + (Date.now() < Date.UTC(2027,2,31,16) && !q.includes("京东") ? "：淘宝指定链接中，VAPOR Super Light 弯把、NOMAD Pro、Oi! 整车至高 **24期免息**，NOMAD 标准平把至高 **12期免息**，活动截至2027年3月31日。" : "：") + "具体可选期数、额度和费用以买家实时结算页为准。",
        actions: [
          { type: "tb", label: "去淘宝看实时实付价 / 找客服", url: LINKS.taobaoShop },
          { type: "link", label: "去京东旗舰店", url: LINKS.jdShop },
          { type: "wx", label: "加产品经理微信问现货" }
        ]
      };
    }

    // 9. Specific model: VAPOR Super Light
    if (/(vapor|vsl|电助力公路|公路电助力|碳纤维电助力)/i.test(ql) && !/(nomad|oi!?|三款|区别|对比|怎么选)/i.test(ql)) {
      return {
        reply: "**VAPOR Super Light** 是竞赛级碳纤维电助力公路车：\n• **重量与车架**：东丽 T800+T1000 碳纤维，整车 **9.9–12.8kg**。\n• **动力与续航**：八方 M820 PRO 宇宙定制中置电机（峰值600W / 85N·m），417Wh 电池，续航弯把 **135km** / 平把 **130km**，标配 6pin 氮化镓 4A 快充（100分钟充至80%）。\n• **胎容与把型**：平把和弯把最大胎容均为40mm（平把支持后续换套件改弯把）。\n• **官方零售价**：平把 **23,999元起**，弯把 **29,999元起**，车架组 **21,999元**。",
        note: RANGE_NOTE_ZH,
        actions: [
          { type: "tb", label: "淘宝看弯把版", url: LINKS.vaporDrop },
          { type: "tb", label: "淘宝看平把版", url: LINKS.vaporFlat },
          ...(!IS_CONFIGURATOR ? [{ type: "cfg", label: "3D选配 VAPOR SL", url: "/configurator/?bike=vapor" }] : []),
          { type: "wx", label: "微信问现货涂装" }
        ]
      };
    }

    // 10. Specific model: NOMAD / suspension fork / gravel / long distance
    if (/(nomad|瓜车|避震前叉|避震叉|长途|摩旅|川藏|挂包|孔位|碎石|砾石)/i.test(ql) && !/(vapor|oi!?|三款|区别|对比|怎么选)/i.test(ql)) {
      return {
        reply: "**NOMAD**（含 NOMAD Pro）是面向长途探索与多路况的航空级铝合金电助力瓜车：\n• **定位与重量**：舒适几何，整车 **13.8kg起**，八方 M820 PRO 宇宙定制中置电机（峰值600W / 85N·m）＋ 417Wh 电池，续航 **125km**，100分钟充至80%。\n• **装载与前叉**：硬叉版提供 **17个拓展孔位**（最大胎容前55mm / 后45mm）；可选配 **40mm气压避震前叉**（油压锁死，11个拓展孔位，避震叉胎容按实车配置核对），也可选弯把版。\n• **官方零售价**：标准款 **14,999元起**，NOMAD Pro（升级 SLR 坐垫＋四连杆避震座管）**16,999元起**（配 `illusion` G45 碳轮 **18,999元**）。",
        note: RANGE_NOTE_ZH,
        actions: [
          { type: "tb", label: "淘宝看 NOMAD Pro", url: LINKS.nomadPro },
          { type: "tb", label: "淘宝看 NOMAD 平把", url: LINKS.nomadFlat },
          ...(!IS_CONFIGURATOR ? [{ type: "cfg", label: "3D试压40mm避震前叉", url: "/configurator/?bike=nomad" }] : []),
          { type: "wx", label: "微信问交期与配置" }
        ]
      };
    }

    // 11. Specific model: Oi!
    if (/(^|[^a-z])oi!?([^a-z]|$)|不带电|纯人力|均衡版|竞技版|rs版/i.test(ql) && !/(vapor|nomad|三款|区别|对比|怎么选)/i.test(ql)) {
      return {
        reply: "**Oi!** 是不带电的碳纤维公路车，主打「今天是公路车，未来可无损升级电助力」：\n• **核心规格**：东丽 T800/T1000 碳纤维，整车约 **7kg**，UDH 尾勾，最大胎容 **40mm**。\n• **两个版本**：**均衡版**（15个拓展孔位，可挂包装载）与 **竞技版 RS**（无拓展孔位，偏轻量化竞速）；两个版本未来都可无损加装电助力改装件（研发中，关注官方社媒）。\n• **官方零售价**：整车 **9,999元起**（Pro 14,999元 / Max 29,999元 / Limited 32,999元 / Master 36,999元）；车架组 **6,999元起**，实付价格以结算页为准。",
        actions: [
          { type: "tb", label: "淘宝看 Oi! 整车", url: LINKS.oiBike },
          { type: "tb", label: "淘宝看 Oi! 车架组", url: LINKS.oiFrame },
          ...(!IS_CONFIGURATOR ? [{ type: "cfg", label: "3D选配 Oi!", url: "/configurator/?bike=oi" }] : []),
          { type: "wx", label: "微信问配置与现货" }
        ]
      };
    }

    // 12. Comparison / "which bike to choose"
    if (/(怎么选|区别|对比|推荐|三款|通勤|周末|新手|入门|平把.*弯把|弯把.*平把|轻)/.test(q)) {
      return {
        reply: "三款主力车一句话帮你划清边界：\n1. **VAPOR Super Light（23,999元起）**：9.9–12.8kg 碳纤维电助力公路车，追求轻快、速度、爬坡和公路骑感选它（续航弯把135km / 平把130km）。\n2. **NOMAD（14,999元起，Pro 16,999元起）**：铝合金电助力瓜车，坐姿更舒展，支持硬叉17孔装包或选配40mm气压避震前叉，通勤、烂路、长途骑旅一步到位（续航125km）。\n3. **Oi!（9,999元起）**：约7kg 碳纤维不带电公路车，最大40mm胎容，适合先骑纯人力公路/轻越野、未来保留无损升级电助力可能的人。",
        note: RANGE_NOTE_ZH,
        actions: [
          ...(!IS_CONFIGURATOR ? [{ type: "cfg", label: "去3D选配中心直接对比", url: LINKS.configurator }] : []),
          { type: "tb", label: "去淘宝官方店看全系现货", url: LINKS.taobaoShop },
          { type: "wx", label: "加产品经理微信1对1推荐" }
        ]
      };
    }

    // 13. Fallback — helpful + clear routing to Taobao CS & WeChat PM
    const build = getConfiguratorBuild();
    const buildHint = build ? `\n（你当前在看：**${build.summary}**，可以直接发给产品经理核对现货与交期。）` : "";
    return {
      reply: `这个问题建议直接让我们的真人顾问帮你精准核对，避免给到过时信息。${buildHint}\n你可以：\n• 去 **淘宝官方店找线上客服**：实时查库存、实付活动价、分期免息与发货日；\n• **加产品经理微信**：一对一聊车型配置、涂装现货、尺码适配或售后技术问题。\n\n也可以点下方常见主题，我先为你快速解答基础参数。`,
      showWechatQr: true,
      actions: [
        { type: "tb", label: "找淘宝线上客服", url: LINKS.taobaoShop },
        ...(!IS_CONFIGURATOR ? [{ type: "cfg", label: "打开3D选配中心", url: LINKS.configurator }] : [])
      ]
    };
  }

  function answerEn(raw) {
    const ql = raw.trim().toLowerCase();
    if (/(human|support|wechat|contact|taobao|buy|order|store)/.test(ql)) {
      return {
        reply: "You can reach our team directly:\n• **WeChat Product Manager**: scan below for 1-on-1 bike advice, sizing, live paint availability, or Hangzhou showroom visits.\n• **Official Taobao Store**: check live domestic stock and online customer support.",
        showWechatQr: true,
        actions: [
          { type: "tb", label: "Taobao Official Store", url: LINKS.taobaoShop },
          { type: "link", label: "Warranty & Service", url: LINKS.service }
        ]
      };
    }
    if (/(range|battery|charge|motor|power|torque|watt)/.test(ql)) {
      return {
        reply: "Core e-drive & range specs:\n• **VAPOR Super Light**: **135km** (drop-bar) / **130km** (flat-bar)\n• **NOMAD**: **125km**\n• **Battery & Fast Charge**: 417Wh DARK STAR 02 battery (dual-battery compatible, second battery sold separately), **100 min (0→80%)** with standard 6-pin GaN 4A charger (~120 min full).\n• **Motor**: Custom-tuned BAFANG M820 PRO mid-drive, 250W rated / 600W peak / 85N·m.",
        note: RANGE_NOTE_EN,
        actions: [
          { type: "cfg", label: "Explore in 3D Configurator", url: LINKS.configurator },
          { type: "wx", label: "Ask on WeChat" }
        ]
      };
    }
    if (/(size|sizing|height|cm|fit)/.test(ql)) {
      return {
        reply: "All three models come in **S / M / L / XL** (Oi!: S 49 / M 52 / L 54 / XL 56), generally covering ~157–190cm. Send your height and inseam to our product manager on WeChat for a tailored size recommendation.",
        showWechatQr: true,
        actions: [
          { type: "cfg", label: "Check geometry in 3D", url: LINKS.configurator },
          { type: "tb", label: "Taobao Store", url: LINKS.taobaoShop }
        ]
      };
    }
    if (/(oi|kit|convert|conversion)/.test(ql)) {
      return {
        reply: "**Oi!** is our ~7kg T800/T1000 carbon road/gravel bike (non-electric, 40mm max tire clearance, UDH). Both **Balanced** (15 mounts) and **RS** (race, no mounts) frames support future non-destructive upgrade with our `illusion` rear-hub e-assist kit (currently in R&D with BAFANG; follow our official social channels for launch updates).",
        actions: [
          { type: "tb", label: "View Oi! on Taobao", url: LINKS.oiBike },
          { type: "wx", label: "Ask on WeChat" }
        ]
      };
    }
    if (/(price|cost|warranty|service|ship|showroom|hangzhou)/.test(ql)) {
      return {
        reply: "Official retail starting prices & warranty:\n• **VAPOR Super Light**: from ¥23,999 (flat) / ¥29,999 (drop)\n• **NOMAD**: from ¥14,999 (NOMAD Pro from ¥16,999)\n• **Oi!**: from ¥9,999 (frameset from ¥6,999)\n• **Warranty**: Lifetime on frames; 12 months on battery, motor, display, drivetrain, brakes, and fork.\n• **Hangzhou Showroom**: 4F, Hongquan Building, 35 Qizhi St, Binjiang, Hangzhou (book via WeChat before visiting).",
        actions: [
          { type: "link", label: "Full Warranty & Service", url: LINKS.service },
          { type: "tb", label: "Taobao Official Store", url: LINKS.taobaoShop },
          { type: "wx", label: "Book Visit on WeChat" }
        ]
      };
    }
    return {
      reply: "Our 3 current flagship models:\n1. **VAPOR Super Light** (9.9–12.8kg, from ¥23,999) — Carbon road e-bike, 135km drop / 130km flat range.\n2. **NOMAD** (13.8+kg, from ¥14,999) — Alloy adventure gravel e-bike, 125km range, 17 mounts (rigid fork) or optional 40mm air suspension fork (11 mounts).\n3. **Oi!** (~7kg, from ¥9,999) — Carbon non-electric road/gravel bike, upgradeable to e-assist in the future.",
      note: RANGE_NOTE_EN,
      actions: [
        { type: "cfg", label: "Open 3D Configurator", url: LINKS.configurator },
        { type: "tb", label: "Taobao Official Store", url: LINKS.taobaoShop },
        { type: "wx", label: "WeChat Product Manager" }
      ]
    };
  }

  // Remove any legacy Wix support block
  document.querySelector(".customer-support")?.remove();

  const SPARK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6-5.6-1.9 5.6-1.9L12 3z"/><path d="M19 3v3M20.5 4.5h-3M5 17v2.5M6.25 18.25h-2.5"/></svg>';
  const WX_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.7 2.2C3.9 2.2 0 5.5 0 9.5c0 2.2 1.2 4.2 3 5.6l-.8 2.3 2.7-1.4c1 .3 2 .4 3.1.5a6 6 0 0 1-.2-1.6c0-3.8 3.6-6.9 8.1-6.9h.8C15.9 4.7 12.6 2.2 8.7 2.2zM5.8 5.8a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zm5.8 0a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM24 14.9c0-3.3-3.2-6-7.2-6s-7.2 2.7-7.2 6 3.2 6 7.2 6c.8 0 1.6-.1 2.4-.3l2.2 1.2-.6-1.9c1.4-1.1 3.2-2.9 3.2-5zm-9.5-1.1a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zm4.7 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"/></svg>';
  const SEND_SVG = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 15.5V4.5M5 9.5l5-5 5 5"/></svg>';
  const RESET_SVG = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10a6.5 6.5 0 1 1 1.9 4.6"/><path d="M3.5 15V10h5"/></svg>';
  const CUBE_SVG = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2.5L16.5 6.2v7.6L10 17.5 3.5 13.8V6.2L10 2.5z"/><path d="M10 10l6.5-3.8M10 10L3.5 6.2M10 10v7.5"/></svg>';

  const root = document.createElement("div");
  root.className = "wxw" + (IS_TOPBAR_MODE ? " wxw--topbar" : "");
  const tbPill = IS_EN ? "" : `<a class="wxw__tb" href="${LINKS.taobaoShop}" target="_blank" rel="noopener noreferrer" data-channel="taobao" aria-label="${UI.tbLabel}"><img src="/assets/purchase/taobao.svg" width="21" height="21" alt="">${UI.tbBtn}</a>`;

  root.innerHTML = `
    <div class="wxw__card" id="wxw-card" role="dialog" aria-label="${UI.wxTitle}" aria-hidden="true">
      <button type="button" class="wxw__x" aria-label="${UI.close}">×</button>
      <b>${UI.wxTitle}</b>
      <p>${matchMedia("(max-width:760px)").matches ? UI.wxPhone : UI.wxScan}</p>
      <img src="${LINKS.qrPng}" width="216" height="216" alt="${UI.wxAlt}" loading="lazy">
      <a class="wxw__save" href="${LINKS.qrPng}" download="COSMOS-WeChat.png">${UI.wxSave}</a>
    </div>

    <section class="wxw__chat" id="wxw-chat" role="dialog" aria-label="${UI.chatTitle}" aria-hidden="true">
      <header class="wxw__chat-head">
        <div class="wxw__chat-brand">
          <span class="wxw__chat-av">${SPARK_SVG}<i class="wxw__dot" aria-hidden="true"></i></span>
          <div class="wxw__chat-title">
            <b>${UI.chatTitle}</b>
            <span>${UI.chatSub}</span>
          </div>
        </div>
        <div class="wxw__chat-acts">
          <button type="button" class="wxw__icon-btn" data-wxw-reset title="${UI.reset}" aria-label="${UI.reset}">${RESET_SVG}</button>
          <button type="button" class="wxw__icon-btn" data-wxw-close title="${UI.close}" aria-label="${UI.close}">×</button>
        </div>
      </header>
      <div class="wxw__ctx" id="wxw-ctx" hidden>
        <span id="wxw-ctx-text"></span>
        <button type="button" id="wxw-ctx-ask">${UI.askBuildBtn}</button>
      </div>
      <div class="wxw__msgs" id="wxw-msgs" aria-live="polite"></div>
      <div class="wxw__handoff" role="toolbar" aria-label="${IS_EN ? "Direct support channels" : "直连官方客服"}">
        <a class="wxw__handoff-btn wxw__handoff-btn--tb" href="${LINKS.taobaoShop}" target="_blank" rel="noopener noreferrer" data-channel="taobao"><img src="/assets/purchase/taobao.svg" width="14" height="14" alt="">${UI.tbCS}</a>
        <button type="button" class="wxw__handoff-btn wxw__handoff-btn--wx" data-wxw-inline-wx>${WX_SVG}${UI.wxCS}</button>
        ${IS_CONFIGURATOR ? "" : `<a class="wxw__handoff-btn" href="${LINKS.configurator}">${CUBE_SVG}${UI.cfgLink}</a>`}
      </div>
      <form class="wxw__form" id="wxw-form" autocomplete="off">
        <input class="wxw__input" id="wxw-input" type="text" maxlength="240" placeholder="${UI.placeholder}" aria-label="${UI.placeholder}">
        <button class="wxw__send" id="wxw-send" type="submit" aria-label="${UI.sendLabel}">${SEND_SVG}</button>
      </form>
    </section>

    <div class="wxw__bar">
      <button type="button" class="wxw__ai" aria-label="${UI.aiLabel}" aria-expanded="false" aria-controls="wxw-chat" data-assistant-toggle>
        <span class="wxw__ai-ico">${SPARK_SVG}<i class="wxw__dot" aria-hidden="true"></i></span>${UI.aiBtn}
      </button>
      ${tbPill}
      <button type="button" class="wxw__btn" aria-label="${UI.wxLabel}" aria-expanded="false" aria-controls="wxw-card" data-wechat-toggle>
        ${WX_SVG}${UI.wxBtn}
      </button>
    </div>
  `;

  // Keep the original controls and listeners. On phones the bar docks below the range note.
  const stage = document.querySelector("#products.stage");
  const note = stage?.querySelector(".stage__note");
  if (note && !IS_TOPBAR_MODE) {
    const slot = document.createElement("div");
    slot.className = "wxw-slot";
    note.after(slot);
    slot.appendChild(root);
    root.querySelectorAll(".wxw__bar > *").forEach(el => { el.title = el.textContent.trim(); });
    const observer = new IntersectionObserver(([entry]) => {
      root.classList.toggle("wxw--stage", entry.isIntersecting);
    }, { rootMargin: "0px 0px -12px" });
    observer.observe(stage);
  } else {
    const anchor = document.querySelector("footer") || document.body.lastElementChild;
    if (anchor && anchor.parentNode === document.body) anchor.before(root);
    else document.body.appendChild(root);
  }

  const aiBtn = root.querySelector(".wxw__ai");
  const wxBtn = root.querySelector(".wxw__btn");
  const wxCard = root.querySelector("#wxw-card");
  const chatEl = root.querySelector("#wxw-chat");
  const msgsEl = root.querySelector("#wxw-msgs");
  const formEl = root.querySelector("#wxw-form");
  const inputEl = root.querySelector("#wxw-input");
  const ctxEl = root.querySelector("#wxw-ctx");
  const ctxTextEl = root.querySelector("#wxw-ctx-text");
  const ctxAskBtn = root.querySelector("#wxw-ctx-ask");

  let wxPinned = false;
  let lastOpener = aiBtn;
  let busy = false;
  let history = [];

  const apiConfig = Object.assign(
    {
      apiEndpoint: "",
      apiKey: "",
      timeoutMs: 12000,
      kbVersion: "2026-12-27-kb13"
    },
    window.COSMOS_ASSISTANT_CONFIG || {}
  );

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInline(text) {
    return esc(text)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function saveHistory() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-24)));
    } catch (_) {}
  }

  function loadHistory() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return [];
  }

  function scrollBottom() {
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function syncConfiguratorBanner() {
    const b = getConfiguratorBuild();
    if (b && b.summary) {
      ctxTextEl.textContent = (IS_EN ? "Current build: " : "当前配置：") + b.summary;
      ctxEl.hidden = false;
    } else {
      ctxEl.hidden = true;
    }
  }

  function renderInlineWechatNode() {
    const build = getConfiguratorBuild();
    const wrap = document.createElement("div");
    wrap.className = "wxw__inline-qr";
    const copyBtnHtml = build
      ? `<button type="button" data-copy-build>${UI.copyBuild}</button>`
      : "";
    wrap.innerHTML = `
      <img src="${LINKS.qrPng}" width="92" height="92" alt="${UI.wxAlt}" loading="lazy">
      <div class="wxw__inline-qr-info">
        <b>${UI.inlineQrTitle}</b>
        <p>${build ? (IS_EN ? `Share "${esc(build.summary)}" directly on WeChat for stock & sizing.` : `扫码发来「${esc(build.summary)}」，1对1核对现货涂装与尺码。`) : UI.inlineQrDesc}</p>
        <div class="wxw__inline-qr-btns">
          ${copyBtnHtml}
          <a href="${LINKS.qrPng}" download="COSMOS-WeChat.png">${UI.wxSave}</a>
        </div>
      </div>
    `;
    const cbtn = wrap.querySelector("[data-copy-build]");
    if (cbtn && build) {
      cbtn.addEventListener("click", async () => {
        const text = window.CosmosCurrentBuild?.()?.sheet || `你好，我在宇宙E-BIKE官网3D选配中心看中了：${build.summary}，想咨询现货涂装、尺码与发货时间。`;
        try {
          await navigator.clipboard.writeText(text);
          cbtn.textContent = UI.copied;
          cbtn.classList.add("is-copied");
          setTimeout(() => {
            cbtn.textContent = UI.copyBuild;
            cbtn.classList.remove("is-copied");
          }, 2200);
        } catch (_) {}
      });
    }
    return wrap;
  }

  function appendMessage(entry, opts = {}) {
    const item = document.createElement("div");
    item.className = "wxw__msg wxw__msg--" + (entry.role === "user" ? "user" : "bot");

    const bubble = document.createElement("div");
    bubble.className = "wxw__bubble";
    bubble.innerHTML = formatInline(entry.text);
    if (entry.note) {
      const noteEl = document.createElement("span");
      noteEl.className = "wxw__note";
      noteEl.textContent = entry.note;
      bubble.appendChild(noteEl);
    }
    item.appendChild(bubble);

    if (entry.showWechatQr) {
      item.appendChild(renderInlineWechatNode());
    }

    if (Array.isArray(entry.actions) && entry.actions.length) {
      const actRow = document.createElement("div");
      actRow.className = "wxw__actions";
      entry.actions.forEach((act) => {
        if (act.type === "wx") {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "wxw__act wxw__act--wx";
          btn.innerHTML = WX_SVG + esc(act.label);
          btn.addEventListener("click", () => pushInlineWechat());
          actRow.appendChild(btn);
        } else if (act.type === "ask" && act.prompt) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "wxw__act";
          btn.textContent = act.label;
          btn.addEventListener("click", () => handleAsk(act.prompt));
          actRow.appendChild(btn);
        } else if (act.url) {
          const a = document.createElement("a");
          a.href = act.url;
          const isExternal = /^https?:\/\//i.test(act.url);
          if (isExternal) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
          }
          if (act.type === "tb") {
            a.className = "wxw__act wxw__act--tb";
            a.dataset.channel = "taobao";
            a.innerHTML = `<img src="/assets/purchase/taobao.svg" width="15" height="15" alt="">${esc(act.label)}`;
          } else if (act.type === "cfg") {
            a.className = "wxw__act wxw__act--cfg";
            a.innerHTML = CUBE_SVG + esc(act.label);
          } else {
            a.className = "wxw__act";
            a.textContent = act.label;
          }
          actRow.appendChild(a);
        }
      });
      item.appendChild(actRow);
    }

    if (opts.withChips) {
      const chips = document.createElement("div");
      chips.className = "wxw__chips";
      UI.chips.forEach((label) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "wxw__chip";
        b.textContent = label;
        b.addEventListener("click", () => handleAsk(label));
        chips.appendChild(b);
      });
      item.appendChild(chips);
    }

    msgsEl.appendChild(item);
    scrollBottom();
  }

  function renderInitial() {
    msgsEl.innerHTML = "";
    history = loadHistory();
    if (!history.length) {
      appendMessage({ role: "bot", text: UI.welcome }, { withChips: true });
    } else {
      history.forEach((m, idx) => appendMessage(m, { withChips: idx === 0 && m.role === "bot" }));
      if (history.length > 0 && history[history.length - 1].role === "bot") {
        // Keep quick chips accessible at bottom when restoring short history
        if (history.length <= 2) {
          const chips = document.createElement("div");
          chips.className = "wxw__chips";
          UI.chips.slice(0, 4).forEach((label) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "wxw__chip";
            b.textContent = label;
            b.addEventListener("click", () => handleAsk(label));
            chips.appendChild(b);
          });
          msgsEl.appendChild(chips);
        }
      }
    }
    scrollBottom();
  }

  function pushInlineWechat() {
    const entry = {
      role: "bot",
      text: IS_EN
        ? "Scan the QR code below with WeChat to connect directly with our product manager:"
        : "扫下方二维码即可直接加上产品经理微信，发身高、预算或截图，帮你一对一选车核对现货：",
      showWechatQr: true,
      actions: [{ type: "tb", label: IS_EN ? "Or visit Taobao Store" : "也可直达淘宝官方店找客服", url: LINKS.taobaoShop }]
    };
    history.push(entry);
    saveHistory();
    appendMessage(entry);
  }

  async function queryRemoteOrLocal(text) {
    if (apiConfig.apiEndpoint) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), apiConfig.timeoutMs || 12000);
      try {
        const headers = { "Content-Type": "application/json" };
        if (apiConfig.apiKey) headers["Authorization"] = "Bearer " + apiConfig.apiKey;
        const resp = await fetch(apiConfig.apiEndpoint, {
          method: "POST",
          headers,
          signal: ctrl.signal,
          body: JSON.stringify({
            message: text,
            history: history.slice(-8).map((m) => ({ role: m.role, text: m.text })),
            context: {
              path: location.pathname,
              title: document.title,
              lang: IS_EN ? "en" : "zh-CN",
              configuratorBuild: getConfiguratorBuild()
            },
            kbVersion: apiConfig.kbVersion
          })
        });
        clearTimeout(timer);
        if (resp.ok) {
          const data = await resp.json();
          if (data && typeof data.reply === "string" && data.reply.trim()) {
            return {
              reply: data.reply.trim(),
              note: data.note || "",
              showWechatQr: Boolean(data.showWechatQr),
              actions: Array.isArray(data.actions) ? data.actions : [
                { type: "tb", label: UI.tbCS, url: LINKS.taobaoShop },
                { type: "wx", label: UI.wxCS }
              ]
            };
          }
        }
      } catch (_) {
        clearTimeout(timer);
      }
    }
    await new Promise((r) => setTimeout(r, 220));
    return IS_EN ? answerEn(text) : answerZh(text);
  }

  async function handleAsk(rawText) {
    const text = String(rawText || "").trim();
    if (!text || busy) return;
    busy = true;
    inputEl.value = "";

    const userMsg = { role: "user", text };
    history.push(userMsg);
    saveHistory();
    appendMessage(userMsg);

    const typing = document.createElement("div");
    typing.className = "wxw__msg wxw__msg--bot";
    typing.innerHTML = '<div class="wxw__typing" aria-label="typing"><i></i><i></i><i></i></div>';
    msgsEl.appendChild(typing);
    scrollBottom();

    try {
      const res = await queryRemoteOrLocal(text);
      typing.remove();
      const botMsg = {
        role: "bot",
        text: res.reply,
        note: res.note || "",
        showWechatQr: Boolean(res.showWechatQr),
        actions: res.actions || []
      };
      history.push(botMsg);
      saveHistory();
      appendMessage(botMsg);
    } finally {
      busy = false;
    }
  }

  function setWechatOpen(open) {
    if (open) setChatOpen(false);
    root.classList.toggle("is-open", open);
    wxBtn.setAttribute("aria-expanded", String(open));
    wxCard.setAttribute("aria-hidden", String(!open));
    if (!open) wxPinned = false;
  }

  function setChatOpen(open, initialPrompt) {
    if (open) {
      setWechatOpen(false);
      syncConfiguratorBanner();
      if (!msgsEl.childElementCount) renderInitial();
    }
    root.classList.toggle("is-chat", open);
    aiBtn.setAttribute("aria-expanded", String(open));
    chatEl.setAttribute("aria-hidden", String(!open));
    if (open) {
      setTimeout(() => {
        scrollBottom();
        if (initialPrompt) handleAsk(initialPrompt);
        else if (!matchMedia("(max-width:760px)").matches) inputEl.focus({ preventScroll: true });
      }, 60);
    }
  }

  // Launcher & panel listeners
  aiBtn.addEventListener("click", () => {
    const next = !root.classList.contains("is-chat");
    lastOpener = aiBtn;
    setChatOpen(next);
  });

  wxBtn.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse" && !root.classList.contains("is-chat")) setWechatOpen(true);
  });
  root.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse" && !wxPinned && root.classList.contains("is-open")) setWechatOpen(false);
  });
  wxBtn.addEventListener("click", () => {
    const next = !wxPinned;
    wxPinned = next;
    lastOpener = wxBtn;
    setWechatOpen(next);
  });
  root.querySelector(".wxw__x").addEventListener("click", () => {
    setWechatOpen(false);
    lastOpener?.focus?.({ preventScroll: true });
  });

  root.querySelector("[data-wxw-close]").addEventListener("click", () => {
    setChatOpen(false);
    lastOpener?.focus?.({ preventScroll: true });
  });

  root.querySelector("[data-wxw-reset]").addEventListener("click", () => {
    history = [];
    saveHistory();
    renderInitial();
  });

  root.querySelector("[data-wxw-inline-wx]").addEventListener("click", () => {
    pushInlineWechat();
  });

  ctxAskBtn.addEventListener("click", () => {
    const b = getConfiguratorBuild();
    if (b && b.summary) {
      handleAsk(IS_EN ? `Tell me about ${b.summary} and how to order` : `我当前配的是 ${b.summary}，想问现货、尺码和怎么买`);
    }
  });

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    handleAsk(inputEl.value);
  });

  // Global delegation for [data-support-open] (WeChat QR) and [data-assistant-open] (AI Assistant)
  document.addEventListener("click", (e) => {
    const aiTrigger = e.target?.closest?.("[data-assistant-open]");
    if (aiTrigger) {
      e.preventDefault();
      lastOpener = aiTrigger;
      setChatOpen(true, aiTrigger.dataset.assistantPrompt || "");
      return;
    }
    const wxTrigger = e.target?.closest?.("[data-support-open]");
    if (wxTrigger) {
      e.preventDefault();
      lastOpener = wxTrigger;
      wxPinned = true;
      setWechatOpen(true);
      return;
    }
    if (!root.contains(e.target)) {
      if (root.classList.contains("is-open")) setWechatOpen(false);
      if (root.classList.contains("is-chat")) setChatOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (root.classList.contains("is-chat")) {
      setChatOpen(false);
      lastOpener?.focus?.({ preventScroll: true });
    } else if (root.classList.contains("is-open")) {
      setWechatOpen(false);
      lastOpener?.focus?.({ preventScroll: true });
    }
  });

  // Public API for future live KB/LLM backend integration
  window.COSMOS_ASSISTANT = {
    version: "1.0.0",
    config: apiConfig,
    open(initialPrompt) { setChatOpen(true, initialPrompt); },
    close() { setChatOpen(false); },
    ask(text) { setChatOpen(true, text); },
    openWechat() { wxPinned = true; setWechatOpen(true); },
    setEndpoint(url, opts = {}) {
      apiConfig.apiEndpoint = String(url || "");
      if (opts.apiKey !== undefined) apiConfig.apiKey = String(opts.apiKey || "");
      if (opts.timeoutMs) apiConfig.timeoutMs = Number(opts.timeoutMs);
      return apiConfig;
    },
    getContext() {
      return {
        path: location.pathname,
        title: document.title,
        lang: IS_EN ? "en" : "zh-CN",
        configuratorBuild: getConfiguratorBuild()
      };
    }
  };
})();
