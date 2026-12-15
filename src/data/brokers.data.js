/**
 * 12 家主流香港持牌券商深度结构化数据库
 * 涵盖：佣金、平台费、融资/打新费率、开户条件（存量/赴港）、核心优势与 eDDA 关联港卡
 */

export const BROKER_CATEGORIES = [
  { id: "all", label: "全部券商 (14)" },
  { id: "zero_comm", label: "港美终生免佣" },
  { id: "top_tech", label: "互联网顶流" },
  { id: "low_platform", label: "低平台费/包月" },
  { id: "chinese_bg", label: "中资集团背景" },
  { id: "crypto_global", label: "全球/合规加密" }
];

export const BROKERS_DATA = [
  {
    id: "usmart",
    name: "盈立证券 (uSMART HK)",
    shortName: "盈立证券",
    logoText: "盈立",
    logoGradient: "linear-gradient(135deg, #4f46e5, #0ea5e9)",
    licenseBadge: "周大福入股 · SFC 1/4/6/9号牌",
    badgeStyle: "badge-cyan",
    categories: ["zero_comm", "low_platform", "top_tech"],
    recommendScore: "9.8 / 10",
    hkCommShort: "HK$0 (免佣方案)",
    hkPlatformShort: "低至 HK$12 / 笔",
    usCommShort: "US$0 (免佣方案)",
    usPlatformShort: "低至 US$0.99~1 / 笔",
    minDepositShort: "HK$10,000 享迎新",
    summary: "新锐智能投顾持牌券商，周大福企业战略投资背书，官网明确支持内地居民身份证合规开户！港股平台费低至12港元，先联系站长走专属链接+填码 vfize 享个人返利350港币（闲鱼结算）。",
    // 用于费率计算器实时对比的参数
    calcModel: {
      hkCommRate: 0,
      hkCommMin: 0,
      hkPlatformFixed: 12,
      usCommPerShare: 0,
      usCommMin: 0,
      usPlatformPerShare: 0.005,
      usPlatformMin: 0.99,
      note: "Trader/新客免佣方案：港股平台费低至HK$12"
    },
    kpis: [
      { label: "港股佣金+平台费", value: "0佣 + HK$12/笔起" },
      { label: "美股佣金+平台费", value: "0佣 + US$0.99/笔起" },
      { label: "香港证监会牌照", value: "中央编号 BJA907" },
      { label: "暗盘与打新", value: "支持独立暗盘 · 现金打新优惠" }
    ],
    advantages: [
      {
        title: "打破行业 HK$15 惯例：港美股平台费更具性价比",
        desc: "主流互联网券商港股普遍收 HK$15/笔平台费，盈立特定账户方案低至 HK$12/笔，美股高价股与碎股定投单笔综合成本极低。"
      },
      {
        title: "周大福企业战略入股 + 香港投资者赔偿基金保障",
        desc: "股东实力雄厚（郑氏家族周大福系入股），客户资产独立托管，享香港证监会最高 HK$500,000 投资者赔偿基金（ICF）保障。"
      },
      {
        title: "AI 智能选股、网格条件单与 24 小时美股夜盘",
        desc: "内置 uSMART AI 量化策略、趋势追踪条件单与美股碎股定投，新手和上班族盯盘极省心。"
      }
    ],
    openConditions: [
      { key: "年龄要求", val: "年满 18 周岁" },
      { key: "内地居民线上开户", val: "准备内地身份证 + 内地银行卡实名核验 + 合规存量投资者证明（2024年2月前其他境外券商/银行投资户结单）" },
      { key: "赴港/海外身份通道", val: "持香港身份证、海外长期签证，或人在香港现场见证/定位开户（视最新官方指引）" },
      { key: "同名港卡要求", val: "出入金需绑定本人同名香港银行卡（推荐汇丰、中银、众安等）" }
    ],
    feeDetails: [
      { key: "港股交易佣金", val: "新客活动 / Trader 方案享 HK$0 免佣（标准方案 0.03%）" },
      { key: "港股平台使用费", val: "低至 HK$12 / 笔（或按阶梯方案计算）" },
      { key: "美股交易佣金", val: "免佣方案 US$0" },
      { key: "美股平台使用费", val: "低至 US$0.99 ~ US$1.00 / 笔（或按股数 US$0.005/股）" },
      { key: "港股新股认购", val: "现金认购常推 HK$0 手续费活动；支持高倍银行/券商孖展打新" },
      { key: "出入金手续费", val: "eDDA 快捷入金与 FPS 转数快均 HK$0 免费" }
    ],
    eddaBanks: ["hsbc", "bochk", "hangseng", "sc", "ccba", "icbca", "cmbwl", "cncbi", "zabank"]
  },
  {
    id: "tengda",
    name: "腾达证券 (GigaMoney)",
    shortName: "腾达证券",
    logoText: "腾达",
    logoGradient: "linear-gradient(135deg, #0284c7, #06b6d4)",
    licenseBadge: "香港持牌法团 · SFC 中央编号 AAB856",
    badgeStyle: "badge-cyan",
    categories: ["zero_comm", "top_tech"],
    recommendScore: "9.6 / 10",
    hkCommShort: "终生 HK$0 免佣",
    hkPlatformShort: "HK$15 / 笔",
    usCommShort: "终生 US$0 免佣",
    usPlatformShort: "US$0.005/股 (最低$1)",
    minDepositShort: "HK$10,000 激活账户",
    summary: "香港证监会正规持牌互联网券商（中央编号 AAB856，官方 App：GigaMoney），目前仍支持中国内地居民凭有效身份证纯线上直开！主打港美股终身 0 佣金，eDDA 与 FPS 出入金极速流畅。",
    calcModel: {
      hkCommRate: 0,
      hkCommMin: 0,
      hkPlatformFixed: 15,
      usCommPerShare: 0,
      usCommMin: 0,
      usPlatformPerShare: 0.005,
      usPlatformMin: 1,
      note: "港股与美股均享终身 0 佣金，港股平台费 HK$15/笔、美股 $0.005/股（最低 $1/笔）"
    },
    kpis: [
      { label: "港股佣金+平台费", value: "终身 0 佣 + HK$15/笔" },
      { label: "美股佣金+平台费", value: "终身 0 佣 + US$0.005/股" },
      { label: "香港证监会牌照", value: "中央编号 AAB856" },
      { label: "内地居民开户", value: "支持身份证纯线上极速开户" }
    ],
    advantages: [
      {
        title: "内地居民线上直开友好：无需亲临香港柜台",
        desc: "在多家大券商收紧内地新客背景下，腾达证券（GigaMoney）支持中国内地居民凭有效二代身份证与内地银行卡辅助核验在线提交，1–3 个工作日即可批复。"
      },
      {
        title: "港美股双市场终身 0 佣金 + 透明平台费",
        desc: "港股终身免佣仅收 HK$15/笔平台费，美股终身免佣仅收 US$0.005/股（最低 US$1/笔），同时支持美股期权交易（约 $0.3 佣金 + $0.1 平台费/张）。"
      },
      {
        title: "香港证监会隔离托管 + 港卡 eDDA / FPS 无损充提",
        desc: "客户资产严格隔离托管于持牌银行账户，支持绑定众安银行、汇丰、中银香港等本人同名港卡通过 FPS 转数快或 eDDA 免费极速出入金。"
      }
    ],
    openConditions: [
      { key: "年龄与身份", val: "年满 18 周岁，持有效期内中国内地居民身份证" },
      { key: "实名核验材料", val: "内地身份证正反面拍摄 + 人脸活体识别 + 本人内地银行卡（仅作身份核验用）" },
      { key: "开户审核时效", val: "在线填写个人资料与 KYC 风险问卷，通常 1 ~ 3 个工作日完成审核" },
      { key: "同名港卡要求", val: "后续出入金须绑定本人同名香港银行账户（推荐中银、汇丰、众安等走 FPS / eDDA）" }
    ],
    feeDetails: [
      { key: "港股交易佣金", val: "终身 HK$0 免佣" },
      { key: "港股平台使用费", val: "固定 HK$15 / 笔（另含香港印花税 0.1% 等交易所刚性规费）" },
      { key: "美股交易佣金", val: "终身 US$0 免佣" },
      { key: "美股平台使用费", val: "US$0.005 / 股，最低 US$1.00 / 笔" },
      { key: "美股期权费率", val: "参考约 US$0.30/张佣金 + US$0.10/张平台费（以 App 公示为准）" },
      { key: "出入金手续费", val: "同名香港银行卡 FPS 转数快 / eDDA 入金 HK$0 免费" }
    ],
    eddaBanks: ["hsbc", "bochk", "hangseng", "sc", "ccba", "icbca", "cmbwl", "zabank"]
  },
  {
    id: "fosun",
    name: "复星国际证券 (星财富)",
    shortName: "复星国际证券",
    logoText: "复星",
    logoGradient: "linear-gradient(135deg, #d97706, #b45309)",
    licenseBadge: "复星国际全资 · SFC 1/2/4/6/9号牌",
    badgeStyle: "badge-amber",
    categories: ["zero_comm", "chinese_bg", "crypto_global"],
    recommendScore: "9.7 / 10",
    hkCommShort: "终生 HK$0 (达标)",
    hkPlatformShort: "HK$15 / 笔",
    usCommShort: "终生 US$0 (含期权0佣)",
    usPlatformShort: "US$0.005/股 (最低$1)",
    minDepositShort: "HK$10,000 激活终生0佣",
    summary: "港股上市公司复星国际（00656.HK）全资持牌券商，官网及赴港现场均支持内地居民身份证开户！新客达标享港美股终生0佣、美债三费全免，先联系站长走专属链接+填码 QWGRDJ 享个人返利350港币（闲鱼结算）。",
    calcModel: {
      hkCommRate: 0,
      hkCommMin: 0,
      hkPlatformFixed: 15,
      usCommPerShare: 0,
      usCommMin: 0,
      usPlatformPerShare: 0.005,
      usPlatformMin: 1,
      note: "港美股终生0佣金，仅收标准平台费；美债3费全免"
    },
    kpis: [
      { label: "港美股佣金", value: "新客达标享终生 0 佣金" },
      { label: "美国国债费率", value: "0佣金 · 0平台费 · 0托管费" },
      { label: "香港证监会牌照", value: "中央编号 AAK004 (全牌照)" },
      { label: "集团实力", value: "复星国际 (00656.HK) 旗下" }
    ],
    advantages: [
      {
        title: "美债配置天花板：0佣金 + 0平台费 + 0托管费",
        desc: "在大多数券商买美债需要收申购费与托管费，复星国际证券针对美债直接三费全免，锁住高确定性美元收益无损耗。"
      },
      {
        title: "港股、美股、美股期权多重免佣诚意拉满",
        desc: "参与新客首笔净入金 HK$10,000 活动即可解锁港美股终生免佣权益，长期交易省下巨额佣金。"
      },
      {
        title: "全牌照财富管理 + 合规虚拟资产 ETF 交易",
        desc: "依托复星全球金融资源，在一个「星财富」App 内同时买齐港美股、美元货基（星现金）、结构性票据与香港现货比特币/以太坊 ETF。"
      }
    ],
    openConditions: [
      { key: "年龄与证件", val: "18周岁或以上，有效内地身份证/护照或香港身份证" },
      { key: "合规验证材料", val: "符合监管要求的境外生活/工作/存量投资者证明及同名香港银行卡绑定" },
      { key: "迎新激活门槛", val: "首次净入金达 HK$10,000（或等值美元）并留存规定天数" }
    ],
    feeDetails: [
      { key: "港股佣金 & 平台费", val: "达标新客终生 HK$0 佣金 + 固定平台费 HK$15 / 笔" },
      { key: "美股佣金 & 平台费", val: "达标新客终生 US$0 佣金 + 平台费 US$0.005 / 股（最低 US$1 / 笔）" },
      { key: "美国国债交易", val: "0 佣金、0 平台费、0 托管费、0 到期赎回费" },
      { key: "闲钱理财（星现金）", val: "支持0申赎费自动认购高息港元/美元货币基金，买股时直接当购买力使用" }
    ],
    eddaBanks: ["hsbc", "bochk", "hangseng", "sc", "ccba", "icbca", "cmbwl", "cncbi"]
  },
  {
    id: "chief",
    name: "致富证券 (Chief 致富通)",
    shortName: "致富证券",
    logoText: "致富",
    logoGradient: "linear-gradient(135deg, #047857, #d97706)",
    licenseBadge: "1979年香港老牌 · SFC 中央编号 AAE216",
    badgeStyle: "badge-emerald",
    categories: ["zero_comm", "low_platform"],
    recommendScore: "9.6 / 10",
    hkCommShort: "0.0288% (免最低佣)",
    hkPlatformShort: "HK$15 / 笔",
    usCommShort: "终生 US$0 免佣",
    usPlatformShort: "US$0.008/股 (最低$0.99)",
    minDepositShort: "HK$10,000 或绑定港卡 eDDA",
    summary: "创立于 1979 年的香港 45 年本土老牌实力券商（中央编号 AAE216，官方 App：致富通），支持内地居民身份证+同名港卡合规开户！港股免最低佣金限制、美股终生0佣，月供股票与现金打新口碑极佳。",
    calcModel: {
      hkCommRate: 0.000288,
      hkCommMin: 0,
      hkPlatformFixed: 15,
      usCommPerShare: 0,
      usCommMin: 0,
      usPlatformPerShare: 0.008,
      usPlatformMin: 0.99,
      note: "港股 0.0288% 且全免最低佣金 + HK$15/笔平台费；美股终生 0 佣 + $0.008/股（最低 $0.99）"
    },
    kpis: [
      { label: "港股佣金+平台费", value: "0.0288%免低佣 + HK$15/笔" },
      { label: "美股佣金+平台费", value: "终生 0 佣 + 最低 US$0.99" },
      { label: "香港证监会牌照", value: "1979年成立 · 编号 AAE216" },
      { label: "存仓/不动户费", value: "HK$0 全免 · 免费LV1行情" }
    ],
    advantages: [
      {
        title: "香港 45 年本土老牌券商：安全稳健 + 零存仓/零不动户费",
        desc: "成立于 1979 年，全港拥有多家实体分行网点，财务实力雄厚；免收存仓费与账户闲置管理费，赠送免费港美股 LV1 实时行情报价。"
      },
      {
        title: "港股全免最低佣金限制 + 美股终生 0 佣金",
        desc: "港股网上交易佣金仅 0.0288% 且不设最低佣金门槛（小额买卖超友好），美股终生 0 佣金、平台费每笔低至 US$0.99，同时支持港美股月供定投优惠。"
      },
      {
        title: "支持暗盘交易与 IPO 现金免手续费打新",
        desc: "支持自有暗盘交易（佣金 0.0588% + 平台费 HK$15/笔），新股现金认购常免手续费，融资（孖展）认购支持最高 10 倍杠杆。"
      }
    ],
    openConditions: [
      { key: "身份与证件", val: "年满 18 周岁，持有效中国内地居民身份证" },
      { key: "网络环境提示", val: "在「致富通」App 在线注册申请时需使用香港或海外网络环境（下户后日常交易无限制）" },
      { key: "同名港卡与激活", val: "须绑定本人同名香港银行卡（如中银、汇丰、众安）完成 eDDA 授权，或满足 HK$10,000 入金要求激活账户" },
      { key: "App 下载方式", val: "通过港/美区 Apple App Store 或致富官网下载「致富通 (Chief Trade)」" }
    ],
    feeDetails: [
      { key: "港股网上交易佣金", val: "0.0288%（全免最低佣金限制）" },
      { key: "港股及暗盘平台费", val: "HK$15 / 笔（暗盘交易佣金 0.0588%）" },
      { key: "美股交易佣金", val: "终生 US$0 免佣" },
      { key: "美股平台使用费", val: "US$0.008 / 股，每笔最低 US$0.99（上限成交额 3%，另含清算费 $0.003/股）" },
      { key: "IPO 打新与月供", val: "现金认购常免手续费，最高 10 倍孖展；港美股月供享免佣免平台费优惠" },
      { key: "存仓费与不动户费", val: "HK$0 全免" }
    ],
    eddaBanks: ["hsbc", "bochk", "hangseng", "sc", "ccba", "icbca", "cmbwl", "cncbi", "zabank"]
  },
  {
    id: "beta",
    name: "贝塔国际证券 (Beta Int'l)",
    shortName: "贝塔证券",
    logoText: "贝塔",
    logoGradient: "linear-gradient(135deg, #4338ca, #6366f1)",
    licenseBadge: "1992年持牌 · SFC 1/4号牌 (ABN652)",
    badgeStyle: "badge-indigo",
    categories: ["zero_comm", "top_tech"],
    recommendScore: "9.4 / 10",
    hkCommShort: "活动期 HK$0 免佣",
    hkPlatformShort: "HK$15 / 笔",
    usCommShort: "活动期 US$0 免佣",
    usPlatformShort: "US$0.005/股 (最低$1)",
    minDepositShort: "首笔入金 ≥ HK$10,000 激活",
    summary: "成立于 1992 年的香港证监会持牌老牌券商（中央编号 ABN652，持 1/4 号牌，官方 App：贝塔国际），支持中国内地居民凭身份证免地址证明线上极速开户，港美股常享终身免佣与低门槛入金体验。",
    calcModel: {
      hkCommRate: 0,
      hkCommMin: 0,
      hkPlatformFixed: 15,
      usCommPerShare: 0,
      usCommMin: 0,
      usPlatformPerShare: 0.005,
      usPlatformMin: 1,
      note: "港美股新客活动期享终身免佣，仅按标准收取平台费及交易所第三方规费"
    },
    kpis: [
      { label: "港股佣金+平台费", value: "新客免佣 + HK$15/笔" },
      { label: "美股佣金+平台费", value: "新客免佣 + US$0.005/股" },
      { label: "香港证监会牌照", value: "1992年成立 · 编号 ABN652" },
      { label: "内地线上开户", value: "身份证免地址证明极速批" }
    ],
    advantages: [
      {
        title: "30 余年香港持牌底蕴 + 互联网极速开户体验",
        desc: "创立于 1992 年，持有香港证监会 1 号（证券交易）与 4 号（就证券提供意见）牌照，兼具老牌机构稳健度与「贝塔国际」App 现代交易体验。"
      },
      {
        title: "支持内地身份证免地址证明线上直申",
        desc: "中国内地居民凭有效身份证即可在线完成开户资料填写与审核，流程简洁，免去繁琐的纸质地址证明。"
      },
      {
        title: "支持同名香港银行卡 FPS 转数快极速出入金",
        desc: "对接主流香港实体银行及数字银行，支持通过 FPS 转数快或本地银行转账快捷入金，首次一次性转入 ≥ HK$10,000 即可激活账户与新客迎新礼。"
      }
    ],
    openConditions: [
      { key: "身份与证件", val: "年满 18 周岁，持有效中国内地居民身份证" },
      { key: "地址证明要求", val: "通常免地址证明，凭身份证在线填写资料即可提交审核" },
      { key: "首次入金激活", val: "须通过本人同名香港银行账户或其他境外银行账户，首次一次性转账 ≥ HK$10,000（或等值外币）激活账户" },
      { key: "转账方式", val: "支持香港本地银行转账与转数快 FPS" }
    ],
    feeDetails: [
      { key: "港股交易佣金", val: "新客活动常享终身 HK$0 免佣（以 App 最新公示为准）" },
      { key: "港股平台使用费", val: "参考 HK$15 / 笔（另含印花税 0.1%、联交所交易费 0.00565%、证监会征费 0.0027% 等刚性规费）" },
      { key: "美股交易佣金", val: "新客活动常享终身 US$0 免佣" },
      { key: "美股平台使用费", val: "参考 US$0.005 / 股（最低 US$1.00 / 笔）" },
      { key: "出入金手续费", val: "本人同名港卡 FPS 转数快免费入金" }
    ],
    eddaBanks: ["hsbc", "bochk", "hangseng", "sc", "ccba", "icbca", "cmbwl", "zabank"]
  },
  {
    id: "longbridge",
    name: "长桥证券 (Longbridge)",
    shortName: "长桥证券",
    logoText: "长桥",
    logoGradient: "linear-gradient(135deg, #2563eb, #06b6d4)",
    licenseBadge: "阿里系团队 · SFC 1/4/9号牌",
    badgeStyle: "badge-cyan",
    categories: ["zero_comm", "top_tech"],
    recommendScore: "9.9 / 10",
    hkCommShort: "终生 HK$0 免佣",
    hkPlatformShort: "HK$15 / 笔",
    usCommShort: "终生 US$0 免佣",
    usPlatformShort: "US$0.005/股 (最低$1)",
    minDepositShort: "HK$10,000 锁定双免佣",
    summary: "近年口碑与返利热度双料冠军！唯一常年大方给出「港股+美股双市场真·终生免佣」的顶流科技券商，PortAI财报助手极惊艳。",
    calcModel: {
      hkCommRate: 0,
      hkCommMin: 0,
      hkPlatformFixed: 15,
      usCommPerShare: 0,
      usCommMin: 0,
      usPlatformPerShare: 0.005,
      usPlatformMin: 1,
      note: "港股+美股双市场终生0佣金（富途/老虎美股仍收$0.99佣金，长桥美股0佣省一半！）"
    },
    kpis: [
      { label: "港股佣金", value: "终生 HK$0 (入金1万即享)" },
      { label: "美股佣金", value: "终生 US$0 (每单立省$0.99+)" },
      { label: "香港证监会牌照", value: "中央编号 BPX066" },
      { label: "AI 投研引擎", value: "PortAI 一键秒读美股财报" }
    ],
    advantages: [
      {
        title: "真·美股终生免佣！每买卖一次美股比同行省一半费用",
        desc: "富途、老虎、华盛通常只免港股佣金，美股仍收最低 $0.99 佣金+$1 平台费（共 $1.99/笔）；长桥入金达标后美股也终生免佣，每笔仅收 $1 平台费！"
      },
      {
        title: "阿里资深技术团队打造，界面极简清爽无广告干扰",
        desc: "新一代云原生交易架构，订单撮合延迟极低，产业链图谱、高管增减持与机构持仓可视化极其清晰。"
      },
      {
        title: "PortAI 金融大模型免费内置",
        desc: "英伟达、特斯拉发英文财报或电话会后，PortAI 几秒钟生成中文核心要点与多空解读。"
      }
    ],
    openConditions: [
      { key: "年龄与身份", val: "18周岁或以上" },
      { key: "内地客户合规条件", val: "内地身份证 + 存量投资者证明（2024年2月前其他境外券商结单）或海外工作/居住证明" },
      { key: "香港/海外身份", val: "凭香港身份证或海外长期居留证件可直接秒批开户" },
      { key: "免佣激活要求", val: "首笔净入金 ≥ HK$10,000（或 US$1,500）即可永久激活港美双免佣" }
    ],
    feeDetails: [
      { key: "港股佣金 & 平台费", val: "终生 HK$0 佣金 + 平台费固定式 HK$15/笔（高频用户可切换阶梯式平台费）" },
      { key: "美股佣金 & 平台费", val: "终生 US$0 佣金 + 平台费 US$0.005/股（最低 US$1/笔）" },
      { key: "余额通（闲钱理财）", val: "开通后账户闲置港币/美元自动享受货币基金收益，且无需赎回即可直接下单买股票与打新" },
      { key: "出入金支持", val: "支持几乎所有主流香港银行 eDDA 免费秒到账及 FPS 转数快" }
    ],
    eddaBanks: ["hsbc", "bochk", "hangseng", "sc", "citi", "ccba", "icbca", "cmbwl", "cncbi", "zabank"]
  },
  {
    id: "futu",
    name: "富途证券 (富途牛牛)",
    shortName: "富途牛牛",
    logoText: "富途",
    logoGradient: "linear-gradient(135deg, #f97316, #ea580c)",
    licenseBadge: "纳斯达克上市(FUTU) · 腾讯投资",
    badgeStyle: "badge-amber",
    categories: ["top_tech", "crypto_global"],
    recommendScore: "9.9 / 10",
    hkCommShort: "一世免佣 HK$0",
    hkPlatformShort: "HK$15 / 笔",
    usCommShort: "$0.0049/股 (最低$0.99)",
    usPlatformShort: "$0.005/股 (最低$1.00)",
    minDepositShort: "HK$10,000 领高额迎新",
    summary: "香港零售券商绝对霸主（全港每2个成年人就有1个用富途）！App体验行业教科书，独立富途暗盘溢价与流动性全港第一。",
    calcModel: {
      hkCommRate: 0,
      hkCommMin: 0,
      hkPlatformFixed: 15,
      usCommPerShare: 0.0049,
      usCommMin: 0.99,
      usPlatformPerShare: 0.005,
      usPlatformMin: 1,
      note: "港股一世免佣；美股最低每笔 $0.99佣金 + $1.00平台费 = $1.99"
    },
    kpis: [
      { label: "香港市占率", value: "全港第一 · 纳斯达克上市" },
      { label: "港股费率", value: "一世免佣 + HK$15/笔" },
      { label: "打新暗盘", value: "独立富途暗盘 · 溢价表现极强" },
      { label: "香港证监会牌照", value: "1/2/3/4/5/7/9号全牌照(AZT137)" }
    ],
    advantages: [
      {
        title: "港股打新必备：富途独立暗盘成交量与溢价冠绝全港",
        desc: "热门新股上市前夕，富途自建暗盘的活跃买家远多于传统辉立/耀才暗盘，中签后往往能在富途暗盘卖出更高溢价！"
      },
      {
        title: "看盘交互体验与「牛牛圈」社区生态无可替代",
        desc: "免费赠送港美股深度行情、期权链异动分析、筹码分布图，支持港美日新澳加多市场及香港合规比特币/以太坊现货交易。"
      },
      {
        title: "银行连接能力全港最强（含大象银行秒级银证）",
        desc: "支持超过 20 家香港银行 eDDA 极速授权入金，与大象银行（原天星）更是实现7×24秒级免费互转。"
      }
    ],
    openConditions: [
      { key: "内地居民开户", val: "18岁+，内地身份证 + 2024年2月及以前的境外券商/银行投资账户存量证明" },
      { key: "香港/海外身份开户", val: "持香港身份证或海外身份/签证可在线直接申请" },
      { key: "迎新礼激活注意", val: "务必在首次入金前于 App「兑换中心」输入兑换码/邀请码，再净入金 ≥ HK$10,000 留存60天" }
    ],
    feeDetails: [
      { key: "港股佣金 & 平台费", val: "一世免佣 HK$0 + 固定式平台费 HK$15/笔（高频可切阶梯式最低 HK$1/笔）" },
      { key: "美股佣金 & 平台费", val: "佣金 US$0.0049/股（最低 US$0.99/笔）+ 平台费 US$0.005/股（最低 US$1/笔）" },
      { key: "美股期权", val: "佣金 US$0.65/张（最低 US$1.99）+ 平台费 US$0.30/张" },
      { key: "富途现金宝", val: "闲置资金自动申赎高息港币/美元货币基金，直接折算股票购买力" }
    ],
    eddaBanks: ["hsbc", "bochk", "elebank", "zabank", "hangseng", "sc", "citi", "ccba", "icbca", "cmbwl", "cncbi"]
  },
  {
    id: "tiger",
    name: "老虎证券 (Tiger Brokers)",
    shortName: "老虎证券",
    logoText: "老虎",
    logoGradient: "linear-gradient(135deg, #eab308, #ca8a04)",
    licenseBadge: "⚠️ 内地居民必须线下开户 · 纳斯达克(TIGR)",
    badgeStyle: "badge-rose",
    openModeBadge: "🏦 硬性规定：中国内地居民必须赴港线下办理开户",
    categories: ["top_tech", "crypto_global"],
    recommendScore: "9.5 / 10",
    hkCommShort: "活动期 HK$0 免佣",
    hkPlatformShort: "HK$15 / 笔",
    usCommShort: "$0.0049/股 (最低$0.99)",
    usPlatformShort: "$0.005/股 (最低$1.00)",
    minDepositShort: "赴港线下开户 + 港卡入金",
    summary: "美股与期权老牌互联网龙头（NASDAQ: TIGR），支持1美元买美股碎股。⚠️特别注意：内地居民目前已不支持境内纯线上直开，必须本人亲赴香港线下现场见证/门店渠道办理开户！",
    calcModel: {
      hkCommRate: 0,
      hkCommMin: 0,
      hkPlatformFixed: 15,
      usCommPerShare: 0.0049,
      usCommMin: 0.99,
      usPlatformPerShare: 0.005,
      usPlatformMin: 1,
      note: "港股新客免佣；美股支持碎股（碎股单笔费率更低）"
    },
    kpis: [
      { label: "上市背书", value: "纳斯达克上市 (NASDAQ: TIGR)" },
      { label: "香港证监会牌照", value: "1/2/4/5/9号牌 (BMU940)" },
      { label: "美股特色", value: "1美元买碎股 · 24h美股夜盘" },
      { label: "闲钱增值", value: "老虎钱袋子自动赚美元高息" }
    ],
    advantages: [
      {
        title: "美股碎股 & 美股期权玩家的快乐老家",
        desc: "无需攒够几百美元买1整股英伟达或微软，低至 1 美元即可按金额买入美股碎股并设置周定投，期权组合保证金算法极具优势。"
      },
      {
        title: "迎新活动常态化丰厚，与富途长桥互为黄金双户",
        desc: "港股打新多账户申购中签率翻倍，老虎证券打新融资倍数足，且新客入金送代金券/股票礼包极实在。"
      },
      {
        title: "全球牌照布局完善（香港/新加坡/美国/澳洲/新西兰）",
        desc: "上市公司财报公开透明，客户证券与公司资产严格隔离托管。"
      }
    ],
    openConditions: [
      { key: "⚠️内地居民开户硬规", val: "已关闭境内纯线上远程直开！中国内地居民必须【本人亲赴香港线下现场见证/门店办理】（携带内地身份证、港澳通行证、过关入境凭证及同名香港银行卡）" },
      { key: "年龄要求", val: "现金账户 18岁+（保证金孖展账户部分要求 21岁+）" },
      { key: "首次入金验证", val: "同名港卡单笔入金 ≥ HK$10,000 完成账户激活并触发新客奖励" }
    ],
    feeDetails: [
      { key: "港股佣金 & 平台费", val: "新客推广期 HK$0 免佣（标准 0.029%）+ 平台费固定 HK$15/笔（或阶梯式）" },
      { key: "美股佣金 & 平台费", val: "佣金 US$0.0049/股（最低 US$0.99）+ 平台费 US$0.005/股（最低 US$1，上限交易额0.5%）" },
      { key: "美股碎股优惠", val: "不满1股的碎股订单享有极低封顶手续费保护" }
    ],
    eddaBanks: ["hsbc", "bochk", "hangseng", "sc", "ccba", "icbca", "cmbwl", "cncbi", "zabank"]
  },
  {
    id: "valuable",
    name: "华盛证券 (华盛通)",
    shortName: "华盛通",
    logoText: "华盛",
    logoGradient: "linear-gradient(135deg, #ef4444, #dc2626)",
    licenseBadge: "新浪微博旗下 · SFC 1/2/4/5/9号牌",
    badgeStyle: "badge-rose",
    categories: ["top_tech"],
    recommendScore: "9.5 / 10",
    hkCommShort: "新客免佣期 HK$0",
    hkPlatformShort: "HK$15 / 笔",
    usCommShort: "$0.0049/股 (最低$0.99)",
    usPlatformShort: "$0.005/股 (最低$1.00)",
    minDepositShort: "HK$10,000 领重磅礼包",
    summary: "新浪集团与微博（WB）旗下香港持牌互联网券商，财经快讯快人一步，港股打新额度充裕，开户迎新补贴常年处于行业高位。",
    calcModel: {
      hkCommRate: 0,
      hkCommMin: 0,
      hkPlatformFixed: 15,
      usCommPerShare: 0.0049,
      usCommMin: 0.99,
      usPlatformPerShare: 0.005,
      usPlatformMin: 1,
      note: "新客免佣期内港股0佣+HK$15平台费；美股标准互联网低佣"
    },
    kpis: [
      { label: "股东背景", value: "新浪集团 & 微博旗下券商" },
      { label: "香港证监会牌照", value: "中央编号 AUL711" },
      { label: "开户羊毛", value: "常年高额股票卡+免佣卡补贴" },
      { label: "港股打新", value: "最高20倍杠杆 · 支持暗盘" }
    ],
    advantages: [
      {
        title: "新客开户福利+渠道返利综合回报极高",
        desc: "华盛通获客补贴预算充足，首笔入金1万港币留存达标后拿到的官方股票卡+本站额外返利性价比极突出。"
      },
      {
        title: "新浪财经 7×24 全球资讯底层直连",
        desc: "重大港美股突发异动、港股窝轮牛熊证街货分布与打新孖展倍数实时追踪非常敏锐。"
      },
      {
        title: "货币基金「华盛通宝」随买随用",
        desc: "闲置资金享高息收益同时自动充当股票与打新购买力，资金利用率 100%。"
      }
    ],
    openConditions: [
      { key: "年龄与身份", val: "18周岁或以上，支持香港/海外身份及持有存量投资者证明的内地身份证客户" },
      { key: "合规存量证明", val: "2024年2月29日或之前开立的其他非中国内地券商/银行投资账户月结单或开户确认函" }
    ],
    feeDetails: [
      { key: "港股佣金 & 平台费", val: "新客免佣期内 HK$0（标准 0.03%，最低 HK$3）+ 平台费 HK$15 / 笔" },
      { key: "美股佣金 & 平台费", val: "佣金 US$0.0049/股（最低 US$0.99）+ 平台费 US$0.005/股（最低 US$1）" },
      { key: "出入金", val: "支持主流港卡 eDDA 5分钟免费秒入金及 FPS 转数快" }
    ],
    eddaBanks: ["hsbc", "bochk", "hangseng", "sc", "ccba", "icbca", "cmbwl", "cncbi", "zabank"]
  },
  {
    id: "ibkr",
    name: "盈透证券 (Interactive Brokers)",
    shortName: "盈透 IBKR",
    logoText: "IBKR",
    logoGradient: "linear-gradient(135deg, #991b1b, #1e293b)",
    licenseBadge: "全球券商之王 · 纳斯达克(IBKR)",
    badgeStyle: "badge-rose",
    categories: ["low_platform", "crypto_global"],
    recommendScore: "9.8 / 10",
    hkCommShort: "0.08% (最低HK$18)",
    hkPlatformShort: "HK$0 (无平台费!)",
    usCommShort: "$0.0035/股 (最低$0.35)",
    usPlatformShort: "US$0 (无平台费!)",
    minDepositShort: "HK$0 无最低入金门槛",
    summary: "全球专业交易员与大资金终极圣殿！完全不收“平台费”，美股低至0.35美元/笔，外汇兑换点差全球最低，一户买遍全球150+交易所。",
    calcModel: {
      hkCommRate: 0.0008,
      hkCommMin: 18,
      hkPlatformFixed: 0,
      usCommPerShare: 0.0035,
      usCommMin: 0.35,
      usPlatformPerShare: 0,
      usPlatformMin: 0,
      note: "0平台费！美股阶梯式最低仅$0.35/笔；港股合并最低HK$18/笔"
    },
    kpis: [
      { label: "美股单笔最低成本", value: "仅 US$0.35 (0平台费!)" },
      { label: "全球市场覆盖", value: "34个国家 · 150+交易所" },
      { label: "外汇兑换成本", value: "银行间真实中间价 (无点差暴利)" },
      { label: "融资借贷利率", value: "全行业最低梯队孖展利率" }
    ],
    advantages: [
      {
        title: "彻底没有「平台费」套路！美股交易成本低至 $0.35/笔",
        desc: "选阶梯式（Tiered）定价后，买卖100股美股综合费用仅约 $0.35~$0.38，仅为互联网券商（$1.99/笔）的五分之一！"
      },
      {
        title: "全球最低换汇点差 + 闲置大额美元直接躺赚高息",
        desc: "港币换美元、美元换日元直接对接全球银行间外汇市场真实汇率（无隐形点差，仅收约2美元固定手续费）；账户闲置现金无需买货基直接按基准利率付息。"
      },
      {
        title: "千亿美元市值巨头，全球多国最高级别监管保障",
        desc: "纳斯达克上市（IBKR），净资本超百亿美元，适合长期存放数十万至数百万美元核心资产。"
      }
    ],
    openConditions: [
      { key: "年龄要求", val: "现金账户 18岁+；保证金（融资）账户 21岁+" },
      { key: "开户友好度", val: "线上全中文网页/App自主申请（准备身份证/护照 + 地址证明），审核流程透明规范" },
      { key: "账户维护费", val: "已彻底取消月度最低活动费，HK$0 账户管理费，HK$0 最低入金限制" }
    ],
    feeDetails: [
      { key: "美股阶梯式（推荐）", val: "US$0.0035 / 股，单笔最低仅 US$0.35，无平台费（另加极微量交易所规费约几美分）" },
      { key: "美股固定式", val: "US$0.005 / 股，单笔最低 US$1.00，无平台费" },
      { key: "港股综合费率", val: "交易额 0.08%，每笔最低 HK$18，无额外平台费" },
      { key: "每月出金费用", val: "每个自然月首笔电汇/本地转账出金完全免费！" }
    ],
    eddaBanks: ["hsbc", "bochk", "hangseng", "sc", "citi", "zabank"]
  },
  {
    id: "huatai",
    name: "华泰国际 (涨乐全球通)",
    shortName: "涨乐全球通",
    logoText: "涨乐",
    logoGradient: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    licenseBadge: "华泰证券全资 · 头部中资券商",
    badgeStyle: "badge-indigo",
    categories: ["low_platform", "chinese_bg", "zero_comm"],
    recommendScore: "9.5 / 10",
    hkCommShort: "会员 HK$0",
    hkPlatformShort: "会员 HK$0 (包月全免!)",
    usCommShort: "会员 US$0",
    usPlatformShort: "会员 US$0 (包月全免!)",
    minDepositShort: "HK$10,000 享新客礼",
    summary: "国内A股头部券商华泰证券全资香港平台！独创「V+会员包月制」，几杯奶茶钱直接免掉港美股佣金+平台费，高频短线党狂喜！",
    calcModel: {
      hkCommRate: 0,
      hkCommMin: 0,
      hkPlatformFixed: 0,
      usCommPerShare: 0,
      usCommMin: 0,
      usPlatformPerShare: 0,
      usPlatformMin: 0,
      note: "开通V+会员月卡（如HK$8~88/月档）后：单笔0佣金+0平台费（仅交印花税等官方规费）"
    },
    kpis: [
      { label: "独创收费模式", value: "V+会员包月 0佣金+0平台费" },
      { label: "母公司背景", value: "华泰证券 (A+H+G三地上市)" },
      { label: "香港证监会牌照", value: "1/2/4/6/9号牌 (AOK809)" },
      { label: "港股打新", value: "会员享现金打新 0 手续费" }
    ],
    advantages: [
      {
        title: "高频交易降维打击：V+会员连「平台费」都一起免掉",
        desc: "在别的免佣券商每月交易20笔港股仍要交 20×15 = HK$300 平台费；在涨乐全球通买张月卡，额度内佣金和平台费全部为 0，每月交易2笔以上即回本！"
      },
      {
        title: "A+H+伦敦三地上市顶级中资券商，资金安全感拉满",
        desc: "国有参股头部券商香港子公司，合规风控严密，大资金停泊放心。"
      },
      {
        title: "闲钱自动理财「乐盈宝」灵活衔接交易",
        desc: "账户资金自动增利且无缝用于港美股下单。"
      }
    ],
    openConditions: [
      { key: "开户条件", val: "18岁+，支持香港/海外身份，或持有合规境外存量证明的内地投资者，或赴港见证开户" },
      { key: "同名港卡", val: "绑定本人香港银行卡支持 eDDA 快捷入金" }
    ],
    feeDetails: [
      { key: "V+会员费率", val: "订阅月度/年度会员套餐后，套餐笔数或全月享港美股 0 佣金 + 0 平台费 + 现金打新免费" },
      { key: "非会员基础费率", val: "港股低佣 + 标准平台费（日常交易强烈建议直接开 V+ 月卡）" }
    ],
    eddaBanks: ["hsbc", "bochk", "hangseng", "sc", "ccba", "icbca", "cmbwl", "cncbi"]
  },
  {
    id: "elephantsec",
    name: "大象证券 (大象财富 / 光证数金)",
    shortName: "大象证券",
    logoText: "大象",
    logoGradient: "linear-gradient(135deg, #7c3aed, #4f46e5)",
    licenseBadge: "光大证券数码金融旗下 · 中资稳健",
    badgeStyle: "badge-indigo",
    categories: ["chinese_bg", "zero_comm"],
    recommendScore: "9.2 / 10",
    hkCommShort: "线上新客 HK$0 优惠",
    hkPlatformShort: "按线上固定/活动减免",
    usCommShort: "线上优惠低佣",
    usPlatformShort: "标准透明平台费",
    minDepositShort: "HK$10,000 激活账户",
    summary: "依托央企光大系香港证券数码金融实力打造的一站式财富与港美股平台（另注：小米富途系大象银行EleBank亦内置港股0佣交易生态）。",
    calcModel: {
      hkCommRate: 0,
      hkCommMin: 0,
      hkPlatformFixed: 15,
      usCommPerShare: 0.0049,
      usCommMin: 0.99,
      usPlatformPerShare: 0.005,
      usPlatformMin: 1,
      note: "线上新客享港股免佣期及透明平台费标准"
    },
    kpis: [
      { label: "集团依托", value: "光大系香港持牌金融生态" },
      { label: "核心定位", value: "港美股 + 全球公募基金财富配置" },
      { label: "新客费率", value: "线上开户享免佣优惠计划" },
      { label: "生态辨析", value: "区别并互补于大象银行EleBank" }
    ],
    advantages: [
      {
        title: "老牌央企金融底蕴 + 互联网化线上低门槛体验",
        desc: "告别传统中资行千分之二的高昂经纪佣金，线上直开客户可享互联网级免佣与低平台费方案。"
      },
      {
        title: "多元财富货架：精选全球顶级美元债基与货币基金",
        desc: "不仅能买港美股，还筛选了贝莱德、摩根、高盛等国际投行优质美元收益基金，0申购费活动丰富。"
      },
      {
        title: "贴心双“大象”指引：与「大象银行 EleBank」区分清晰",
        desc: "若你寻找的是原天星银行升级后的富途系港股免佣银行一体户，可直接前往本站【香港银行 - 大象银行】板块搭配开通！"
      }
    ],
    openConditions: [
      { key: "基础要求", val: "18周岁或以上，持有效身份证件、近3个月地址证明及本人香港银行账户" },
      { key: "开户流程", val: "全程支持手机端上传证件与香港同名银行转账认证（首次验证入金通常 ≥ HK$10,000）" }
    ],
    feeDetails: [
      { key: "港股线上费率", val: "新客推广免佣期 HK$0 佣金 + 固定平台使用费约 HK$15/笔" },
      { key: "美股与基金", val: "美股互联网级低佣；精选货币及债券基金常享 0 认购费" }
    ],
    eddaBanks: ["hsbc", "bochk", "hangseng", "sc", "ccba", "icbca", "cmbwl"]
  },
  {
    id: "pingansec",
    name: "中国平安证券 (香港)",
    shortName: "平安证券(香港)",
    logoText: "平安",
    logoGradient: "linear-gradient(135deg, #ea580c, #dc2626)",
    licenseBadge: "中国平安集团旗下 · 老牌持牌",
    badgeStyle: "badge-amber",
    categories: ["chinese_bg"],
    recommendScore: "9.1 / 10",
    hkCommShort: "网上优惠佣金约 0.05%~0.1%",
    hkPlatformShort: "无拆分平台费 (合并计佣)",
    usCommShort: "综合经纪标准费率",
    usPlatformShort: "按笔透明计收",
    minDepositShort: "HK$10,000 同名港卡见证",
    summary: "世界500强中国平安集团旗下香港全牌照综合券商，老牌稳健、资产隔离安全感极高，适合看重巨头信用背书的中长线大资金投资者。",
    calcModel: {
      hkCommRate: 0.0008,
      hkCommMin: 50,
      hkPlatformFixed: 0,
      usCommPerShare: 0.008,
      usCommMin: 5,
      usPlatformPerShare: 0,
      usPlatformMin: 0,
      note: "传统中资大行综合佣金模式（大资金可联系客户经理申请专属下调佣金率）"
    },
    kpis: [
      { label: "集团背书", value: "中国平安保险(集团)旗下" },
      { label: "监管资质", value: "香港证监会 SFC 1/4/6/9号牌" },
      { label: "适合客群", value: "大资金长线配置 · 看重巨头信用" },
      { label: "生态联动", value: "可搭配香港 PAObank 平安数字银行" }
    ],
    advantages: [
      {
        title: "世界500强平安集团金字招牌，大额资金配置极安心",
        desc: "相比新兴小型互联网平台，平安证券（香港）依托平安集团庞大资产实力与严格风控，深受稳健型高净值投资者信赖。"
      },
      {
        title: "资金量大可灵活议价专属低佣金",
        desc: "中长线持股不动、换手率低的大额投资者放在平安香港托管，无闲置费，且资产达标可找专属经纪人调低佣金。"
      },
      {
        title: "全链条港股 IPO 承销与债券研究支持",
        desc: "具备投行保荐与资管实力，提供深度港股与中资美元债研究报告。"
      }
    ],
    openConditions: [
      { key: "身份条件", val: "18岁+（非美国税务居民），有效身份证明文件（香港身份证或内地身份证+护照/通行证）" },
      { key: "必备地址证明", val: "3个月内发出的有效地址证明（水电燃气账单、银行或信用卡月结单）" },
      { key: "银行验证", val: "本人同名香港银行账户首笔转账见证（通常 ≥ HK$10,000）" }
    ],
    feeDetails: [
      { key: "港股网上交易", val: "标准综合佣金（网上优惠通常 0.05%~0.15% 不等，设单笔最低收费，无互联网拆分平台费；大户可申请特惠佣金）" },
      { key: "代收规费", val: "严格按港交所及香港证监会标准代收印花税（0.1%）、交易征费及结算费" }
    ],
    eddaBanks: ["hsbc", "bochk", "paobank", "hangseng", "sc", "ccba", "icbca", "cmbwl"]
  },
  {
    id: "victory",
    name: "胜利证券 (Victory Securities)",
    shortName: "胜利证券",
    logoText: "胜利",
    logoGradient: "linear-gradient(135deg, #0ea5e9, #10b981)",
    licenseBadge: "香港上市(8540.HK) · 合规买币第一股",
    badgeStyle: "badge-emerald",
    categories: ["crypto_global"],
    recommendScore: "9.4 / 10",
    hkCommShort: "约 0.05%~0.1% (活动优惠)",
    hkPlatformShort: "按账户方案计收",
    usCommShort: "低佣直连美股市场",
    usPlatformShort: "透明结算",
    minDepositShort: "HK$10,000 港卡同名激活",
    summary: "扎根香港超50年的本土上市券商（8540.HK），全港首家获证监会批准同时支持零售投资者「港美股 + 合规加密货币币进币出」的持牌券商！",
    calcModel: {
      hkCommRate: 0.0008,
      hkCommMin: 30,
      hkPlatformFixed: 0,
      usCommPerShare: 0.008,
      usCommMin: 2.99,
      usPlatformPerShare: 0,
      usPlatformMin: 0,
      note: "主打合规Web3加密资产+港美股一体账户（股票费率偏传统稳健型）"
    },
    kpis: [
      { label: "独家王牌", value: "香港证监会批复零售买BTC/ETH" },
      { label: "充提币特权", value: "支持合规「币进币出」与港币出金" },
      { label: "历史底蕴", value: "50余年历史 · 港交所上市(8540.HK)" },
      { label: "防冻卡神技", value: "合规券商法币出金至同名港卡不冻卡" }
    ],
    advantages: [
      {
        title: "Web3 投资者合规出入金圣地：彻底告别黑钱冻卡风险",
        desc: "香港证监会正式批准胜利证券向零售客户提供虚拟资产交易及「币进币出」（VictoryX App），卖出 BTC/ETH 所得港币/美元直接合规提现至你的汇丰/众安/中银港卡，100% 合法阳光！"
      },
      {
        title: "一个账户同时打通港股、美股、虚拟资产现货与虚拟资产ETF",
        desc: "既能直接买比特币/以太坊现货，也能认购华夏/博时香港现货加密 ETF，传统金融与加密世界无缝融合。"
      },
      {
        title: "半世纪香港本土上市老牌券商，合规审计极严",
        desc: "底层对接香港持牌虚拟资产交易所（HashKey / OSL）托管，冷钱包高额保险覆盖。"
      }
    ],
    openConditions: [
      { key: "身份与网络合规", val: "18岁+，支持香港/海外居民，或非内地IP/赴港合规见证客户（虚拟资产权限需按证监会要求完成虚拟资产知识小测验）" },
      { key: "同名港卡绑定", val: "绑定本人香港银行账户（众安银行 ZA Bank、汇丰、中银香港等搭配极佳）" }
    ],
    feeDetails: [
      { key: "虚拟资产交易费", val: "透明佣金与平台撮合费（远优于线下OTC换汇损耗且100%防冻卡）" },
      { key: "港美股交易", val: "综合持牌券商费率，新客活动常享免佣或费率折扣" }
    ],
    eddaBanks: ["zabank", "hsbc", "bochk", "hangseng", "sc"]
  }
];

export function getBrokerById(id) {
  return BROKERS_DATA.find((b) => b.id === id) || null;
}
