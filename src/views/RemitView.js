import { Icons } from "../components/icons.js?v=3.0";

/**
 * 港币回大陆银行变成人民币（RMB）的 6 种主流合规方式与优缺点全数据库
 * 融合小红书一线实操经验、香港金管局跨境支付通规则与防冻卡铁律
 */
export const REMIT_METHODS = [
  {
    id: "payment-connect",
    badge: "⚡ 2025-2026官方新基建 · 秒到账",
    badgeStyle: "badge-cyan",
    name: "方式一：跨境支付通 (香港 FPS 转数快 ↔ 内地 IBPS 直连)",
    logoText: "支付通",
    logoGradient: "linear-gradient(135deg, #06b6d4, #2563eb)",
    identityReq: "北向汇出目前要求持有【香港身份证】（优才/高才/港漂/永居）",
    quotaInfo: "每日上限 HK$10,000 · 每年上限 HK$200,000/行（独立额度，不占内地5万美元结汇额度！）",
    arrivalSpeed: "7×24 小时数秒内实时到账内地银行卡",
    spreadPctEst: 0.0058, // 港币直扣即期牌价典型点差约 0.58%
    cnhPreSwapSpread: 0.0028, // 提前择优换好 CNH 原币汇出约 0.28%
    fixedFeeHkd: 0,
    howToOperate: "登录中银香港、汇丰、恒生、建行亚洲、工银亚洲、永隆、Mox、大象或蚂蚁银行 App → 进入「转数快 FPS / 跨境支付通」开启北向限额 → 输入内地收款人手机号或内地银行卡号 → 港币直兑人民币或直接扣人民币户口秒汇。",
    pros: [
      "推广期全港约 20 家参与银行普遍 HK$0 免手续费、免电报费、免中转行费",
      "7×24 全天候几秒钟直接入账内地银行卡人民币，无需内地银行人工审核入账",
      "独立每年 20 万港币额度，完全不占用内地每年 5 万美元便利化结汇额度"
    ],
    cons: [
      "身份限制关键避坑：北向（香港→内地）目前仅限香港身份证持有人发起，纯内地身份证开的港卡暂受限（请用方式二或方式三）",
      "单日最高仅 HK$10,000，大额几十万资金回流需要分多天或改走同名电汇",
      "若选港币实时自动兑人民币，银行即期牌价会有约 0.5%~0.8% 点差（建议先在港卡趁汇率高点换好离岸人民币 CNH 再原币转出，损耗立减一半！）"
    ]
  },
  {
    id: "boc-wire",
    badge: "🏦 大额资金回国首选 · 内地身份主力",
    badgeStyle: "badge-emerald",
    name: "方式二：中资行同名跨境快汇 + 内地结汇 (中银快汇 / 工银速汇)",
    logoText: "同名汇",
    logoGradient: "linear-gradient(135deg, #dc2626, #991b1b)",
    identityReq: "纯内地身份证 / 香港身份证均完美支持（本人同名一类户互转）",
    quotaInfo: "受内地个人每年等值 5 万美元便利化结汇额度约束",
    arrivalSpeed: "工作日通常 1~24 小时（传统跨行电汇 1~3 工作日）",
    spreadPctEst: 0.0038,
    fixedFeeHkd: 0,
    howToOperate: "在中银香港 App 发起「中银快汇」（或工银亚洲「工银速汇」）汇港币至本人内地中国银行/工商银行一类储蓄卡 → 港币现汇入账后，在内地手机银行「结售汇」按现汇买入价一键换成人民币。",
    pros: [
      "纯内地身份证开港卡的大额阳光正道！一次汇几万至三十多万港币畅通无阻",
      "中银香港→内地中行、工银亚洲→内地工行同名互转常年豁免汇出电报费与中转费",
      "内地大行「现汇买入价」公开透明，点差通常仅 0.3%~0.45%，大额损耗低"
    ],
    cons: [
      "占用内地每人每年 5 万美元（约 38 万港币）年度便利化结汇额度",
      "避坑提示：若资金包含大额港美股投资盈利，部分内地地方支行入账时可能致电询问资金来源（建议优先汇入北上广深或沿海一二线城市中行卡，储蓄/旅游结余小额最顺畅；跨行如汇丰电汇回内地工行则会收 HK$115+中转费）"
    ]
  },
  {
    id: "debit-wechat-alipay",
    badge: "👑 小红书零损耗之王 · 不占5万额度",
    badgeStyle: "badge-amber",
    name: "方式三：港卡万事达/Visa 扣账卡绑内地微信/支付宝直接消费",
    logoText: "蓝狮子",
    logoGradient: "linear-gradient(135deg, #2563eb, #7c3aed)",
    identityReq: "纯内地身份证 / 香港身份证均可（推荐汇丰蓝狮子卡、众安 ZA Visa、中银万事达）",
    quotaInfo: "不占每年 5 万美元结汇额度！单笔 ≤¥200 免收 3% 国际卡服务费",
    arrivalSpeed: "日常买菜、外卖、打车、网购实时扣港币秒付",
    spreadPctEst: -0.0022, // 蓝狮子万事达点差约0.18%，但返现0.4%，净倒赚0.22%！
    fixedFeeHkd: 0,
    howToOperate: "申请汇丰蓝狮子 Mastercard 扣账卡（或众安 ZA Card / 信银 inMotion 万事达卡）→ 直接在内地微信钱包 / 支付宝添加该银行卡 → 内地任何支持扫码的商户消费 ≤200 元人民币自动按卡组织超优汇率扣港币。",
    pros: [
      "走万事达/Visa 国际组织清算汇率，极其接近市场中间价（比银行柜台牌价更优）！",
      "汇丰蓝狮子卡免外币转换费（0% FTF）且享 0.4% 无上限现金回赠，扣除约 0.18% 极微汇差后不仅 0 亏损，反而倒赚约 0.22%！",
      "完全不占每年 5 万美元外汇额度，无需结汇审批，0 冻卡焦虑"
    ],
    cons: [
      "只能用于日常消费花掉，不能直接转成内地银行卡里的活期人民币存款或还房贷",
      "微信/支付宝单笔消费一旦超过 ¥200 人民币，平台会加收 3% 国际卡手续费（大额买单可让店员拆成多笔 200 元以内扫码）；注意众安 ZA Visa 有约 1.95% 外币交易费，故消费首选 0 货转的汇丰蓝狮子或中银/信银万事达卡"
    ]
  },
  {
    id: "atm-cash",
    badge: "🏧 应急拿人民币现钞 · 不占5万额度",
    badgeStyle: "badge-indigo",
    name: "方式四：港卡银联提款卡 / 万事达卡在内地 ATM 直接取人民币现钞",
    logoText: "ATM",
    logoGradient: "linear-gradient(135deg, #4f46e5, #6366f1)",
    identityReq: "持有香港银行实体提款卡/扣账卡的所有用户",
    quotaInfo: "不占 5 万美元结汇额度！受境外卡境内 ATM 取现每卡每年等值 10 万人民币、每日约 1~2 万港币上限约束",
    arrivalSpeed: "内地任意带银联 / Mastercard 标识 ATM 当场吐钞，再存回内地卡",
    spreadPctEst: 0.0042,
    fixedFeeHkd: 25,
    howToOperate: "带汇丰红/蓝狮子、中银香港银联卡、建行亚洲银联卡或众安实体 Visa 卡 → 插卡进内地四大行 ATM 机（需注意香港提款卡密码多为 6 位）→ 直接提取人民币现钞 → 顺手存进旁边你的内地银行卡。",
    pros: [
      "完全不占每年 5 万美元结汇额度，绕开跨境电汇入账盘问，直接拿到干净人民币现钞",
      "银联官方实时汇率相当公道（点差约 0.35%~0.45%）"
    ],
    cons: [
      "多数香港银行每笔跨境 ATM 取现收取 HK$15~HK$50 固定手续费，而内地 ATM 单笔吐钞上限通常为 ¥2,500~¥3,000（约需取现 3~4 次才能取完 1 万港币，累积手续费损耗约 0.8%~1.5%）",
      "人肉跑 ATM 取现再存钞耗时费力"
    ]
  },
  {
    id: "licensed-remit",
    badge: "📱 持牌汇款工具 · 到账支付宝/银联卡",
    badgeStyle: "badge-cyan",
    name: "方式五：香港海关持牌第三方跨境汇款 (如熊猫速汇 PandaRemit 等)",
    logoText: "速汇",
    logoGradient: "linear-gradient(135deg, #10b981, #0ea5e9)",
    identityReq: "持内地身份证 + 同名香港银行卡（持有香港海关 MSO 金钱服务经营者牌照）",
    quotaInfo: "单笔通常上限约 HK$20,000~50,000，占用个人跨境申报/结汇合规通道",
    arrivalSpeed: "最快几分钟至数小时入账内地银联卡或支付宝实名收款户",
    spreadPctEst: 0.0025,
    fixedFeeHkd: 30,
    howToOperate: "在持牌跨境汇款 App 完成实名认证 → 填写本人内地银联卡/支付宝闪速收款 → 用香港银行 FPS 转数快付款至平台香港托管户 → 自动折算人民币汇入内地。",
    pros: [
      "纯内地身份证可用！无需跑银行、汇率往往比传统银行柜台牌价更接近中间价",
      "每笔固定收费约 HK$30（经常发免手续费券），汇 1~3 万港币综合损耗很低"
    ],
    cons: [
      "务必只认准持有香港海关正规 MSO 牌照的大型平台，严禁使用任何无牌野鸡换汇群/个人对敲（个人对敲一旦沾染电诈黑钱 100% 导致内地银行卡司法冻结！）",
      "首次使用需上传资金合法来源说明（如工资单或存款结单）"
    ]
  },
  {
    id: "physical-carry",
    badge: "🧳 赴港顺路人肉带钞 · 零线上痕迹",
    badgeStyle: "badge-rose",
    name: "方式六：亲赴香港取现钞过关带回（注意海关免申报法定红线）",
    logoText: "现钞",
    logoGradient: "linear-gradient(135deg, #f43f5e, #e11d48)",
    identityReq: "亲自往返香港与内地的旅客",
    quotaInfo: "出入境海关免申报红线：随身携带外币现钞不得超过等值 US$5,000（约 HK$39,000）或人民币 20,000 元",
    arrivalSpeed: "过关随身携带，回内地银行柜台按「现钞买入价」结汇",
    spreadPctEst: 0.011, // 现钞买入价比现汇买入价差约 0.8%~1.2%！
    fixedFeeHkd: 0,
    howToOperate: "在香港 ATM 免费提取港币现钞（或在港找换店换人民币现钞）→ 在海关法定限额内带回内地存入银行。",
    pros: [
      "香港本地 ATM 取港币现钞完全 0 手续费，适合顺路去香港旅游购物时小额带回"
    ],
    cons: [
      "汇率最亏！内地银行对纸币收「现钞买入价」（比电汇的「现汇买入价」额外多亏约 0.7%~1.1%），找换店点差也参差不齐",
      "严格受海关等值 5,000 美元现钞携带上限限制，超额未申报会被海关查扣处罚，且带大量现金有遗失风险"
    ]
  }
];

/**
 * 计算跨境支付通精确亏损指标
 */
export function computePaymentConnectLoss(hkdAmount, midRate, bankDealRate, extraFeeHkd = 0) {
  const amt = Math.max(0, Number(hkdAmount) || 0);
  const mid = Math.max(0.1, Number(midRate) || 0.9235);
  const deal = Math.max(0.1, Number(bankDealRate) || mid * 0.9942);
  const feeHkd = Math.max(0, Number(extraFeeHkd) || 0);

  const idealRmb = amt * mid;
  const netHkd = Math.max(0, amt - feeHkd);
  const actualRmb = netHkd * deal;
  const spreadLossRmb = amt * Math.max(0, mid - deal);
  const feeLossRmb = feeHkd * deal;
  const totalLossRmb = idealRmb - actualRmb;
  const lossPct = idealRmb > 0 ? (totalLossRmb / idealRmb) * 100 : 0;
  const pipsDiff = Math.round((mid - deal) * 10000);

  // 如果提前择优换好 CNH 原币再走跨境支付通，大约可省掉一半点差
  const cnhOptimizedSaving = Math.max(0, spreadLossRmb * 0.52);

  return {
    amt,
    mid,
    deal,
    feeHkd,
    idealRmb,
    actualRmb,
    spreadLossRmb,
    feeLossRmb,
    totalLossRmb,
    lossPct,
    pipsDiff,
    cnhOptimizedSaving,
    overDailyQuota: amt > 10000,
    overAnnualQuota: amt > 200000
  };
}

/**
 * 局部渲染汇率计算动态结果区（供输入时 120Hz 无闪烁直刷）
 */
export function renderRemitCalcDynamicZone(state) {
  const {
    remitCalcMode = "precise",
    remitHkdAmount = 10000,
    fxMidRate = 0.9235,
    fxBankRate = 0.9181,
    fxExtraFee = 0
  } = state;

  if (remitCalcMode === "compare") {
    const amt = Math.max(0, Number(remitHkdAmount) || 0);
    const mid = Math.max(0.1, Number(fxMidRate) || 0.9235);
    const idealRmb = amt * mid;

    const rows = [
      {
        title: "汇丰蓝狮子绑微信/支付宝消费",
        tag: "≤¥200免3% + 0.4%返现",
        netRmb: amt * mid * (1 + 0.0022),
        note: "万事达超优汇率叠0.4%回赠，不仅0亏损反而小赚"
      },
      {
        title: "跨境支付通 (提前换好CNH原币秒转)",
        tag: "0手续费 · 港人身份秒到",
        netRmb: amt * mid * (1 - 0.0028),
        note: "趁汇率高点先换离岸人民币再转，省去即时强兑点差"
      },
      {
        title: "中银香港→内地中行同名快汇+结汇",
        tag: "0汇出费 · 大额内地身份首选",
        netRmb: amt * mid * (1 - 0.0038),
        note: "按内地中行现汇买入价结汇，占5万美元年度额度"
      },
      {
        title: "持牌速汇工具 (如熊猫速汇等)",
        tag: "固定约HK$30手续费",
        netRmb: Math.max(0, amt - 30) * mid * (1 - 0.0025),
        note: "汇率接近中间价，金额越大摊薄HK$30手续费越划算"
      },
      {
        title: "跨境支付通 (港币直扣实时自动兑RMB)",
        tag: "0手续费 · 银行即期牌价",
        netRmb: amt * mid * (1 - 0.0058),
        note: "最省心数秒到账，吃银行即时牌价点差（每日限1万）"
      },
      {
        title: "港卡银联内地 ATM 直接取人民币现钞",
        tag: "分笔取现手续费+银联汇差",
        netRmb: Math.max(0, amt - Math.ceil(amt / 3000) * 25) * mid * (1 - 0.0042),
        note: "按每3000港币取一笔扣HK$25估算，不占5万结汇额度"
      }
    ].sort((a, b) => b.netRmb - a.netRmb);

    return `
      <div class="fx-result-board" id="fx-calc-result-board">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;">
          <span style="color:var(--text-muted);">国际实时中间价理论值 (1 HKD = ${mid.toFixed(4)} CNY)</span>
          <strong style="color:var(--accent-cyan);">¥ ${idealRmb.toFixed(2)}</strong>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          ${rows
            .map((r, i) => {
              const diff = r.netRmb - idealRmb;
              const isGain = diff >= 0;
              return `
                <div class="advantage-item" style="align-items:center;justify-content:space-between;padding:10px 11px;">
                  <div style="min-width:0;padding-right:8px;">
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                      <strong style="font-size:12.5px;">${i + 1}. ${r.title}</strong>
                      <span class="tag-badge ${isGain ? "badge-emerald" : "badge-cyan"}" style="font-size:9.5px;padding:1px 6px;">${r.tag}</span>
                    </div>
                    <span style="font-size:10.5px;color:var(--text-muted);display:block;margin-top:2px;">${r.note}</span>
                  </div>
                  <div style="text-align:right;flex-shrink:0;">
                    <strong style="font-size:13.5px;display:block;">¥${r.netRmb.toFixed(1)}</strong>
                    <span style="font-size:10.5px;font-weight:700;color:${isGain ? "var(--accent-emerald)" : "var(--accent-rose)"};">
                      ${isGain ? `倒赚 +¥${diff.toFixed(1)}` : `亏损 -¥${Math.abs(diff).toFixed(1)}`}
                    </span>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  // 默认：跨境支付通实时牌价亏损精算模式
  const r = computePaymentConnectLoss(remitHkdAmount, fxMidRate, fxBankRate, fxExtraFee);
  const isGainOrZero = r.totalLossRmb <= 0;

  return `
    <div class="fx-result-board" id="fx-calc-result-board">
      ${
        r.overDailyQuota
          ? `<div style="padding:8px 11px;border-radius:12px;background:rgba(251,113,133,0.14);border:1px solid rgba(251,113,133,0.38);font-size:11.5px;color:var(--accent-rose);line-height:1.45;">
              ⚠️ <strong>超额提醒：</strong>你输入的 HK$${r.amt.toLocaleString()} 超过了跨境支付通每日上限 <strong>HK$10,000</strong>${
              r.overAnnualQuota ? "（且超过单行年度上限 HK$200,000）" : ""
            }，需分多日转出或直接改用下方「方式二：中银快汇/同名电汇」！
             </div>`
          : ""
      }

      <div class="fx-loss-grid">
        <div class="fx-stat-card">
          <span>中间价理论应得 RMB</span>
          <strong style="color:var(--accent-cyan);">¥ ${r.idealRmb.toFixed(2)}</strong>
        </div>
        <div class="fx-stat-card">
          <span>实际入账内地卡 RMB</span>
          <strong style="color:var(--accent-emerald);">¥ ${r.actualRmb.toFixed(2)}</strong>
        </div>
        <div class="fx-stat-card">
          <span>汇率点差隐形亏损 (${r.pipsDiff}点)</span>
          <strong style="color:${r.spreadLossRmb > 0 ? "var(--accent-rose)" : "var(--accent-emerald)"};">
            ${r.spreadLossRmb > 0 ? `- ¥ ${r.spreadLossRmb.toFixed(2)}` : "¥ 0.00"}
          </strong>
        </div>
        <div class="fx-stat-card">
          <span>综合总亏损率 (含手续费)</span>
          <strong style="color:${isGainOrZero ? "var(--accent-emerald)" : "var(--accent-amber)"};">
            ${isGainOrZero ? "0.00% 无损" : `${r.lossPct.toFixed(2)}% (-¥${r.totalLossRmb.toFixed(2)})`}
          </strong>
        </div>
      </div>

      <div style="font-size:11.5px;color:var(--text-secondary);line-height:1.52;padding:9px 11px;border-radius:13px;background:var(--input-bg);border:1px solid var(--divider-color);">
        💡 <strong>省钱实操诊断：</strong>当前银行牌价比实时中间价每 1 万港币少换约 <strong>¥${((r.mid - r.deal) * 10000).toFixed(1)}</strong> 元。若平时趁汇率高点先在港卡 App 内兑好离岸人民币（CNH），再用人民币户口发起跨境支付通原币秒转，预计本笔可少亏约 <strong style="color:var(--accent-emerald);">¥${r.cnhOptimizedSaving.toFixed(1)}</strong>！
      </div>
    </div>
  `;
}

export function renderRemitView(state) {
  const {
    remitCalcMode = "precise",
    remitHkdAmount = 10000,
    fxMidRate = 0.9235,
    fxBankRate = 0.9181,
    fxExtraFee = 0,
    fxRateSource = "实时外汇基准"
  } = state;

  return `
    <main class="page-container">
      <!-- 顶部跨境汇率与港币回国总览 -->
      <section class="lg-surface hero-banner">
        <div class="hero-eyebrow">${Icons.exchange} 跨境支付通汇率损耗 · 港币变人民币全攻略</div>
        <h2>港币回内地银行变 RMB 实操指南</h2>
        <p>实时同步国际外汇中间价，精准测算<strong>「跨境支付通」转换汇率隐形点差亏损</strong>，并结合小红书真实实测全面对比 <strong>6 种港币回大陆变成人民币方式</strong>的身份门槛、额度与优缺点。</p>
        <div class="hero-stats-row">
          <div class="hero-stat-pill">
            <strong id="hero-mid-rate-val">${Number(fxMidRate).toFixed(4)}</strong>
            <span>HKD/CNY 中间价</span>
          </div>
          <div class="hero-stat-pill">
            <strong>HK$1万/日</strong>
            <span>跨境支付通日限额</span>
          </div>
          <div class="hero-stat-pill">
            <strong>6 大通道</strong>
            <span>优缺点防冻卡拆解</span>
          </div>
        </div>
      </section>

      <!-- 核心模块一：跨境支付通实时转换汇率亏损计算器 -->
      <section class="lg-surface section-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:11px;">
          <h3 class="section-title" style="margin:0;">${Icons.coins} 跨境支付通实时汇率亏损计算</h3>
          <button class="lg-btn" id="refresh-fx-rate-btn" style="padding:5px 11px;font-size:11.5px;">
            ${Icons.refresh} <span id="fx-source-label">${fxRateSource}</span>
          </button>
        </div>

        <!-- 透明液态玻璃水滴滑动分段切换器 -->
        <div class="lg-segmented" style="--seg-count:2;--seg-index:${remitCalcMode === "precise" ? 0 : 1};margin-bottom:12px;">
          <div class="lg-seg-glider" id="remit-seg-glider"></div>
          <button
            class="lg-seg-btn ${remitCalcMode === "precise" ? "active" : ""}"
            data-remit-mode="precise"
          >
            ⚡ 跨境支付通亏损精算
          </button>
          <button
            class="lg-seg-btn ${remitCalcMode === "compare" ? "active" : ""}"
            data-remit-mode="compare"
          >
            📊 6大方式损耗同屏PK
          </button>
        </div>

        <div class="calc-controls" style="margin-bottom:12px;">
          <div class="calc-input-group">
            <label for="remit-hkd-input">
              <span>准备转回内地 / 兑换的港币金额 (HK$)</span>
              <span style="color:var(--accent-cyan);">支持随时修改</span>
            </label>
            <input
              type="number"
              id="remit-hkd-input"
              min="100"
              step="1000"
              value="${remitHkdAmount}"
            />
          </div>

          <div class="quick-amounts" id="remit-quick-amts">
            ${[2000, 10000, 50000, 100000, 200000]
              .map(
                (v) => `
              <button class="quick-amt-pill ${Number(remitHkdAmount) === v ? "active" : ""}" data-set-remit-amt="${v}">
                ${v === 10000 ? "HK$1万(日上限)" : v === 200000 ? "HK$20万(年上限)" : `HK$${v >= 10000 ? `${v / 10000}万` : v}`}
              </button>
            `
              )
              .join("")}
          </div>

          <div class="calc-row" id="remit-precise-inputs" style="display:${remitCalcMode === "precise" ? "flex" : "none"};">
            <div class="calc-input-group">
              <label for="fx-mid-input">实时市场中间价</label>
              <input
                type="number"
                id="fx-mid-input"
                step="0.0005"
                value="${Number(fxMidRate).toFixed(4)}"
              />
            </div>
            <div class="calc-input-group">
              <label for="fx-bank-input">银行支付通成交汇率</label>
              <input
                type="number"
                id="fx-bank-input"
                step="0.0005"
                value="${Number(fxBankRate).toFixed(4)}"
              />
            </div>
          </div>

          <div id="remit-fee-row" style="display:${remitCalcMode === "precise" ? "block" : "none"};">
            <div class="calc-input-group">
              <label for="fx-fee-input">银行汇出手续费 (HK$，跨境支付通推广期通常为 0，传统电汇约 80~120)</label>
              <input
                type="number"
                id="fx-fee-input"
                min="0"
                step="10"
                value="${fxExtraFee}"
              />
            </div>
          </div>
        </div>

        <div id="fx-calc-dynamic-zone">
          ${renderRemitCalcDynamicZone(state)}
        </div>
      </section>

      <!-- 核心模块二：港币回大陆银行变成人民币的 6 种方式与优缺点全解析 -->
      <section class="lg-surface section-card" style="padding:14px 16px;">
        <h3 class="section-title" style="margin:0 0 4px;">${Icons.shield} 港币回大陆变 RMB 六大方式 & 优缺点全对比</h3>
        <p style="margin:0;font-size:12px;color:var(--text-muted);line-height:1.5;">
          ⚠️ <strong>防冻卡第一铁律：</strong>无论大额小额，只走下方银行官方通道、国际卡组织消费或香港海关持牌机构，<strong>严禁找任何微信群/闲鱼私人对敲换汇</strong>（私人对敲一旦收到涉诈赃款必触发内地银行卡惩戒断卡冻结！）。
        </p>
      </section>

      <div class="cards-grid">
        ${REMIT_METHODS.map((m) => renderRemitMethodCard(m)).join("")}
      </div>
    </main>
  `;
}

function renderRemitMethodCard(m) {
  return `
    <article class="lg-surface entity-card">
      <div class="entity-card-top">
        <div class="entity-identity">
          <div class="entity-logo" style="background:${m.logoGradient};font-size:13px;">
            ${m.logoText}
          </div>
          <div class="entity-title-box">
            <span class="tag-badge ${m.badgeStyle}" style="margin-bottom:4px;">${m.badge}</span>
            <h3 style="font-size:15px;line-height:1.35;">${m.name}</h3>
          </div>
        </div>
      </div>

      <div class="spec-table">
        <div class="spec-row">
          <span class="spec-key">适用身份要求</span>
          <span class="spec-val">${m.identityReq}</span>
        </div>
        <div class="spec-row">
          <span class="spec-key">额度与5万结汇</span>
          <span class="spec-val">${m.quotaInfo}</span>
        </div>
        <div class="spec-row">
          <span class="spec-key">到账速度</span>
          <span class="spec-val">${m.arrivalSpeed}</span>
        </div>
        <div class="spec-row">
          <span class="spec-key">实操步骤</span>
          <span class="spec-val" style="font-weight:500;text-align:left;">${m.howToOperate}</span>
        </div>
      </div>

      <!-- 鲜明双栏优缺点对比 -->
      <div class="pros-cons-grid">
        <div class="pros-box">
          <strong>✅ 核心优点</strong>
          <ul style="margin:0;padding-left:15px;">
            ${m.pros.map((p) => `<li style="margin-bottom:4px;">${p}</li>`).join("")}
          </ul>
        </div>
        <div class="cons-box">
          <strong>⚠️ 缺点与避坑</strong>
          <ul style="margin:0;padding-left:15px;">
            ${m.cons.map((c) => `<li style="margin-bottom:4px;">${c}</li>`).join("")}
          </ul>
        </div>
      </div>
    </article>
  `;
}
