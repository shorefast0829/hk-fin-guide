/**
 * ============================================================================
 * ⭐ 站长专属配置文件：开户福利 6 大平台（按 2026-12-20 最新 docx 文档精确更新）
 * ----------------------------------------------------------------------------
 * 1. 众安银行 (ZA Bank)         —— 联系站长获取邀请码（备注任务几）· 最高个人返利 555 HKD（三选一）
 * 2. 平安数字银行 (PAObank)     —— 邀请码 P4RISR · 个人返利 255 HKD
 * 3. 盈立证券 (uSMART HK)       —— 先走链接 + 再填码 vfize · 个人返利 350 HKD
 * 4. 复星国际证券 (星财富)       —— 先走链接 + 再填码 QWGRDJ · 个人返利 350 HKD
 * 5. 腾达证券 (GigaMoney)       —— 先走链接 + 再填码 XD5XUUQQ · 个人返利 400 HKD
 * 6. 蚂蚁银行(澳门) (Ant Macao) —— 邀请码 LP4EUJ6H · 个人返利 400 HKD
 * ============================================================================
 */

export const SITE_OWNER = {
  brandName: "shorefast · 港澳银行 & 港美券商严选指南",
  brandSlogan: "17家内地可开港澳银行 · 14大持牌券商 · 跨境支付通汇率计算",
  wechatId: "Lzl17285712750",
  xianyuId: "shorefast",
  mustContactNotice: "所有返利活动请务必【先联系站长确认】再进行注册开户操作！",
  tradeSafetyNotice: "微信（Lzl17285712750）仅用来开户交流答疑，绝不涉及任何金钱交易；所有返利结算交易全程在【闲鱼平台（用户名：shorefast）】担保进行！",
  rebateDisclaimer: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
  antiLossRules: [
    {
      step: "先联站长再操作",
      desc: "加微信 Lzl17285712750 确认名额与防丢单细节（众安邀请码需联系站长获取并备注任务几）"
    },
    {
      step: "先走链接再填码",
      desc: "盈立/复星/腾达务必先使用专属邀请链接注册，再按要求填入邀请码"
    },
    {
      step: "闲鱼担保结算",
      desc: "个人返利全程在闲鱼（用户名：shorefast）结算，不含系统自动发放的奖励"
    }
  ]
};

export const PROMO_LIST = [
  {
    id: "promo-zabank",
    targetType: "bank",
    targetId: "zabank",
    platformName: "众安银行 (ZA Bank)",
    shortFilterLabel: "众安 最高555",
    logoText: "ZA",
    logoGradient: "linear-gradient(135deg, #10b981, #059669)",
    badge: "🏦 港卡必开 · 最高个人返利 555 HKD",
    inviteMode: "contact_owner", // 特殊：众安邀请码需联系站长获取，添加时备注任务几
    inviteCode: "",
    inviteLink: "",
    officialReward: "美光 (MU) 30美元股票券 + 现金回赠券 + 14天最高2w定存20%加息券",
    ownerRebate: "最高 555 HKD（三选一）",
    rebateNote: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
    shortPromoHint: "联系站长领码 · 最高返555 HKD",
    personalTasks: [
      {
        title: "任务一（返 188 HKD）",
        summary: "无需做任何任务和入金，只需开户成功即可！"
      },
      {
        title: "任务二（返 333 HKD）",
        summary: "需要入金 1,030 HKD，然后持有股票和基金（港股美股二选一，基金必须买）：",
        bullets: [
          "港股推荐：国美零售 (HK·00493) 买 1,000 股共 10 港币 + 手续费 18 = 28 港币",
          "美股推荐：AITXD 花费不到 0.1 美元 + 手续费 2 美元 ≈ 18 港币（总花费不到 20 港币；货币转换时最低转换 5 美元）",
          "基金必买：只需买 1 港元无其他费用（推荐：泰康开泰港元货币 HKD (A Acc) · HK0000773033）"
        ],
        images: [
          { src: "./public/promos/za-gome.png", caption: "港股推荐：国美零售 (HK·00493)" },
          { src: "./public/promos/za-aitx.png", caption: "美股推荐：AITXD (US·AITXD)" },
          { src: "./public/promos/za-fund.png", caption: "基金推荐：泰康开泰港元货币 HKD (A Acc)" }
        ]
      },
      {
        title: "任务三（返 555 HKD · 第2天完成333 + 第14天完成222）",
        summary: "需要入金 10,300 HKD（全部用于购买股票和基金），前提要求总持仓必须大于 10,000 港币（港股美股均可）：",
        bullets: [
          "股票推荐：03152 博时港元（14天内稳健盈利型参考），以约 10,280 购入 9 股 + 18 港币手续费 = 10,298 港元（记得勾选 100 HKD 回赠券，系统当天会返还 100 港币现金到余额）",
          "持有满 14 天后系统会赠送 30 美元美光科技 (MU) 股票，兑换后直接卖掉即可",
          "基金同样买 1 港元：泰康开泰港元货币 HKD (A Acc)"
        ],
        images: [
          { src: "./public/promos/za-bosera.png", caption: "推荐标的：03152 博时港元" },
          { src: "./public/promos/za-fund.png", caption: "基金推荐：泰康开泰港元货币 HKD (A Acc)" }
        ]
      }
    ],
    systemRewardsText: [
      "美光科技 (MU) 指定美股兑换券 USD 30.00（豁免兑换/持有/卖出股票费用）",
      "多张股票现金回赠券（HKD 100 / 200 / 340 等）与基金持仓回赠券（HKD 30 / 60 / 200 / 780 等，以 App 券包为准）",
      "14 天最高 2 万元定存，享 14 天年利率 20% 优惠券"
    ],
    systemRewardImages: [
      { src: "./public/promos/za-sys-1.png", caption: "众安系统奖励：美光股票券与回赠券明细" },
      { src: "./public/promos/za-sys-2.png", caption: "众安系统奖励：基金与股票现金回赠券" }
    ],
    noticeBullets: [
      "众安邀请码需联系站长（微信：Lzl17285712750）获取，添加好友时请务必备注【众安任务几】（任务一 / 任务二 / 任务三）！",
      "以上三个个人返利任务只能选一个参与，个人返利全程在闲鱼（shorefast）担保结算。"
    ],
    tips: "众安邀请码需联系站长获取，添加时备注众安任务几！"
  },
  {
    id: "promo-paobank",
    targetType: "bank",
    targetId: "paobank",
    platformName: "平安数字银行 (PAObank)",
    shortFilterLabel: "平安 HK$255",
    logoText: "PAO",
    logoGradient: "linear-gradient(135deg, #ea580c, #f59e0b)",
    badge: "🏦 高息数字行 · 个人返利 255 HKD",
    inviteMode: "code_only",
    inviteCode: "P4RISR",
    inviteLink: "",
    officialReward: "最高 1,050 HKD（入金 50,000 送 200 + 1个月20%定存收益约 850）",
    ownerRebate: "个人返利 255 HKD",
    rebateNote: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
    shortPromoHint: "邀请码 P4RISR · 个人返利255 HKD",
    personalTasks: [
      {
        title: "开户达标（返 255 HKD）",
        summary: "只需填入邀请码 P4RISR 开户成功即可（记得用复制粘贴，避免手输错误）。"
      }
    ],
    systemRewardsText: [
      "最高 1,050 HKD 系统奖励：入金 50,000 HKD 系统给 200 HKD 现金回赠 + 1 个月港元定存 20% p.a. 收益（50,000 × 0.2 / 365 × 31 ≈ 850 HKD），合计约 1,050 HKD（*以 App 最新期限与条款为准）"
    ],
    systemRewardImages: [
      { src: "./public/promos/pao-sys-1.png", caption: "平安数字银行好友限时奖励活动图" }
    ],
    noticeBullets: [
      "由于系统偶有吞邀请码的现象，填写邀请码时如旁边有第二部手机或朋友，强烈建议拍一张填入邀请码 P4RISR 的照片留证，万一漏发可联系官方客服补发（吞码问题站长无法代为处理）。",
      "记得直接使用上方复制粘贴按钮填写 P4RISR。"
    ],
    tips: "填邀请码 P4RISR 建议拍照留证，防系统吞码！"
  },
  {
    id: "promo-usmart",
    targetType: "broker",
    targetId: "usmart",
    platformName: "盈立证券 (uSMART HK)",
    shortFilterLabel: "盈立 HK$350",
    logoText: "盈立",
    logoGradient: "linear-gradient(135deg, #4f46e5, #0ea5e9)",
    badge: "📈 顶流港美券商 · 个人返利 350 HKD",
    inviteMode: "link_and_code",
    inviteCode: "vfize",
    inviteLink: "https://hk.usmarttrade.com/u/1-0200C0GD2x",
    officialReward: "0.5~1股 DRAM.US + HK$60打新券 + 30天纳指报价 + HK$140新人券 + 6个月奖赏券",
    ownerRebate: "个人返利 350 HKD",
    rebateNote: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
    shortPromoHint: "先走链接+填码 vfize · 个人返利350 HKD",
    personalTasks: [
      {
        title: "开户入金达标（返 350 HKD）",
        summary: "需要入金 10,001 港币并在开户后维持 1 天。由于系统奖励发送到邀请人是 14 个工作日内（不是次日发），所以最多需要等待 14 天，望理解！"
      }
    ],
    systemRewardsText: [
      "首次存入 HK$10,000：0.5 股 Roundhill Memory ETF (DRAM.US)（香港地区新客再多 0.5 股共 1 股）",
      "HK$60 打新减免券 + 30 天纳斯达克串流报价 + 新人礼包 HK$140 uSMART 奖赏现金券",
      "6 个月存放置换奖赏券：香港地区存入 3,000 享 HK$50×6，存入 20,000 享 HK$200×6；非香港地区存入 10,000 享 HK$50×6（按月交易激活）"
    ],
    systemRewardImages: [
      { src: "./public/promos/usmart-sys-table.png", caption: "盈立 6 个月奖赏现金券档位表" },
      { src: "./public/promos/usmart-sys-dram.png", caption: "DRAM.US 股票奖励" },
      { src: "./public/promos/usmart-sys-ipo.png", caption: "HK$60 打新减免券" },
      { src: "./public/promos/usmart-sys-welcome.png", caption: "30天纳斯达克报价与 HK$140 新人礼包" }
    ],
    noticeBullets: [
      "务必先使用上方专属邀请链接注册，再回到 App 登录继续操作开户！",
      "【关键避坑】下方第 1 张图（注册输入手机号页面“使用邀请码”弹窗）必须填写站长邀请码 vfize！",
      "【关键避坑】下方第 2 张图（开户第 4 步账户选择页“是否有客户经理/邀请码”）一定不能填写邀请码！否则会被算作盈立内部经理，站长获取不了任何返利！"
    ],
    noticeImages: [
      { src: "./public/promos/usmart-note-right.png", caption: "✅ 这张页面需要填写站长邀请码 vfize" },
      { src: "./public/promos/usmart-note-wrong.png", caption: "❌ 这张页面一定不能填写邀请码！" }
    ],
    tips: "盈立先走链接，注册页填 vfize，开户第 4 步千万别填码！"
  },
  {
    id: "promo-fosun",
    targetType: "broker",
    targetId: "fosun",
    platformName: "复星国际证券 (星财富)",
    shortFilterLabel: "复星 HK$350",
    logoText: "复星",
    logoGradient: "linear-gradient(135deg, #d97706, #b45309)",
    badge: "📈 终生0佣+美债全免 · 个人返利 350 HKD",
    inviteMode: "link_and_code",
    inviteCode: "QWGRDJ",
    inviteLink: "https://h5.fotechwealth.com/pages/startAccount.html?channel=040003&aeCode=B2&invitationCode=QWGRDJ&langType=zhCn",
    officialReward: "入金达标最高 HK$70,000 卡券 + 现金通收益 + 期权交易赢奖金最高 10 万 HKD",
    ownerRebate: "个人返利 350 HKD",
    rebateNote: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
    shortPromoHint: "先走链接+填码 QWGRDJ · 个人返利350 HKD",
    personalTasks: [
      {
        title: "开户入金达标（返 350 HKD）",
        summary: "需要入金 10,001 港币并存放 31 天即可结算。"
      }
    ],
    systemRewardsText: [
      "现金通（即定期/货币基金存款，具体以 App 内查看为准）入金达标奖励：10万送300卡券（预估综合0.41万+）、20万送800、50万送1,500、100万送3,000、500万送15,000、1,000万送35,000、2,000万送70,000",
      "交易期权赢奖金活动：按期权交易张数梯度奖励（100张 10HKD、500张 100HKD …… 最高 120,000张 100,000HKD）"
    ],
    systemRewardImages: [
      { src: "./public/promos/fosun-sys-1.png", caption: "复星入金达标卡券与现金通收益表" },
      { src: "./public/promos/fosun-sys-2.png", caption: "复星期权交易梯级奖金表" }
    ],
    noticeBullets: [
      "先使用上方专属邀请链接注册，再填写邀请码 QWGRDJ 即可完成绑定。",
      "现金通类似稳健定存/货基收益，具体收益规则请在星财富 App 内查看。"
    ],
    tips: "先用专属链接注册，再填入 QWGRDJ！"
  },
  {
    id: "promo-tengda",
    targetType: "broker",
    targetId: "tengda",
    platformName: "腾达证券 (GigaMoney)",
    shortFilterLabel: "腾达 HK$400",
    logoText: "腾达",
    logoGradient: "linear-gradient(135deg, #0284c7, #06b6d4)",
    badge: "📈 内地可开户 · 个人返利 400 HKD",
    inviteMode: "link_and_code",
    inviteCode: "XD5XUUQQ",
    inviteLink: "https://gigamoney.activity.wbrks.com/pages/winner/19690/index.html?app_id=winner&org_id=1&account_channel=hk_winner&lang=zh-HK&invite-code=XD5XUUQQ&utm_source=winner_app_share",
    officialReward: "港美股终生免佣 + 最高 4 股 ANT.US (Anthropic) + 6% 货基加息180天",
    ownerRebate: "个人返利 400 HKD",
    rebateNote: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
    shortPromoHint: "先走链接+填码 XD5XUUQQ · 个人返利400 HKD",
    personalTasks: [
      {
        title: "开户入金达标（返 400 HKD）",
        summary: "中国内地居民可开户！入金 10,001 HKD 并存放 2 天即可达标。"
      }
    ],
    systemRewardsText: [
      "港美股终生免佣（活动期内累计净入金达 HKD 10,000 即享）",
      "ANT.US (Anthropic 股票) 送不停：净入金 ≥2万送 1 股、≥10万送 2 股、≥30万送 4 股（30天/90天留存分批发放）",
      "6% 货币基金加息：连续 180 天，最高约 HKD 296（加息本金上限 HKD 10,000）"
    ],
    systemRewardImages: [
      { src: "./public/promos/tengda-sys-1.png", caption: "腾达证券官方迎新奖励详情" }
    ],
    noticeBullets: [
      "务必先使用上方专属邀请链接注册并下载 App，然后在填写手机号时会出现邀请码填写按钮，一定要记得填入 XD5XUUQQ！",
      "留存期内每日累计净入资须维持在对应档位金额或以上。"
    ],
    tips: "先走专属链接注册下载，填手机号时别忘填码 XD5XUUQQ！"
  },
  {
    id: "promo-antbank-mo",
    targetType: "bank",
    targetId: "antbank_mo",
    platformName: "蚂蚁银行(澳门) (Ant Bank)",
    shortFilterLabel: "澳门蚂蚁 HK$400",
    logoText: "澳蚂",
    logoGradient: "linear-gradient(135deg, #2563eb, #06b6d4)",
    badge: "🇲🇴 赴澳必开 · 个人返利 400 HKD",
    inviteMode: "code_only",
    inviteCode: "LP4EUJ6H",
    inviteLink: "",
    officialReward: "0管理费数字账户 + 内置港美股证券迎新福利（受条款约束）",
    ownerRebate: "个人返利 400 HKD",
    rebateNote: "个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长",
    shortPromoHint: "邀请码 LP4EUJ6H · 个人返利400 HKD",
    personalTasks: [
      {
        title: "赴澳开户达标（返 400 HKD）",
        summary: "请先联系站长确认后，人在澳门境内连接本地网络打开 App 开户填入邀请码 LP4EUJ6H。"
      }
    ],
    systemRewardsText: [
      "0 管理费数字账户 + 内置港美股证券迎新福利（系统自动发放，以 App 当期公告为准）"
    ],
    noticeBullets: [
      "所有返利活动请先联系站长确认再操作，人在澳门境内连本地网络开户填入邀请码 LP4EUJ6H。"
    ],
    tips: "赴澳必开，填码 LP4EUJ6H！"
  }
];

export function getPromoByTarget(targetType, targetId) {
  return PROMO_LIST.find((p) => p.targetType === targetType && p.targetId === targetId) || null;
}
