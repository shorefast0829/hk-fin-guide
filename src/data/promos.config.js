/**
 * ============================================================================
 * ⭐ 站长专属配置文件：当前已开通的优惠返利平台、邀请码/邀请链接与返利标准
 * ----------------------------------------------------------------------------
 * 当前仅开通 3 家：
 * 1. 众安银行 (ZA Bank)      —— 仅使用【邀请码】邀请 (inviteMode: "code_only")
 * 2. 盈立证券 (uSMART HK)    —— 必须使用【专属邀请链接】注册 (inviteMode: "link_only")
 * 3. 平安数字银行 (PAObank)  —— 邀请码开户福利 (inviteMode: "code_only")
 *
 * 后续维护说明：
 * 打开本文件修改 inviteCode / inviteLink / ownerRebate 后保存，
 * 双击运行 D:\手机端\publish_update.bat 即可一键更新到公网手机网址！
 * ============================================================================
 */

export const SITE_OWNER = {
  brandName: "港卡港美股 · 严选实操指南",
  brandSlogan: "15家港卡 · 12大券商 · 跨境支付通汇率计算",
  wechatId: "待填写站长微信", // 👈 后续改成你自己的微信号
  telegramOrNote: "使用本站邀请码或专属链接开户达标后，可保留截图联系站长登记核对",
  antiLossRules: [
    {
      step: "认准邀请方式",
      desc: "众安/平安填专属邀请码；盈立证券必须点专属链接注册"
    },
    {
      step: "按规完成开户",
      desc: "人在香港连本地网开数字银行；券商按要求完成同名港卡入金"
    },
    {
      step: "留存开户截图",
      desc: "保留绑定成功与开户达标截图，便于后续核对专属返利"
    }
  ]
};

export const PROMO_LIST = [
  {
    id: "promo-zabank",
    targetType: "bank",
    targetId: "zabank",
    platformName: "众安银行 (ZA Bank)",
    logoText: "ZA",
    logoGradient: "linear-gradient(135deg, #10b981, #059669)",
    badge: "🏦 港卡必开 · 仅凭邀请码",
    inviteMode: "code_only", // 严格仅展示邀请码，不展示邀请链接
    inviteCode: "ZAVIP888", // 👈 后续替换为你自己的众安银行邀请码
    inviteLink: "",
    officialReward: "高息定存加息券礼包 + 消费/投资迎新奖赏（永久 0 管理费 + Visa 实体卡）",
    ownerRebate: "返利标准待公布（先填码锁定资格）", // 👈 后续直接改成具体返利金额如 "额外返现 ¥XX"
    shortPromoHint: "专属邀请码开户领迎新礼",
    minDeposit: "人在香港境内连本地网络，下载官方 ZA Bank App 开户时填入邀请码",
    holdRequirement: "成功批核下户并激活账户（无最低存款强制门槛）",
    settlementTime: "返利标准更新后按达标记录核验结算",
    tips: "众安银行没有网页注册链接，只能通过官方 ZA Bank App 在开户填写资料环节输入上方【邀请码】绑定！"
  },
  {
    id: "promo-usmart",
    targetType: "broker",
    targetId: "usmart",
    platformName: "盈立证券 (uSMART HK)",
    logoText: "盈立",
    logoGradient: "linear-gradient(135deg, #4f46e5, #0ea5e9)",
    badge: "📈 主推券商 · 必须走邀请链接",
    inviteMode: "link_only", // 严格必须走邀请链接注册
    inviteCode: "",
    inviteLink: "https://www.usmart.hk/zh-hk", // 👈 后续替换为你自己的盈立专属邀请开户链接
    officialReward: "新客免佣/超低平台费(HK$12/笔起) + 官方迎新现金券礼包",
    ownerRebate: "返利标准待公布（走专属链接锁定）", // 👈 后续直接改成具体返利标准如 "额外返现 ¥XXX"
    shortPromoHint: "专属邀请链接注册享福利",
    minDeposit: "必须点击上方专属邀请链接完成手机号注册，再完成首笔同名港卡入金（通常 ≥HK$10,000）",
    holdRequirement: "资金留存及交易笔数按当期返利细则执行",
    settlementTime: "返利标准公布及入金留存达标后核验结算",
    tips: "⚠️ 铁律防丢单：盈立证券必须通过【专属邀请链接】打开网页注册手机号！切勿自己先下 App 裸注册，否则无法计入渠道名单！"
  },
  {
    id: "promo-paobank",
    targetType: "bank",
    targetId: "paobank",
    platformName: "平安数字银行 (PAObank)",
    logoText: "PAO",
    logoGradient: "linear-gradient(135deg, #ea580c, #f59e0b)",
    badge: "🏦 高息定存 · 0管理费",
    inviteMode: "code_only",
    inviteCode: "PAOVIP88", // 👈 后续替换为你自己的平安数字银行邀请码
    inviteLink: "",
    officialReward: "新客港元/美元高息定存迎新加息礼遇（永久 0 账户管理费）",
    ownerRebate: "返利标准待公布（先填码锁定资格）", // 👈 后续直接改成具体返利标准
    shortPromoHint: "专属邀请码享高息迎新",
    minDeposit: "在香港境内下载官方「PAObank 个人银行」App，开户时填入专属邀请码",
    holdRequirement: "成功开立个人数字银行账户并按活动要求体验定存/储蓄",
    settlementTime: "返利标准更新后按达标记录核验结算",
    tips: "中国平安集团旗下香港持牌数字银行，HK$100 即可起存高息定期，空仓期停泊港币神器。"
  }
];

/**
 * 根据平台类型与 ID 查询是否属于当前已开通的 3 家优惠返利平台
 */
export function getPromoByTarget(targetType, targetId) {
  return PROMO_LIST.find((p) => p.targetType === targetType && p.targetId === targetId) || null;
}
