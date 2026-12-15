/**
 * 17 家港澳银行最热门银行卡（扣账卡 / 提款卡 / 信用卡 / 数字虚拟卡）全量数据库 (v8.7)
 * 数据整理自各行官网及 2025-2026 公开费率表，具体以银行官网最新公示为准。
 */
const NOTE = "以官网最新公示为准";

export const BANK_CARDS_MAP = {
  bochk: [
    {
      id: "bochk-mc-debit",
      name: "中银万事达卡扣账卡 (BOC Mastercard Debit)",
      type: "扣账卡",
      network: "Mastercard",
      tier: "万事达世界级",
      faceImage: "./public/cards/bochk-mc-debit.jpg",
      gradient: "linear-gradient(135deg,#9f1239,#1e293b)",
      tagline: "永久免年费、12种外币直接扣账、全球消费0外币费",
      annualFee: "HK$0 永久免年费",
      mainlandEligible: "可以！已开立中银香港综合户口的内地居民可在手机银行免费线上申请。",
      applyReq: [
        "年满 18 周岁，已持有中银香港港元储蓄/综合理财账户",
        "无需额外收入证明或资产证明，在中银香港 App 内直接免费勾选申领",
        "支持免费寄送实体卡至香港或内地通讯地址（挂号邮寄约 1-2 周）",
        "支持绑定 Apple Pay / Google Pay / 微信 / 支付宝消费"
      ],
      pros: [
        "永久免年费、无最低结余费",
        "支持 12 种主流外币直接扣账，账户有对应外币时 0 货币兑换费",
        "全球消费享基础现金回赠（活动期常达 0.5%~1%），网购海淘无压力",
        "全球中银及 Mastercard ATM 取现便利，支持绑定 Apple Pay"
      ],
      cons: [
        "属于扣账卡而非信用卡，消费直接扣除账户活期余额，无免息透支期",
        "若账户内无对应外币，自动以港元换汇扣账需按银行实时牌价"
      ],
      fees: [
        { key: "年费", val: "HK$0 永久豁免" },
        { key: "外币交易手续费", val: "账户持有对应 12 种外币直接扣账 HK$0 手续费" },
        { key: "ATM 取款（香港/中银网络）", val: "中银香港及银通 JETCO 柜员机免费" },
        { key: "海外 ATM 取款", val: "境外中银及指定网络优惠，其他银行按笔收约 HK$25~50（" + NOTE + "）" },
        { key: "实体卡寄送", val: "免费平邮/挂号邮寄" }
      ],
      rewards: [
        { key: "本地及海外消费", val: "享高达 0.5% 现金回赠（推广期常有加码活动）" },
        { key: "外币直扣", val: "支持港元、人民币、美元、日元、英镑、欧元等 12 种货币" },
        { key: "电子钱包", val: "支持 Apple Pay、Google Pay、支付宝、微信绑定" }
      ],
      tips: "开好中银香港账户后第一时间在 App 里免费加办这张卡，海淘、海外旅游和绑定 Apple Pay 极其顺手。",
      officialUrl: "https://www.bochk.com/sc/more/debitcard.html"
    },
    {
      id: "bochk-unionpay-atm",
      name: "中银香港银联双币提款卡 (红卡)",
      type: "借记卡",
      network: "银联 UnionPay",
      tier: "标准提款卡",
      faceImage: "./public/cards/bochk-unionpay-atm.jpg",
      gradient: "linear-gradient(135deg,#b91c1c,#7f1d1d)",
      tagline: "开户标配实体卡，内地/香港银联 ATM 直接取现",
      annualFee: "HK$0 永久免年费",
      mainlandEligible: "可以！开立中银香港账户后默认配发或分行现场即时领卡。",
      applyReq: [
        "已开立中银香港综合理财账户（线上或线下开户均可）",
        "线下分行开户通常可当场领取实体提款卡",
        "线上在港开户后由银行免费邮寄至登记地址"
      ],
      pros: [
        "永久免年费，开户即送无任何门槛",
        "关联港元与人民币双币账户，内地银联 ATM 可直接提取人民币",
        "支持香港银通 JETCO 网络免费提款与柜台业务办理"
      ],
      cons: [
        "不支持 Visa / Mastercard 境外海淘网站支付",
        "跨行境外 ATM 取现每次需收约 HK$15~25 手续费（以中银最新收费表为准）"
      ],
      fees: [
        { key: "年费", val: "HK$0 永久免费" },
        { key: "香港 JETCO 取款", val: "HK$0 免费" },
        { key: "内地银联 ATM 取现", val: "约 HK$15 / 笔（具体按卡等级及" + NOTE + "）" },
        { key: "内地银联 POS 消费", val: "0 货币转换费（直接扣人民币或按银联汇率扣港币）" }
      ],
      rewards: [
        { key: "核心用途", val: "实体提款、柜台身份核验与内地银联消费" },
        { key: "搭配建议", val: "建议与「中银万事达扣账卡」一并持有，覆盖银联+万事达全场景" }
      ],
      tips: "内地 ATM 取现前，记得先在中银香港 App 内开通「海外自动柜员机提款限额」。",
      officialUrl: "https://www.bochk.com/sc/home.html"
    },
    {
      id: "bochk-unionpay-wealth",
      name: "中银香港银联双币提款卡 (中银理财版)",
      type: "借记卡",
      network: "银联 UnionPay",
      tier: "中银理财",
      faceImage: "./public/cards/bochk-unionpay-wealth.jpg",
      gradient: "linear-gradient(135deg,#7f1d1d,#b45309)",
      tagline: "中银理财客户专属黑金提款卡，享理财专线与跨行费用优惠",
      annualFee: "HK$0 免卡年费（中银理财账户日均总值 ≥HK$100 万免账户月费）",
      mainlandEligible: "可以！内地居民开立或升级至中银香港「中银理财」层级后获发。",
      applyReq: [
        "年满 18 周岁，已开立或升级为中银香港「中银理财」综合理财客户",
        "中银理财标准门槛为维持全面理财总值 ≥ HK$1,000,000"
      ],
      pros: [
        "专属黑金卡面辨识度高，分行享中银理财独立贵宾专柜免排队",
        "银联双币直连港元/人民币账户，跨境调拨与多项银行服务费享豁免优惠"
      ],
      cons: [
        "中银理财全面理财总值不足 HK$100 万时可能收取账户月费（可降级为普通「自在理财」免月费）"
      ],
      fees: [
        { key: "卡年费", val: "HK$0" },
        { key: "账户管理费", val: "总值 ≥HK$100 万全免（不足按中银理财标准收取，可免费降级）" },
        { key: "香港 JETCO 取现", val: "HK$0 免费" }
      ],
      rewards: [
        { key: "贵宾礼遇", val: "中银理财专属客户经理、贵宾柜台与更优外汇/定存利率" }
      ],
      tips: "资金量达 100 万港币以上可享中银理财免排队服务；若后续资金转出，记得提前在 App 降级为普通户免月费。",
      officialUrl: "https://www.bochk.com/sc/wealth.html"
    },
    {
      id: "bochk-gba-credit",
      name: "中银大湾区银联双币钻石信用卡",
      type: "信用卡",
      network: "银联 UnionPay",
      tier: "钻石级",
      faceImage: "./public/cards/bochk-gba-credit.jpg",
      gradient: "linear-gradient(135deg,#991b1b,#1e293b)",
      tagline: "免外币费 + 内地/大湾区消费高达 4% 现金回赠 + 云闪付立减",
      annualFee: "首年免年费，次年 HK$1,800（通常可致电豁免）",
      mainlandEligible: "香港居民年薪约 HK$15 万起；内地居民可配合中银香港定期存款资产证明尝试申请。",
      applyReq: [
        "年满 18 周岁，香港居民提供入息证明或中银香港资产证明",
        "支持绑定 BoC Pay、云闪付、Apple Pay 及微信/支付宝消费"
      ],
      pros: [
        "一卡双币（港元 + 人民币账户），内地及海外银联消费 0 外币交易手续费",
        "通过手机支付（Apple Pay/云闪付/BoC Pay）在大湾区及内地消费常享高达 4% 现金回赠"
      ],
      cons: [
        "4% 高回赠设季度或月度回赠上限（" + NOTE + "）",
        "部分欧美网站不支持银联通道"
      ],
      fees: [
        { key: "年费", val: "HK$1,800（首年免，次年可申请豁免）" },
        { key: "外币交易手续费", val: "HK$0 全免（银联双币卡核心优势）" }
      ],
      rewards: [
        { key: "手机支付 / 内地消费", val: "高达 4% 现金回赠（配合 BoC Pay / 云闪付活动）" },
        { key: "大湾区交通", val: "支持港珠澳大桥、高铁及多地地铁拍卡过闸" }
      ],
      tips: "经常往返深圳与香港的跨境党必备银联神卡，免外币费直接刷人民币极省心。",
      officialUrl: "https://www.bochk.com/sc/creditcard.html"
    },
    {
      id: "bochk-cheers-visa",
      name: "中银 Cheers Visa Infinite / Signature 信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "无限 / Signature",
      faceImage: "./public/cards/bochk-cheers-visa.jpg",
      gradient: "linear-gradient(135deg,#1f2937,#b45309)",
      tagline: "餐饮及旅游 4% 现金回赠或低至 HK$1.5/里，附机场贵宾室",
      annualFee: "Signature HK$2,000 / Infinite HK$3,800（首年免，中银理财户常可豁免）",
      mainlandEligible: "一般需香港居民身份及香港入息证明，或在中银香港存有较大额定期资产（如 ≥HK$10万~100万）走资产审批通道。",
      applyReq: [
        "年满 18 周岁",
        "Visa Signature：年薪要求约 HK$150,000 或以上",
        "Visa Infinite：年薪要求约 HK$600,000 或以上，或持有资产达 HK$1,000,000+",
        "内地访客通常需配合中银理财/私人财富资产押存渠道申请"
      ],
      pros: [
        "餐饮及海外旅游签账享高达 4% 回赠（约 HK$1.5 = 1 里，港卡神级比例）",
        "Visa Infinite 每年附赠多次免费机场贵宾室（LoungeKey）",
        "免积分兑换里数手续费，支持多航司兑换"
      ],
      cons: [
        "当月需累积签账满 HK$5,000 方可解锁 10X 高倍积分",
        "次年年费豁免一般倾向中银理财或高活跃持卡人"
      ],
      fees: [
        { key: "年费", val: "Signature HK$2,000 / Infinite HK$3,800（首年免年费）" },
        { key: "外币交易手续费", val: "1.95%" },
        { key: "免息还款期", val: "最长约 56 天" },
        { key: "逾期/财务费用", val: "年化实际利率约 35%+" }
      ],
      rewards: [
        { key: "餐饮及旅游消费", val: "高达 10X 积分（约 4% 现金回赠或 HK$1.5/里，需月签满 HK$5,000）" },
        { key: "机场贵宾室", val: "Infinite 每年享高达 6 次免费贵宾室（需满足签账条件）" },
        { key: "迎新优惠", val: "新客达标常送数万积分或里数（" + NOTE + "）" }
      ],
      tips: "每月消费满 HK$5,000 再用它刷餐厅与海外旅游最划算，否则仅按基础积分计算。",
      officialUrl: "https://www.bochk.com/sc/creditcard.html"
    }
  ],

  hsbc: [
    {
      id: "hsbc-mc-debit",
      name: "汇丰万事达卡扣账卡 (蓝狮子 Debit Card)",
      type: "扣账卡",
      network: "Mastercard",
      tier: "汇丰 One / 卓越",
      faceImage: "./public/cards/hsbc-mc-debit.jpg",
      gradient: "linear-gradient(135deg,#0f172a,#dc2626)",
      tagline: "港卡顶流神卡！12种外币0费直扣 + 全球ATM免费取现 + 0.4%返现",
      annualFee: "HK$0 永久免年费",
      mainlandEligible: "可以！成功开立 HSBC One 或卓越理财账户的内地居民，可直接在 HSBC HK App 免费申请。",
      applyReq: [
        "年满 18 周岁，已持有香港汇丰 HSBC One / 卓越理财综合账户",
        "0 收入证明、0 信用审查，App 内 1 分钟一键免费申领",
        "支持免费邮寄实体蓝狮子卡至中国内地地址（约 7-14 天达）",
        "可即时绑定 Apple Pay / 微信 / 支付宝消费"
      ],
      pros: [
        "永久免年费，12 种主要货币（美元/日元/欧元/英镑/人民币等）直接扣账 0 外币手续费",
        "全球贴有汇丰或 Mastercard 标志的 ATM 取现免收汇丰端手续费",
        "全场景消费自带 0.4% 无限额现金回赠，常叠加内地/海外消费加码返现",
        "支持扣账卡直接绑定 Apple Pay、ChatGPT/海外订阅及内地微信/支付宝"
      ],
      cons: [
        "属于扣账卡（借记卡），消费直接扣存款余额，不能累计香港信贷记录",
        "2026 年起 HSBC One 新户需留意账户日均结余要求（满 HK$10,000 免月费）"
      ],
      fees: [
        { key: "年费", val: "HK$0 永久免年费" },
        { key: "12 种支持外币直扣", val: "HK$0 外币手续费（需账户内已兑换对应外币）" },
        { key: "全球汇丰/万事达 ATM 取现", val: "汇丰端 HK$0 手续费（个别海外机具运营商可能另收当地机具费）" },
        { key: "挂失补卡", val: "一般免费（" + NOTE + "）" }
      ],
      rewards: [
        { key: "基础消费返现", val: "所有合资格消费无限额享 0.4% 现金回赠" },
        { key: "多币种直扣", val: "覆盖 HKD/CNY/USD/JPY/EUR/GBP/AUD/CAD/SGD/CHF/NZD/THB" },
        { key: "限时活动", val: "汇丰常推海外消费或内地绑定消费满额返现活动" }
      ],
      tips: "赴港开完 HSBC One 后务必在 App 内把「蓝狮子」办下来，旅游取现和海外订阅堪称内地居民第一神卡。",
      officialUrl: "https://www.hsbc.com.hk/zh-cn/debit-cards/products/mastercard-debit-card/"
    },
    {
      id: "hsbc-unionpay-redlion",
      name: "汇丰银联双币提款卡 (红狮子 ATM 卡)",
      type: "借记卡",
      network: "银联 UnionPay",
      tier: "汇丰 One 标配",
      faceImage: "./public/cards/hsbc-unionpay-redlion.jpg",
      gradient: "linear-gradient(135deg,#dc2626,#991b1b)",
      tagline: "HSBC One 开户默认发卡！实体提款与内地银联 ATM 备用神器",
      annualFee: "HK$0 永久免年费",
      mainlandEligible: "可以！内地居民开立 HSBC One 账户后默认寄送或在港分行自助机当场领卡。",
      applyReq: [
        "年满 18 周岁，已开立香港汇丰 HSBC One 综合理财账户",
        "开户成功自动配发，免申请费、免年费"
      ],
      pros: [
        "开户自带实体卡，香港汇丰/恒生 ATM 免费存取港币现钞",
        "关联港元与人民币账户，支持内地银联 POS 消费与 ATM 应急取现"
      ],
      cons: [
        "不支持 Visa/Mastercard 海外消费及 0.4% 现金回赠（日常消费建议免费加办「蓝狮子」万事达扣账卡）"
      ],
      fees: [
        { key: "年费", val: "HK$0 永久免费" },
        { key: "香港汇丰/恒生 ATM 取现", val: "HK$0 免费" },
        { key: "内地银联 ATM 取现", val: "约 HK$20~40 / 笔（" + NOTE + "）" }
      ],
      rewards: [
        { key: "核心用途", val: "港币存取现钞、内地银联消费及搭配蓝狮子双卡互补" }
      ],
      tips: "红狮子负责存港币现金和柜台认证，蓝狮子负责全球消费、海淘和免费取现，两张一起留着最完美。",
      officialUrl: "https://www.hsbc.com.hk/zh-cn/accounts/products/one/"
    },
    {
      id: "hsbc-red",
      name: "汇丰 Red 信用卡 (HSBC Red Card)",
      type: "信用卡",
      network: "Mastercard",
      tier: "白金级",
      faceImage: "./public/cards/hsbc-red.jpg",
      gradient: "linear-gradient(135deg,#dc2626,#7f1d1d)",
      tagline: "永久免年费网购神卡！网上消费 4% 回赠、指定商户高达 8%",
      annualFee: "HK$0 永久免年费（主卡及附属卡全免）",
      mainlandEligible: "内地居民开立汇丰账户并存入一定资产（俗称「搬砖」，常见 ≥HK$10万~20万港币存 1-3 个月）后可在 App 或分行尝试申请。",
      applyReq: [
        "年满 18 周岁",
        "香港居民年薪要求仅 HK$120,000 或以上（汇丰信用卡中门槛最低）",
        "内地无香港收入证明客户：需持有汇丰香港户口并存入一定资金/定期存款（搬砖审批）"
      ],
      pros: [
        "主卡及附属卡永久免年费，无需每年打电话申请豁免",
        "网上签账首 HK$10,000/月享高达 4%「奖赏钱 (RC)」回赠",
        "指定热门商户（如寿司郎、Sukiya、谭仔、迪卡侬等）首 HK$1,250/月享 8% 回赠",
        "门槛极低，是内地用户拿下第一张香港汇丰信用卡的最佳敲门砖"
      ],
      cons: [
        "一般线下实体店消费仅 0.4% 回赠",
        "外币签账收 1.95% 手续费，海外线下刷卡不划算"
      ],
      fees: [
        { key: "年费", val: "HK$0 永久免年费" },
        { key: "外币交易手续费", val: "1.95%（跨境港币 CBF 约 1%）" },
        { key: "免息还款期", val: "最长约 56 天" },
        { key: "现金透支手续费", val: "每次透支金额 5%（最低 HK$100）" }
      ],
      rewards: [
        { key: "网上签账", val: "每月首 HK$10,000 享 4% 奖赏钱，其后 0.4%" },
        { key: "指定商户", val: "每月首 HK$1,250 享 8% 奖赏钱" },
        { key: "一般线下签账", val: "0.4% 奖赏钱" }
      ],
      tips: "网购无脑刷 Red 卡即可拿满 4% 回赠；内地用户建议先在汇丰放 10 万+ 港币定存 1-2 个月再网申下卡率更高。",
      officialUrl: "https://www.hsbc.com.hk/zh-cn/credit-cards/products/red/"
    },
    {
      id: "hsbc-vs",
      name: "汇丰 Visa Signature 信用卡 (VS 卡)",
      type: "信用卡",
      network: "Visa",
      tier: "Visa Signature",
      faceImage: "./public/cards/hsbc-vs.jpg",
      gradient: "linear-gradient(135deg,#18181b,#52525b)",
      tagline: "搭配最红自主奖赏享 3.6% 全能回赠，本地餐饮/百货/海外神卡",
      annualFee: "首两年免年费，其后 HK$2,000/年（通常可致电/App 申请豁免）",
      mainlandEligible: "香港居民年薪 ≥HK$24万；内地居民一般需先持有汇丰香港账户并具备较高资产结余（如 ≥HK$30万~40万）搬砖申请。",
      applyReq: [
        "年满 18 周岁",
        "香港居民年薪要求 HK$240,000 或以上（或资产达 HK$400,000+）",
        "内地居民通常通过汇丰香港存款资产证明或卓越理财客户经理协助递交"
      ],
      pros: [
        "所有「最红自主奖赏」类别自动额外 +1.2%，叠加 5X 自选类别高达 3.6% 奖赏钱回赠",
        "奖赏钱既可直接 1:1 抵扣账单，也可兑换亚洲万里通等航司里数（约 HK$2.78/里）",
        "首两年免年费，次年致电客服或通过 App 豁免成功率高"
      ],
      cons: [
        "年薪/资产门槛高于 Red 卡",
        "最红自主奖赏 5X 类别年度签账上限为 HK$100,000"
      ],
      fees: [
        { key: "年费", val: "HK$2,000（首两年免年费，次年可申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" },
        { key: "免息还款期", val: "最长约 56 天" }
      ],
      rewards: [
        { key: "最红自主奖赏自选类别", val: "全部分配单一类别（如赏滋味餐饮/赏世界海外）享 3.6% 奖赏钱" },
        { key: "其他自主奖赏类别", val: "1.6% 奖赏钱" },
        { key: "一般签账", val: "0.4% 奖赏钱" }
      ],
      tips: "拿到 VS 卡后务必在 Reward+ App 把 5X「最红自主奖赏」全部分配给「赏滋味（餐饮）」或「赏世界（海外）」。",
      officialUrl: "https://www.hsbc.com.hk/zh-cn/credit-cards/products/visa-signature/"
    },
    {
      id: "hsbc-everymile",
      name: "汇丰 EveryMile 信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "白金旅游里数卡",
      faceImage: "./public/cards/hsbc-everymile.jpg",
      gradient: "linear-gradient(135deg,#0ea5e9,#1e3a8a)",
      tagline: "低至 HK$2=1里，每年享 6 次免费机场贵宾室 + 旅游保险",
      annualFee: "首年免年费，次年 HK$2,000（年签满 HK$80,000 自动免次年年费）",
      mainlandEligible: "香港居民年薪 ≥HK$24万；内地居民一般需配合汇丰香港资产证明（搬砖）审批。",
      applyReq: [
        "年满 18 周岁",
        "年薪要求 HK$240,000 或以上（或等值汇丰香港资产证明）",
        "建议经常出行、年签账可达 HK$80,000 的商旅人士申请"
      ],
      pros: [
        "指定日常及旅游交通/餐饮/酒店低至 HK$2 = 1 里（2.5% 回赠）",
        "支持将奖赏钱兑换为 19+ 家航司及酒店积分（国泰/新航/英航/万豪等）且免兑换手续费",
        "每年送高达 6 次免费环亚机场贵宾室或机场指定餐厅套餐（需满足小额签账条件）",
        "附赠免费多程旅游保险"
      ],
      cons: [
        "次年年费 HK$2,000 须年签满 HK$80,000 才可自动豁免，较难直接电话 Waive",
        "外币签账仍收 1.95% 手续费"
      ],
      fees: [
        { key: "年费", val: "HK$2,000（首年免；年签满 HK$80,000 免次年）" },
        { key: "外币交易手续费", val: "1.95%" },
        { key: "里数兑换手续费", val: "HK$0 全免" }
      ],
      rewards: [
        { key: "指定日常/旅游商户", val: "HK$2 = 1 里（2.5% 回赠）" },
        { key: "一般本地及海外签账", val: "HK$5 = 1 里（1% 回赠）" },
        { key: "机场贵宾室", val: "每年最多 6 次免费使用（配合消费条件）" }
      ],
      tips: "商旅党闭眼冲！用它买机票酒店既享 HK$2/里又自动激活免费旅游险与机场贵宾室。",
      officialUrl: "https://www.hsbc.com.hk/zh-cn/credit-cards/products/everymile/"
    },
    {
      id: "hsbc-premier-mc",
      name: "汇丰卓越理财 Mastercard 信用卡",
      type: "信用卡",
      network: "Mastercard",
      tier: "卓越理财专属",
      faceImage: "./public/cards/hsbc-premier-mc.jpg",
      gradient: "linear-gradient(135deg,#18181b,#991b1b)",
      tagline: "卓越理财客户永久免年费！享免费机场贵宾室与多国尊尚礼遇",
      annualFee: "HK$0（汇丰卓越理财客户永久免年费）",
      mainlandEligible: "可以！内地居民成为汇丰卓越理财客户（港陆一地达标即可全球卓越，香港门槛 HK$100 万 / 内地 50 万人民币）后即可由客户经理协助申请。",
      applyReq: [
        "须为香港汇丰「卓越理财 (Premier)」客户",
        "内地居民若已在内地达标汇丰卓越理财（50 万人民币），可同步开通香港卓越理财并申请此卡"
      ],
      pros: [
        "卓越理财客户永久免年费，极简黑红金属质感卡面档次极高",
        "叠加最红自主奖赏享高额奖赏钱回赠，部分时段附赠免费机场贵宾室及高尔夫/礼宾服务"
      ],
      cons: [
        "仅限汇丰卓越理财客户申请，普通 HSBC One 账户无法直接办理"
      ],
      fees: [
        { key: "年费", val: "卓越理财客户 HK$0 永久豁免" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "最红自主奖赏", val: "自选类别享高达 2.4% 奖赏钱回赠" },
        { key: "商旅礼遇", val: "免费多程旅游保险与卓越理财专属机场/礼宾优惠" }
      ],
      tips: "内地 50 万人民币开卓越理财的玩法是高净值用户丝滑拿下香港汇丰信用卡的终极捷径。",
      officialUrl: "https://www.hsbc.com.hk/zh-cn/credit-cards/products/premier-mastercard/"
    },
    {
      id: "hsbc-pulse-unionpay",
      name: "汇丰 Pulse 银联双币钻石信用卡",
      type: "信用卡",
      network: "银联 UnionPay",
      tier: "银联钻石级",
      faceImage: "./public/cards/hsbc-pulse-unionpay.jpg",
      gradient: "linear-gradient(135deg,#0f172a,#dc2626)",
      tagline: "内地刷港卡天花板！0外币费 + 内地微信/支付宝/云闪付高达 4.4% 回赠",
      annualFee: "首两年免年费，其后 HK$1,800（通常可致电/App 豁免）",
      mainlandEligible: "内地居民开立汇丰香港账户并存入一定资产（搬砖 ≥HK$10万~20万）后非常热门的首选港卡信用卡之一！",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$120,000 或以上",
        "内地居民在汇丰香港存足定期/活期资产后可通过 App 或分行递交申请"
      ],
      pros: [
        "港币 + 人民币双币账户，在内地消费免收 1.95% 外币交易手续费！",
        "叠加「最红自主奖赏」全选赏世界 + 二维码/Apple Pay 消费，内地与澳门消费高达 4.4% 奖赏钱回赠！",
        "支持直接绑定内地微信支付、支付宝、云闪付日常扫码消费"
      ],
      cons: [
        "仅支持银联网络，欧美海淘网站无法使用（需搭配 Red 卡或蓝狮子）"
      ],
      fees: [
        { key: "年费", val: "HK$1,800（首两年免年费，次年可申请豁免）" },
        { key: "外币/内地交易手续费", val: "HK$0 全免！" }
      ],
      rewards: [
        { key: "内地及澳门消费", val: "叠加赏世界 + 移动支付高达 4.4% 奖赏钱回赠（约 HK$2.27/里）" },
        { key: "本地及日常消费", val: "高达 2.4%（二维码/拍卡）" }
      ],
      tips: "常驻内地却手握香港汇丰账户的玩家必冲 Pulse！日常微信/支付宝消费直接倒赚高达 4.4% 回赠。",
      officialUrl: "https://www.hsbc.com.hk/zh-cn/credit-cards/products/unionpay-dual-currency-diamond/"
    }
  ],

  zabank: [
    {
      id: "zabank-za-card",
      name: "ZA Card (众安 Visa 实体卡 & 虚拟卡)",
      type: "借记卡",
      network: "Visa",
      tier: "自定义卡号",
      faceImage: "./public/cards/zabank-za-card.jpg",
      gradient: "linear-gradient(135deg,#00c47d,#065f46)",
      tagline: "香港第一数字银行招牌卡！自选最后 6 位靓号 + 0 年费 + 消费抽奖",
      annualFee: "HK$0 永久免年费（虚拟卡免费，实体卡制卡费 HK$35 常有免除活动）",
      mainlandEligible: "可以！内地居民在港使用身份证+通行证纯线上开户后即刻自动拥有虚拟 ZA Card，可一键邮寄实体卡。",
      applyReq: [
        "年满 18 周岁，已通过 ZA Bank App 在港完成众安银行开户",
        "无需任何收入或资产证明，开户成功即自动生成虚拟 ZA Card",
        "实体卡支持自选卡号最后 6 位数字（生日/纪念日/豹子号），寄送至香港或内地地址"
      ],
      pros: [
        "永久免年费、0 最低结余门槛、卡面极简无印刷卡号与 CVV 防盗刷",
        "全港独一无二支持自选最后 6 位卡号，科技感与仪式感拉满",
        "支持 Apple Pay / Google Pay / 微信 / 支付宝及海外平台（如 ChatGPT/Netflix 等）",
        "每笔消费满 HK$10 即可参与「最劲抽」赢最高 200% 签账回赠"
      ],
      cons: [
        "非港元外币签账收约 1.95% 外币交易手续费（含 Visa 1% + ZA 0.95%）",
        "境外非银通 ATM 取现按笔收取手续费"
      ],
      fees: [
        { key: "年费", val: "HK$0 永久免年费" },
        { key: "实体卡工本费", val: "HK$35（常有活动免除，虚拟卡免费）" },
        { key: "外币交易手续费", val: "约 1.95%（港元签账 HK$0）" },
        { key: "香港银通 JETCO ATM 取现", val: "HK$0 免费" },
        { key: "海外 Visa ATM 取现", val: "HK$20 / 笔（" + NOTE + "）" }
      ],
      rewards: [
        { key: "消费回赠抽奖", val: "单笔合资格消费 ≥HK$10 享「最劲抽」最高 200% 回赠" },
        { key: "百万劲抽/券", val: "App 内常送咖啡券、餐饮立减券与股票现金券" },
        { key: "数字钱包", val: "无缝绑定 Apple Pay、Google Pay、支付宝、微信" }
      ],
      tips: "记得开户前先联系站长并填邀请码 V8YS69！实体 ZA Card 卡面没有卡号更防盗刷，完整卡号随时在 App 查看。",
      officialUrl: "https://bank.za.group/hk/za-card"
    },
    {
      id: "zabank-za-green",
      name: "ZA Card 经典薄荷绿实体卡 (众安银行)",
      type: "借记卡",
      network: "Visa",
      tier: "自定义靓号绿卡",
      faceImage: "./public/cards/zabank-za-green.jpg",
      gradient: "linear-gradient(135deg,#00c47d,#10b981)",
      tagline: "众安标志性薄荷绿竖版无卡号设计！支持自选最后 6 位数字",
      annualFee: "HK$0 永久免年费（实体卡制卡费 HK$35，常有免除活动）",
      mainlandEligible: "可以！内地居民在港完成众安银行开户后可在 App 自由选择薄荷绿或经典黑卡面邮寄。",
      applyReq: [
        "年满 18 周岁，已通过 ZA Bank App 在港完成开户",
        "与黑卡功能权益完全一致，可在 App 内自由挑选心仪卡面与 6 位自选尾号"
      ],
      pros: [
        "标志性薄荷绿无卡号高颜值设计，防盗刷且极具辨识度",
        "永久免年费，支持 Apple Pay / 微信 / 支付宝 / 全球 Visa 消费及「最劲抽」回赠"
      ],
      cons: [
        "非港元外币消费收约 1.95% 外币手续费"
      ],
      fees: [
        { key: "年费", val: "HK$0 永久免年费" },
        { key: "外币交易手续费", val: "约 1.95%（港元消费 HK$0）" },
        { key: "香港 JETCO ATM 取现", val: "HK$0 免费" }
      ],
      rewards: [
        { key: "消费最劲抽", val: "单笔满 HK$10 即抽最高 200% 回赠" }
      ],
      tips: "黑卡低调商务、薄荷绿卡清新吸睛，两者权益一致，按自己审美在 ZA Bank App 里选就好！",
      officialUrl: "https://bank.za.group/hk/za-card"
    }
  ],

  paobank: [
    {
      id: "paobank-digital-account",
      name: "PAObank 平安数字银行数字账户（无实体卡）",
      type: "虚拟卡",
      network: "FPS 转数快 / 账户直连",
      tier: "数字高息账户",
      faceImage: "./public/cards/paobank-digital-account.jpg",
      gradient: "linear-gradient(135deg,#f97316,#b45309)",
      tagline: "0管理费、高息定存与单日20万港币大额免费转出神器",
      annualFee: "HK$0 永久免年费、免账户管理费",
      mainlandEligible: "可以！内地居民在港通过 PAObank App 纯线上开户（无境外资产证明要求）。",
      applyReq: [
        "年满 18 周岁，持有效中国内地居民身份证与港澳通行证",
        "开户时须身处香港境内（校验定位与入境记录）",
        "无最低存款门槛、无地址证明硬性要求"
      ],
      pros: [
        "0 管理费、0 最低结余，港币与美元定期存款利率常居香港数字银行前列",
        "支持单日高达 HK$200,000 转数快 FPS 免费大额转账",
        "与平安系及香港各大券商出入金衔接极其顺畅"
      ],
      cons: [
        "目前个人客户暂不配发实体借记卡/消费卡，不能直接刷卡或 ATM 取现",
        "日常消费需先通过 FPS 免费秒转至众安/汇丰/中银等带实体卡的港卡"
      ],
      fees: [
        { key: "年费 / 账户管理费", val: "HK$0 永久免费" },
        { key: "FPS 转数快本地转账", val: "HK$0 免费（单日限额可调至 HK$20 万）" },
        { key: "ATM 取现 / 刷卡", val: "无实体消费卡，不适用" }
      ],
      rewards: [
        { key: "高息定期存款", val: "新客及日常港币/美元定存利率具极强竞争力（" + NOTE + "）" },
        { key: "邀请开户福利", val: "填码 P4RISR 并先联系站长可叠加个人返利（详见优惠页）" }
      ],
      tips: "把 PAObank 当作「高息港币/美元存款金库 + 免费大额中转站」，需要消费或取现时通过 FPS 0 费用秒转到众安或汇丰。",
      officialUrl: "https://www.paob.com.hk/sc/index.html"
    }
  ],

  hangseng: [
    {
      id: "hangseng-mc-debit",
      name: "恒生多币种万事达扣账卡 (Hang Seng Mastercard Debit)",
      type: "扣账卡",
      network: "Mastercard",
      tier: "Preferred / 优越",
      faceImage: "./public/cards/hangseng-mc-debit.jpg",
      gradient: "linear-gradient(135deg,#047857,#064e3b)",
      tagline: "免年费 + 12种外币直接扣账免兑换费 + 全球汇丰/恒生ATM免费取现",
      annualFee: "HK$0 免年费",
      mainlandEligible: "可以！已开立恒生银行综合理财户口的内地居民可在手机银行免费申请。",
      applyReq: [
        "年满 18 周岁，已持有恒生银行综合理财户口（线上 18 步或线下分行开立）",
        "免入息证明，App 内申请后通过 EMS 免费邮寄至登记地址"
      ],
      pros: [
        "免年费、0 外币交易手续费（账户持有对应 12 种外币时直接扣账）",
        "全球恒生及汇丰网络 ATM 取现免手续费，与汇丰体系高度互通",
        "消费享基础现金回赠，且 EMS 寄卡到内地通常免费"
      ],
      cons: [
        "部分批次恒生万事达扣账卡暂不支持直接绑定 Apple Pay（以官方最新支持列表为准）",
        "属于扣账卡，无信用卡透支额度"
      ],
      fees: [
        { key: "年费", val: "HK$0 免年费" },
        { key: "支持外币直扣手续费", val: "HK$0（覆盖 12 种主要货币）" },
        { key: "恒生/汇丰 ATM 取现", val: "HK$0 免费" },
        { key: "实体卡寄送", val: "免费 EMS 邮寄" }
      ],
      rewards: [
        { key: "消费回赠", val: "合资格签账享高达 0.4%~0.5% 现金回赠（" + NOTE + "）" },
        { key: "多币种", val: "支持 HKD/CNY/USD/JPY/EUR/GBP 等 12 种货币" }
      ],
      tips: "恒生线上 18 步开户极快，下户后把这张多币种万事达扣账卡办上，外币消费零损耗。",
      officialUrl: "https://www.hangseng.com/zh-cn/personal/banking-services/accounts/multi-currency-debit-card/"
    },
    {
      id: "hangseng-mmpower",
      name: "恒生 MMPOWER World Mastercard 信用卡",
      type: "信用卡",
      network: "Mastercard",
      tier: "世界卡 World",
      faceImage: "./public/cards/hangseng-mmpower.jpg",
      gradient: "linear-gradient(135deg,#0f172a,#10b981)",
      tagline: "永久免年费！网购 5% + 海外外币 6% +FUN Dollars 回赠",
      annualFee: "HK$0 永久免年费（主卡及附属卡全免）",
      mainlandEligible: "香港居民年薪 ≥HK$15万（香港大专生免入息证明）；内地居民一般需持恒生香港户口并走资产证明审批。",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$150,000 或以上",
        "香港全日制大专/大学生凭学生证可免入息证明直申",
        "内地居民需搭配恒生香港账户资产结余向银行申请"
      ],
      pros: [
        "永久免年费，完全无养卡压力",
        "网上零售签账高达 5%、海外外币签账高达 6% +FUN Dollars 回赠",
        "每月可在餐饮/电子产品/娱乐等类别中自选额外 1% 高回赠"
      ],
      cons: [
        "须当月累积合资格零售签账满 HK$5,000 才可触发 5%/6% 高额回赠",
        "外币签账收 1.95% 手续费（扣除后海外净回赠仍约 4%）"
      ],
      fees: [
        { key: "年费", val: "HK$0 永久免年费" },
        { key: "外币交易手续费", val: "1.95%" },
        { key: "免息还款期", val: "最长约 56 天" }
      ],
      rewards: [
        { key: "海外外币签账", val: "高达 6% +FUN Dollars（需月签满 HK$5,000，设月上限）" },
        { key: "网上零售签账", val: "高达 5% +FUN Dollars（需月签满 HK$5,000）" },
        { key: "基础回赠", val: "0.4% +FUN Dollars" }
      ],
      tips: "和汇丰 Red 卡并称「香港永久免年费网购双雄」，但记得每月刷满 HK$5,000 门槛才能激活 5%/6%。",
      officialUrl: "https://www.hangseng.com/zh-cn/personal/cards/products/mmpower/"
    },
    {
      id: "hangseng-travelplus",
      name: "恒生 Travel+ Visa Signature 信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "Visa Signature",
      faceImage: "./public/cards/hangseng-travelplus.jpg",
      gradient: "linear-gradient(135deg,#0284c7,#047857)",
      tagline: "永久免年费旅游神卡！日韩泰新台外币消费高达 7% 回赠",
      annualFee: "HK$0 永久免年费",
      mainlandEligible: "香港居民年薪 ≥HK$15万；内地居民一般需持恒生香港户口并配资产证明申请。",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$150,000 或以上",
        "全日制大专/大学生可按学生通道申请"
      ],
      pros: [
        "永久免年费，日/韩/泰/新/台五地外币消费享高达 7% +FUN Dollars 回赠",
        "其他海外外币及香港本地餐饮/交通亦享高达 5% 回赠",
        "常配合恒生推出免费机场贵宾室礼遇"
      ],
      cons: [
        "需当月签账满 HK$6,000 方可解锁 7%/5% 高回赠（且每月回赠有上限）",
        "外币交易收 1.95% 手续费"
      ],
      fees: [
        { key: "年费", val: "HK$0 永久免年费" },
        { key: "外币交易手续费", val: "1.95%" },
        { key: "免息还款期", val: "最长约 56 天" }
      ],
      rewards: [
        { key: "日/韩/泰/新/台外币消费", val: "高达 7% +FUN Dollars（需月签满 HK$6,000）" },
        { key: "其他外币 / 本地餐饮交通", val: "高达 5% +FUN Dollars" },
        { key: "一般签账", val: "0.4% +FUN Dollars" }
      ],
      tips: "去日本、韩国、泰国、新加坡、台湾旅游购物时刷它，扣掉 1.95% 费率还能净赚 5%！",
      officialUrl: "https://www.hangseng.com/zh-cn/personal/cards/products/travel-plus/"
    },
    {
      id: "hangseng-enjoy",
      name: "恒生 enJoy 信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "白金卡 · 永久免年费",
      faceImage: "./public/cards/hangseng-enjoy.jpg",
      gradient: "linear-gradient(135deg,#047857,#0ea5e9)",
      tagline: "永久免年费！香港超市/便利店/餐厅（惠康/7-11/美心）最高 2% 回赠",
      annualFee: "HK$0 永久免年费",
      mainlandEligible: "香港居民年薪 HK$15 万起（学生可申）；内地居民需持恒生香港户口配资产申请。",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$150,000 或以上",
        "香港全日制大专/大学生凭学生证可免入息证明申请"
      ],
      pros: [
        "永久免年费，绑定 yuu 积分计划在惠康、7-Eleven、万宁、美心、KFC、必胜客、IKEA 等日常商户最高享 4X 积分（2% 回赠）",
        "每月指定日子在惠康、万宁、7-Eleven 等直接享 92 折优惠！"
      ],
      cons: [
        "非 yuu 合作商户一般消费仅 0.5% 回赠",
        "偏重香港本地日常购物与餐饮，海外消费优势不大"
      ],
      fees: [
        { key: "年费", val: "HK$0 永久免年费" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "yuu 特约餐饮（美心/KFC等）", val: "4X 积分（2% 回赠）" },
        { key: "yuu 特约零售（惠康/万宁/7-11）", val: "3X 积分（1.5% 回赠）+ 会员日 92 折" }
      ],
      tips: "经常去香港逛万宁、惠康、IKEA 或吃美心集团餐厅的话，这张永久免年费的 enJoy 卡必带！",
      officialUrl: "https://www.hangseng.com/zh-cn/personal/cards/products/enjoy-card/"
    }
  ],

  icbca: [
    {
      id: "icbca-unionpay-dual",
      name: "工银亚洲银联双币借记卡 (提款卡)",
      type: "借记卡",
      network: "银联 UnionPay",
      tier: "综合理财卡",
      faceImage: "./public/cards/icbca-unionpay-dual.jpg",
      gradient: "linear-gradient(135deg,#dc2626,#7f1d1d)",
      tagline: "内地工行 ATM 取现免费！港币/人民币双账户自动切换",
      annualFee: "HK$0 免年费",
      mainlandEligible: "可以！内地居民通过「线上 15 屏预审 → 赴港分行/VTM 激活」即可领取实体卡。",
      applyReq: [
        "年满 18 周岁，持有效内地身份证 + 港澳通行证",
        "先在工银亚洲 App 完成线上预审，再亲赴香港分行或 VTM 激活并领卡",
        "到店激活通常建议存入 HK$10,000（免后续低额管理费）"
      ],
      pros: [
        "在内地中国工商银行 ATM 提款免手续费，回国取现超省钱",
        "港币与人民币双账户独立结算，内地刷卡直扣人民币 0 换汇损耗",
        "搭配内地工行「工银速汇」免电报费、最快十几分钟到账"
      ],
      cons: [
        "仅支持银联网络，无法在仅限 Visa/Mastercard 的海外网站支付",
        "非工行跨行 ATM 取现仍会收取跨行费"
      ],
      fees: [
        { key: "年费", val: "HK$0 免年费" },
        { key: "内地工行 ATM 取现", val: "HK$0 免费（" + NOTE + "）" },
        { key: "香港 JETCO 银通取现", val: "HK$0 免费" },
        { key: "工银速汇电报费", val: "豁免（星级客户常全免手续费）" }
      ],
      rewards: [
        { key: "内地消费", val: "银联通道直扣人民币，0 外币转换费" },
        { key: "工银体系", val: "与内地工行及香港几乎所有主流券商无缝联动" }
      ],
      tips: "工银亚洲线下分行激活当场就能拿到这张卡，经常往返内地和香港取现非常实用。",
      officialUrl: "https://www.icbcasia.com/"
    },
    {
      id: "icbca-gba-credit",
      name: "工银粤港澳湾区银联双币信用卡",
      type: "信用卡",
      network: "银联 UnionPay",
      tier: "白金 / 钻石",
      faceImage: "./public/cards/icbca-gba-credit.jpg",
      gradient: "linear-gradient(135deg,#991b1b,#b45309)",
      tagline: "大湾区港人/跨境常客神卡！内地消费免外币费 + 交通返现",
      annualFee: "首 2 年免年费，其后 HK$1,800（每年签账达标可豁免）",
      mainlandEligible: "一般需香港居民身份及入息证明，或工银亚洲高资产理财客户经理协助申请。",
      applyReq: [
        "年满 18 周岁",
        "香港居民提供入息证明或工银亚洲定期存款资产证明"
      ],
      pros: [
        "一卡双币（港币 + 人民币），内地消费免外币交易手续费",
        "深港/大湾区交通及跨境消费常享高额现金回赠与云闪付立减"
      ],
      cons: [
        "审批对无香港工作收入的内地访客相对严格",
        "境外非银联渠道受理度不如 Visa/Mastercard"
      ],
      fees: [
        { key: "年费", val: "首 2 年免，其后 HK$1,800（可申请豁免）" },
        { key: "外币交易手续费", val: "银联卡普遍豁免外币交易费（" + NOTE + "）" }
      ],
      rewards: [
        { key: "大湾区交通/消费", val: "常享高达 1.5%~15% 阶段性交通或云闪付回赠（" + NOTE + "）" },
        { key: "基础消费", val: "0.5% 现金回赠或积分" }
      ],
      tips: "已有工银亚洲理财资产且常在大湾区两地通勤的用户值得搭配。",
      officialUrl: "https://www.icbcasia.com/"
    },
    {
      id: "icbca-visa-plat",
      name: "工银亚洲 Visa 白金信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "Visa 白金",
      faceImage: "./public/cards/icbca-visa-plat.jpg",
      gradient: "linear-gradient(135deg,#334155,#991b1b)",
      tagline: "全球 Visa 消费通用 + 消费享现金回赠或积分换礼",
      annualFee: "首 2 年免年费，其后 HK$1,500（通常签账达标可申请豁免）",
      mainlandEligible: "香港居民提供入息证明；内地居民须持有工银亚洲理财账户并配资产证明向分行咨询申请。",
      applyReq: [
        "年满 18 周岁",
        "提供香港入息证明或工银亚洲定期存款资产证明"
      ],
      pros: [
        "补齐工银亚洲银联提款卡无法在欧美 Visa 网站支付的短板",
        "支持 Apple Pay 及全球 Visa 线上/线下消费"
      ],
      cons: [
        "外币交易收 1.95% 手续费，基础回赠约 0.5% 相对常规"
      ],
      fees: [
        { key: "年费", val: "首 2 年免年费，其后 HK$1,500（可申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "本地及海外消费", val: "享 0.5% 现金回赠或积分（" + NOTE + "）" }
      ],
      tips: "适合已有工银亚洲存款且需要一张 Visa 信用卡做海外网站消费补充的客户。",
      officialUrl: "https://www.icbcasia.com/"
    }
  ],

  ccba: [
    {
      id: "ccba-unionpay-debit",
      name: "建行(亚洲)银联双币提款卡",
      type: "借记卡",
      network: "银联 UnionPay",
      tier: "综合理财卡",
      faceImage: "./public/cards/ccba-unionpay-debit.jpg",
      gradient: "linear-gradient(135deg,#1d4ed8,#1e3a8a)",
      tagline: "免年费 + 内地建行 ATM 取现优惠 + 建行陆港直联免中转费",
      annualFee: "HK$0 免年费",
      mainlandEligible: "可以！内地居民可线下香港网点直开（推荐，无 1 万日转出限制）或线上 e 账户开立。",
      applyReq: [
        "年满 18 周岁，持有效中国内地居民身份证与港澳通行证",
        "强烈建议预约香港建亚线下网点开户并现场领卡（线上 e 账户初始转出限额仅 1 万/天）"
      ],
      pros: [
        "免年费，港币/人民币双币直扣",
        "与内地建设银行走「建行陆港直联」免第三方中转行扣费",
        "香港 JETCO 银通柜员机免费取现"
      ],
      cons: [
        "纯线上 e 账户开户初始单日转出限额仅 HK$10,000，大额需去香港柜台补签提额",
        "仅支持银联网络"
      ],
      fees: [
        { key: "年费", val: "HK$0 免年费" },
        { key: "香港 JETCO 取现", val: "HK$0 免费" },
        { key: "内地建行 ATM 取现", val: "享建行集团内部优惠收费（" + NOTE + "）" }
      ],
      rewards: [
        { key: "核心定位", val: "建行体系跨境直联、港股银证/eDDA 与日常取现" }
      ],
      tips: "如果已经在内地用惯了建设银行，香港开建行亚洲记得优先约线下网点，一次把大额转账权限开通。",
      officialUrl: "https://www.asia.ccb.com/hongkong_sc/personal/"
    },
    {
      id: "ccba-travo-mc",
      name: "建行(亚洲) 赏游万事达信用卡 (Travo / eye)",
      type: "信用卡",
      network: "Mastercard / Visa",
      tier: "白金卡",
      faceImage: "./public/cards/ccba-travo-mc.jpg",
      gradient: "linear-gradient(135deg,#0284c7,#0f172a)",
      tagline: "网购与非接触支付高倍积分，首年免年费",
      annualFee: "首年免年费，次年 HK$600~1,800（通常可致电豁免）",
      mainlandEligible: "一般需香港居民身份及入息证明，或建行亚洲理财存款资产审批。",
      applyReq: [
        "年满 18 周岁",
        "香港居民年薪约 HK$150,000+，或建亚较高资产结余证明"
      ],
      pros: [
        "网上购物与 Apple Pay 等拍卡支付享多倍积分回赠",
        "建行亚洲老牌体系稳定，积分可换现金回赠或航空里数"
      ],
      cons: [
        "对内地非香港居民审批门槛较高",
        "外币交易收 1.95% 手续费"
      ],
      fees: [
        { key: "年费", val: "首年免年费（次年可申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "网购/拍卡消费", val: "高达 5X 积分（约 2% 回赠，" + NOTE + "）" },
        { key: "一般消费", val: "1X 基础积分" }
      ],
      tips: "适合已有建行亚洲资产且长期在香港消费的持卡人。",
      officialUrl: "https://www.asia.ccb.com/hongkong_sc/personal/credit_cards/"
    },
    {
      id: "ccba-visa-plat",
      name: "建行(亚洲) Visa 白金信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "Visa 白金",
      faceImage: "./public/cards/ccba-visa-plat.jpg",
      gradient: "linear-gradient(135deg,#1e3a8a,#475569)",
      tagline: "建行亚洲经典 Visa 白金卡，支持全球消费与积分灵活兑换",
      annualFee: "首年免年费，次年 HK$1,500（通常可致电豁免）",
      mainlandEligible: "香港居民凭入息证明申请；内地居民一般需持建亚高资产结余走资产审批。",
      applyReq: [
        "年满 18 周岁，香港居民年薪约 HK$150,000+",
        "或持有建行亚洲较高理财存款资产证明"
      ],
      pros: [
        "全球 Visa 商户通用，建行体系网银与账单管理稳健清晰",
        "积分可兑换现金回赠、购物礼券或航空里数"
      ],
      cons: [
        "基础回赠率不如专门的网购/旅游高返现卡"
      ],
      fees: [
        { key: "年费", val: "首年免年费，次年 HK$1,500（可申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "消费积分", val: "每消费 HK$1 积 1 分（配合推广活动享多倍积分）" }
      ],
      tips: "建行老客户搭配建亚银联提款卡使用，可兼顾内地直联与海外 Visa 支付。",
      officialUrl: "https://www.asia.ccb.com/hongkong_sc/personal/credit_cards/"
    }
  ],

  cmbwl: [
    {
      id: "cmbwl-unionpay-atm",
      name: "招商永隆银行银联双币提款卡",
      type: "借记卡",
      network: "银联 UnionPay",
      tier: "一卡通综合卡",
      faceImage: "./public/cards/cmbwl-unionpay-atm.jpg",
      gradient: "linear-gradient(135deg,#b91c1c,#d97706)",
      tagline: "招行系港卡标配！支持全国银联与香港银通取现",
      annualFee: "HK$0 免年费（账户需维持日均结余 ≥HK$10,000 免月费）",
      mainlandEligible: "可以！内地居民可线上 13 步预审 + 90 天内赴港分行激活领卡。",
      applyReq: [
        "年满 18 周岁，持有效中国内地身份证与港澳通行证",
        "在「招商永隆银行一点通」App 提交预审，90 天内亲赴香港分行激活",
        "建议保持日均总资产 ≥ HK$10,000 以免每月 HK$100 账户管理费"
      ],
      pros: [
        "免卡年费，一卡支持港币与人民币双币提款与银联消费",
        "支持绑定所有香港主流互联网券商 eDDA 秒入金",
        "App 体验继承内地招行基因，界面顺手"
      ],
      cons: [
        "总资产低于 HK$10,000 时账户会收 HK$100/月低额管理费",
        "仅支持银联通道，不支持 Visa/Mastercard"
      ],
      fees: [
        { key: "卡年费", val: "HK$0" },
        { key: "账户低额管理费", val: "日均总资产 ≥HK$10,000 免收（否则 HK$100/月）" },
        { key: "香港 JETCO 取现", val: "HK$0 免费" },
        { key: "内地银联 ATM 取现", val: "约 HK$20 / 笔（" + NOTE + "）" }
      ],
      rewards: [
        { key: "核心定位", val: "大额炒股资金调度、eDDA 绑定与招行系用户首选港卡" }
      ],
      tips: "务必在永隆账户里留足 1 万港币以上（买点活期或定存都算总资产），即可永久免 HK$100 月费。",
      officialUrl: "https://www.cmbwinglungbank.com/"
    },
    {
      id: "cmbwl-visa-plat",
      name: "招商永隆 Visa 白金信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "Visa 白金",
      faceImage: "./public/cards/cmbwl-visa-plat.jpg",
      gradient: "linear-gradient(135deg,#1e293b,#b91c1c)",
      tagline: "招行系香港 Visa 白金卡，覆盖全球 Visa 消费与商户礼遇",
      annualFee: "首 2 年免年费，其后 HK$1,200（可致电豁免）",
      mainlandEligible: "香港居民凭入息证明申请；内地居民在招商永隆存有一定定期存款资产后可尝试在分行申请。",
      applyReq: [
        "年满 18 周岁，香港居民提供入息证明",
        "或招商永隆香港户口定期存款资产证明"
      ],
      pros: [
        "首 2 年免年费，支持全球 Visa 线上与线下消费",
        "搭配招商永隆 App 统一管理还款，支持自动港元扣款"
      ],
      cons: [
        "外币交易收 1.95% 手续费"
      ],
      fees: [
        { key: "年费", val: "首 2 年免，其后 HK$1,200（可申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "消费积分", val: "每消费 HK$1 积 1 分，指定推广期享多倍回赠（" + NOTE + "）" }
      ],
      tips: "在招商永隆有稳定存款的招行老粉，赴港激活账户时可顺便咨询客户经理办理。",
      officialUrl: "https://www.cmbwinglungbank.com/"
    },
    {
      id: "cmbwl-unionpay-plat",
      name: "招商永隆银联双币白金信用卡",
      type: "信用卡",
      network: "银联 UnionPay",
      tier: "银联双币白金",
      faceImage: "./public/cards/cmbwl-unionpay-plat.jpg",
      gradient: "linear-gradient(135deg,#991b1b,#d97706)",
      tagline: "港币+人民币双账户结算，内地及海外银联消费免外币费",
      annualFee: "首 2 年免年费，其后 HK$1,200（可申请豁免）",
      mainlandEligible: "香港居民凭入息证明申请；内地居民可凭招商永隆资产证明咨询分行。",
      applyReq: [
        "年满 18 周岁，提供入息证明或招商永隆香港资产证明"
      ],
      pros: [
        "一卡双币，内地消费自动以人民币结算，0 外币交易手续费",
        "支持云闪付及大湾区高频消费场景"
      ],
      cons: [
        "仅支持银联网络，非银联海外网站不适用"
      ],
      fees: [
        { key: "年费", val: "首 2 年免，其后 HK$1,200（可申请豁免）" },
        { key: "外币交易手续费", val: "银联通道豁免外币交易费" }
      ],
      rewards: [
        { key: "两地消费", val: "香港及内地消费同享积分与银联白金礼遇（" + NOTE + "）" }
      ],
      tips: "常往返深港两地的招商永隆客户可用它做免外币费日常消费。",
      officialUrl: "https://www.cmbwinglungbank.com/"
    }
  ],

  sc: [
    {
      id: "sc-mc-debit",
      name: "渣打万事达卡多币种扣账卡 (SC Mastercard Debit)",
      type: "扣账卡",
      network: "Mastercard",
      tier: "优先理财 / Premium",
      faceImage: "./public/cards/sc-mc-debit.jpg",
      gradient: "linear-gradient(135deg,#047857,#0284c7)",
      tagline: "11种外币0费直扣 + 全球ATM免费取现 + 高端外资行体验",
      annualFee: "HK$0 免年费（须持有渣打相应综合理财户口）",
      mainlandEligible: "可以！内地居民开立渣打香港优先理财或 Premium 户口后即可免费申请。",
      applyReq: [
        "年满 18 周岁，已开立渣打香港综合理财账户（线上预审 + 60 天内分行激活）",
        "优先理财需维持总资产 ≥HK$1,000,000 免账户费（或 Premium 达标）"
      ],
      pros: [
        "11 种主要外币直接扣账 0 外币手续费，免全球 ATM 渣打端提款费",
        "支持 Apple Pay 与全球万事达线上/线下全场景消费",
        "优先理财客户可享渣打全球同名账户免费极速互转"
      ],
      cons: [
        "优先理财账户资产门槛较高（HK$100 万），不足会收季度管理费",
        "基础消费回赠率不如信用卡"
      ],
      fees: [
        { key: "卡年费", val: "HK$0 免年费" },
        { key: "11 种支持外币直扣", val: "HK$0 外币手续费" },
        { key: "全球 ATM 取现", val: "渣打端 HK$0 手续费（" + NOTE + "）" }
      ],
      rewards: [
        { key: "消费回赠", val: "优先理财客户常享高达 0.5%~1% 阶段性回赠（" + NOTE + "）" },
        { key: "跨境互转", val: "渣打全球同名账户互转享豁免手续费礼遇" }
      ],
      tips: "高净值或有全球配置需求的用户，渣打优先理财 + 万事达扣账卡的全球互转体验一流。",
      officialUrl: "https://www.sc.com/hk/zh/banking/"
    },
    {
      id: "sc-smart",
      name: "渣打 Smart 信用卡 (SC Smart Card)",
      type: "信用卡",
      network: "Visa",
      tier: "永久免年费",
      faceImage: "./public/cards/sc-smart.jpg",
      gradient: "linear-gradient(135deg,#0ea5e9,#10b981)",
      tagline: "永久免年费 + 0外币交易手续费！指定日常商户 5% 现金回赠",
      annualFee: "HK$0 永久免年费",
      mainlandEligible: "香港居民年薪仅 HK$96,000 起；内地居民一般需持渣打香港户口并具备一定资产结余申请。",
      applyReq: [
        "年满 18 周岁",
        "香港居民年薪要求仅 HK$96,000 或以上（月薪 HK$8,000）",
        "内地居民可配合渣打优先理财/资产证明渠道咨询申请"
      ],
      pros: [
        "永久免年费，且全港极少数「豁免 1.95% 外币交易手续费」的信用卡！",
        "指定日常商户（如百佳、屈臣氏、759 阿信屋、Klook、HKTVmall 等）享 5% 现金回赠",
        "支持 3 个月免息免手续费签账分期"
      ],
      cons: [
        "一般商户基础回赠约 0.56%，且 5% 指定商户需满足月签账门槛（" + NOTE + "）"
      ],
      fees: [
        { key: "年费", val: "HK$0 永久免年费" },
        { key: "外币交易手续费", val: "HK$0 全免！（海外消费超省心）" },
        { key: "免息还款期", val: "最长约 56 天" }
      ],
      rewards: [
        { key: "指定特约商户", val: "高达 5% 现金回赠" },
        { key: "海外外币消费", val: "0 外币手续费 + 基础回赠" },
        { key: "一般签账", val: "0.56% 现金回赠" }
      ],
      tips: "全港罕见的「永久免年费 + 0 外币费」信用卡，海淘或出国刷小额完全不用心疼 1.95% 费率。",
      officialUrl: "https://www.sc.com/hk/zh/credit-cards/smart/"
    },
    {
      id: "sc-simply-cash",
      name: "渣打 Simply Cash Visa 信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "Visa Signature",
      faceImage: "./public/cards/sc-simply-cash.jpg",
      gradient: "linear-gradient(135deg,#0f172a,#047857)",
      tagline: "港币 1.5% / 外币 2% 无上限现金回赠，大额无脑刷神卡",
      annualFee: "首年免年费，次年 HK$2,000（优先/Premium 理财或 App 申请常可豁免）",
      mainlandEligible: "香港居民年薪 HK$96,000 起；内地居民需配合渣打香港理财资产申请。",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$96,000 或以上",
        "内地居民可借渣打优先理财身份申请"
      ],
      pros: [
        "全场景港币 1.5%、外币 2% 现金回赠，无任何最低签账门槛、无回赠上限",
        "适合交学费、大额医疗、大额购物等无特定类别的高额消费"
      ],
      cons: [
        "外币交易收 1.95% 手续费（2% 回赠基本刚好抵消外币费）",
        "次年需记得在 SC Mobile App 申请豁免年费"
      ],
      fees: [
        { key: "年费", val: "HK$2,000（首年免，次年可 App/客服申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "港币签账", val: "1.5% 无限额现金回赠" },
        { key: "外币签账", val: "2% 无限额现金回赠" }
      ],
      tips: "不想研究复杂消费规则时，本地大额消费无脑刷 Simply Cash 稳拿 1.5% 现金。",
      officialUrl: "https://www.sc.com/hk/zh/credit-cards/simply-cash/"
    },
    {
      id: "sc-cathay",
      name: "渣打国泰 Mastercard (亚洲万里通联名卡)",
      type: "信用卡",
      network: "Mastercard",
      tier: "标准 / 优先理财 / 私人理财",
      faceImage: "./public/cards/sc-cathay.jpg",
      gradient: "linear-gradient(135deg,#064e3b,#0f172a)",
      tagline: "国泰航空官方联名卡！餐饮/海外低至 HK$4/里，优先版送国泰贵宾室",
      annualFee: "标准版 HK$2,000（首年免）；优先理财版 HK$4,000（理财达标常豁免）",
      mainlandEligible: "香港居民年薪 HK$96,000 起；内地高净值用户开渣打优先理财常可同步申请优先理财版。",
      applyReq: [
        "年满 18 周岁，标准版年薪要求 HK$96,000 或以上",
        "优先理财版需为渣打香港优先理财客户（资产 ≥HK$100 万）"
      ],
      pros: [
        "每月自动将签账转换为亚洲万里通里数，0 兑换手续费且里数不过期",
        "餐饮、酒店及海外签账低至 HK$4 = 1 里，国泰官网买机票低至 HK$2 = 1 里",
        "优先理财版每年赠送国泰航空商务贵宾室券与优先登机礼遇"
      ],
      cons: [
        "仅累积亚洲万里通里数，无法折现抵账单",
        "外币交易收 1.95% 手续费"
      ],
      fees: [
        { key: "年费", val: "标准 HK$2,000（首年免）/ 优先理财版 HK$4,000" },
        { key: "外币交易手续费", val: "1.95%" },
        { key: "里数兑换手续费", val: "HK$0 自动入账" }
      ],
      rewards: [
        { key: "餐饮/酒店/海外", val: "HK$4 = 1 里" },
        { key: "国泰及香港快运消费", val: "高达 HK$2 = 1 里" },
        { key: "其他本地消费", val: "HK$6 = 1 里" }
      ],
      tips: "常飞国泰航空的里数玩家必入，尤其渣打优先理财客户拿优先版连机场国泰贵宾室都能免费进。",
      officialUrl: "https://www.sc.com/hk/zh/credit-cards/cathay/"
    }
  ],

  // 合并数字银行部分（澳门蚂蚁、香港蚂蚁、汇立、大象）
  antbank_mo: [
    {
      id: "antbank_mo-digital-account",
      name: "蚂蚁银行(澳门)数字账户（无实体卡）",
      type: "虚拟卡",
      network: "支付宝 / MPay 绑定",
      tier: "数字账户",
      faceImage: "./public/cards/antbank_mo-digital-account.jpg",
      gradient: "linear-gradient(135deg,#1677ff,#4096ff)",
      tagline: "澳门数字银行账户，免年费免管理费，内地游客到澳门可线上直开",
      annualFee: "HK$0 无年费、无账户管理费",
      mainlandEligible: "可以！内地居民持有效澳门签注身处澳门境内，通过 App 选择「内地游客」线上开户。",
      applyReq: [
        "年满 18 周岁，持有效中国内地居民身份证与港澳通行证（带有效澳门签注）",
        "开户时须身处澳门境内（App 校验定位/网络）",
        "需开通港澳台漫游接收短信验证码，审核通常 1-3 个工作日"
      ],
      pros: [
        "免年费、免管理费、无最低结余门槛",
        "全线上极速开户，支持澳门元/港元/美元多币种，内置港美股交易入口",
        "可与支付宝/MPay 联动，搭配站长邀请码 LP4EUJ6H 享专属返利"
      ],
      cons: [
        "目前无面向内地游客的实体借记卡，不能在 ATM 取现",
        "必须本人在澳门境内方可提交开户"
      ],
      fees: [
        { key: "年费 / 账户管理费", val: "MOP/HK$0 全免" },
        { key: "最低结余要求", val: "无" },
        { key: "ATM 取款", val: "无实体卡，不适用" },
        { key: "行内转账", val: "免费；跨境收费" + NOTE }
      ],
      rewards: [
        { key: "存款与投资", val: "支持多币种存款宝及内置港美股交易（" + NOTE + "）" },
        { key: "邀请福利", val: "开户前联系站长并填码 LP4EUJ6H 可享 400 港币个人返利（详见优惠页）" }
      ],
      tips: "去澳门旅游时顺手在当地网络下几分钟开完，开户前记得先联系站长确认码 LP4EUJ6H。",
      officialUrl: "https://www.antbank.mo/"
    }
  ],

  antbank: [
    {
      id: "antbank-digital-account",
      name: "蚂蚁银行(香港)数字账户（联动 AlipayHK）",
      type: "虚拟卡",
      network: "FPS / AlipayHK",
      tier: "数字账户",
      faceImage: "./public/cards/antbank-digital-account.jpg",
      gradient: "linear-gradient(135deg,#1677ff,#00b4ff)",
      tagline: "免年费无结余门槛，支持内地先填表 + 90天内赴港激活",
      annualFee: "HK$0 免年费、免账户管理费",
      mainlandEligible: "可以！内地居民可纯线上填表并于 90 天内赴港境内激活。",
      applyReq: [
        "年满 18 周岁，持有效中国内地居民身份证与港澳通行证",
        "须在港完成定位/入境核验激活，全程无最低结余要求"
      ],
      pros: [
        "免年费、0 最低结余门槛，FPS 转数快本地转账免费",
        "与 AlipayHK 深度联动，在香港扫码消费极其便利",
        "支持活期存款宝每日生息"
      ],
      cons: [
        "无实体借记卡，无法 ATM 取现",
        "非香港永久居民部分额度以 App 实时公示为准"
      ],
      fees: [
        { key: "年费 / 账户管理费", val: "HK$0 全免" },
        { key: "FPS 本地转账", val: "HK$0 免费" },
        { key: "ATM 取款", val: "无实体卡，不适用" }
      ],
      rewards: [
        { key: "存款宝", val: "闲置活期自动生息，利率" + NOTE },
        { key: "支付联动", val: "绑定 AlipayHK 享不定期香港商户立减" }
      ],
      tips: "适合作为香港扫码支付与活期零钱辅助账户，搭配有实体卡的实体银行使用。",
      officialUrl: "https://www.antbank.hk/"
    }
  ],

  welab: [
    {
      id: "welab-mastercard-debit",
      name: "WeLab Bank 汇立万事达借记卡 (含寰球钱包)",
      type: "借记卡",
      network: "Mastercard",
      tier: "无卡号极简卡",
      faceImage: "./public/cards/welab-mastercard-debit.jpg",
      gradient: "linear-gradient(135deg,#4f46e5,#7c3aed)",
      tagline: "免年费 + 寰球钱包多币种0费直扣 + 无卡号安全设计",
      annualFee: "HK$0 免年费",
      mainlandEligible: "可以！内地居民在港通过 WeLab Bank App 纯线上直开（免通行证拍摄验证），开户后在 App 免费申领。",
      applyReq: [
        "年满 18 周岁，持中国内地居民身份证原件",
        "开户时须身处香港境内并备好出入境记录，无最低结余门槛"
      ],
      pros: [
        "免年费、无最低结余，卡面无印刷卡号防盗刷",
        "内置「寰球钱包」支持多币种直接扣账，持有对应外币时 0 兑换费",
        "支持直接持人民币结余在内地消费，App 体验极佳"
      ],
      cons: [
        "非支持币种或余额不足自动换港元扣账时收约 1.95% 外币费",
        "海外非银通 ATM 取现按笔收费"
      ],
      fees: [
        { key: "年费 / 管理费", val: "HK$0 全免" },
        { key: "支持币种直接扣账", val: "HK$0 外币手续费" },
        { key: "非支持币种兑换扣账", val: "约 1.95%（" + NOTE + "）" },
        { key: "香港 JETCO ATM 取现", val: "HK$0 免费" }
      ],
      rewards: [
        { key: "多币种消费", val: "寰球钱包提前换好外币消费 0 手续费" },
        { key: "消费活动", val: "App 不定期推出周末/海外签账回赠活动" }
      ],
      tips: "消费前先在 WeLab App 的「寰球钱包」里换好对应币种，即可彻底省掉 1.95% 外币手续费。",
      officialUrl: "https://www.welab.bank/"
    }
  ],

  elebank: [
    {
      id: "elebank-visa-debit",
      name: "EleBank 大象银行 Visa 白金借记卡",
      type: "借记卡",
      network: "Visa",
      tier: "白金借记卡",
      faceImage: "./public/cards/elebank-visa-debit.jpg",
      gradient: "linear-gradient(135deg,#4c1d95,#1e293b)",
      tagline: "原天星银行升级！免年费、可选卡面、内置安心虚拟卡",
      annualFee: "HK$0 免年费",
      mainlandEligible: "可以！内地居民在港通过 EleBank App 线上申请（2026年10月起新开户需 ≥10 万港币境外资产证明）。",
      applyReq: [
        "年满 18 周岁，持有效中国内地居民身份证与港澳通行证",
        "开户时须身处香港境内，并按最新规定提供 ≥HK$10 万境外资产证明"
      ],
      pros: [
        "免年费、无账户管理费，支持港币/美元/人民币多币种",
        "支持自选卡面与独立「安心虚拟卡」用于海外网购防盗刷",
        "大象银行支持「内地汇款」30 港币直达微信钱包/支付宝（微信首次免手续费）"
      ],
      cons: [
        "2026 年 10 月起新开户提高了境外资产证明门槛（已开老户不受影响）",
        "外币交易手续费按最新官方收费表执行"
      ],
      fees: [
        { key: "年费 / 账户管理费", val: "HK$0 全免" },
        { key: "外币交易手续费", val: NOTE },
        { key: "内地汇款至微信/支付宝", val: "HK$30 / 笔（微信通道首次免费）" }
      ],
      rewards: [
        { key: "安心虚拟卡", val: "网购可随时锁定/更换虚拟卡号保护资金安全" },
        { key: "现金宝生息", val: "账户闲置资金可联动生息（" + NOTE + "）" }
      ],
      tips: "海外订阅软件强烈建议用大象的「安心虚拟卡」，防盗刷且可随时限额。",
      officialUrl: "https://www.elebank.com/"
    }
  ],

  cncbi: [
    {
      id: "cncbi-motion",
      name: "信银国际 Motion 信用卡",
      type: "信用卡",
      network: "Mastercard",
      tier: "白金卡",
      faceImage: "./public/cards/cncbi-motion.jpg",
      gradient: "linear-gradient(135deg,#be123c,#1e293b)",
      tagline: "网购及食肆高达 6% 现金回赠！年薪门槛仅 HK$9.6 万",
      annualFee: "首年免年费，次年 HK$1,800（通常可致电/App 申请豁免）",
      mainlandEligible: "香港居民年薪 HK$96,000 起；内地居民可预约信银国际香港线下网点开户并配定期资产尝试申请。",
      applyReq: [
        "年满 18 周岁",
        "香港居民年薪要求仅 HK$96,000 或以上",
        "内地居民目前需通过官网预约赴港线下网点办理信银国际账户（线上已关闭）"
      ],
      pros: [
        "网上购物及餐厅食肆消费享高达 6% 现金回赠（全港顶级食肆网购卡之一）",
        "门槛亲民（年薪仅 HK$9.6 万），且回赠直接抵扣账单",
        "新客迎新外币签账常叠加高达 10% 限时回赠"
      ],
      cons: [
        "每月 6% 额外回赠设有上限（约 HK$200/月，即月刷约 HK$3,600 封顶）",
        "外币交易收 1.95% 手续费"
      ],
      fees: [
        { key: "年费", val: "HK$1,800（首年免，次年可致电豁免）" },
        { key: "外币交易手续费", val: "1.95%" },
        { key: "免息还款期", val: "最长约 56 天" }
      ],
      rewards: [
        { key: "网购及食肆消费", val: "高达 6% 现金回赠（设月度上限）" },
        { key: "一般签账", val: "0.55% 现金回赠" }
      ],
      tips: "每月吃饭和网购刷满约 HK$3,600 就能稳拿满额 HK$200 现金回赠，性价比极高。",
      officialUrl: "https://www.cncbinternational.com/personal/credit-cards/motion/sc/index.html"
    },
    {
      id: "cncbi-gba-credit",
      name: "信银国际大湾区双币信用卡",
      type: "信用卡",
      network: "银联 UnionPay",
      tier: "银联双币白金",
      faceImage: "./public/cards/cncbi-gba-credit.jpg",
      gradient: "linear-gradient(135deg,#9f1239,#b45309)",
      tagline: "0外币费 + 内地微信/支付宝/云闪付消费高达 4% 现金回赠",
      annualFee: "首年免年费，次年 HK$1,800（可致电豁免）",
      mainlandEligible: "香港居民年薪 HK$96,000 起；内地居民可预约信银国际香港线下网点配合资产申请。",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$96,000 或以上",
        "支持绑定微信支付、支付宝与云闪付消费"
      ],
      pros: [
        "一卡双币（港币 + 人民币），内地消费免收外币交易手续费",
        "绑定微信/支付宝/云闪付在大湾区及内地消费享高达 4% 现金回赠"
      ],
      cons: [
        "4% 高回赠设每月上限，且仅限银联网络"
      ],
      fees: [
        { key: "年费", val: "HK$1,800（首年免，次年可申请豁免）" },
        { key: "外币交易手续费", val: "HK$0 全免（人民币消费直扣人民币账户）" }
      ],
      rewards: [
        { key: "内地/大湾区移动支付", val: "高达 4% 现金回赠（" + NOTE + "）" },
        { key: "本地消费", val: "0.4% 基础回赠" }
      ],
      tips: "信银国际两张神卡搭配：本地网购吃饭刷 Motion（6%），回内地刷大湾区双币卡（4% 且免外币费）！",
      officialUrl: "https://www.cncbinternational.com/personal/credit-cards/gba/sc/index.html"
    }
  ],

  dahsing: [
    {
      id: "dahsing-oneplus",
      name: "大新 ONE+ 信用卡",
      type: "信用卡",
      network: "Mastercard",
      tier: "白金卡",
      faceImage: "./public/cards/dahsing-oneplus.jpg",
      gradient: "linear-gradient(135deg,#1d4ed8,#0f172a)",
      tagline: "首 2 年免年费！全港无脑 1% 无上限现金回赠",
      annualFee: "首 2 年免年费，其后 HK$1,800（可向银行申请豁免）",
      mainlandEligible: "香港居民年薪 HK$15 万（香港大专生免入息证明）；内地居民可结合大新香港户口与资产申请。",
      applyReq: [
        "年满 18 周岁，香港在职人士年薪要求约 HK$150,000",
        "香港全日制大专/大学生凭学生证可免年薪要求申请学生版"
      ],
      pros: [
        "少见的「首 2 年直接免年费」，前两年零养卡烦恼",
        "不限商户类别、无最低消费要求、无上限 1% 现金回赠",
        "支持大新银行丰富的本地餐饮与电商折扣"
      ],
      cons: [
        "1% 比例略低于 Simply Cash 的 1.5%",
        "外币交易收 1.95% 手续费"
      ],
      fees: [
        { key: "年费", val: "首 2 年免年费，其后 HK$1,800（可申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "全场景消费", val: "1% 无上限现金回赠" },
        { key: "迎新优惠", val: "新客达标常送现金回赠或礼券（" + NOTE + "）" }
      ],
      tips: "适合大新银行老客户或香港在校大学生当作第一张无脑 1% 现金回赠卡。",
      officialUrl: "https://www.dahsing.com/html/tc/credit_card/card_info/one_plus.html"
    }
  ],

  dbs: [
    {
      id: "dbs-black-world",
      name: "星展 DBS Black World Mastercard",
      type: "信用卡",
      network: "Mastercard",
      tier: "世界卡 World",
      faceImage: "./public/cards/dbs-black-world.jpg",
      gradient: "linear-gradient(135deg,#18181b,#dc2626)",
      tagline: "经典黑色里数神卡！积分永不过期、4大航司免手续费任换",
      annualFee: "首年免年费，次年 HK$2,000（可在 DBS Card+ App 智能助理一键申请豁免）",
      mainlandEligible: "香港居民年薪 HK$24 万起；内地居民开立星展丰盛理财（Treasures，资产 ≥HK$100 万）通常可由客户经理协助办理。",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$240,000 或以上",
        "内地高净值客户可通过星展丰盛理财资产通道申请"
      ],
      pros: [
        "DBS$ 积分永久不过期，兑换亚洲万里通/新航/英航/凤凰知音全免手续费",
        "海外外币签账低至 HK$4 = 1 里，本地签账 HK$6 = 1 里",
        "DBS Card+ App 内「digibot」自助申请免年费极其丝滑"
      ],
      cons: [
        "外币交易收 1.95% 手续费",
        "基础本地 HK$6/里在日常消费中略逊于专项类别卡"
      ],
      fees: [
        { key: "年费", val: "HK$2,000（首年免，次年可在 App 一键申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" },
        { key: "里数兑换手续费", val: "HK$0 全免" }
      ],
      rewards: [
        { key: "海外外币签账", val: "HK$4 = 1 里（迎新期常低至 HK$2/里）" },
        { key: "香港本地签账", val: "HK$6 = 1 里" },
        { key: "积分有效期", val: "永久有效，可随时灵活换 4 大航司" }
      ],
      tips: "收到次年年费账单时，直接在 DBS Card+ App 点右上角 digibot 输入「费用豁免」即可秒办。",
      officialUrl: "https://www.dbs.com.hk/personal-zh/credit-cards/credit-cards/black-mc"
    },
    {
      id: "dbs-eminent",
      name: "星展 DBS Eminent Visa Signature / 白金卡",
      type: "信用卡",
      network: "Visa",
      tier: "Visa Signature / 白金",
      faceImage: "./public/cards/dbs-eminent.jpg",
      gradient: "linear-gradient(135deg,#991b1b,#1f2937)",
      tagline: "餐饮/健身/医疗/运动服饰高达 5% 现金回赠！",
      annualFee: "Signature HK$2,000 / 白金 HK$1,800（首年免，次年 App 可申请豁免）",
      mainlandEligible: "香港居民白金年薪 HK$15 万 / Signature HK$36 万；内地用户需配星展资产通道。",
      applyReq: [
        "年满 18 周岁",
        "Visa Platinum 年薪要求 HK$150,000+；Visa Signature 年薪要求 HK$360,000+",
        "申请 Signature 若未达年薪门槛，银行常自动降级批核 Platinum"
      ],
      pros: [
        "餐饮、健身中心、运动服饰及医疗服务享高达 5% 现金回赠（单笔 ≥HK$300）",
        "其他一般零售消费亦享 1% 回赠，适合看重健康与医疗消费的人群"
      ],
      cons: [
        "5% 高回赠要求单笔消费满 HK$300 且设月度签账上限",
        "外币交易收 1.95% 手续费"
      ],
      fees: [
        { key: "年费", val: "首年免（Signature HK$2,000 / 白金 HK$1,800，次年 App 可申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "餐饮/医疗/健身/运动", val: "单笔 ≥HK$300 享 5% 现金回赠（Signature 月上限 HK$8,000）" },
        { key: "其他零售签账", val: "1% 现金回赠" }
      ],
      tips: "在香港看私家诊所、体检或吃大餐（单笔超 HK$300）时刷 Eminent 拿 5% 非常香。",
      officialUrl: "https://www.dbs.com.hk/personal-zh/credit-cards/credit-cards/eminent-card"
    },
    {
      id: "dbs-live-fresh",
      name: "星展 DBS Live Fresh 信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "白金卡 · 自选5%",
      faceImage: "./public/cards/dbs-live-fresh.jpg",
      gradient: "linear-gradient(135deg,#0ea5e9,#1e293b)",
      tagline: "网购外币高达 6% + 每月自由切换 5% 自选类别现金回赠",
      annualFee: "首年免年费，次年 HK$1,800（可通过 DBS digibot 一键豁免）",
      mainlandEligible: "香港居民年薪 HK$15 万起（香港大学生可申）；内地用户需配星展资产通道。",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$150,000 或以上",
        "香港全日制大专/大学生亦可申请学生版"
      ],
      pros: [
        "网上外币签账享高达 6% 现金回赠，网上指定自选类别（旅游/娱乐/时尚/超市等）享 5% 回赠",
        "每月可在 DBS Card+ App 内免费切换一次 5% 自选类别，极度灵活"
      ],
      cons: [
        "5%/6% 额外回赠设每月上限（约 HK$150/月），外币消费收 1.95% 手续费"
      ],
      fees: [
        { key: "年费", val: "HK$1,800（首年免，次年 App 一键申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "网上外币消费", val: "高达 6% 现金回赠（设月上限）" },
        { key: "自选网上类别", val: "高达 5% 现金回赠（每月可在 App 切换类别）" }
      ],
      tips: "网购订机票酒店或买海外数码产品前，先在 DBS Card+ App 把自选类别切过去，立拿 5%~6%！",
      officialUrl: "https://www.dbs.com.hk/personal-zh/credit-cards/credit-cards/live-fresh"
    },
    {
      id: "dbs-compass-visa",
      name: "星展 DBS COMPASS VISA 信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "超市日常神卡",
      faceImage: "./public/cards/dbs-compass-visa.jpg",
      gradient: "linear-gradient(135deg,#2563eb,#0f172a)",
      tagline: "香港百佳超市/屈臣氏/淘宝神器！逢周三百佳消费最高 8% 回赠",
      annualFee: "首年免年费，次年 HK$1,800（可通过 DBS digibot 一键豁免）",
      mainlandEligible: "香港居民年薪 HK$15 万起；内地居民一般需配星展资产通道申请。",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$150,000 或以上"
      ],
      pros: [
        "全港超市消费经典神卡：逢周三在百佳/TASTE/FUSION 等消费享高达 8% COMPASS Dollar 回赠",
        "淘宝/百佳/屈臣氏等常有独家立减及 1% 无上限回赠"
      ],
      cons: [
        "一般非特约商户基础回赠仅 0.4%"
      ],
      fees: [
        { key: "年费", val: "HK$1,800（首年免，次年 App 一键豁免）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "周三百佳超市", val: "单笔满额享高达 8% COMPASS Dollar 回赠" },
        { key: "指定超市/大众商户", val: "1% COMPASS Dollar" }
      ],
      tips: "常在香港生活逛百佳超市的话，周三刷 COMPASS VISA 囤货非常省钱。",
      officialUrl: "https://www.dbs.com.hk/personal-zh/credit-cards/credit-cards/compass-visa"
    }
  ],

  citi: [
    {
      id: "citi-global-debit",
      name: "花旗环球钱包扣账卡 (Citibank Global Wallet Debit)",
      type: "扣账卡",
      network: "Mastercard",
      tier: "Citigold 私人客户",
      faceImage: "./public/cards/citi-global-debit.jpg",
      gradient: "linear-gradient(135deg,#003b70,#0284c7)",
      tagline: "12种外币0费直扣 + 全球花旗ATM免费取现 + Citigold 尊享体验",
      annualFee: "HK$0 免年费（须持有花旗香港 Citigold 等账户）",
      mainlandEligible: "可以！内地居民预约赴港线下开立花旗国际个人银行（门槛 HK$150 万）后即可免费配置。",
      applyReq: [
        "年满 18 周岁，通过花旗香港国际个人银行（IPB / Citigold）线下开立账户",
        "内地居民开户资产门槛通常为 HK$1,500,000（或等值美元）"
      ],
      pros: [
        "内置 Citi Global Wallet，12 种主流外币直接扣账 0 货币兑换费",
        "全球花旗网络 ATM 取现免费，搭配全球花旗同名免费极速转账体验顶级"
      ],
      cons: [
        "内地居民花旗香港开户资金门槛高达 HK$150 万",
        "属于扣账卡，不累积花旗信用卡积分"
      ],
      fees: [
        { key: "卡年费", val: "HK$0 免年费" },
        { key: "12 种支持外币直扣", val: "HK$0 外币交易费" },
        { key: "全球花旗 ATM 取现", val: "HK$0 免费" }
      ],
      rewards: [
        { key: "全球资金调度", val: "花旗全球速汇同名账户即时免费互转" },
        { key: "外币消费", val: "支持美元/港币/欧元/英镑/日元等 12 种货币零损耗直刷" }
      ],
      tips: "高净值玩家开完花旗香港 Citigold 后，用它做美元/外币直接消费和全球调拨极其体面。",
      officialUrl: "https://www.citibank.com.hk/chinese/banking/citigold/"
    },
    {
      id: "citi-cashback",
      name: "花旗 Citi Cash Back 信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "Visa 白金",
      faceImage: "./public/cards/citi-cashback.jpg",
      gradient: "linear-gradient(135deg,#0284c7,#ef4444)",
      tagline: "全球食肆/酒店/外币无上限 2% 现金回赠，自动抵扣账单",
      annualFee: "首年免年费，次年 HK$1,800（可通过 App 或客服申请豁免）",
      mainlandEligible: "香港居民年薪 HK$12 万起；内地居民持有花旗香港 Citigold 资产通常可协助申办。",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$120,000 或以上",
        "内地居民须配合花旗香港 Citigold 资产证明申请"
      ],
      pros: [
        "本地食肆、酒店及全球外币消费享 2% 无上限现金回赠",
        "其他本地签账 1% 现金回赠，每满 HK$200 自动回赠抵扣月结单无需手动换领"
      ],
      cons: [
        "外币交易收 1.95% 手续费（2% 回赠基本刚好打平外币费）",
        "次年需主动在 App 或致电申请豁免年费"
      ],
      fees: [
        { key: "年费", val: "HK$1,800（首年免，次年可申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "全球食肆 / 酒店 / 外币", val: "2% 无上限现金回赠" },
        { key: "一般本地消费", val: "1% 无上限现金回赠" }
      ],
      tips: "回赠自动入账不操心，香港外出聚餐和订酒店刷它非常省心。",
      officialUrl: "https://www.citibank.com.hk/chinese/credit-cards/cash-back-card/"
    },
    {
      id: "citi-prestige",
      name: "花旗 Citi Prestige 信用卡",
      type: "信用卡",
      network: "Mastercard",
      tier: "世界之极 World Elite",
      faceImage: "./public/cards/citi-prestige.jpg",
      gradient: "linear-gradient(135deg,#0f172a,#334155)",
      tagline: "顶级高端金属商旅卡！全球酒店住 4 付 3 + 无限次贵宾室 + 每年送 3 万里",
      annualFee: "HK$3,800 / 年（硬性收取不设豁免，但每年自动赠 36 万分 ≈ 30,000 里数回本）",
      mainlandEligible: "香港居民年薪 HK$60 万起，或花旗香港 Citigold / 私人银行客户可由专属经理递交申请。",
      applyReq: [
        "年满 18 周岁",
        "香港居民年薪要求 HK$600,000 或以上，或为 Citigold / 花旗私人客户"
      ],
      pros: [
        "全球任意酒店连续入住 4 晚免费送第 4 晚（住 4 付 3，高端酒店住一次即回本！）",
        "无限次免费使用全球 Priority Pass 机场贵宾室 + 免费多程旅游保险",
        "每年缴年费自动返赠 360,000 积分（约 30,000 航空里数），积分永不过期"
      ],
      cons: [
        "年费 HK$3,800 不可豁免，适合每年至少住 1-2 次高端酒店的商旅/高净值人群"
      ],
      fees: [
        { key: "年费", val: "HK$3,800 / 年（不设豁免，续年赠 36 万积分回本）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "酒店神权益", val: "全球酒店连住 4 晚免第 4 晚房费（不限次数）" },
        { key: "外币 / 本地消费", val: "外币低至 HK$4/里，本地 HK$6/里" },
        { key: "机场贵宾室", val: "全年无限次免费进入 Priority Pass 贵宾室" }
      ],
      tips: "只要每年住一次 4 晚五星酒店（如四季/安缦/丽思卡尔顿），省下的一晚房费就远超 HK$3,800 年费！",
      officialUrl: "https://www.citibank.com.hk/chinese/credit-cards/prestige-card/"
    },
    {
      id: "citi-premiermiles",
      name: "花旗 Citi PremierMiles 信用卡",
      type: "信用卡",
      network: "Visa",
      tier: "Visa Signature 里数卡",
      faceImage: "./public/cards/citi-premiermiles.jpg",
      gradient: "linear-gradient(135deg,#0f172a,#0284c7)",
      tagline: "积分永不过期 + 每年送 12 次环亚机场贵宾室 + 海外低至 HK$3/里",
      annualFee: "首年免年费，次年 HK$1,800（通常可通过客服/App 申请豁免）",
      mainlandEligible: "香港居民年薪 HK$36 万起；内地居民持花旗香港 Citigold 资产通常可协助申办。",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$360,000 或以上",
        "或持有花旗香港 Citigold 理财资产"
      ],
      pros: [
        "每年送高达 12 次免费环亚机场贵宾室（需满足指定小额签账条件）+ 免费旅游保险",
        "积分永久不过期，可兑换 12+ 家航司与酒店积分，海外签账低至 HK$3 = 1 里"
      ],
      cons: [
        "本地一般签账为 HK$8 = 1 里，平时本地消费不如专门餐饮/网购卡",
        "免费贵宾室需于使用后 30 天内累积本地/海外签账满 HK$5,000"
      ],
      fees: [
        { key: "年费", val: "HK$1,800（首年免，次年可申请豁免）" },
        { key: "外币交易手续费", val: "1.95%" }
      ],
      rewards: [
        { key: "海外外币签账", val: "高达 HK$3 = 1 里（月签满 HK$20,000）；否则 HK$4 = 1 里" },
        { key: "机场贵宾室", val: "每年多达 12 次免费环亚机场贵宾室" }
      ],
      tips: "不想交 Citi Prestige 3800 刚性年费但又想要大量免费机场贵宾室的商旅人士，PremierMiles 是绝佳平替。",
      officialUrl: "https://www.citibank.com.hk/chinese/credit-cards/premiermiles-card/"
    },
    {
      id: "citi-rewards-up",
      name: "花旗 Citi Rewards 银联信用卡",
      type: "信用卡",
      network: "银联 UnionPay",
      tier: "银联钻石 · 移动支付",
      faceImage: "./public/cards/citi-rewards-up.jpg",
      gradient: "linear-gradient(135deg,#0284c7,#0f172a)",
      tagline: "Apple Pay / 云闪付手机支付高达 3X~5X 积分，0外币交易费",
      annualFee: "首年免年费，次年 HK$1,800（通常可申请豁免）",
      mainlandEligible: "香港居民年薪 HK$12 万起；内地居民持花旗香港 Citigold 资产可协助申办。",
      applyReq: [
        "年满 18 周岁，香港居民年薪要求 HK$120,000 或以上"
      ],
      pros: [
        "通过 Apple Pay 等感應式手机支付消费享 3X 积分，积分永久不过期",
        "银联通道免收外币交易手续费，适合内地与香港两地拍卡消费"
      ],
      cons: [
        "积分兑换现金比例相对温和，需配合花旗推广活动放大收益"
      ],
      fees: [
        { key: "年费", val: "HK$1,800（首年免，次年可申请豁免）" },
        { key: "外币交易手续费", val: "HK$0（银联通道）" }
      ],
      rewards: [
        { key: "手机感应支付 (Apple Pay等)", val: "高达 3X 积分（积分永不过期）" },
        { key: "一般签账", val: "1X 积分" }
      ],
      tips: "适合已有花旗账户、习惯在内地与香港用 Apple Pay / 银联免外币费刷卡的用户。",
      officialUrl: "https://www.citibank.com.hk/chinese/credit-cards/rewards-unionpay-card/"
    }
  ]
};
