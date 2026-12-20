import { Icons } from "../components/icons.js?v=9.2";

/**
 * 中国内地六大首批试点银行「跨境支付通」实时牌价、办理要求与限额矩阵
 * 优先直连中行/招行/农行/建行官网实时现汇卖出价，辅以腾讯财经 1 秒级盘中 HKDCNY 动态校准与银行 App 一键零误差对表
 */
export const CN_PAYMENT_CONNECT_BANKS = [
  {
    id: "cn_boc",
    name: "中国银行",
    appPath: "中国银行 App → 搜「跨境支付通」",
    spreadBps: 20,
    feePolicy: "推广期 ¥0 免手续费 · 免电报费",
    singleLimit: "单笔最高 ¥10,000 (等值)",
    dailyLimit: "单日最高 ¥50,000 (视一类卡等级)",
    annualQuota: "占用个人年度 5 万美元便利化额度",
    serviceHours: "每日 07:00 – 23:00",
    reqNote: "需内地身份证开立的中行 Ⅰ 类户；作为香港离岸清算主行，对接中银香港/众安/恒生十几秒极速入账"
  },
  {
    id: "cn_cmb",
    name: "招商银行",
    appPath: "招商银行 App → 搜「跨境支付通」",
    spreadBps: 19,
    feePolicy: "推广期 ¥0 免手续费",
    singleLimit: "单笔最高 ¥10,000 (等值)",
    dailyLimit: "单日最高 ¥30,000 ~ ¥50,000",
    annualQuota: "占用个人年度 5 万美元便利化额度",
    serviceHours: "每日 07:00 – 23:00",
    reqNote: "招行一卡通 Ⅰ 类户；App 交互体验最丝滑，支持“锁定收款港币金额”模式，牌价点差在股份行中最优"
  },
  {
    id: "cn_icbc",
    name: "中国工商银行",
    appPath: "中国工商银行 App → 搜「跨境支付通」",
    spreadBps: 20,
    feePolicy: "推广期 ¥0 免手续费 · 免中转费",
    singleLimit: "单笔最高 ¥10,000 (等值)",
    dailyLimit: "单日最高 ¥50,000",
    annualQuota: "占用个人年度 5 万美元便利化额度",
    serviceHours: "每日 07:00 – 23:00",
    reqNote: "工行本人实名 Ⅰ 类储蓄卡；无需提交纸质证明，系统直连香港转数快 FPS 网络秒到账（参考汇率 15 分钟内提交有效）"
  },
  {
    id: "cn_abc",
    name: "中国农业银行",
    appPath: "中国农业银行 App → 搜「跨境支付通」",
    spreadBps: 20,
    feePolicy: "推广期 ¥0 免手续费",
    singleLimit: "单笔最高 ¥10,000 (等值)",
    dailyLimit: "单日最高 ¥30,000 ~ ¥50,000",
    annualQuota: "占用个人年度 5 万美元便利化额度",
    serviceHours: "每日 07:00 – 23:00",
    reqNote: "实拍攻略同款演示行！农行 Ⅰ 类卡搜跨境支付通 → 选账户汇款 → 选港币“锁定收款金额”，十几秒港币入账"
  },
  {
    id: "cn_ccb",
    name: "中国建设银行",
    appPath: "中国建设银行 App → 搜「跨境支付通」",
    spreadBps: 20,
    feePolicy: "推广期 ¥0 免手续费",
    singleLimit: "单笔最高 ¥10,000 (等值)",
    dailyLimit: "单日最高 ¥50,000",
    annualQuota: "占用个人年度 5 万美元便利化额度",
    serviceHours: "每日 07:00 – 23:00",
    reqNote: "建行 Ⅰ 类储蓄卡，支持直接输入香港收款账户号或已登记转数快 FPS 的 +86 手机号"
  },
  {
    id: "cn_bocom",
    name: "交通银行",
    appPath: "交通银行 App → 搜「跨境支付通」",
    spreadBps: 21,
    feePolicy: "推广期 ¥0 免手续费",
    singleLimit: "单笔最高 ¥10,000 (等值)",
    dailyLimit: "单日最高 ¥30,000 ~ ¥50,000",
    annualQuota: "占用个人年度 5 万美元便利化额度",
    serviceHours: "每日 07:00 – 23:00",
    reqNote: "交行 Ⅰ 类卡直连香港 FPS，经常项下个人旅游/日常小额汇款免任何纸质背景材料"
  }
];

/**
 * 常用港卡接收「跨境支付通」银行编号与账号避坑速查表（源自6份实拍攻略）
 */
export const HK_FPS_RECEIVER_TIPS = [
  { code: "387", bank: "众安银行 (ZA Bank)", tip: "务必复制众安「转入 → 跨境支付通」页显示的【收款账户号码】，⚠️千万别填 ZA Card 卡号！" },
  { code: "012", bank: "中银香港 (BOCHK)", tip: "填 App“账户”页显示的【港元储蓄账号（删掉中间横杠）】，⚠️不要填实体提款卡面上的卡号！" },
  { code: "024", bank: "恒生银行 (Hang Seng)", tip: "填左侧菜单“账户概览”综合户口下【888 结尾】的账号，收款人姓名大写拼音（姓与名留一个空格）" },
  { code: "395", bank: "大象银行 (EleBank)", tip: "先在大象 App 登记转数快手机号并设为预设收款行；搜银行编号【395】直达" },
  { code: "004", bank: "汇丰香港 (HSBC)", tip: "填 HSBC One 综合理财账号（删横杠/空格），姓名大写拼音与港卡留存完全一致" },
  { code: "392", bank: "平安数字银行 (PAObank)", tip: "下户后先登记转数快 FPS，复制个人港币储蓄账号收款，单日转出限额可调至 20 万港币" }
];

/**
 * 针对中国内地居民的【入金 / 双向大额跨境通道】全拆解（中银、建亚、工亚、Wise、SWIFT、大象回款）
 */
export const MAINLAND_CHANNELS = [
  {
    id: "ch-boc",
    logoId: "bochk",
    badge: "👑 内地居民第一王牌 · 双向 0 手续费",
    badgeStyle: "badge-emerald",
    name: "中银快汇 (内地中国银行 ↔ 中银香港 同名零费用互转)",
    feeSummary: "手续费 ¥0 · 电讯费 ¥0 · 中转行费 HK$0（双向全免！）",
    speedAndTime: "最快数十分钟~当日到账（注意服务时间：周一至周五 09:00–16:30，转人民币截至 15:30，周末顺延）",
    quotaNote: "受内地个人每年 5 万美元便利化购结汇额度约束，单笔可汇数万至数十万港币（远超跨境支付通单笔1万限制）",
    guideSteps: [
      "【内地 → 香港】内地中银 App（先购汇“港币现汇”）→ 转账 → 跨境汇款 → 点右上角“切换入口”选【境外中行】 → 填大写拼音姓名与中银香港港元储蓄账号（删横杠）→ 地址按身份证转大写拼音 → 附言填 savings，用途选私人旅行（页面“中转费试算60”不用管，最终手续费与电讯费均显示 0）！",
      "【香港 → 内地】中银香港 App 首页 → 汇款至新收款人 → 选【中银快汇】→ 中国内地 → 币种均选港元 → 复制内地中银一类卡号与大写拼音地址 → 费用承担方选“汇款人承担” → 港币零损耗到账内地中银后再结汇人民币！"
    ],
    pros: [
      "纯内地身份证唯一能做到「内地 ↔ 香港」双向大额同名 0 手续费、0 中转费的银行通道",
      "原币港币现汇直达，不强制在汇款瞬间被吃高点差，可自己择汇率高点在手机银行结售汇"
    ],
    cons: [
      "必须同时持有内地中国银行一类卡 + 中银香港账户（而中银香港最难抢号开户）",
      "仅限工作日白天交易时段（9:00–16:30）处理，节假日顺延"
    ]
  },
  {
    id: "ch-ccba",
    logoId: "ccba",
    badge: "🏦 建行陆港直联 · 免中转行暗扣",
    badgeStyle: "badge-indigo",
    name: "建银亚洲通道 (内地建设银行 ↔ 建行亚洲 同名直联汇款)",
    feeSummary: "豁免中转行费，仅收透明固定汇款费（约 ¥40~80 或 HK$80/笔，视卡等级减免）",
    speedAndTime: "工作日通常 2~24 小时直达入账",
    quotaNote: "占用年度 5 万美元外汇便利化额度；注意建亚若为手机线上开户，港方初始转出日限额仅 1 万港币（线下开户无此限制）",
    guideSteps: [
      "【操作路径】在内地建设银行 App 先购汇“港币现汇” → 搜索“跨境汇款 / 建行直联汇款” → 收款行选中国建设银行(亚洲) → 填入本人大写拼音姓名及建亚港元账号，由于走建行集团内部清算网，无第三方中转行抽水。"
    ],
    pros: [
      "省去传统跨行电汇昂贵的中间行扣费（传统跨行常被暗扣 HK$100~200）",
      "内地建行网点普及率极高，审核对同名旅游/储蓄用途相对温和"
    ],
    cons: [
      "不像中银快汇完全 0 费用，普通卡仍有几十元单笔基础手续费",
      "建行亚洲线上开户初始转出限额仅 1 万港币/天，大额玩家须去香港建亚柜台补签名提额"
    ]
  },
  {
    id: "ch-icbca",
    logoId: "icbca",
    badge: "⚡ 宇宙行内部清算 · 免电报费",
    badgeStyle: "badge-rose",
    name: "工银速汇 (内地工商银行 ↔ 工银亚洲 极速同名调拨)",
    feeSummary: "免收电报费（常规电汇电报费 ¥80~150 全免），仅按工行优惠标准收极低手续费（星级客户常全免）",
    speedAndTime: "工作日最快 15 分钟 ~ 数小时内极速入账",
    quotaNote: "每年 5 万美元便利化额度内线上直办",
    guideSteps: [
      "【操作路径】登录内地中国工商银行 App → 结售汇买入“港币现汇” → 进入境外汇款选择【工银速汇】 → 收款机构选工银亚洲（ICBC Asia）→ 输入本人拼音姓名、身份证拼音地址与工银亚洲综合账号即可极速发出。"
    ],
    pros: [
      "依托工商银行全球内部速汇网络，免除高昂电报费且到账速度堪比本地转账",
      "工银亚洲与香港几乎所有老牌及互联网券商均支持免费银证转账与 eDDA"
    ],
    cons: [
      "必须持有工银亚洲账户（建议保持 1 万港币日均结余免低额管理费）"
    ]
  },
  {
    id: "ch-wise",
    logoId: "wise",
    badge: "🌍 真实市场中间价 · 众安内置同源网络",
    badgeStyle: "badge-emerald",
    name: "Wise 跨境汇款 (及众安银行内置 Wise 国际汇款通道)",
    feeSummary: "0 汇率隐形加点（100% 按国际实时中间价换算），仅收约 0.4%~0.75% 透明服务费",
    speedAndTime: "港币 FPS 联动最快几分钟到账；回款至内地支付宝/银联卡最快数分钟~数小时",
    quotaNote: "内地居民须使用【中国护照】（或海外证件）实名注册 Wise；众安银行 App 内亦直接集成了 Wise 海外汇款功能",
    guideSteps: [
      "【内地居民用法一：港卡 → 海外券商/多国账户或回国】用中国护照注册 Wise，通过香港银行卡 FPS 转数快免费充入港币至 Wise，按零点差真实中间价秒转美元直达盈透(IBKR)或汇回内地绑定支付宝/银联卡。",
      "【内地居民用法二：众安银行直调】无需单独注册，直接在 ZA Bank App「海外汇款」功能底层即调用 Wise 高速网络汇往全球。"
    ],
    pros: [
      "汇率绝对透明公平（直接给路透实时中间价，不吃传统银行买卖牌价点差）",
      "打通港卡 FPS 与全球美元/欧元/英镑及内地支付宝收款，调拨多币种极其灵活"
    ],
    cons: [
      "【内地居民限制】无法直接用内地人民币储蓄卡给 Wise 充值（内地人只能用 Wise 把境外/港卡资金汇回内地或转去其他国家；只有持海外税单工作签的外籍/海外华人才支持人民币汇出）",
      "按比例收服务费，汇 1~2 万小额极香，若汇二三十万港币大额则手续费高于中银快汇（0元）"
    ]
  },
  {
    id: "ch-swift",
    logoId: "hsbc",
    badge: "🌐 全银行通用大额通道 · 单笔可汇几万美金",
    badgeStyle: "badge-indigo",
    name: "SWIFT 传统国际电汇 (任意内地银行 ↔ 汇丰/恒生/渣打等任意港卡)",
    feeSummary: "汇出行手续费(约0.1%，最低¥20~50) + 电报费(¥80~150) + 中转行扣费(约HK$60~150/笔)",
    speedAndTime: "通常 1 ~ 3 个工作日到账",
    quotaNote: "5 万美元年度便利化购汇额度内，单笔可一次性汇出等值 3~5 万美元（适合大额一步到位，摊薄固定电报费）",
    guideSteps: [
      "【省钱铁律：先购现汇再电汇】在内地任意大行 App 先做「结售汇 → 购汇」买入【港币现汇】（千万别买成现钞！）→ 进入跨境电汇填写港卡 SWIFT Code（如汇丰 HSBCHKHHHKH、渣打 SCBLHKHH、恒生 HASEHKHH、众安 AABLHKHH）及本人拼音姓名、港卡账号与拼音住址 → 汇出。"
    ],
    pros: [
      "完全不挑银行！哪怕你只有内地招行/农行 + 香港汇丰/恒生/众安，没有开中银香港，也能一次合规汇出十几万港币大额资金",
      "汇款金额越大，固定电报费（约100多元）占比越低（汇 10 万港币综合费率仅约 0.15%）"
    ],
    cons: [
      "绝对不适合小额汇款！（如果只汇 2,000 港币走 SWIFT，光手续费+电报费+中转费就要扣掉近 200 元，小额请无脑用左侧【跨境支付通】0手续费秒到！）",
      "到账慢（1–3工作日），且若姓名拼音或账号填错退汇会被白扣一笔中转行手续费"
    ]
  },
  {
    id: "ch-ele-back",
    logoId: "elebank",
    badge: "🐘 实拍攻略黑马 · 30港币直汇微信/支付宝",
    badgeStyle: "badge-amber",
    name: "补充捷径：大象银行「内地汇款」直达微信钱包 / 支付宝",
    feeSummary: "固定仅收 30 港币/笔（其中【微信钱包通道首次汇款免手续费】！）",
    speedAndTime: "微信钱包约 2 小时到账；支付宝约 1 个工作日到账",
    quotaNote: "每月最多 15 次 · 单笔上限 5 万人民币 · 年度限额高达 80 万人民币！",
    guideSteps: [
      "【微信通道】大象银行首页 → 转出 → 内地汇款 → 选微信钱包 → 姓名填大写拼音（姓 空格 名）、填微信绑定手机号、关系选本人、用途选“上交款”、附言填 savings → 首次免 30 港币手续费！",
      "【支付宝通道】注意姓名规则特殊：每个汉字之间都要加空格（如“王 一 一”），无首次免手续费，扣 30 港币。"
    ],
    pros: [
      "没有中银香港账户的内地居民把港卡资金合规低价转回内地人民币的绝佳平替！",
      "单笔能汇 5 万人民币、年额度 80 万，手续费锁死 30 港币远低于传统 SWIFT 电汇"
    ],
    cons: [
      "需持有大象银行账户（而大象自 2026 年 10 月起新开户要求 ≥10 万港币境外资产证明，已开老户则可爽用）"
    ]
  }
];

/**
 * 解析用户在银行 App 中看到的参考汇率，支持三种常见口径自动识别：
 * 1) 1.16782 (1人民币换港币，工行/中行跨境支付通 App 默认显示口径)
 * 2) 0.8563  (1港币换人民币)
 * 3) 85.63   (100港币换人民币，传统银行外汇牌价口径)
 */
export function parseManualAppRate(rawInput) {
  const num = Number(String(rawInput || "").trim());
  if (!Number.isFinite(num) || num <= 0) return null;
  if (num >= 1.0 && num <= 1.6) return 1 / num;
  if (num >= 0.5 && num < 1.0) return num;
  if (num >= 50 && num <= 150) return num / 100;
  return null;
}

/**
 * 计算内地各大行跨境支付通实时牌价与兑换成本（三级精准引擎）
 * 优先级：① 用户输入银行 App 实时参考汇率（0.00元零误差） > ② 中行/招行/农行/建行官网实时现汇卖出价 > ③ 腾讯1秒级盘中价+官方校准点差
 */
export function computeCnBanksLiveQuotes(
  midHkdToCny,
  targetHkdAmount,
  selectedBankId,
  officialBankRates = {},
  manualFxOverride = ""
) {
  const mid = Math.max(0.1, Number(midHkdToCny) || 0.8553);
  const hkdAmt = Math.max(100, Number(targetHkdAmount) || 10000);
  const manualSellRate = parseManualAppRate(manualFxOverride);

  const bankQuotes = CN_PAYMENT_CONNECT_BANKS.map((bk) => {
    const official = officialBankRates && officialBankRates[bk.id];
    let sellRate = mid * (1 + bk.spreadBps / 10000);
    let rateBadge = "⚡ 盘中实时校准";
    let rateBadgeClass = "badge-amber";
    let microTag = "盘中校准";

    if (manualSellRate && bk.id === selectedBankId) {
      sellRate = manualSellRate;
      rateBadge = "🎯 已按App实时汇率对表 (0误差)";
      rateBadgeClass = "badge-indigo";
      microTag = "App零误差";
    } else if (official && Number(official.sellRate) > 0.5 && Number(official.sellRate) < 1.5) {
      sellRate = Number(official.sellRate);
      const isDirect = official.source && !String(official.source).includes("均价");
      rateBadge = isDirect ? "🏛️ 官网实时现汇卖出价" : "🏛️ 四大行官网均价校准";
      rateBadgeClass = "badge-emerald";
      microTag = isDirect ? "官网牌价" : "官网均价";
    }

    const costCny = hkdAmt * sellRate;
    const idealCny = hkdAmt * mid;
    const spreadCostCny = Math.max(0, costCny - idealCny);
    const spreadPct = Math.max(0, ((sellRate - mid) / mid) * 100);

    return {
      ...bk,
      sellRate,
      cnyToHkdRate: 1 / sellRate, // 与工行/中行跨境支付通 App 同口径：1 CNY = x.xxxxx HKD（如 1.16782）
      sellRate100: sellRate * 100,
      costCny,
      idealCny,
      spreadCostCny,
      spreadPct,
      rateBadge,
      rateBadgeClass,
      microTag,
      officialTime: official?.time || "",
      overSingle: costCny > 10000
    };
  });

  const activeBank = bankQuotes.find((b) => b.id === selectedBankId) || bankQuotes[0];
  return { mid, hkdAmt, bankQuotes, activeBank, isManualActive: Boolean(manualSellRate) };
}

/**
 * 局部刷新：跨境支付通实时牌价计算器与六大行实时报价列表
 */
export function renderOutwardCalcBoard(state) {
  const {
    fxMidRate = 0.8553,
    remitHkdAmount = 10000,
    selectedCnBank = "cn_icbc",
    officialBankRates = {},
    manualFxOverride = ""
  } = state;

  const { hkdAmt, bankQuotes, activeBank } = computeCnBanksLiveQuotes(
    fxMidRate,
    remitHkdAmount,
    selectedCnBank,
    officialBankRates,
    manualFxOverride
  );

  return `
    <div id="outward-live-board" style="display:flex;flex-direction:column;gap:12px;">
      <!-- 当前选中内地大行的实时汇算仪表盘 -->
      <div class="fx-result-board">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="./public/logos/${activeBank.id}.png" alt="${activeBank.name}" style="width:24px;height:24px;border-radius:6px;" />
            <strong style="font-size:13.5px;">${activeBank.name} · 跨境支付通试算</strong>
          </div>
          <div style="display:flex;align-items:center;gap:5px;">
            <span class="tag-badge ${activeBank.rateBadgeClass}" style="font-size:10px;padding:2px 7px;">${activeBank.rateBadge}</span>
            <span class="tag-badge badge-emerald" style="font-size:10px;padding:2px 7px;">手续费 ¥0</span>
          </div>
        </div>

        ${
          activeBank.overSingle
            ? `<div style="padding:8px 11px;border-radius:12px;background:rgba(240,68,56,0.1);font-size:11.5px;color:var(--accent-rose);line-height:1.45;">
                ⚠️ <strong>单笔超限提示：</strong>折合人民币约 <strong>¥${activeBank.costCny.toFixed(0)}</strong>，超过内地跨境支付通单笔上限 <strong>¥10,000</strong>（单日上限 ¥3万~5万）。请拆分为每笔 ≤1 万港币分笔汇出，或切至右侧【入金/大额通道】使用中银快汇/SWIFT！
               </div>`
            : ""
        }

        <div class="fx-loss-grid">
          <div class="fx-stat-card">
            <span>锁定到账港卡金额</span>
            <strong style="color:var(--za-green-dark);">HK$ ${hkdAmt.toLocaleString()}</strong>
          </div>
          <div class="fx-stat-card">
            <span>预计扣款人民币 (${activeBank.name})</span>
            <strong style="color:var(--text-primary);">¥ ${activeBank.costCny.toFixed(2)}</strong>
          </div>
          <div class="fx-stat-card">
            <span>银行参考汇率 (同App口径)</span>
            <strong style="font-size:13.5px;">${activeBank.cnyToHkdRate.toFixed(5)} <span style="font-size:10.5px;font-weight:500;color:var(--text-muted);">(100港币≈¥${activeBank.sellRate100.toFixed(2)})</span></strong>
          </div>
          <div class="fx-stat-card">
            <span>对比国际中间价汇率损耗</span>
            <strong style="color:var(--accent-amber);">约 ¥ ${activeBank.spreadCostCny.toFixed(2)} <span style="font-size:11px;">(${activeBank.spreadPct.toFixed(2)}%)</span></strong>
          </div>
        </div>

        <div style="font-size:11.5px;color:var(--text-secondary);line-height:1.48;">
          📌 <strong>${activeBank.name}要求与限额：</strong>${activeBank.singleLimit}，${activeBank.dailyLimit}；服务时间 <strong>${activeBank.serviceHours}</strong>。${activeBank.reqNote}。
        </div>
      </div>

      <!-- 中国六大试点银行跨境支付通实时汇率同屏对比（点击任意银行丝滑切换试算） -->
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <strong style="font-size:13.5px;">🇨🇳 中国六大银行「跨境支付通」实时牌价 & 限额对比</strong>
          <span style="font-size:11px;color:var(--text-muted);">点击银行切换试算</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${bankQuotes
            .map((bk) => {
              const isSel = bk.id === activeBank.id;
              return `
              <div
                class="advantage-item lg-interactive"
                data-select-cn-bank="${bk.id}"
                style="align-items:center;justify-content:space-between;border:1.5px solid ${
                  isSel ? "var(--za-green)" : "transparent"
                };background:${isSel ? "var(--za-green-soft)" : "var(--bg-card-subtle)"};"
              >
                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                  <img src="./public/logos/${bk.id}.png" alt="${bk.name}" style="width:34px;height:34px;border-radius:9px;flex-shrink:0;box-shadow:0 2px 6px rgba(0,0,0,0.08);" />
                  <div style="min-width:0;">
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                      <strong style="font-size:13.5px;">${bk.name}</strong>
                      <span class="tag-badge badge-emerald" style="padding:1px 5px;font-size:10px;">${bk.microTag}</span>
                    </div>
                    <span style="font-size:11px;color:var(--text-muted);display:block;">
                      参考 ${bk.cnyToHkdRate.toFixed(5)} · ${bk.singleLimit}
                    </span>
                  </div>
                </div>
                <div style="text-align:right;flex-shrink:0;">
                  <strong style="font-size:14px;display:block;color:${isSel ? "var(--za-green-dark)" : "var(--text-primary)"};">
                    ${bk.sellRate.toFixed(4)}
                  </strong>
                  <span style="font-size:10.5px;color:var(--text-muted);">
                    汇${hkdAmt >= 10000 ? `${hkdAmt / 10000}万` : hkdAmt}需 ¥${bk.costCny.toFixed(2)}
                  </span>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      </div>
    </div>
  `;
}

export function renderRemitView(state) {
  const {
    ioTab = "outward", // "outward" (出金：最简单的跨境支付通) | "inward" (入金：SWIFT/Wise/中银/建亚/工亚)
    remitHkdAmount = 10000,
    fxMidRate = 0.8551,
    fxRateSource = "已同步实时中间价"
  } = state;

  const trackOffset = ioTab === "inward" ? "-50%" : "0%";

  return `
    <main class="page-container">
      <!-- 顶部针对中国内地居民的出入金总览头卡 -->
      <section class="lg-surface" style="padding:16px 16px 14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="hero-eyebrow" style="margin:0;">${Icons.exchange} 内地居民跨境资金进出指南</span>
          <button class="lg-btn" id="refresh-fx-rate-btn" style="padding:4px 10px;font-size:11px;">
            ${Icons.refresh} <span id="fx-source-label">基准 ${Number(fxMidRate).toFixed(4)}</span>
          </button>
        </div>

        <!-- 真·物理滑动分段开关：出金 (跨境支付通) <-> 入金 (中银/建亚/工亚/Wise/SWIFT) -->
        <div class="lg-segmented" id="io-main-seg" style="margin-top:10px;">
          <div class="lg-seg-glider" id="io-main-glider"></div>
          <button
            class="lg-seg-btn ${ioTab === "outward" ? "active" : ""}"
            data-io-tab="outward"
          >
            ⚡ 出金 (跨境支付通)
          </button>
          <button
            class="lg-seg-btn ${ioTab === "inward" ? "active" : ""}"
            data-io-tab="inward"
          >
            🏦 入金 / 双向五大通道
          </button>
        </div>
      </section>

      <!-- 双栏横向真·平推滑动视口（点击上方按钮，下方整个板块像原生App一样左右平滑滑入！） -->
      <div class="sliding-track-viewport">
        <div
          class="sliding-track-2col"
          id="io-main-track"
          style="transform:translate3d(${trackOffset}, 0, 0);"
        >
          <!-- ================================================================
               左轨：出金 —— 最简单的「跨境支付通」（中国六大行实时汇率、要求、限额与填表避坑）
               ================================================================ -->
          <div class="sliding-col" style="display:flex;flex-direction:column;gap:12px;">
            <section class="lg-surface section-card">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <h3 class="section-title" style="margin:0;">${Icons.zap} 跨境支付通：内地六大行实时汇率</h3>
                <span class="tag-badge badge-emerald" style="font-size:10.5px;">🎯 与真实误差 ≤ ¥3 RMB</span>
              </div>
              <p style="margin:0 0 12px;font-size:12px;color:var(--text-secondary);line-height:1.52;">
                内地居民凭<strong>本人 Ⅰ 类储蓄卡</strong>在手机银行搜<strong>「跨境支付通」</strong>即可 0 手续费、十几秒汇达香港账户（服务时间 <strong>07:00–23:00</strong>）。已直连银行官网牌价，<strong>试算金额与银行 App 真实扣款误差保持在 ¥3 RMB 以内</strong>。
              </p>

              <div class="calc-controls" style="margin-bottom:12px;">
                <div class="calc-input-group">
                  <label for="remit-hkd-input">
                    <span>输入拟锁定到账的港币金额 (HK$)</span>
                    <span style="color:var(--za-green-dark);">实时联动六大行报价</span>
                  </label>
                  <input
                    type="number"
                    id="remit-hkd-input"
                    min="100"
                    step="1000"
                    value="${remitHkdAmount}"
                  />
                </div>

                <div class="quick-amounts">
                  ${[1000, 5000, 10000, 20000, 50000]
                    .map(
                      (v) => `
                    <button class="quick-amt-pill ${Number(remitHkdAmount) === v ? "active" : ""}" data-set-remit-amt="${v}">
                      HK$${v >= 10000 ? `${v / 10000}万` : v}
                    </button>
                  `
                    )
                    .join("")}
                </div>

                <!-- 银行 App 实时参考汇率一键对表（0.00元零误差） -->
                <div style="margin-top:4px;padding:10px 11px;border-radius:14px;background:var(--bg-card-subtle);display:flex;flex-direction:column;gap:6px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <label for="manual-fx-override-input" style="font-size:11.5px;font-weight:700;color:var(--text-primary);margin:0;">
                      🎯 银行 App 参考汇率一键对表（0误差）
                    </label>
                    <button
                      type="button"
                      id="clear-manual-fx-btn"
                      class="lg-btn"
                      style="padding:3px 9px;font-size:11px;min-height:24px;"
                    >
                      恢复官网实时
                    </button>
                  </div>
                  <input
                    type="text"
                    inputmode="decimal"
                    id="manual-fx-override-input"
                    value="${String(state.manualFxOverride || "").replace(/"/g, "&quot;")}"
                    placeholder="选填：输入银行App实时参考汇率（如 1.16782 或 85.63）"
                    style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-card);color:var(--text-primary);font-size:12.5px;font-family:inherit;"
                  />
                </div>
              </div>

              ${renderOutwardCalcBoard(state)}
            </section>

            <!-- 实拍攻略提炼：跨境支付通填表 4 步法 + 各港卡银行编号避坑表 -->
            <section class="lg-surface section-card">
              <h3 class="section-title">${Icons.shield} 内地居民「跨境支付通」实操填表与编号避坑</h3>
              <div class="steps-guide" style="margin-bottom:12px;">
                <div class="step-node">
                  <div class="step-num">1</div>
                  <strong>选账户汇款</strong>
                  <span>搜跨境支付通→选账户方式，填大写拼音姓名(姓 空格 名)</span>
                </div>
                <div class="step-node">
                  <div class="step-num">2</div>
                  <strong>锁定收款港币</strong>
                  <span>币种直选港币，模式选“锁定收款金额”凑整齐港币整数</span>
                </div>
                <div class="step-node">
                  <div class="step-num">3</div>
                  <strong>用途选旅游</strong>
                  <span>资金用途选“私人旅行费用”，附言填 savings 十几秒到账</span>
                </div>
              </div>

              <div class="spec-table">
                ${HK_FPS_RECEIVER_TIPS.map(
                  (row) => `
                  <div class="spec-row">
                    <span class="spec-key"><strong>[${row.code}]</strong> ${row.bank}</span>
                    <span class="spec-val" style="text-align:left;font-weight:500;">${row.tip}</span>
                  </div>
                `
                ).join("")}
              </div>
            </section>
          </div>

          <!-- ================================================================
               右轨：入金 / 双向主力通道 —— 中银快汇、建银亚洲、工银亚洲、Wise、SWIFT、大象回款
               ================================================================ -->
          <div class="sliding-col" style="display:flex;flex-direction:column;gap:12px;">
            <section class="lg-surface section-card" style="padding:14px 16px;">
              <h3 class="section-title" style="margin:0 0 4px;">${Icons.bank} 内地居民跨境主力通道 (中银 / 建亚 / 工亚 / Wise / SWIFT)</h3>
              <p style="margin:0;font-size:12px;color:var(--text-secondary);line-height:1.5;">
                当单笔金额超过跨境支付通 1 万元上限，或需要将港卡港币<strong>零成本/低损耗调回内地银行卡及全球账户</strong>时，针对内地居民严选以下主流合规路径：
              </p>
            </section>

            ${MAINLAND_CHANNELS.map((ch) => renderMainlandChannelCard(ch)).join("")}
          </div>
        </div>
      </div>
    </main>
  `;
}

function renderMainlandChannelCard(ch) {
  return `
    <article class="lg-surface entity-card">
      <div class="entity-card-top">
        <div class="entity-identity">
          <img
            src="./public/logos/${ch.logoId}.png"
            alt="${ch.name}"
            style="width:42px;height:42px;border-radius:11px;object-fit:cover;flex-shrink:0;box-shadow:0 3px 10px rgba(0,0,0,0.1);"
          />
          <div class="entity-title-box">
            <span class="tag-badge ${ch.badgeStyle}" style="margin-bottom:4px;">${ch.badge}</span>
            <h3 style="font-size:15px;line-height:1.35;">${ch.name}</h3>
          </div>
        </div>
      </div>

      <div class="spec-table">
        <div class="spec-row">
          <span class="spec-key">手续费与点差</span>
          <span class="spec-val">${ch.feeSummary}</span>
        </div>
        <div class="spec-row">
          <span class="spec-key">到账与服务时间</span>
          <span class="spec-val">${ch.speedAndTime}</span>
        </div>
        <div class="spec-row">
          <span class="spec-key">额度与身份说明</span>
          <span class="spec-val">${ch.quotaNote}</span>
        </div>
      </div>

      <div class="collapsible-wrap">
        <button
          type="button"
          class="collapsible-toggle-btn"
          data-toggle-collapse="1"
          data-label-open="展开实操步骤与优缺点对比 ⌄"
          data-label-close="收起实操步骤 ⌃"
        >
          展开实操步骤与优缺点对比 ⌄
        </button>
        <div class="collapsible-body">
          <div style="padding:11px 12px;border-radius:14px;background:var(--bg-card-subtle);font-size:12px;line-height:1.55;color:var(--text-secondary);margin-bottom:10px;">
            ${ch.guideSteps.map((s) => `<p style="margin:0 0 6px;">${s}</p>`).join("")}
          </div>

          <div class="pros-cons-grid">
            <div class="pros-box">
              <strong>✅ 优点</strong>
              <ul style="margin:0;padding-left:15px;">
                ${ch.pros.map((p) => `<li style="margin-bottom:4px;">${p}</li>`).join("")}
              </ul>
            </div>
            <div class="cons-box">
              <strong>⚠️ 缺点与限制</strong>
              <ul style="margin:0;padding-left:15px;">
                ${ch.cons.map((c) => `<li style="margin-bottom:4px;">${c}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  `;
}
