/**
 * 15 家最热门香港银行（港卡）深度结构化数据库
 * 涵盖：传统发钞大行、中资跨境主力行、永久0管理费持牌数字银行
 */

export const BANK_CATEGORIES = [
  { id: "all", label: "全部港卡 (15)" },
  { id: "zero_fee", label: "0管理费首选" },
  { id: "digital", label: "数字银行 (免排队)" },
  { id: "traditional", label: "传统外资/发钞行" },
  { id: "chinese", label: "中资行 (跨境免汇费)" },
  { id: "debit_card", label: "带万事达/Visa卡" }
];

export const BANKS_DATA = [
  {
    id: "hsbc",
    name: "汇丰香港 (HSBC)",
    shortName: "汇丰香港",
    logoText: "HSBC",
    logoGradient: "linear-gradient(135deg, #dc2626, #991b1b)",
    typeBadge: "发钞大行 · 港卡之王",
    badgeStyle: "badge-rose",
    categories: ["traditional", "debit_card"],
    friendlyScore: "⭐⭐⭐⭐⭐ 主力必开",
    accountTier: "HSBC One / 卓越理财 (Premier)",
    managementFeeShort: "达1万港币免月费",
    minBalanceShort: "HK$10,000 (新户)",
    debitCardShort: "红狮子银联 + 蓝狮子万事达",
    speedShort: "网点当场 / 线上5-7天",
    summary: "香港地位最高的第一发钞行，券商 eDDA 秒入金全覆盖，蓝狮子万事达扣账卡内地消费免货转且有回赠。",
    kpis: [
      { label: "账户管理费", value: "达1万免 (否则HK$100/月)" },
      { label: "最低存款激活", value: "现场通常存HK$1,000+" },
      { label: "实体卡配置", value: "银联提款卡+万事达扣账卡" },
      { label: "综合推荐度", value: "9.9 / 10 (全能主力户)" }
    ],
    advantages: [
      {
        title: "蓝狮子万事达扣账卡（Mastercard Debit）神卡",
        desc: "开立 HSBC One 成功后即可在 App 内免费加办蓝狮子12币种万事达扣账卡，免费平邮/挂号寄内地，免年费、免外币转换费，全球消费享 0.4% 无上限现金回赠，支持绑定微信/支付宝。"
      },
      {
        title: "全港券商 eDDA 极速免费入金 100% 兼容",
        desc: "富途、长桥、盈立、复星、老虎、华盛、IBKR 等所有香港持牌券商均支持汇丰 eDDA 授权，券商 App 内一点即可 5 分钟免费秒到账。"
      },
      {
        title: "12 种主流外币一户统管 + 全球同名秒转",
        desc: "内置港币、美元、人民币、英镑、日元、欧元等12种货币子账户，外汇兑换流动性极强。"
      }
    ],
    applyConditions: [
      { key: "年龄与身份", val: "年满 18 周岁，持有效中国内地身份证或香港/海外证件" },
      { key: "通关证件", val: "港澳通行证（或护照）+ 剩余有效期 ≥3 个月 + 有效签注" },
      { key: "入境凭证", val: "香港海关入境小白条（机打入境标签）或移民局出入境记录" },
      { key: "住址证明", val: "近3个月信用卡纸质/PDF账单、水电燃气单（需含姓名与内地详细住宅地址）" },
      { key: "辅助材料建议", val: "建议备好手机银行资产/股票持仓截图（应对网点经理询问理财投资开户用途）" }
    ],
    openMethods: [
      { key: "推荐方式：赴港网点预约", val: "提前通过「汇丰香港」微信公众号预约分行时段，带齐证件当场下户拿红狮子银联提款卡" },
      { key: "内地卓越理财见证", val: "内地汇丰存款达 50 万人民币可免赴港远程见证开立香港卓越理财户" }
    ],
    cardAndFeeRules: [
      { key: "最新管理费政策", val: "2026年1月1日起新开非香港居民 HSBC One 户，若过去3个月平均全面理财总值低于 HK$10,000，收 HK$100/月（存满1万港币或买货币基金即完全豁免；2025年及以前老户继续无门槛免月费）" },
      { key: "实体卡年费", val: "红狮子银联提款卡 & 蓝狮子万事达扣账卡均永久 HK$0 免年费" },
      { key: "内地 ATM 取现", val: "蓝狮子/红狮子可在内地 ATM 直接取人民币现钞（按汇率折算，注意单次手续费，更推荐绑微信支付宝直接刷卡免手续费）" },
      { key: "FPS 转数快 / 本地转账", val: "香港本地跨行港币/人民币实时转账完全免费" }
    ]
  },
  {
    id: "bochk",
    name: "中银香港 (BOCHK)",
    shortName: "中银香港",
    logoText: "中银",
    logoGradient: "linear-gradient(135deg, #b91c1c, #ef4444)",
    typeBadge: "发钞大行 · 跨境免汇费",
    badgeStyle: "badge-emerald",
    categories: ["traditional", "chinese", "zero_fee", "debit_card"],
    friendlyScore: "⭐⭐⭐⭐⭐ 购汇中转第一卡",
    accountTier: "自在理财 / 智盈理财 / 中银理财",
    managementFeeShort: "HK$0 永久免管理费",
    minBalanceShort: "无硬性最低结余",
    debitCardShort: "银联双币卡 + 中银万事达卡",
    speedShort: "网点当场拿卡 / App预约",
    summary: "内地居民跨境汇款最省钱的主力港卡！与内地中国银行同名跨境汇款免手续费，基础账户0管理费。",
    kpis: [
      { label: "账户管理费", value: "HK$0 免管理费" },
      { label: "跨境汇款优势", value: "内地中行同名汇款免手续费" },
      { label: "实体卡配置", value: "银联双币卡 + 万事达扣账卡" },
      { label: "综合推荐度", value: "9.9 / 10 (与汇丰黄金搭档)" }
    ],
    advantages: [
      {
        title: "内地中行 ↔ 中银香港 同名跨境汇款省钱天花板",
        desc: "在内地中国银行购汇港币后，通过手机银行跨境汇款至同名中银香港账户，常年享受豁免电报费与中转行手续费政策，资金无损到账。"
      },
      {
        title: "真正 0 账户管理费、无低额结存焦虑",
        desc: "开立普通综合账户（自在理财级别）无最低存款余额门槛，不收月度账户管理费，长期持有零负担。"
      },
      {
        title: "券商银证转账 + eDDA 双通道全覆盖",
        desc: "几乎所有香港券商均把中银香港列为第一优先级 eDDA 与银证转账直连银行，出入金极快。"
      }
    ],
    applyConditions: [
      { key: "年龄与身份", val: "18周岁或以上，有效内地居民身份证" },
      { key: "通关凭证", val: "港澳通行证/护照 + 入境小白条（切勿丢弃）" },
      { key: "地址与用途证明", val: "信用卡月结单或水电单地址证明；部分热门网点会查看A股/基金持仓或工资流水以确认合理投资用途" },
      { key: "手机号与网络", val: "开通国际漫游能收短信的内地手机号" }
    ],
    openMethods: [
      { key: "官方预约抢号", val: "提前7天凌晨通过「中银香港微服务」公众号或官网预约冷门区域分行（如新界/港岛非核心区通过率极高）" },
      { key: "现场 Walk-in / 见证", val: "部分分行早开门可排现场筹号；内地中国银行达标财富客户亦可办见证开户" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "自在理财 / 普通综合理财账户 HK$0 免月费（若误开高端“中银理财”需100万资产，开户时请明确告知经理开普通自在理财）" },
      { key: "中银万事达扣账卡", val: "下户后可在 BOCHK App 内在线申请中银万事达卡，0年费，消费享现金回赠" },
      { key: "FPS 转数快 / eDDA", val: "全部免费秒到账" }
    ]
  },
  {
    id: "zabank",
    name: "众安银行 (ZA Bank)",
    shortName: "众安银行",
    logoText: "ZA",
    logoGradient: "linear-gradient(135deg, #10b981, #059669)",
    typeBadge: "香港第一数字银行",
    badgeStyle: "badge-emerald",
    categories: ["digital", "zero_fee", "debit_card"],
    friendlyScore: "⭐⭐⭐⭐⭐ 赴港5分钟线上开",
    accountTier: "全功能个人数字综合账户",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无门槛",
    debitCardShort: "ZA Card (Visa 定制实体/虚拟卡)",
    speedShort: "最快当天~3工作日下户",
    summary: "全港用户量最大的数字银行！无需预约无需跑网点，人在香港连网络5分钟App搞定，永久0管理费且送Visa实体卡。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0 (金管局保障)" },
      { label: "开户方式", value: "赴港连网纯App申请" },
      { label: "专属扣账卡", value: "ZA Card (Visa 实体寄内地)" },
      { label: "迎新福利", value: "支持邀请码领加息券礼包" }
    ],
    advantages: [
      {
        title: "免排队免面签！过关坐地铁5分钟提交完毕",
        desc: "无需受传统银行经理盘问，只要人在香港境内（打开定位+连接香港漫游流量或香港Wi-Fi），手机下载 ZA Bank App 上传证件与出入境记录即可丝滑开户。"
      },
      {
        title: "自选靓号 ZA Card（Visa 扣账卡）直邮内地",
        desc: "下户秒获虚拟 Visa 卡，还可申请实体无年费 ZA Card（可自选卡号后6位靓号）顺丰/挂号寄到内地家里，完美支持绑定微信、支付宝、Apple Pay、ChatGPT 订阅及海外消费。"
      },
      {
        title: "存款加息券 + 基金 + 美股 + Web3友好银行",
        desc: "经常发放高息定存加息券，且对香港合规持牌虚拟资产交易所（如 HashKey 等）法币出入金最为友好。"
      }
    ],
    applyConditions: [
      { key: "地理位置要求", val: "提交申请瞬间本人须身处香港境内（开启手机GPS定位及香港网络）" },
      { key: "必备证件", val: "内地二代身份证 + 港澳通行证/护照" },
      { key: "电子出入境记录", val: "微信搜索「移民局12367」小程序导出当天最新 PDF 出入境记录保存在手机里上传" },
      { key: "实名核验卡", val: "一张内地一类储蓄银行卡号 + 该卡预留的实名内地手机号（仅作身份交叉认证，不扣款）" }
    ],
    openMethods: [
      { key: "纯 App 自助开户", val: "下载 ZA Bank App → 输入本站专属邀请码领迎新奖 → 拍身份证与通行证 → 人脸识别 → 上传出入境记录PDF → 等待审核通过" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费与最低结余", val: "永久 HK$0 管理费，HK$0 最低结余要求（受香港金管局虚拟银行条例严格保护）" },
      { key: "实体 Visa 卡费用", val: "0年费；支持全球 Visa 标识 ATM 取现" },
      { key: "存款安全保障", val: "香港存款保障计划成员，享有最高 HK$800,000 法定存款保障（与汇丰中银同等安全等级）" }
    ]
  },
  {
    id: "elebank",
    name: "大象银行 (EleBank · 原天星)",
    shortName: "大象银行",
    logoText: "大象",
    logoGradient: "linear-gradient(135deg, #0ea5e9, #6366f1)",
    typeBadge: "富途+小米系数字银行",
    badgeStyle: "badge-cyan",
    categories: ["digital", "zero_fee", "debit_card"],
    friendlyScore: "⭐⭐⭐ 2026.10起需10万境外资产",
    accountTier: "个人多币种数字账户 (编号395)",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "需10万港币境外资产证明",
    debitCardShort: "Visa卡(10款卡面/邮费HK$50)",
    speedShort: "实测约17小时~5工作日",
    summary: "原天星/象象银行升级！30港币直汇内地微信钱包(首次免费)/支付宝最省钱；注意2026年10月起新增≥10万港币境外(非内地)资产证明门槛。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0" },
      { label: "股东背景", value: "小米集团 + 富途控股" },
      { label: "核心杀手锏", value: "富途牛牛秒级免费银证转账" },
      { label: "活期收益", value: "阶梯高息活期随存随取" }
    ],
    advantages: [
      {
        title: "富途牛牛亲生生态：7×24 秒级免费银证互转",
        desc: "大象银行与富途证券底层深度打通，资金在银行高息活期与富途证券账户之间一键秒转，无需等待人工审核。"
      },
      {
        title: "高息活期存款 + 极优外汇兑换点差",
        desc: "港元活期存款首段额度常年提供远高于传统银行的阶梯年利率，港币兑美元点差极小且无手续费。"
      },
      {
        title: "赴港手机 App 纯线上极速申办",
        desc: "无需排队网点，人在香港期间花5分钟在 App 提交证件和出入境记录即可下户，永久免收管理费。"
      }
    ],
    applyConditions: [
      { key: "定位条件", val: "申请时身处香港境内（开启手机GPS定位）" },
      { key: "证件资料", val: "年满18岁，内地身份证 + 港澳通行证 + 移民局12367出入境记录PDF" },
      { key: "验证方式", val: "内地实名手机号及同名内地银行卡四要素认证" }
    ],
    openMethods: [
      { key: "App 线上极速开户", val: "下载 EleBank（大象银行/原天星银行）App，在香港境内按指引上传资料，最快几小时内获批" }
    ],
    cardAndFeeRules: [
      { key: "管理费 / 最低存款", val: "永久 HK$0 管理费，HK$0 最低存款门槛" },
      { key: "存款保障", val: "香港持牌银行，受香港存款保障计划最高 HK$800,000 保障" },
      { key: "转账与入金", val: "FPS 转数快免费秒转全港银行；直连富途 eDDA / 银证转账免费" }
    ]
  },
  {
    id: "hangseng",
    name: "恒生银行 (Hang Seng)",
    shortName: "恒生银行",
    logoText: "恒生",
    logoGradient: "linear-gradient(135deg, #059669, #047857)",
    typeBadge: "汇丰系 · 低门槛兜底王",
    badgeStyle: "badge-emerald",
    categories: ["traditional", "zero_fee", "debit_card"],
    friendlyScore: "⭐⭐⭐⭐⭐ 线上30秒秒批兜底",
    accountTier: "优进理财 (0管理费) / 优越理财",
    managementFeeShort: "优进理财 HK$0 免月费",
    minBalanceShort: "HK$0 无低额服务费",
    debitCardShort: "万事达扣账卡(EMS免邮/不支持ApplePay)",
    speedShort: "在港线上30秒出结果",
    summary: "汇丰集团成员，门槛极低（中银众安被拒也能过）！选「优进理财」不设低额结存服务费，EMS免费寄卡隔天到，注意万事达卡暂不支持绑Apple Pay。",
    kpis: [
      { label: "账户管理费", value: "基础户维持结余免月费" },
      { label: "集团联动", value: "与汇丰香港转账极速互通" },
      { label: "实体卡", value: "银联提款卡+多币种万事达" },
      { label: "高端门槛", value: "优越理财需100万港币" }
    ],
    advantages: [
      {
        title: "汇丰集团同源系统，风控稳健本地便利度满分",
        desc: "香港几乎每一个港铁站均有恒生银行服务点与ATM机，赴港旅游取现和柜台业务办理极其方便。"
      },
      {
        title: "多币种万事达扣账卡免外币交易手续费",
        desc: "支持12种主流货币直接从对应外币户口扣账消费，无额外货币转换费，海外刷卡回赠实用。"
      },
      {
        title: "主流港美股券商 eDDA 全面覆盖",
        desc: "支持富途、长桥、华盛、盈立等各大券商 eDDA 快捷绑定，5分钟免费入金。"
      }
    ],
    applyConditions: [
      { key: "基础证件", val: "18岁+，内地身份证 + 港澳通行证/护照 + 入境小白条" },
      { key: "地址与理财证明", val: "近3个月有效住址证明（信用卡账单/水电单）及合理投资理财开户用途证明" }
    ],
    openMethods: [
      { key: "赴港网点办理", val: "提前在线预约香港恒生分行面签开户；或通过内地恒生达标见证开立优越理财" }
    ],
    cardAndFeeRules: [
      { key: "管理费提示", val: "普通综合账户/优进理财建议日常保持 HK$10,000 以上结余规避低额账户费；优越理财未满100万港币收 HK$340/月（开户时注意选基础账户）" },
      { key: "扣账卡年费", val: "银联提款卡及恒生多币种万事达扣账卡均 HK$0 免年费" }
    ]
  },
  {
    id: "sc",
    name: "渣打香港 (Standard Chartered)",
    shortName: "渣打香港",
    logoText: "渣打",
    logoGradient: "linear-gradient(135deg, #0284c7, #16a34a)",
    typeBadge: "纯外资发钞行 · 全球优先",
    badgeStyle: "badge-cyan",
    categories: ["traditional", "debit_card"],
    friendlyScore: "⭐⭐⭐ 线上仅预审·须60天赴港面签",
    accountTier: "快易(1万)/Premium(20万)/优先(100万)",
    managementFeeShort: "快易/Premium达标免 (优先未满收900/季)",
    minBalanceShort: "分行面签须带最低 HK$10,000",
    debitCardShort: "11币种万事达卡(0.5%返现/原币免手续费)",
    speedShort: "线上18步预审 + 60天内分行落地",
    summary: "三大发钞行唯一纯外资！注意App线上18步仅作预审，须60天内带通行证+最低1万港币赴港分行激活；内地50万人民币可走“一地优先全球优先”门槛减半。",
    kpis: [
      { label: "基础户管理费", value: "快易/Premium 免低额月费" },
      { label: "优先理财门槛", value: "HK$100万 (未达标HK$900/季)" },
      { label: "实体扣账卡", value: "多币种万事达卡+银联卡" },
      { label: "发钞行资质", value: "香港三大发钞银行之一" }
    ],
    advantages: [
      {
        title: "百年英资发钞行，国际电汇与跨境收付款畅通无阻",
        desc: "欧美外币电汇路径清晰，接收海外券商（如盈透 IBKR、嘉信理财）及海外收入汇款极少卡顿。"
      },
      {
        title: "渣打多币种万事达扣账卡全球免货转消费",
        desc: "预先在 App 按优价换好美元/日元/英镑，刷卡或海外 ATM 取现直接扣对应外币，0外币转换手续费。"
      },
      {
        title: "基础理财等级无高额账户维持费",
        desc: "成功开立快易理财（Easy Banking）或 Premium 理财可免除高昂低额管理费（注意勿盲目勾选100万门槛的优先理财）。"
      }
    ],
    applyConditions: [
      { key: "必备证件", val: "18岁+，内地身份证 + 通行证/护照 + 入境小白条 + 近3个月住址证明" },
      { key: "资产/流水核验", val: "渣打线下网点审核偏严谨，通常需查看近3个月银行工资流水或20万+理财/股票资产证明（部分网点会推介储蓄险，可礼貌选择非捆绑网点）" }
    ],
    openMethods: [
      { key: "赴港分行预约", val: "提前于渣打香港官网/公众号提交预约登记，带齐纸质账单面签" },
      { key: "内地优先理财见证", val: "内地渣打存入 50 万人民币达标合格优先理财客户，可免费远程见证开港户" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "快易理财 / Premium 理财目前豁免低额结存月费；优先理财（Priority）若季度日均低于100万港币收取 HK$900/季" },
      { key: "转账与 eDDA", val: "支持 FPS 免费转数快，支持全部主流香港券商 eDDA 免费秒入金" }
    ]
  },
  {
    id: "citi",
    name: "花旗香港 (Citibank HK)",
    shortName: "花旗香港",
    logoText: "Citi",
    logoGradient: "linear-gradient(135deg, #1d4ed8, #0ea5e9)",
    typeBadge: "美资巨头 · 高净值标杆",
    badgeStyle: "badge-indigo",
    categories: ["traditional", "debit_card"],
    friendlyScore: "⭐⭐⭐ 高净值专属 (150万门槛)",
    accountTier: "Citigold (150万港币) / 港人 Citi Plus",
    managementFeeShort: "Citigold达标免 (否则HK$300/月)",
    minBalanceShort: "内地客需 HK$150万",
    debitCardShort: "Citigold 万事达全球取现卡",
    speedShort: "预约客户经理专属通道",
    summary: "全球美资银行天花板！全球花旗同名互转秒到0手续费，美元理财产品极强，主要面向150万港币以上高净值内地客户及香港居民。",
    kpis: [
      { label: "内地客门槛", value: "Citigold 需 HK$150万资产" },
      { label: "未达标管理费", value: "HK$300 / 月 (港人Citi Plus免)" },
      { label: "王牌扣账卡", value: "全球花旗ATM取现0手续费" },
      { label: "全球电汇", value: "Citi Global Transfer 秒到免费" }
    ],
    advantages: [
      {
        title: "Citi Global Transfer 全球花旗同名秒转 0 手续费",
        desc: "在新加坡花旗、美国花旗、香港花旗之间调拨美元资金实时到账且全免电汇费与中转行费，全球资产配置神器。"
      },
      {
        title: "Citigold 万事达扣账卡全球礼遇",
        desc: "支持12种货币直接扣账，全球花旗 ATM 提款免手续费，兼具高端财富管理顾问一对一服务。"
      },
      {
        title: "香港居民专属福利：Citi Plus 0管理费",
        desc: "若你持有香港身份证（含优才/高才/港漂），可直接线上开立 Citi Plus 账户，享受 HK$0 管理费与无门槛体验。"
      }
    ],
    applyConditions: [
      { key: "内地访客要求", val: "身份证 + 通行证/护照 + 入境小票 + 近3个月住址证明 + 150万港币（或等值约140万人民币）资产证明及达标入金实力" },
      { key: "香港居民要求", val: "持有效香港身份证 + 香港住址证明，可直接在 Citibank HK App 申请 0 门槛 Citi Plus" }
    ],
    openMethods: [
      { key: "预约专属财富中心", val: "内地客户先在花旗香港官网预约 Citigold 专属客户经理，赴港会面开户" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "Citigold 连续3个月日均总资产低于 HK$1,500,000 收取 HK$300/月；香港居民 Citi Plus 账户 HK$0 管理费" },
      { key: "券商入金支持", val: "支持富途、盈透 IBKR、长桥、老虎等主流券商 eDDA / FPS / 免费美金电汇" }
    ]
  },
  {
    id: "mox",
    name: "Mox Bank",
    shortName: "Mox Bank",
    logoText: "Mox",
    logoGradient: "linear-gradient(135deg, #06b6d4, #0f172a)",
    typeBadge: "渣打系高颜值数字银行",
    badgeStyle: "badge-cyan",
    categories: ["digital", "zero_fee", "debit_card"],
    friendlyScore: "⭐⭐⭐ 需香港身份证 (优才/高才必开)",
    accountTier: "Mox 个人全功能数字账户",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无门槛",
    debitCardShort: "Mox Card (无卡号海蓝万事达)",
    speedShort: "App 3分钟极速获批",
    summary: "由渣打银行联合电讯盈科、携程打造的数字银行，无卡号海蓝实体卡颜值封神！注：目前仅向持有香港身份证人士开放。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0" },
      { label: "身份要求", value: "需持香港身份证 (含非永居)" },
      { label: "招牌神卡", value: "Mox Card 扣账/信用一键切" },
      { label: "股东背书", value: "渣打银行控股 + 携程 + PCCW" }
    ],
    advantages: [
      {
        title: "全港颜值天花板 Mox Card（无卡号隐私安全设计）",
        desc: "海蓝色磨砂实体万事达卡正面不印卡号与CVV，极度安全美观，且支持在 App 内一键切换「活期扣账卡」与「Mox Credit 信用卡」模式。"
      },
      {
        title: "超市/Trip.com/日常消费高额无上限 CashBack",
        desc: "合作商户高达 3% 实时现金回赠（真现金直接入账，非积分），港漂、优才、高才赴港生活第一必开神卡。"
      },
      {
        title: "真实避坑提示：纯内地游客暂无需白跑",
        desc: "Mox 目前尚未向纯内地身份证访港游客开放（纯内地游客请直接选隔壁「众安银行 ZA Bank」或「大象银行」），拿到香港居民身份证后第一时间开它！"
      }
    ],
    applyConditions: [
      { key: "身份硬性门槛", val: "年满18岁，持有香港永久或非永久居民身份证（优才/高才/专才/留学拿证即可）" },
      { key: "配套信息", val: "香港本地手机号 + 香港收卡通讯地址" }
    ],
    openMethods: [
      { key: "App 刷脸秒批", val: "下载 Mox Bank App，拍摄香港身份证并自拍核验，最快3分钟直接开通虚拟卡并寄出实体卡" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费 / 年费", val: "永久 HK$0 账户管理费，Mox Card 永久 HK$0 免年费" },
      { key: "ATM 取现", val: "全港 JETCO 银通柜员机免费提款" }
    ]
  },
  {
    id: "paobank",
    name: "平安数字银行 (PAObank)",
    shortName: "平安数字银行",
    logoText: "PAO",
    logoGradient: "linear-gradient(135deg, #ea580c, #f59e0b)",
    typeBadge: "新客礼最厚 · 20万日限额",
    badgeStyle: "badge-amber",
    categories: ["digital", "chinese", "zero_fee"],
    friendlyScore: "⭐⭐⭐⭐⭐ 10分钟线上·次日批",
    accountTier: "个人数字储蓄+投资户",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无资产证明要求",
    debitCardShort: "无实体卡 (纯高额转账+高息定存)",
    speedShort: "在港App 10分钟交·次日批",
    summary: "平安集团旗下持牌数字银行！新客存2万送200现金+1个月20%定存券(合计约1500+港币)，日转账限额可调至20万港币，完美做大额备用户（注：无实体卡）。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0" },
      { label: "集团背书", value: "世界500强中国平安集团" },
      { label: "起存门槛", value: "定期存款低至 HK$100 起" },
      { label: "核心特长", value: "全港顶尖高息港美定存" }
    ],
    advantages: [
      {
        title: "闲置港币/美元吃高息的绝佳资金停泊港",
        desc: "PAObank 常年推出无套路高息港元及美元定期存款（1个月/3个月/6个月利率极具竞争力），起存仅需 HK$100。"
      },
      {
        title: "平安集团雄厚背书 + 80万港币法定存款保障",
        desc: "享受香港金管局全牌照监管与香港存款保障计划最高 HK$800,000 赔付保障，本息安全稳如泰山。"
      },
      {
        title: "永久 0 管理费 + FPS 实时免费调拨",
        desc: "炒港美股空仓期把资金从券商提回银行，用 FPS 秒转入 PAObank 锁高息，需要打新买股时再转出，收益最大化。"
      }
    ],
    applyConditions: [
      { key: "支持人群", val: "18岁+，持有香港身份证居民，以及符合官方 App 访港跨境开户指引的内地居民（人在香港连接本地网络申请）" },
      { key: "准备文件", val: "有效身份证件、港澳通行证及出入境记录（内地访客通道）、实名手机号" }
    ],
    openMethods: [
      { key: "PAObank 个人版 App", val: "在香港境内下载「PAObank 个人银行」App 按指引线上完成身份验证与人脸识别" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "永久 HK$0 免管理费，无最低户口结余收费" },
      { key: "转账收费", val: "FPS 转数快跨行港币/人民币实时转账 HK$0" }
    ]
  },
  {
    id: "ccba",
    name: "建行亚洲 (CCB Asia)",
    shortName: "建行亚洲",
    logoText: "建行",
    logoGradient: "linear-gradient(135deg, #1e40af, #3b82f6)",
    typeBadge: "四大国有行 · 陆港互通",
    badgeStyle: "badge-indigo",
    categories: ["chinese", "traditional"],
    friendlyScore: "⭐⭐⭐⭐ 陆港建行联动省钱",
    accountTier: "智选理财 / 贵宾理财 / 普通综合户",
    managementFeeShort: "维持达标结余免月费",
    minBalanceShort: "建议留存 HK$10,000+",
    debitCardShort: "建行亚洲银联双币提款卡",
    speedShort: "提前预约分行当场下户",
    summary: "中国建设银行海外旗舰商业银行，陆港两地建行跨境汇款省中转费，内地建行ATM取现极友好，主流券商eDDA全支持。",
    kpis: [
      { label: "银行性质", value: "国有大行香港全牌照子行" },
      { label: "实体卡", value: "银联港币/人民币双币卡" },
      { label: "券商入金", value: "主流券商 eDDA 5分钟秒到" },
      { label: "语言服务", value: "全普通话亲切服务" }
    ],
    advantages: [
      {
        title: "内地建设银行 ↔ 建行亚洲 跨境汇款绿色通道",
        desc: "使用内地建行向同名建行亚洲汇款，不仅路径直达速度快，还能豁免中转行扣费，降低跨境资金成本。"
      },
      {
        title: "银联双币卡内地建行 ATM 取现体验好",
        desc: "配备港币与人民币双账户银联卡，汇率透明，全中文网银与客服沟通毫无障碍。"
      },
      {
        title: "港股打新与主流券商 eDDA 完美衔接",
        desc: "富途、长桥、华盛、老虎、盈立、华泰等均支持绑定建行亚洲 eDDA 极速免费入金。"
      }
    ],
    applyConditions: [
      { key: "必备证件", val: "18岁+，内地身份证 + 通行证（有效签注）+ 入境小白条" },
      { key: "住址与工作材料", val: "近3个月地址证明（信用卡对账单/水电单；若身份证地址即为现住址部分网点亦认可）" }
    ],
    openMethods: [
      { key: "公众号/官网预约赴港", val: "提前在建行亚洲官网或微信预约系统填表选网点，按预约时间赴港面签" },
      { key: "内地建行见证", val: "内地建设银行财富/私行达标客户可联系客户经理办理境内见证" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "普通综合户口/基础账户维持规定日均结余（建议保留 HK$10,000 或以上）即可豁免低额服务费" },
      { key: "银行卡年费", val: "银联双币提款卡 HK$0 免年费" }
    ]
  },
  {
    id: "icbca",
    name: "工银亚洲 (ICBC Asia)",
    shortName: "工银亚洲",
    logoText: "工银",
    logoGradient: "linear-gradient(135deg, #dc2626, #b91c1c)",
    typeBadge: "宇宙行香港旗舰 · 工银速汇",
    badgeStyle: "badge-rose",
    categories: ["chinese", "traditional"],
    friendlyScore: "⭐⭐⭐⭐ 工银速汇极快",
    accountTier: "综合账户 / 理财金账户",
    managementFeeShort: "综合户达1万免管理费",
    minBalanceShort: "建议留存 HK$10,000",
    debitCardShort: "工银亚洲银联双币提款卡",
    speedShort: "预约赴港网点 / 内地见证",
    summary: "宇宙行工商银行香港全资旗舰，“工银速汇”陆港同名转账极快且免电报费，香港券商银证转账老牌主力。",
    kpis: [
      { label: "王牌汇款", value: "工银速汇免电报费极速到账" },
      { label: "账户管理费", value: "普通综合户满1万港币免" },
      { label: "券商兼容", value: "银证转账 + eDDA 双满贯" },
      { label: "内地见证", value: "内地工行50万星级可见证" }
    ],
    advantages: [
      {
        title: "招牌「工银速汇」跨境资金调拨神器",
        desc: "内地工商银行网银发起“工银速汇”至工银亚洲同名户，免收电报费，工作日最快几十分钟内即可入账。"
      },
      {
        title: "老牌券商银证转账支持率第一梯队",
        desc: "深耕香港证券结算多年，几乎所有中资与互联网港美股券商都原生支持工银亚洲银证直连与 eDDA。"
      },
      {
        title: "成熟的内地见证与赴港预约双通道",
        desc: "不仅可赴港分行现场办理，也是内地大额存款客户最常使用的境内见证开港卡渠道之一。"
      }
    ],
    applyConditions: [
      { key: "证件清单", val: "18岁+，内地身份证 + 港澳通行证（签注有效期>3个月）+ 入境小票" },
      { key: "地址与辅助文件", val: "近3个月住址证明 + 税单/社保或银行工资流水（建议手机存好PDF备查）" }
    ],
    openMethods: [
      { key: "提前线上预填表预约", val: "通过工银亚洲官网/App“客户预约开户”填写资料并锁定分行时段，现场核验下户" },
      { key: "内地工行见证", val: "内地工行六星级/理财金达标（通常50万人民币资产）可在内地指定网点见证开户" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "普通综合账户过去3个月日均资产达 HK$10,000 免月费（不足约 HK$15/月~HK$50/月视最新标准，理财金未满门槛月费较高，普通人务必选综合账户）" },
      { key: "提款卡年费", val: "银联双币实体提款卡 HK$0 免年费" }
    ]
  },
  {
    id: "cmbwl",
    name: "招商永隆银行 (CMB Wing Lung)",
    shortName: "招商永隆",
    logoText: "永隆",
    logoGradient: "linear-gradient(135deg, #e11d48, #be123c)",
    typeBadge: "招行全资 · 港美股良伴",
    badgeStyle: "badge-rose",
    categories: ["chinese", "traditional"],
    friendlyScore: "⭐⭐⭐⭐⭐ App体验极佳",
    accountTier: "一般综合理财户口 / 金葵花理财",
    managementFeeShort: "满1万港币免月费",
    minBalanceShort: "HK$10,000 免管理费",
    debitCardShort: "招商永隆银联提款卡",
    speedShort: "一点通App预约当场下户",
    summary: "招商银行全资香港子公司（香港前身香港永隆银行创立于1933年），一点通App体验秒杀传统老港行，券商银证转账极全。",
    kpis: [
      { label: "免月费门槛", value: "日均总值满 HK$10,000 即免" },
      { label: "未达标费用", value: "低于1万收 HK$100/月" },
      { label: "母行背书", value: "招商银行100%全资控股" },
      { label: "App口碑", value: "永隆一点通交互极顺手" }
    ],
    advantages: [
      {
        title: "招行血统「招商永隆一点通」App 丝滑易用",
        desc: "界面逻辑完全贴合内地招行用户习惯，预约填表、换汇、买货币基金、绑定券商一气呵成。"
      },
      {
        title: "1万港币低门槛轻松免管理费",
        desc: "只需在账户里放 10,000 港币（哪怕买成永隆App内的低风险港币/美元货币基金吃4%+利息也算入总值！），即可永久免除 HK$100 月费。"
      },
      {
        title: "香港券商银证转账 + eDDA 大满贯",
        desc: "支持十余家主流香港券商免费银证转账与 eDDA 秒入金，港美股老股民人手一张的口碑卡。"
      }
    ],
    applyConditions: [
      { key: "必备资料", val: "18岁+，内地身份证 + 港澳通行证/护照 + 入境小白条 + 地址证明（信用卡账单或水电单）" },
      { key: "现场激活资金", val: "建议随身携带 HK$10,000 港币现钞（或下户后当周转入1万港币）直接满足免月费门槛" }
    ],
    openMethods: [
      { key: "一点通 App 预审预约", val: "出发前下载「招商永隆一点通」App 提交开户预申请拿到二维码，按预约时段到香港分行柜台核验当场激活" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "过去3个月平均综合理财总值（存款+理财+基金+证券）≥ HK$10,000 免收；不足收 HK$100/月" },
      { key: "实体提款卡", val: "银联实体提款卡 HK$0 免年费" }
    ]
  },
  {
    id: "cncbi",
    name: "信银国际 (CNCBI inMotion)",
    shortName: "信银国际",
    logoText: "信银",
    logoGradient: "linear-gradient(135deg, #b91c1c, #7f1d1d)",
    typeBadge: "中资传统行 · 赴港纯线上开",
    badgeStyle: "badge-emerald",
    categories: ["chinese", "traditional", "zero_fee", "debit_card"],
    friendlyScore: "⭐⭐⭐⭐⭐ 免跑网点+传统全功能",
    accountTier: "inMotion 动感银行综合账户",
    managementFeeShort: "HK$0 免管理费",
    minBalanceShort: "HK$0 无最低结余",
    debitCardShort: "银联提款卡 + 万事达扣账卡",
    speedShort: "赴港App申请 3-7天获批",
    summary: "中信银行香港旗舰！宝藏神卡——既有传统实体银行全牌照功能（电汇/支票/eDDA），又能像数字银行一样人在香港用App纯线上开户且0管理费！",
    kpis: [
      { label: "账户管理费", value: "HK$0 免管理费" },
      { label: "开户便利度", value: "赴港连网 App 线上免排队" },
      { label: "双实体卡", value: "万事达扣账卡+银联卡寄内地" },
      { label: "银行属性", value: "传统全牌照商业银行(非虚拟)" }
    ],
    advantages: [
      {
        title: "传统商业银行身份 + 数字银行免排队线上开户",
        desc: "部分海外平台只认传统商业银行不认虚拟银行，而信银国际是正宗传统全牌照银行，却允许内地游客在香港酒店/餐厅连网直接用 inMotion App 线上申请！"
      },
      {
        title: "0 账户管理费 + 免费邮寄多币种万事达扣账卡",
        desc: "无最低存款要求，下户后在 inMotion App 内一键申请蓝色多币种万事达实体扣账卡，免费寄回内地地址。"
      },
      {
        title: "「大富翁存款」高息活期活动常年不断",
        desc: "信银国际招牌“大富翁存款”经常提供高达 4%~6%+ 的阶梯活期存款推广利率。"
      }
    ],
    applyConditions: [
      { key: "定位要求", val: "提交申请时人在香港境内并开启 GPS 定位" },
      { key: "上传资料", val: "18岁+，内地身份证 + 港澳通行证 + 移民局12367出入境记录PDF + 内地邮箱与手机号" }
    ],
    openMethods: [
      { key: "inMotion App 线上直申", val: "下载「inMotion 动感银行」App，在香港境内选择全新客户开户，全程手机上传无需去网点排队（如遇同名重名触发人工亦可去分行补签）" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "inMotion 普通综合理财户口 HK$0 免管理费，0最低存款要求" },
      { key: "万事达扣账卡", val: "首年及常年豁免年费，支持多外币直接消费扣账" },
      { key: "券商 eDDA 支持", val: "支持富途、长桥、华盛、老虎、盈立等主流券商 eDDA 免费秒入金" }
    ]
  },
  {
    id: "antbank",
    name: "蚂蚁银行香港 (Ant Bank)",
    shortName: "蚂蚁银行",
    logoText: "蚂蚁",
    logoGradient: "linear-gradient(135deg, #2563eb, #38bdf8)",
    typeBadge: "阿里蚂蚁系数字银行",
    badgeStyle: "badge-cyan",
    categories: ["digital", "zero_fee"],
    friendlyScore: "⭐⭐⭐⭐⭐ 下户极快·0管理费",
    accountTier: "个人多币种数字账户 + 存款宝",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无门槛",
    debitCardShort: "深度绑定 AlipayHK 扫码消费",
    speedShort: "赴港App申请 最快数小时批核",
    summary: "阿里巴巴蚂蚁集团旗下香港持牌数字银行，审批速度极快，永久0管理费，存款宝活期高息且无缝连接香港支付宝生态。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0" },
      { label: "股东背景", value: "蚂蚁集团 (阿里巴巴生态)" },
      { label: "审批速度", value: "最快过关当天获批" },
      { label: "特色产品", value: "eM+ / 存款宝高息活期" }
    ],
    advantages: [
      {
        title: "审批极度丝滑，备用港卡0成本首选",
        desc: "人在香港期间顺手花3分钟在手机上提交，经常当天或次日直接下户，多备一张0管理费香港银行账户防风控。"
      },
      {
        title: "「存款宝」活期高息随存随取不锁定期",
        desc: "类似港版余额宝体验，港币/美元活期即可享受高年化收益，随时通过 FPS 免费转出打新炒股。"
      },
      {
        title: "无缝打通香港消费生态",
        desc: "与 AlipayHK 深度联动，在香港线下茶餐厅、便利店、乘车扫码直接扣港币余额。"
      }
    ],
    applyConditions: [
      { key: "申请条件", val: "18岁+，人在香港境内开启定位，持内地身份证 + 港澳通行证 + 移民局出入境记录PDF + 内地实名银行卡验证" }
    ],
    openMethods: [
      { key: "Ant Bank App 线上开户", val: "下载「Ant Bank (Hong Kong)」App，在香港本地网络下按引导自助提交" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "永久 HK$0，无最低结余门槛" },
      { key: "存款保障", val: "香港存款保障计划成员，最高 HK$800,000 法定保障" }
    ]
  },
  {
    id: "livi",
    name: "理慧银行 (livi bank)",
    shortName: "理慧银行",
    logoText: "livi",
    logoGradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    typeBadge: "中银香港+京东系数字银行",
    badgeStyle: "badge-indigo",
    categories: ["digital", "zero_fee", "debit_card"],
    friendlyScore: "⭐⭐⭐⭐ 中银+京东股东强强联手",
    accountTier: "liviSave 数字综合账户",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无门槛",
    debitCardShort: "livi Debit Mastercard (虚拟卡)",
    speedShort: "线上App极速核验",
    summary: "由中银香港、京东数科与怡和集团三大巨头合资创立的数字银行，永久0管理费，自带虚拟万事达扣账卡支持 Apple Pay。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0" },
      { label: "三大股东", value: "中银香港 + 京东数科 + 怡和" },
      { label: "虚拟扣账卡", value: "livi Mastercard 秒绑Apple Pay" },
      { label: "存款保障", value: "HK$80万法定存款保障" }
    ],
    advantages: [
      {
        title: "中银香港第一大股东背书，资金安全性极高",
        desc: "背靠发钞行中银香港与零售巨头怡和、京东，系统稳定性与合规度在数字银行中名列前茅。"
      },
      {
        title: "livi Debit Mastercard 虚拟卡线上线下即刷",
        desc: "开户即配虚拟万事达卡，支持加入 Apple Pay / Google Pay 在香港拍卡消费及海外电商网站海淘扣账。"
      },
      {
        title: "永久 0 账户管理费 + 灵活定存",
        desc: "无最低存款要求，FPS 转数快实时互通全港银行与券商。"
      }
    ],
    applyConditions: [
      { key: "适用身份", val: "年满18岁，持有效香港居民身份证；或符合官方阶段性开放的内地访客在港 App 申请条件（身份证+通行证+出入境记录PDF）" }
    ],
    openMethods: [
      { key: "livi App 线上办理", val: "在香港境内下载 livi bank App 完成身份识别" }
    ],
    cardAndFeeRules: [
      { key: "管理费 / 年费", val: "永久 HK$0 账户管理费，虚拟万事达卡 HK$0 免年费" }
    ]
  }
];

export function getBankById(id) {
  return BANKS_DATA.find((b) => b.id === id) || null;
}
