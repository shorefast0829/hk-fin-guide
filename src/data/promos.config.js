/**
 * ============================================================================
 * ⭐ 站长专属配置文件：已开通的 5 大优惠返利平台、邀请链接+邀请码与闲鱼担保结算规则
 * ----------------------------------------------------------------------------
 * 当前开通 5 家：
 * 1. 众安银行 (ZA Bank)         —— 邀请码 V8YS69 · 个人返利 560 港币
 * 2. 平安数字银行 (PAObank)     —— 邀请码 P4RISR · 个人返利 277 港币
 * 3. 蚂蚁银行(澳门) (Ant Macao) —— 邀请码 LP4EUJ6H · 个人返利 400 港币
 * 4. 盈立证券 (uSMART HK)       —— 先走邀请链接 + 再填邀请码 vfize · 个人返利 350 港币
 * 5. 复星国际证券 (星财富)       —— 先走邀请链接 + 再填邀请码 QWGRDJ · 个人返利 350 港币
 * ============================================================================
 */

export const SITE_OWNER = {
  brandName: "shorefast · 港澳银行 & 港美券商严选指南",
  brandSlogan: "17家内地可开港澳银行 · 11大持牌券商 · 跨境支付通汇率计算",
  wechatId: "Lzl17285712750",
  xianyuId: "shorefast",
  mustContactNotice: "所有返利活动请务必【先联系站长确认】再进行注册开户操作！",
  tradeSafetyNotice: "微信（Lzl17285712750）仅用来开户交流答疑，绝不涉及任何金钱交易；所有返利结算交易全程在【闲鱼平台（用户名：shorefast）】担保进行！",
  rebateDisclaimer: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
  telegramOrNote: "所有返利活动请先加站长微信交流确认操作细节后再开户，达标后全程通过闲鱼（shorefast）安全结算",
  antiLossRules: [
    {
      step: "先联站长再操作",
      desc: "加微信 Lzl17285712750 确认当期名额与防丢单细节（微信只交流不交易）"
    },
    {
      step: "按规填链接与码",
      desc: "盈立/复星先走专属链接再填邀请码；众安/平安/澳门蚂蚁开户填专属邀请码"
    },
    {
      step: "闲鱼担保结算",
      desc: "个人返利全程在闲鱼（用户名：shorefast）结算，不含官方系统自动发放奖励"
    }
  ]
};

export const PROMO_LIST = [
  {
    id: "promo-zabank",
    targetType: "bank",
    targetId: "zabank",
    platformName: "众安银行 (ZA Bank)",
    shortFilterLabel: "众安 HK$560",
    logoText: "ZA",
    logoGradient: "linear-gradient(135deg, #10b981, #059669)",
    badge: "🏦 港卡必开 · 个人返利 560 港币",
    inviteMode: "code_only",
    inviteCode: "V8YS69",
    inviteLink: "",
    officialReward: "官方迎新加息券/消费投资礼包（系统自动发放，受条款约束）",
    ownerRebate: "个人返利 560 港币",
    rebateNote: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
    shortPromoHint: "邀请码 V8YS69 · 个人返利560港币",
    minDeposit: "请先联系站长确认后，人在香港境内下载官方 ZA Bank App，开户第06屏填入邀请码 V8YS69",
    holdRequirement: "按当期活动要求完成开户及对应达标条件（操作前请先微信联系站长核对）",
    settlementTime: "达标核验后全程在闲鱼（用户名：shorefast）结算，微信不涉及金钱交易",
    tips: "⚠️ 所有返利活动请先联系站长（微信：Lzl17285712750）再操作！众安无网页注册链接，开户务必填入邀请码【V8YS69】，提交后记得顺手点“继续开户”把投资户一并开通。"
  },
  {
    id: "promo-paobank",
    targetType: "bank",
    targetId: "paobank",
    platformName: "平安数字银行 (PAObank)",
    shortFilterLabel: "平安 HK$277",
    logoText: "PAO",
    logoGradient: "linear-gradient(135deg, #ea580c, #f59e0b)",
    badge: "🏦 高息数字行 · 个人返利 277 港币",
    inviteMode: "code_only",
    inviteCode: "P4RISR",
    inviteLink: "",
    officialReward: "官方新客港元高息定存券及现金迎新礼（系统自动发放，受条款约束）",
    ownerRebate: "个人返利 277 港币",
    rebateNote: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
    shortPromoHint: "邀请码 P4RISR · 个人返利277港币",
    minDeposit: "请先联系站长确认后，在香港境内下载「平安数字银行」App，开户时填入邀请码 P4RISR",
    holdRequirement: "按当期活动要求完成开户与入金留存达标（操作前请先联系站长）",
    settlementTime: "达标核验后全程在闲鱼（用户名：shorefast）结算，微信只用来交流不涉及金钱交易",
    tips: "⚠️ 所有返利活动请先联系站长再进行操作！个人返利 277 港币通过闲鱼平台结算，不包含银行系统自动发放的新客奖励，详情请联系站长。"
  },
  {
    id: "promo-antbank-mo",
    targetType: "bank",
    targetId: "antbank_mo",
    platformName: "蚂蚁银行(澳门) (Ant Bank)",
    shortFilterLabel: "澳门蚂蚁 HK$400",
    logoText: "澳蚂",
    logoGradient: "linear-gradient(135deg, #2563eb, #06b6d4)",
    badge: "🇲🇴 赴澳必开 · 个人返利 400 港币",
    inviteMode: "code_only",
    inviteCode: "LP4EUJ6H",
    inviteLink: "",
    officialReward: "0管理费数字账户 + 内置港美股证券迎新福利（系统自动发放，受条款约束）",
    ownerRebate: "个人返利 400 港币",
    rebateNote: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
    shortPromoHint: "邀请码 LP4EUJ6H · 个人返利400港币",
    minDeposit: "请先联系站长确认后，人在澳门境内连接本地网络打开「蚂蚁银行(澳门)」App 开户填入邀请码 LP4EUJ6H",
    holdRequirement: "按当期活动完成开户、证券功能开通及入金达标要求（详情先微信联系站长）",
    settlementTime: "达标核验后全程在闲鱼（用户名：shorefast）结算，微信不涉及金钱交易",
    tips: "⚠️ 所有返利活动请先联系站长再进行操作！人在澳门连本地网填邀请码【LP4EUJ6H】开户，个人返利 400 港币在闲鱼结算，不包含系统自动发放的奖励。"
  },
  {
    id: "promo-usmart",
    targetType: "broker",
    targetId: "usmart",
    platformName: "盈立证券 (uSMART HK)",
    shortFilterLabel: "盈立 HK$350",
    logoText: "盈立",
    logoGradient: "linear-gradient(135deg, #4f46e5, #0ea5e9)",
    badge: "📈 顶流港美券商 · 个人返利 350 港币",
    inviteMode: "link_and_code", // 先使用邀请链接，再填入邀请码！
    inviteCode: "vfize",
    inviteLink: "https://hk.usmarttrade.com/u/1-0200C0c12n",
    officialReward: "邀请好友共享高达 HK$2,880* 精选礼品 Anthropic 及 DRAM.US 股票（*优惠受条款约束）",
    ownerRebate: "个人返利 350 港币",
    rebateNote: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
    shortPromoHint: "先走链接+填码 vfize · 个人返利350港币",
    minDeposit: "请先联系站长确认后，①先点击上方专属邀请链接注册手机号 → ②开户/活动栏再填入邀请码 vfize → 完成同名港卡首笔达标入金",
    holdRequirement: "按当期活动完成首笔入金及资金留存/交易要求（操作前请务必先联系站长）",
    settlementTime: "达标核验后全程在闲鱼（用户名：shorefast）结算，微信只作交流不涉及金钱交易",
    tips: "⚠️ 必看两步防丢单：① 先联系站长确认；② 盈立证券必须【先打开专属邀请链接注册，再填入邀请码 vfize】双重锁定！个人返利 350 港币在闲鱼结算，不包含系统自动发放的奖励。"
  },
  {
    id: "promo-fosun",
    targetType: "broker",
    targetId: "fosun",
    platformName: "复星国际证券 (星财富)",
    shortFilterLabel: "复星 HK$350",
    logoText: "复星",
    logoGradient: "linear-gradient(135deg, #d97706, #b45309)",
    badge: "📈 终生0佣+美债全免 · 个人返利 350 港币",
    inviteMode: "link_and_code", // 先使用邀请链接，再填入邀请码！
    inviteCode: "QWGRDJ",
    inviteLink: "https://h5.fotechwealth.com/pages/login.html#/inviteActivityList",
    officialReward: "新客达标享港美股终生 0 佣金 + 美债0佣0平台费0托管费及官方迎新奖（*优惠受条款约束）",
    ownerRebate: "个人返利 350 港币",
    rebateNote: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
    shortPromoHint: "先走链接+填码 QWGRDJ · 个人返利350港币",
    minDeposit: "请先联系站长确认后，①先点击上方专属邀请链接完成手机号注册 → ②在邀请码栏再填入 QWGRDJ → 完成同名港卡达标入金",
    holdRequirement: "按当期活动完成首笔净入金及留存达标要求（操作前请务必先联系站长）",
    settlementTime: "达标核验后全程在闲鱼（用户名：shorefast）结算，微信只作交流不涉及金钱交易",
    tips: "⚠️ 必看两步防丢单：① 先联系站长确认；② 复星国际证券必须【先使用专属邀请链接打开注册，再填入邀请码 QWGRDJ】！个人返利 350 港币在闲鱼结算，不包含系统自动发放的奖励。"
  }
];

export function getPromoByTarget(targetType, targetId) {
  return PROMO_LIST.find((p) => p.targetType === targetType && p.targetId === targetId) || null;
}
