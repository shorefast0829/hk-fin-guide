/**
 * ============================================================================
 * ⭐ 站长专属配置文件：邀请码、专属开户链接、返利标准与联系方式
 * ----------------------------------------------------------------------------
 * 使用说明：
 * 1. 你以后只需要用记事本或任意代码编辑器打开本文件，修改下方的文字/数字并保存；
 * 2. 本网站采用零编译架构，修改保存后直接刷新网页即可生效！
 * 3. targetId 对应银行或券商的唯一代号，详情页底部会自动读取并展示这里的邀请码与返利。
 * ============================================================================
 */

export const SITE_OWNER = {
  brandName: "港卡港美股 · 严选导航",
  brandSlogan: "15家热门港卡 · 12大持牌券商 · 官方迎新叠加专属返利",
  wechatId: "HK_Rebate_VIP", // 👈 以后改成你自己的微信号，客户可一键复制加你领返利
  telegramOrNote: "添加微信请备注「开户返利 + 平台名称」，核对首笔入金截图后极速结算",
  antiLossRules: [
    {
      step: "先绑邀请码",
      desc: "务必通过本站专属链接注册，或在首次入金前于App内填入专属邀请码"
    },
    {
      step: "达标首笔入金",
      desc: "按活动要求完成首笔净入金（通常 ≥1万港币）并满足留存天数"
    },
    {
      step: "截图领返利",
      desc: "保留开户成功与入金时间截图，联系站长核对后微信/支付宝直接返现"
    }
  ]
};

export const PROMO_LIST = [
  {
    id: "promo-longbridge",
    targetType: "broker",
    targetId: "longbridge",
    platformName: "长桥证券 (Longbridge)",
    logoText: "LB",
    logoGradient: "linear-gradient(135deg, #2563eb, #06b6d4)",
    badge: "🔥 主推高返 · 港美双免佣",
    featured: true,
    inviteCode: "LB888VIP", // 👈 替换为你自己的长桥邀请码
    inviteLink: "https://longbridge.com/hk", // 👈 替换为你自己的长桥专属邀请链接
    officialReward: "港股+美股终生免佣 + HK$400~800 股票现金卡/货币基金礼",
    ownerRebate: "额外返现 ¥350 人民币", // 👈 替换为你给客户的返利标准
    totalValueEst: "综合价值超 HK$1,200+",
    minDeposit: "首笔净入金 ≥ HK$10,000（或等值美元）",
    holdRequirement: "资金留存 30~60 天不出金（账户内正常买卖股票不影响）",
    settlementTime: "入金达标且留存期满/后台确认有效户后 3 个工作日内微信返现",
    tips: "开户注册时或首次入金前在「我的 - 邀请好友/兑换中心」确认已绑定邀请码。"
  },
  {
    id: "promo-usmart",
    targetType: "broker",
    targetId: "usmart",
    platformName: "盈立证券 (uSMART HK)",
    logoText: "uS",
    logoGradient: "linear-gradient(135deg, #4f46e5, #0ea5e9)",
    badge: "⚡ 超低平台费 · 高转化",
    featured: true,
    inviteCode: "USMART88", // 👈 替换为你自己的盈立邀请码
    inviteLink: "https://www.usmart.hk/zh-hk",
    officialReward: "新客免佣优惠 + 现金券礼包 + AI智能投顾体验权益",
    ownerRebate: "额外返现 ¥300 人民币",
    totalValueEst: "综合价值超 HK$850+",
    minDeposit: "首笔净入金 ≥ HK$10,000",
    holdRequirement: "留存 30 天并完成至少 1 笔正股交易",
    settlementTime: "达标核验通过后 T+3 结算返现",
    tips: "盈立港股平台费低至 HK$12/笔，非常适合高频定投与中小资金用户。"
  },
  {
    id: "promo-fosun",
    targetType: "broker",
    targetId: "fosun",
    platformName: "复星国际证券 (星财富)",
    logoText: "复星",
    logoGradient: "linear-gradient(135deg, #d97706, #b45309)",
    badge: "💎 港美0佣 + 美债全免",
    featured: true,
    inviteCode: "FOSUN666", // 👈 替换为你自己的复星证券邀请码
    inviteLink: "https://www.fosunwealth.com",
    officialReward: "港美股终生0佣金 + 美债0佣0平台费0托管费 + 迎新现金券",
    ownerRebate: "额外返现 ¥320 人民币",
    totalValueEst: "综合价值超 HK$900+",
    minDeposit: "首次净入金 ≥ HK$10,000",
    holdRequirement: "留存 30~45 天不出金",
    settlementTime: "达标核对无误后 3 个工作日内返现",
    tips: "复星集团全资持牌，买美债与配置港美股的综合成本极低。"
  },
  {
    id: "promo-futu",
    targetType: "broker",
    targetId: "futu",
    platformName: "富途证券 (富途牛牛)",
    logoText: "富途",
    logoGradient: "linear-gradient(135deg, #f97316, #ea580c)",
    badge: "🏆 港美股顶流 · 必开",
    featured: true,
    inviteCode: "FUTU999", // 👈 替换为你自己的富途兑换码/邀请码
    inviteLink: "https://www.futuhk.com",
    officialReward: "港股一世免佣 + HK$600~1,000 迎新股票卡/现金券/比特币奖赏",
    ownerRebate: "额外返现 ¥300 人民币",
    totalValueEst: "综合价值超 HK$1,300+",
    minDeposit: "首次净入金 ≥ HK$10,000（高阶礼需达 HK$80,000）",
    holdRequirement: "净资产留存 60 天维持达标",
    settlementTime: "留存达标审核后极速返现",
    tips: "务必在**首次入金前**打开富途牛牛 App「活动中心 - 兑换中心」输入兑换码！"
  },
  {
    id: "promo-tiger",
    targetType: "broker",
    targetId: "tiger",
    platformName: "老虎证券 (Tiger Trade)",
    logoText: "老虎",
    logoGradient: "linear-gradient(135deg, #eab308, #ca8a04)",
    badge: "🐯 美股期权王 · 高福利",
    featured: false,
    inviteCode: "TIGER888", // 👈 替换为你自己的老虎邀请码
    inviteLink: "https://www.itigerup.com/hk",
    officialReward: "港股免佣卡 + HK$500~800 美股碎股/代金券礼包",
    ownerRebate: "额外返现 ¥280 人民币",
    totalValueEst: "综合价值超 HK$900+",
    minDeposit: "首次单笔入金 ≥ HK$10,000",
    holdRequirement: "留存 30~60 天并完成规定笔数交易",
    settlementTime: "达标确认后 3 个工作日内返现",
    tips: "注册页面直接填入邀请码即可自动绑定渠道福利。"
  },
  {
    id: "promo-valuable",
    targetType: "broker",
    targetId: "valuable",
    platformName: "华盛证券 (华盛通)",
    logoText: "华盛",
    logoGradient: "linear-gradient(135deg, #ef4444, #dc2626)",
    badge: "🎁 迎新礼包丰厚",
    featured: false,
    inviteCode: "VBKR888", // 👈 替换为你自己的华盛通邀请码
    inviteLink: "https://www.vbkr.com",
    officialReward: "新客免佣额度 + HK$500~900 股票卡及打新优惠券",
    ownerRebate: "额外返现 ¥300 人民币",
    totalValueEst: "综合价值超 HK$1,000+",
    minDeposit: "首笔净入金 ≥ HK$10,000（或 US$1,500）",
    holdRequirement: "留存 30~60 天",
    settlementTime: "官方月结/周结核验后即刻返现",
    tips: "新浪微博旗下持牌券商，打新与港股衍生品工具体验极佳。"
  },
  {
    id: "promo-huatai",
    targetType: "broker",
    targetId: "huatai",
    platformName: "华泰国际 (涨乐全球通)",
    logoText: "涨乐",
    logoGradient: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    badge: "🚀 包月0佣0平台费",
    featured: false,
    inviteCode: "HTZL666",
    inviteLink: "https://www.htsc.com.hk",
    officialReward: "V+会员体验月卡（0佣0平台费）+ 新客基金收益券/股票卡",
    ownerRebate: "额外返现 ¥220 人民币",
    totalValueEst: "综合价值超 HK$650+",
    minDeposit: "首次入金 ≥ HK$10,000",
    holdRequirement: "留存 30 天",
    settlementTime: "核验后 3 个工作日内返现",
    tips: "头部中资华泰证券全资背景，高频交易买张会员月卡连平台费都全免。"
  },
  {
    id: "promo-elephantsec",
    targetType: "broker",
    targetId: "elephantsec",
    platformName: "大象证券 (大象财富/光证数金)",
    logoText: "大象",
    logoGradient: "linear-gradient(135deg, #7c3aed, #4f46e5)",
    badge: "🛡️ 光大系背景",
    featured: false,
    inviteCode: "ELE888",
    inviteLink: "https://www.ebshkdirect.com",
    officialReward: "线上新客免佣优惠期 + 现金迎新礼券",
    ownerRebate: "额外返现 ¥200 人民币",
    totalValueEst: "综合价值超 HK$500+",
    minDeposit: "首笔入金 ≥ HK$10,000",
    holdRequirement: "留存 30 天",
    settlementTime: "审核通过后 3~5 个工作日结算",
    tips: "开户前请确认输入专属邀请码，享受线上低佣优惠费率。"
  },
  {
    id: "promo-zabank",
    targetType: "bank",
    targetId: "zabank",
    platformName: "众安银行 (ZA Bank)",
    logoText: "ZA",
    logoGradient: "linear-gradient(135deg, #10b981, #059669)",
    badge: "🏦 港卡必撸 · 0管理费",
    featured: true,
    inviteCode: "ZAVIP888", // 👈 替换为你自己的众安银行邀请码
    inviteLink: "https://bank.za.group/hk",
    officialReward: "高息定存加息券礼包 + 基金/消费回赠奖赏（最高达数百港币）",
    ownerRebate: "额外红包 ¥50 人民币",
    totalValueEst: "0成本纯白嫖港卡 + Visa实体卡",
    minDeposit: "赴港连本地网络使用邀请码成功开户（无最低存款强制门槛）",
    holdRequirement: "下户成功并激活 ZA Card",
    settlementTime: "开户审核通过后凭邀请成功记录即刻发红包",
    tips: "人在香港连香港流量/Wi-Fi即可5分钟纯线上提交，Visa扣账卡支持邮寄内地！"
  },
  {
    id: "promo-elebank",
    targetType: "bank",
    targetId: "elebank",
    platformName: "大象银行 (EleBank · 原天星)",
    logoText: "大象",
    logoGradient: "linear-gradient(135deg, #0ea5e9, #6366f1)",
    badge: "🏦 富途秒连 · 0管理费",
    featured: false,
    inviteCode: "ELEBANK88", // 👈 替换为你自己的大象银行邀请码
    inviteLink: "https://www.airstarbank.com",
    officialReward: "新客活期高息加息礼遇 + 银证联动权益",
    ownerRebate: "额外红包 ¥38 人民币",
    totalValueEst: "0管理费 + 富途秒级免费互转",
    minDeposit: "人在香港通过 App 输入邀请码完成线上开户",
    holdRequirement: "成功激活账户",
    settlementTime: "核验成功后发放",
    tips: "小米+富途系数字银行，平时炒富途牛牛配这张卡银证转账体验无敌。"
  }
];

/**
 * 辅助工具：根据类型与ID快速查询该平台是否配置了站长优惠活动
 */
export function getPromoByTarget(targetType, targetId) {
  return PROMO_LIST.find((p) => p.targetType === targetType && p.targetId === targetId) || null;
}
