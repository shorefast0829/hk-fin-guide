/**
 * 17 家热门港澳银行深度结构化数据库（2026-12 最新实操版）
 * 严格分为两大核心分类：「实体银行 (9家)」与「数字银行 (8家)」
 * 明确标注开户与激活路径：
 * - dual: 线上直开 / 线下网点双独立通道
 * - online_to_offline: 线上申请/预审 + 线下网点当面核实激活（两步必走）
 * - offline_now / offline_only: 现行仅线下分行预约面谈办理
 * - pure_online: 数字银行纯线上在港开户（无线下网点）
 * - online_hk_activate: 数字银行线上填表提交 + 90天内赴港境内 App 激活（无线下网点）
 */

export const BANK_CATEGORIES = [
  { id: "all", label: "全部银行 (17)" },
  { id: "physical", label: "实体银行 (9)" },
  { id: "digital", label: "数字银行 (8)" }
];

export const BANKS_DATA = [
  // ==================== 实体银行 (9家) ====================
  {
    id: "hsbc",
    name: "汇丰香港 (HSBC)",
    shortName: "汇丰香港",
    logoText: "HSBC",
    logoGradient: "linear-gradient(135deg, #dc2626, #991b1b)",
    typeBadge: "实体发钞行 · 港卡之王",
    badgeStyle: "badge-rose",
    categories: ["physical"],
    openMode: "dual",
    openModeBadge: "在港线上直开 / 内地先交90天App激活 / 自助机出卡",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 三路径全能主力",
    accountTier: "汇丰 One (1万免月费) / 卓越理财 Premier (100万/50万窗口期)",
    managementFeeShort: "满1万免 (否则HK$100/月)",
    minBalanceShort: "2026新户3月均 ≥HK$10,000",
    debitCardShort: "蓝狮子万事达(默认) + 红狮子银联ATM卡",
    speedShort: "在港15分钟 / 内地提交90天激活",
    summary: "官方支持三条路：①在港手机19步直开；②内地先提交拿参考编号、90天内赴港App免网点激活；③铜锣湾/旺角/启德自助机当场领卡！蓝狮子内地汇丰ATM取现免费；50万窗口期可升Premier拿美国户与Pulse卡。",
    kpis: [
      { label: "One管理费(2026起)", value: "满1万免 (否则HK$100/月)" },
      { label: "Premier卓越门槛", value: "标准100万 (50万窗口期可升)" },
      { label: "双实体卡配置", value: "蓝狮子万事达+红狮子ATM卡" },
      { label: "开户激活方式", value: "在港直开/90天App激活/自助机" }
    ],
    advantages: [
      {
        title: "官方三大灵活开户路径（含内地提交+90天赴港免网点激活）",
        desc: "既可人在香港19步手机直开，也可在内地先交申请保存短信参考编号、90天内抵港在App点「使用参考编号激活账户」上传当日出入境PDF直接激活；还可去铜锣湾(2026新增)/旺角/启德自助开户机当场领实体卡。"
      },
      {
        title: "蓝狮子万事达扣账卡：绑微信支付宝 + 内地汇丰ATM取现免费",
        desc: "默认主卡配发蓝狮子万事达扣账卡（EMS寄内地），可绑微信、支付宝、Apple Pay拍卡消费，且在内地汇丰ATM取人民币免手续费；全港券商100%支持汇丰eDDA秒入金。"
      },
      {
        title: "卓越理财 Premier 进阶：一地卓越开美国汇丰 + Pulse卡4.4%回赠",
        desc: "标准TRB 100万港币（2026窗口期One客户50万即可App升级并享首6个月免HK$380月费），可远程开美国汇丰同名秒转0费，并申办永久免年费Premier卡及内地扫码高达4.4%回赠的Pulse银联双币钻石卡。"
      }
    ],
    applyConditions: [
      { key: "官方3项硬要求", val: "①有效往来港澳通行证；②申请日（或激活日）当天最新下载的移民局出入境记录PDF（严禁截图或旧日期）；③开启手机GPS定位与「精确位置」" },
      { key: "实用装备要求", val: "带正常NFC功能的手机（通行证横放背面上半部脱壳读10秒）+ 运营商官方App购买的香港漫游包（勿买第三方流量卡以免收不到银行短信）" }
    ],
    openMethods: [
      { key: "路径A：身处香港手机19步直开", val: "HSBC HK App选身处香港特别行政区 → 选汇丰One → NFC读通行证+上传当天出入境PDF → 15分钟当场开通" },
      { key: "路径B：内地先提交 → 90天内赴港App激活", val: "所在地选中国完成第1-9步保存短信参考编号 → 90天内抵港点「使用参考编号激活账户」上传激活当天出入境PDF完成第10-20步（无需去分行）" },
      { key: "路径C：自助开户机 / 分行 / Premier升级", val: "铜锣湾(2026新增)、旺角、启德自助开户机审核通过当场领实体卡；One客户满50万可在App或致电(852)2233 3377升级卓越理财" }
    ],
    cardAndFeeRules: [
      { key: "2026汇丰One管理费", val: "2026年1月1日后新开的汇丰One，过去3个月平均综合理财总额（活期/定存/基金/股票均计入）满 HK$10,000 免月费，不足收 HK$100/月" },
      { key: "Premier卓越理财月费", val: "过去3个月平均TRB ≥ HK$100万免费，不足收 HK$380/月（2026迎新享首6个月豁免；连续12个月不足可能终止Premier服务，可提前联系客服降级回One）" },
      { key: "两大新户费用与限制坑", val: "①新户开好48小时内只能收款不能转出；②账户只有人民币却让券商按港币扣款会触发港币透支被收 HK$180 透支费！" },
      { key: "红蓝双卡寄送", val: "填中文地址走中国邮政EMS（微信小程序“EMS中国邮政速递物流”查件，一周内两张分别寄达），均 HK$0 免年费" }
    ]
  },
  {
    id: "bochk",
    name: "中银香港 (BOCHK)",
    shortName: "中银香港",
    logoText: "中银",
    logoGradient: "linear-gradient(135deg, #b91c1c, #ef4444)",
    typeBadge: "实体发钞行 · 跨境免汇费",
    badgeStyle: "badge-emerald",
    categories: ["physical"],
    openMode: "dual",
    openModeBadge: "在港线上App直开 / 线下分行面签双通道",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 购汇中转第一卡",
    accountTier: "自在理财 / 智盈理财 / 中银理财",
    managementFeeShort: "HK$0 永久免管理费",
    minBalanceShort: "HK$0 不用存钱激活",
    debitCardShort: "银联双币提款卡 + 中银万事达卡",
    speedShort: "线下当场拿卡 / 线上通过率30-40%",
    summary: "香港三大发钞行之一！内地中行 ↔ 中银香港同名「中银快汇」免手续费，不收管理费、开户不用存钱；支持在港纯线上申请或线下分行预约当场拿卡补签名。",
    kpis: [
      { label: "账户管理费", value: "HK$0 免管理费" },
      { label: "跨境汇款优势", value: "内地中行同名互转0手续费" },
      { label: "实体卡配置", value: "银联双币卡 + 万事达扣账卡" },
      { label: "开户激活方式", value: "线上直开 或 线下当场拿卡" }
    ],
    advantages: [
      {
        title: "内地中行 ↔ 中银香港 同名跨境汇款省钱天花板",
        desc: "在内地中国银行购汇港币后通过「中银快汇」汇至同名中银香港账户，常年豁免电报费与中转行手续费，资金无损到账。"
      },
      {
        title: "真正 0 账户管理费、无低额结存焦虑",
        desc: "普通综合账户（自在理财）无最低存款余额门槛，不收月度管理费，ATM查一次余额即可零元激活提款卡。"
      },
      {
        title: "券商银证转账 + eDDA + 跨境支付通大满贯",
        desc: "所有香港持牌券商第一优先级直连银行，出入金极快。"
      }
    ],
    applyConditions: [
      { key: "年龄与身份", val: "18周岁或以上，有效内地居民身份证 + 港澳通行证（有效期>6个月）" },
      { key: "线上/线下凭证", val: "线上需移民局12367出入境记录PDF与香港本地IP网络；线下需海关入境小白条、信用卡纸质账单地址证明、工资流水与券商官方App实名交割单" }
    ],
    openMethods: [
      { key: "线下分行（推荐先试）", val: "公众号提前7天0点抢号（或盯7:30-22:30每逢半点补放号），当场拿卡并顺手补签名拉满额度" },
      { key: "在港App纯线上申请", val: "人在香港连酒店Wi-Fi用中银香港App 29步自助提交（注意线上初始日限额约5万港币，且线上一旦被拒30天内线下也不受理）" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "自在理财综合账户 HK$0 免月费（切勿误开100万门槛中银理财）" },
      { key: "中银万事达扣账卡", val: "下户约3天后可在 BOCHK App 内在线申领，HK$0 年费，邮政挂号信寄内地（找在线客服查单号自取）" },
      { key: "FPS 转数快 / eDDA", val: "全部免费秒到账" }
    ]
  },
  {
    id: "hangseng",
    name: "恒生银行 (Hang Seng)",
    shortName: "恒生银行",
    logoText: "恒生",
    logoGradient: "linear-gradient(135deg, #059669, #047857)",
    typeBadge: "实体本地大行 · 低门槛兜底王",
    badgeStyle: "badge-emerald",
    categories: ["physical"],
    openMode: "dual",
    openModeBadge: "在港线上18步30秒批 / 线下分行双通道",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 传统大行最低门槛兜底",
    accountTier: "优进理财 (0管理费) / 优越理财 (100万)",
    managementFeeShort: "优进理财 HK$0 免月费",
    minBalanceShort: "HK$0 无低额结余费",
    debitCardShort: "万事达扣账卡(EMS免邮/不支持ApplePay)",
    speedShort: "在港线上30秒出结果 · 当天~次日用",
    summary: "汇丰集团成员，传统实体大行里门槛最低的兜底神卡（中银众安被拒也能过）！选「优进理财」明确不设低额结余费，万事达卡EMS包邮内地（注：不支持绑Apple Pay与微信香港钱包）。",
    kpis: [
      { label: "优进理财月费", value: "HK$0 无低额结存费" },
      { label: "线上审批速度", value: "约30秒批 · 2分钟收短信" },
      { label: "实体卡寄送", value: "12币种万事达 EMS免费寄内地" },
      { label: "开户激活方式", value: "在港App纯线上 或 线下网点" }
    ],
    advantages: [
      {
        title: "传统大行兜底首选 + 优进理财真正 0 管理费",
        desc: "完美避开汇丰One 2026年起不满1万港币月扣100港币的新规，优进理财官方明确不设低额结存服务费。"
      },
      {
        title: "12币种万事达扣账卡 EMS 免费直邮内地",
        desc: "支持12种主流外币直扣免货币转换费，广东最快隔天送达（注意面单打码需盯紧“我收的”小程序主动联系快递员）。"
      },
      {
        title: "跨境支付通秒入账 + 券商 eDDA 全面兼容",
        desc: "支持跨境支付通人民币/港币十几秒入账，主流券商eDDA免费秒入金全覆盖。"
      }
    ],
    applyConditions: [
      { key: "线上必备", val: "认准浅绿色「恒生个人 Banking」App + 港澳通行证（带NFC感应）+ 【开户当天最新下载】的12367出入境记录PDF" },
      { key: "线下必备", val: "官网预约号 + 身份证 + 通行证 + 入境小白条 + 近3个月纸质地址证明" }
    ],
    openMethods: [
      { key: "在港App线上直开（推荐）", val: "人在香港打开浅绿恒生个人App → 选优进理财 → 通行证NFC读芯片+上传当天出入境PDF → 30秒秒批" },
      { key: "线下分行办理", val: "适合手机无NFC或必须申办传统银联ATM提款卡的用户（线上默认只发万事达卡，办银联提款卡需线下跑两趟）" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "优进理财 HK$0 无低额结存服务费；优越理财未满100万港币收 HK$340/月（开户务必选优进理财）" },
      { key: "扣账卡限制提醒", val: "恒生万事达扣账卡 HK$0 年费，但暂不支持绑定 Apple Pay 及 WeChat Pay HK" }
    ]
  },
  {
    id: "icbca",
    name: "工银亚洲 (ICBC Asia)",
    shortName: "工银亚洲",
    logoText: "工银",
    logoGradient: "linear-gradient(135deg, #dc2626, #b91c1c)",
    typeBadge: "中资大行 · 中银香港最强平替",
    badgeStyle: "badge-amber",
    categories: ["physical"],
    openMode: "online_to_offline",
    openModeBadge: "⚠️ 线上App预审 + 线下分行当面激活 (或VTM)",
    openModeStyle: "badge-amber",
    friendlyScore: "⭐⭐⭐⭐⭐ 内地工行ATM取现免费",
    accountTier: "一般综合账户 (0管理费) / 理财金 (80万)",
    managementFeeShort: "HK$0 (一般综合账户无管理费)",
    minBalanceShort: "无最低结余 (到店常存1万激活)",
    debitCardShort: "银联双币卡(内地工行ATM取现免费)",
    speedShort: "线上预审1-2工作日 → 赴港分行激活",
    summary: "宇宙行香港旗舰，中银香港最强平替！一般综合账户无管理费，e账通关联内地工行两地互转免手续费，且在内地工行ATM取现免手续费！注意：App线上提交仅为预审，短信通过后必须本人赴港分行激活（或排VTM现场拿卡）。",
    kpis: [
      { label: "一般综合户月费", value: "HK$0 无账户管理费" },
      { label: "取现独家王牌", value: "内地工行ATM取现免手续费" },
      { label: "两地同名互转", value: "e账通关联内地工行免汇费" },
      { label: "开户激活模式", value: "线上15屏预审 → 分行激活" }
    ],
    advantages: [
      {
        title: "内地工行 ATM 取现免手续费 + 银联优汇率（港卡取现王）",
        desc: "中银香港在内地中行ATM取现也要收费，而工银亚洲在遍布全国县城乡镇的内地工行ATM取人民币现钞免手续费，汇率贴近银联汇率；开通 ICBC Pay 还能直接在内地扫银联二维码消费！"
      },
      {
        title: "「e 账通（一账通）」关联内地工行双向免费互转",
        desc: "在 App 内一键绑定内地工商银行账户，支持南向资金存入与北向注册账户转账，活动期豁免汇款手续费，完美平替中银快汇。"
      },
      {
        title: "预约难度低于中银 + 留存5万港币可申工银亚洲信用卡",
        desc: "选冷门分行（避开尖沙咀/旺角）确定性极高；账户保持活跃并留存约5万港币即可进件申请工银亚洲信用卡。"
      }
    ],
    applyConditions: [
      { key: "证件有效期硬门槛", val: "内地身份证 + 港澳通行证（或护照）剩余有效期均须 > 100 天！" },
      { key: "线上地址证明铁律", val: "近3个月内纸质银行月结单或水电煤气单，拍摄必须露出完整四个边角，【严禁翻拍电子屏幕】！" },
      { key: "线下激活必带", val: "身份证 + 通行证/护照 + 香港过关小白条 + 内地银行流水（最好含工资）+ 约1万港币激活资金" }
    ],
    openMethods: [
      { key: "主路径：内地App线上预审 → 赴港分行激活", val: "提前1周在工银亚洲App选「一般综合账户」完成15屏预审并预约偏僻分行 → 1-2工作日收通过短信 → 本人赴港分行面谈激活拿密码函（卡约2周寄到）" },
      { key: "备选：香港 VTM 远程柜员机现场拿卡", val: "临时赴港未预约可高德搜“工银亚洲VTM”，远程客服核验当场出卡且无需先存钱（但每人耗时约1小时需早排队；若有被拒记录VTM亦不可开）" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "一般综合账户 HK$0 无管理费（理财金账户需每日80万港币否则有月费，内地客默认选一般综合账户！）" },
      { key: "开户后第一铁律", val: "⚠️新户默认转账限额为 0！下户登录App第一件事去「我的 → 限额设置」调高限额，否则钱转不出去！" },
      { key: "密码函改密限制", val: "现场给的6位纸质密码函即为取款密码，内地ATM无法修改，只能在赴港时带银通/银联标志的香港ATM上改密" }
    ]
  },
  {
    id: "ccba",
    name: "建行亚洲 (CCB Asia)",
    shortName: "建行亚洲",
    logoText: "建行",
    logoGradient: "linear-gradient(135deg, #1e40af, #3b82f6)",
    typeBadge: "中资大行 · 10万定存锁信用卡",
    badgeStyle: "badge-indigo",
    categories: ["physical"],
    openMode: "dual",
    openModeBadge: "在港线上e账户(慢) / 线下预约网点(推荐·当天下户)",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 中资包容度高·活动丰厚",
    accountTier: "线上 e 账户 / 线下综合理财账户",
    managementFeeShort: "基础户免 / 维持结余免",
    minBalanceShort: "10万定存3个月稳批港卡信用卡",
    debitCardShort: "银联双币提款卡 + 建亚信用卡(定存锁卡)",
    speedShort: "线下当天拿户 / 线上27屏审核较久",
    summary: "被严重低估的中资宝藏行！对内地客材料包容度极高，支持在港手机开立e账户（27屏），更强烈推荐提前1-2周预约线下网点当天下户——做10万港币(或等值人民币)3个月定存即可无港薪稳批香港信用卡，叠加迎新价值超3000港币！",
    kpis: [
      { label: "中资友好度", value: "极高 (不轻易劝退内地客)" },
      { label: "信用卡破局", value: "10万定存3个月稳批信用卡" },
      { label: "迎新叠加价值", value: "利息+银卡+返现超3000+" },
      { label: "开户激活方式", value: "线上e账户 或 线下当天下户" }
    ],
    advantages: [
      {
        title: "无香港工资流水破局香港信用卡：10万定存3个月锁定下卡",
        desc: "内地居民无香港薪资证明办港行信用卡通常秒拒，建行亚洲给足明路：线下开户主动告知做10万港币（或等值人民币）3个月定存，即可当场递表锁定信用卡，叠加高息定存、9999足银卡与刷卡返现综合收益超3,000港币！"
      },
      {
        title: "中资背景沟通零障碍 + 内地建行两地资金联动丝滑",
        desc: "熟悉内地社保与流水材料，同名跨境汇款免中转行费，主流港美股券商eDDA全面支持。"
      },
      {
        title: "极少数保留在港手机纯线上开 e 账户的中资实体银行",
        desc: "行程太紧不方便跑网点的用户，可在香港境内用App走完27屏线上申请（8分钟填完等电邮审核）。"
      }
    ],
    applyConditions: [
      { key: "线上 e 账户5件套", val: "身份证(≥30天有效期) + 通行证(≥30天，双证均需NFC读卡) + 申请日前7日内签发且≤2MB的移民局出入境PDF(发邮箱解压) + 漫游手机号(验证码92秒失效) + 邮箱" },
      { key: "线下网点必带清单", val: "提前1-2周公众号/官网预约凭证 + 身份证 + 通行证 + 海关入境小白条 + 近3个月门牌号地址证明(信用卡账单最佳) + 社保记录 + 工资流水 + 激活/定存资金" }
    ],
    openMethods: [
      { key: "强烈推荐：线下预约网点当天下户", val: "提前1-2周约网点 → 带齐双证小白条社保流水 → 现场填《客户个人资料问卷》(详见PDF第28页样本) → 口径答“办信用卡/买港美股+做10万定存”当场下户" },
      { key: "备选：在港App开立线上 e 账户", val: "人在香港打开建行亚洲App点「e账户服务 → 开立户口」，授权livi/金联汇通核验，双证NFC扫描提交（注：线上审核较慢且电子银行客户名称设定后永久不可改）" }
    ],
    cardAndFeeRules: [
      { key: "电子银行客户名称", val: "⚠️线上第27屏设定的客户名称提交后永久固定不可修改，务必设好并截图保存参考编号" },
      { key: "支票与高阶权限", val: "线上e账户不支持支票簿与签名样本（需去网点）；投资账户仅对已成功确认住宅地址的客户开放" }
    ]
  },
  {
    id: "cmbwl",
    name: "招商永隆银行 (CMB Wing Lung)",
    shortName: "招商永隆",
    logoText: "永隆",
    logoGradient: "linear-gradient(135deg, #e11d48, #be123c)",
    typeBadge: "招行全资 · 存款证券融资一体",
    badgeStyle: "badge-amber",
    categories: ["physical"],
    openMode: "online_to_offline",
    openModeBadge: "⚠️ 线上App申请 + 90天内赴港分行当面激活",
    openModeStyle: "badge-amber",
    friendlyScore: "⭐⭐⭐⭐ 招行客户加速·App直设卡密",
    accountTier: "一般银行服务(1万) / 金葵花(50万) / 私行(500万)",
    managementFeeShort: "满1万免 (否则收管理费)",
    minBalanceShort: "HK$10,000 (可当场买货基/定存)",
    debitCardShort: "提款卡(到付HK$65 · App直设密码免密码函)",
    speedShort: "App 13步预审 → 90天内分行1小时激活",
    summary: "招商银行旗下香港全牌照银行！注意「遥距开户」仅限香港身份证，内地居民必须走「全新客户网点开户」线上13步预审 → 收到短信后90天内赴港任意分行（推荐土瓜湾等居民区免排队）当面激活！一次申请同步开齐存款+11币种+环球证券+抵押融资。",
    kpis: [
      { label: "一般户免月费", value: "综合理财总值 ≥HK$10,000" },
      { label: "RM验资给限额", value: "约30万总资产可给50万日限额" },
      { label: "提款卡体验", value: "到付HK$65 · 免密码函App设密" },
      { label: "开户激活模式", value: "线上13步申请 → 90天内分行激活" }
    ],
    advantages: [
      {
        title: "一个申请全开齐：存款 + 11币种 + 九大证券市场 + 抵押融资",
        desc: "无需分开折腾，开户时可同步勾选综合理财与证券融资服务（港股/A股/美股均可作抵押融资，参考年利率港元4.38%/人民币4.25%/美元6.25%），内地招行老客户填写招行卡号还能加快审批。"
      },
      {
        title: "提款卡无需苦等纸质密码函，App 内直接设密码",
        desc: "很多港行寄卡还要苦等平邮密码函且内地ATM改不了密码，招商永隆提款卡顺丰/快递到付HK$65（约10天达），直接在App上设密码即用！"
      },
      {
        title: "居民区分行免排队 + RM 验资当场给高转账限额",
        desc: "在App「全部 → 网点服务」查实时排队，选土瓜湾等居民区分行几乎零排队；向RM展示内地银行+券商App约30万资产，开出即为50万限额正常户（半年后可提至100万）！"
      }
    ],
    applyConditions: [
      { key: "通道选择铁律", val: "首页「我要开户」5个入口中，内地客必须选第1项【全新客户网点开户】（第3项“全新客户遥距开户”仅限香港身份证！）" },
      { key: "住址证明省心规则", val: "若现住宅地址与内地身份证地址完全一致，系统直接用身份证作住址证明免交账单；不一致才需补交有效住址证明" },
      { key: "线下激活必带", val: "激活短信 + 申请编号(BK20开头) + 身份证 + 通行证/护照 + 1万港币资金（现金或他行跨境支付通转入买货基）+ 手机银行/券商App供RM验资" }
    ],
    openMethods: [
      { key: "阶段一：内地App完成13步线上预审", val: "填+86手机与邮箱 → 选一般银行服务(1万) → 拍证件 → 勾选是否招行现有客户 → 填住址/职业/TIN身份证号/投资问卷/W-8BEN → 设8-12位登录名与密码拿BK20申请编号等短信" },
      { key: "阶段二：收到短信90天内赴港任意分行激活", val: "看App网点排队选冷门居民区分行 → 出示激活短信面见RM签投资声明并展示内地App资产 → 存入1万港币买货币基金并设流动保安编码，约1小时办妥" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "一般银行服务需维持综合理财总值 ≥ HK$10,000（存进去买货币基金或定存均算达标），不足照收管理费" },
      { key: "RM 跨境入金合规忠告", val: "⚠️分行RM明确提醒：后续用于投资的资金建议先从其他香港银行中转转入永隆，尽量不要直接从内地银行跨境电汇直打永隆以免被追问来源" }
    ]
  },
  {
    id: "sc",
    name: "渣打香港 (Standard Chartered)",
    shortName: "渣打香港",
    logoText: "渣打",
    logoGradient: "linear-gradient(135deg, #0284c7, #16a34a)",
    typeBadge: "纯外资发钞行 · 一地优先全球优先",
    badgeStyle: "badge-amber",
    categories: ["physical"],
    openMode: "online_to_offline",
    openModeBadge: "⚠️ 线上18步仅预审 + 60天内赴港分行面签激活",
    openModeStyle: "badge-amber",
    friendlyScore: "⭐⭐⭐ 必须带1万港币赴港落地",
    accountTier: "快易(1万) / Premium(20万) / 优先理财(100万)",
    managementFeeShort: "快易/Premium免 (优先未满900/季)",
    minBalanceShort: "分行面签必带最低 HK$10,000",
    debitCardShort: "11币种万事达卡(0.5%返现/原币免手续费)",
    speedShort: "线上18步预审 → 60天内分行面签",
    summary: "三大发钞行中唯一纯外资大行！切记SC Mobile线上18步走完只是预审，必须在60天内带通行证+最低1万港币初始存款亲临香港分行面签激活；高净值走内地50万人民币“一地优先全球优先”门槛直接减半！",
    kpis: [
      { label: "基础户管理费", value: "快易/Premium 免低额月费" },
      { label: "优先理财门槛", value: "香港100万 / 内地50万全球优先" },
      { label: "实体扣账卡", value: "11币种万事达卡(0.5%回赠)" },
      { label: "开户激活模式", value: "线上18步预审 → 60天内面签" }
    ],
    advantages: [
      {
        title: "百年纯外资发钞行 +「一地优先，全球优先」门槛减半",
        desc: "香港直开优先理财需100万港币，若先在内地渣打存50万人民币达标优先理财，再见证/预约开香港及新加坡渣打，两边门槛直接砍半！"
      },
      {
        title: "11币种万事达扣账卡：原币免货转 + 0.5%返现 + 海外ATM免手续费",
        desc: "免年费免补卡费，Premium(20万)及以上三档均豁免境外万事达ATM取现手续费。"
      },
      {
        title: "欧美跨国电汇与海外大券商收付款极度顺畅",
        desc: "接收盈透IBKR、嘉信理财及海外薪资分红电汇路径清晰极少卡顿。"
      }
    ],
    applyConditions: [
      { key: "阶段一线上预审", val: "SC Mobile HK App（仅简体申请）+ 带NFC手机 + 港澳通行证 + 内地身份证号作TIN税号" },
      { key: "阶段二分行落地", val: "60天内带通行证 + 身份证 + 入境小白条 + 【最低HK$10,000初始开户现钞】+ 金融资产证明与纸质地址账单" }
    ],
    openMethods: [
      { key: "标准路径：App 18步预审 → 60天内香港分行面签", val: "App走完18/18步点底部「预约」锁定时段 → 携至少1万港币现钞到店激活（内地客默认无人民币子账户，需当场向经理提出加开）" },
      { key: "高净值捷径：内地50万优先理财跨境见证", val: "内地50万人民币达标优先理财后远程见证开港户" }
    ],
    cardAndFeeRules: [
      { key: "优先理财防扣费提醒", val: "优先理财若6个月宽限期后季度日均不足100万港币，每季收 HK$900！资金不够务必在6个月期满前主动联系银行降级" },
      { key: "货币转换费", val: "11种支持外币原币直扣免手续费；非原币消费收 0.95% 货币转换费" }
    ]
  },
  {
    id: "cncbi",
    name: "信银国际 (CNCBI · inMotion)",
    shortName: "信银国际",
    logoText: "信银",
    logoGradient: "linear-gradient(135deg, #b91c1c, #7f1d1d)",
    typeBadge: "中信系实体行 · GBA神卡10%返现",
    badgeStyle: "badge-rose",
    categories: ["physical"],
    openMode: "offline_now",
    openModeBadge: "🚫 2025.8后线上已关 · 现行官网预约赴港面谈",
    openModeStyle: "badge-rose",
    friendlyScore: "⭐⭐⭐⭐ 存5万可同日申GBA信用卡",
    accountTier: "inMotion 综合账户 + 多币扣账卡 + GBA信用卡",
    managementFeeShort: "HK$0 免管理费",
    minBalanceShort: "开户0门槛 (申GBA信用卡存5万)",
    debitCardShort: "多币万事达扣账卡(全球ATM免手续费) + GBA卡",
    speedShort: "官网预约7工作日回电 → 赴港面谈20分钟",
    summary: "⚠️重要更新：2025年8月后线上开户通道已关闭（31屏inMotion流程留档备查），目前主路径为【官网预约(7工作日内电话回访) → 赴港分行面谈约20分钟】！多币扣账卡全球万事达ATM免费取现，3天内存5万港币还可同日申办10%返现GBA大湾区信用卡！",
    kpis: [
      { label: "账户管理费", value: "HK$0 免管理费" },
      { label: "多币扣账卡", value: "全球万事达ATM取现免手续费" },
      { label: "GBA大湾区信用卡", value: "3天存5万港币可申·最高10%回赠" },
      { label: "现行开户路径", value: "官网预约 → 赴港分行面谈" }
    ],
    advantages: [
      {
        title: "开户同日可申「信银 GBA 大湾区双币信用卡」（内地消费神器）",
        desc: "无香港薪资证明也能办：开户时跟RM说明想办GBA信用卡，承诺3天内存入≥5万港币（部分RM要求10万）即可当场进件！迎新二选一最高返1,000港币，日常零售基础4%、线下刷卡/云闪付高达10%回赠且免外币签账费，首年免1800年费（后续每年可致电客服申请免年费）！"
      },
      {
        title: "多币借记卡（扣账卡）：全球万事达 ATM 免费取现 + App秒激活",
        desc: "无需苦等实体卡寄到，下户2-3天即可在信银App「消费 → 多币借记卡」右划几十秒线上激活并绑Apple Pay，全球Mastercard网络ATM取现免收本行手续费。"
      },
      {
        title: "传统全牌照商业银行 0 账户管理费",
        desc: "兼容全港主流券商eDDA免费秒入金，顺丰寄送实体ATM卡极快（实录2天寄达）。"
      }
    ],
    applyConditions: [
      { key: "现行主路径材料", val: "信银国际官网预约（保持电话畅通接听7工作日内回访，建议留香港手机号方便绑云闪付）+ 身份证 + 通行证 + 入境小票 + 近3个月地址证明与他行结单/流水备查" },
      { key: "RM面谈20分钟通关话术", val: "RM会拿问卷反复追问“为何开户”与“资产状况”；若你已有汇丰，回答【未来计划投资外币资产，汇丰汇率不友好，且想办信银GBA信用卡】RM会连连点头秒批！" }
    ],
    openMethods: [
      { key: "现行唯一稳妥路径：官网预约 → 赴港分行面谈", val: "官网预约早上的号（预留约2小时）→ 到店核对双证与入境小票 → RM面谈问卷约20分钟找主管2-3分钟即批 → Pad填资料同步申请扣账卡+GBA信用卡（Walk-in纯看运气属个案）" },
      { key: "历史路径归档：inMotion App 线上31屏", val: "2025年8月后线上通道已关，本站完整保留31屏PDF供老流程核对或日后复开参考" }
    ],
    cardAndFeeRules: [
      { key: "⚠️扣账卡海外ATM限额默认是 0！", val: "激活扣账卡后第一件事：进App把【海外自动柜员机提款限额（默认0）】手动打开设好，并把默认2万消费限额按需调高（最高20万），否则站到ATM前1分钱也取不出！" },
      { key: "扣账卡绑定与刷卡费率", val: "实测扣账卡目前仅支持绑 Apple Pay；外币消费收 1.95% 货币转换费，内地扫码软件单笔超 ¥200 额外收 3%" }
    ]
  },
  {
    id: "citi",
    name: "花旗香港 (Citibank HK)",
    shortName: "花旗香港",
    logoText: "Citi",
    logoGradient: "linear-gradient(135deg, #1d4ed8, #0ea5e9)",
    typeBadge: "外资巨擘 · 离岸国际个人银行",
    badgeStyle: "badge-indigo",
    categories: ["physical"],
    openMode: "offline_only",
    openModeBadge: "🏦 纯线下分行预约办理 (无线上开户通道)",
    openModeStyle: "badge-indigo",
    friendlyScore: "⭐⭐⭐ Citigold 150万港币高净值专属",
    accountTier: "Citigold (150万) / 私人客户 (800万)",
    managementFeeShort: "达150万免 (国际客不足HK$500/月)",
    minBalanceShort: "日均总结余 ≥HK$1,500,000",
    debitCardShort: "花旗提款卡 + Global Wallet多币种万事达",
    speedShort: "提前半月~1月预约国际个人银行中心",
    summary: "外资大型银行全球网络天花板！注意花旗香港无线上App开户通道，内地访客必须提前半个月~1个月预约亲临香港国际个人银行中心线下办理（主开150万港币Citigold）；18+国家/地区海外花旗同名实时免费划转！",
    kpis: [
      { label: "Citigold门槛", value: "日均总结余 ≥HK$150万" },
      { label: "国际客未达标月费", value: "HK$500 / 月 (本地客300/月)" },
      { label: "全球花旗划转", value: "18+国家同名实时转账0费用" },
      { label: "开户激活模式", value: "纯线下预约国际个人银行中心" }
    ],
    advantages: [
      {
        title: "18+ 国家/地区海外花旗账户免费实时划转 + 1万美元应急现金",
        desc: "在香港、美国、新加坡等全球18个以上国家/地区花旗账户间实时调拨资金免手续费；享全球Citigold中心权限、24小时Home Connect专线及最高1万美元全球分行应急现金。"
      },
      {
        title: "Global Wallet 多币种钱包 + 全球花旗/万事达ATM免本行手续费",
        desc: "24×7兑换外币直接从外币账户消费或提现，全球花旗及Mastercard网络ATM提款免收花旗手续费；还可为11-17岁子女开立Citi NextGen独立管理账户。"
      },
      {
        title: "地址证明人性化宽限：现场缺件可先办、30日内补传激活",
        desc: "支持赴港前先在官网上传近3个月简/繁/英文地址证明预审；即使开户当天未能提供有效地址证明也可先办手续，30日内电邮/传真补齐即可激活！"
      }
    ],
    applyConditions: [
      { key: "必备文件清单", val: "内地居民身份证原件 + 通行证/护照 + 近3个月内住宅地址证明（简/繁/英均可）+ 纳税人身份号码TIN（填内地身份证号）+ 150万港币级别资产与收入佐证" },
      { key: "预约铁律（切勿直接Walk-in）", val: "工作日现场Walk-in常“全满没号”白跑一趟！务必提前半个月至一个月在官网或花旗官方微信渠道预约国际个人银行中心时段" }
    ],
    openMethods: [
      { key: "纯线下国际个人银行中心6步办理", val: "①备齐证件与地址证明 → ②赴港前官网预传地址证明初审 → ③提前半月预约会面 → ④亲临中环会德丰/铜锣湾/尖沙咀弥敦道/旺角分行 → ⑤专属理财顾问面谈 → ⑥当场领花旗提款卡并开通网上理财" }
    ],
    cardAndFeeRules: [
      { key: "⚠️官网月费口径纠偏（勿信“每年500”口误）", val: "Citigold连续3个月日均总结余低于150万港币后，【国际个人银行客户每月收 HK$500】（本地客户每月HK$300），并非网传“每年500”！长期不达标(12个月)可能被降级或终止高层级服务" },
      { key: "分行营业时间", val: "周一至周五 9:30–19:00，周六 9:30–12:30，周日及公众假期休息" }
    ]
  },

  // ==================== 数字银行 (8家) ====================
  {
    id: "zabank",
    name: "众安银行 (ZA Bank)",
    shortName: "众安银行",
    logoText: "ZA",
    logoGradient: "linear-gradient(135deg, #10b981, #059669)",
    typeBadge: "香港第一数字银行",
    badgeStyle: "badge-emerald",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "📱 纯线上在港App开户 · 最快当晚出结果",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 第一张港卡首选",
    accountTier: "全功能个人数字综合+投资账户 (编号387)",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无门槛",
    debitCardShort: "ZA Card (可自选卡号Visa虚拟/实体卡)",
    speedShort: "在港10分钟提交 · 最快当晚23点批",
    summary: "全港用户量最大的第一数字银行！无需预约免跑网点，人在香港连Wi-Fi花10分钟纯线上搞定，永久0管理费，支持自选靓号Visa卡、Apple Pay、跨境支付通秒到账与ZA Coin+StockBack双回赠。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0 (80万存款保障)" },
      { label: "开户激活方式", value: "人在香港纯App线上直开" },
      { label: "专属扣账卡", value: "自选后6位 Visa卡(寄内地HK$35)" },
      { label: "专属福利", value: "已开通本站专属邀请码礼包" }
    ],
    advantages: [
      {
        title: "免排队免面签！在港10分钟纯线上提交，最快当晚23点下卡",
        desc: "只要人在香港境内连接稳定酒店Wi-Fi开启GPS，上传身份证、内地储蓄卡预留手机号核验与出入境PDF即可，虚拟Visa卡批核即绑Apple Pay。"
      },
      {
        title: "自选后6位靓号 ZA Card + ZA Coin / StockBack 双消费回赠",
        desc: "选“最鼓励”稳拿高额ZA Coin回赠，满10港币还能抽StockBack股票回赠，海淘订阅ChatGPT、绑WeChat Pay HK与AlipayHK畅通无阻。"
      },
      {
        title: "支持跨境支付通秒入账 + 基金美股加密友好",
        desc: "内地农行/中行通过跨境支付通搜编号【387】十几秒直达众安港币户（注意填收款账户号勿填Visa卡号）。"
      }
    ],
    applyConditions: [
      { key: "地理位置与网络", val: "提交瞬间本人须身处香港境内（开启GPS定位，强烈建议连酒店稳定Wi-Fi以防弹窗要求Wi-Fi）" },
      { key: "四要素核验铁律", val: "有效内地二代身份证 + 12367出入境记录PDF + 一张内地一类储蓄卡号及【该卡预留的同一个+86漫游手机号】" }
    ],
    openMethods: [
      { key: "在港纯线上17屏直开（记得顺手点继续开投资户！）", val: "下载ZA Bank App → 第06屏填入本站专属邀请码 → 拍身份证人脸+填地址税务+内地卡验证+传出入境PDF → ⚠️提交后务必趁人在香港立刻点「继续开户」把投资户一并开了！" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费与存款保障", val: "永久 HK$0 管理费，HK$0 最低结余（享香港存款保障计划最高 HK$800,000 法定保障）" },
      { key: "实体卡邮费", val: "虚拟Visa卡完全免费；如需申领实体ZA Card寄内地收 HK$35 邮费，永久0年费" }
    ]
  },
  {
    id: "welab",
    name: "汇立银行 (WeLab Bank)",
    shortName: "汇立银行",
    logoText: "WeLab",
    logoGradient: "linear-gradient(135deg, #2563eb, #f97316)",
    typeBadge: "首批持牌数字银行 · 20%消费回赠",
    badgeStyle: "badge-emerald",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "📱 纯线上在港App开户 · 免通行证验证",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 极优汇率+全球汇款0费",
    accountTier: "个人多币种数字综合+智动投资账户",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 (存5万维持60天享20%回赠)",
    debitCardShort: "WeLab 万事达扣账卡 (活动最高20%返现)",
    speedShort: "在港25屏提交 · 快则2小时~3工作日",
    summary: "香港金管局首批发牌的宝藏盈利数字银行！开户全程须身处香港境内，简化到连港澳通行证验证都免了（仅凭内地身份证+出入境PDF）！零管理费、外汇汇率极优、全球汇款0手续费实时到账、港币活期活动高达4%，五周年万事达卡消费最高20%现金回赠！",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0 · 0最低存款" },
      { label: "消费回赠王炸", value: "万事达消费最高 20% 现金回赠" },
      { label: "外汇与汇款", value: "全港优汇率 · 全球汇款0手续费" },
      { label: "下户速度", value: "在港纯线上 · 2小时~3工作日" }
    ],
    advantages: [
      {
        title: "五周年王炸活动：万事达扣账卡消费最高 20% 现金回赠（打8折）",
        desc: "新客填渠道码（如视频示例 mgmfal，以官方当期有效为准）首60天内刷万事达扣账卡直接享 10% 基础现金回赠；若开户14天内存入5万港币并维持60天，再叠加10%，合计高达 20% 现金回赠！"
      },
      {
        title: "全港较优外汇点差 + 全球汇款 0 手续费实时到账 + 港币活期高达 4%",
        desc: "非常适合作为港美股与海外资金调拨中转站，港币余额宝类活期活动利率高达4%（以App当期显示为准），享80万港币存款保障。"
      },
      {
        title: "免港澳通行证验证！仅凭内地身份证 + 出入境记录 PDF 丝滑开户",
        desc: "App开户清单明确提示“为使开立账户更便捷，往来港澳通行证验证现已不适用”，在港连Wi-Fi/漫游拍身份证+传出入境PDF即可。"
      }
    ],
    applyConditions: [
      { key: "硬性地理前提", val: "开户及同步开立投资账户全过程【本人必须身处香港境内】，开启GPS定位并连香港Wi-Fi或漫游流量（内地境内定位会被直接拦截）" },
      { key: "精简材料清单", val: "内地二代居民身份证实体正本（从卡套取出拍正反面）+ 移民局小程序最近一次入境香港的出入境记录PDF + 开通漫游的+86手机号与邮箱" }
    ],
    openMethods: [
      { key: "在港纯线上25屏申请（苹果切港服下WeLab Bank / 安卓官网下APK）", val: "点开立账户选内地居民身份证 → 授权香港定位 → 验+86手机 → 拍身份证正反面+眨眼自拍 → 上传出入境PDF → 填TIN身份证号 → 设用户名/登录密码/6位交易密码三套凭证 → 登记FPS提交，顺手完成第23-25屏风险问卷开通投资户" }
    ],
    cardAndFeeRules: [
      { key: "管理费与存款保障", val: "零管理费、零最低存款要求；首批发牌数字银行，受香港存款保障计划最高 HK$800,000 保障" },
      { key: "三套密码区分记牢", val: "至少8位含字母用户名 + 8-64位含大小写及数字登录密码 + 6位数字交易密码（勿用生日手机号）；未完成申请资料保留90天" }
    ]
  },
  {
    id: "paobank",
    name: "平安数字银行 (PAObank)",
    shortName: "平安数字银行",
    logoText: "PAO",
    logoGradient: "linear-gradient(135deg, #ea580c, #f59e0b)",
    typeBadge: "平安系数字银行 · 1500+新客礼",
    badgeStyle: "badge-amber",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "📱 纯线上在港App开户 · 次日极速批核",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 新客礼最厚·20万日限额",
    accountTier: "个人数字储蓄+投资账户 (编号392)",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无境外资产证明要求",
    debitCardShort: "无实体卡/无消费卡 (专攻高息与大额转账)",
    speedShort: "在港10分钟提交 · 次日邮件获批",
    summary: "中国平安集团旗下香港持牌数字银行！无需境外资产证明，新客填码存2万拿200港币+1个月20%定存券（合计约1500+港币全场最厚），且每日FPS转账限额最高可调至20万港币（注：无实体银行卡）。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0" },
      { label: "全场最厚迎新", value: "现金+20%定存券约HK$1,500+" },
      { label: "每日转账上限", value: "最高可调至 HK$200,000/日" },
      { label: "专属福利", value: "已开通本站专属邀请码通道" }
    ],
    advantages: [
      {
        title: "全场最丰厚新客奖励（约1,500+港币）+ 高息定存HK$100起",
        desc: "填推荐码入金达标享200港币现金奖+1个月20%年化港元定存券（上限8万港币约1,333港币利息），日常港元/美元定存利率亦稳居全港第一梯队。"
      },
      {
        title: "20万港币/日高额转数快限额，完美补齐实体行线上低限额短板",
        desc: "中银/建亚等实体行线上开户日限额仅1~5万港币，平安数字银行下户后可在App直接把日限额拉满到20万港币！"
      },
      {
        title: "不查境外资产证明，10分钟在港纯线上次日批",
        desc: "风控温和，中国平安集团背书 + 80万港币法定存款保障。"
      }
    ],
    applyConditions: [
      { key: "必备四件套", val: "人在香港境内 + 带NFC手机（提前查好背面NFC线圈位置压住桌面身份证读卡）+ 内地身份证与通行证 + 抵港半小时后【当天下载】的12367出入境记录PDF" }
    ],
    openMethods: [
      { key: "在港纯线上21步申请", val: "打开平安数字银行App → 选内地居民身份证(访港旅客) → 验手机与邮箱 → 设严苛密码并填入本站专属邀请码 → 拍身份证+桌面NFC读卡+传当天出入境PDF → 顺手做完7题风险测评次日下户" }
    ],
    cardAndFeeRules: [
      { key: "无卡属性说明", val: "永久 HK$0 管理费；无实体卡亦无虚拟消费卡号，不可ATM取现或刷卡，专用于高息定存、券商资金停泊与20万/日大额FPS免费调拨" }
    ]
  },
  {
    id: "antbank",
    name: "蚂蚁银行香港 (Ant Bank)",
    shortName: "蚂蚁银行",
    logoText: "蚂蚁",
    logoGradient: "linear-gradient(135deg, #2563eb, #38bdf8)",
    typeBadge: "阿里蚂蚁系 · 线上填表+赴港激活",
    badgeStyle: "badge-amber",
    categories: ["digital"],
    openMode: "online_hk_activate",
    openModeBadge: "⚠️ 纯线上填表申请 + 90天内赴港境内激活(无线下网点)",
    openModeStyle: "badge-amber",
    friendlyScore: "⭐⭐⭐⭐ 港/人/美三币+PayLater先享后付",
    accountTier: "「餘額+」综合理财账户(含基金) / 存款账户 (编号393)",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无最低结余",
    debitCardShort: "无实体卡 · 支持FPS与PayLater淘宝/跨境",
    speedShort: "线上20屏即交 · 90天内抵港发邮件/上传激活",
    summary: "蚂蚁集团旗下香港数字银行（ANT BANK）！⚠️特别注意它的独特模式：只有线上渠道无线下网点，可在App纯线上走完20屏填表提交，但必须在【90天内到达香港境内】转发/上传出入境证明完成激活！支持餘額+港/人/美三币储蓄、基金买卖与PayLater先享后付。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0 · 无最低结余" },
      { label: "核心业务板块", value: "餘額+三币 / 基金 / PayLater" },
      { label: "默认转账限额", value: "同名3万 / 第三方1万(可手动调)" },
      { label: "独特激活机制", value: "线上填表 → 90天内赴港激活" }
    ],
    advantages: [
      {
        title: "纯线上20屏极速填表免预约免面谈 + 90天宽裕赴港激活窗口",
        desc: "无需境外资产证明，凭内地身份证即可在App选「餘額+综合理财账户」完成填表提交，之后90天内赴港按页面加密指引发送/上传最新出入境记录即可激活！"
      },
      {
        title: "「餘額+」港元/人民币/美金储蓄 + 基金买卖 + PayLater 先享后付",
        desc: "一户打通三大主流币种储蓄、兑换、FPS转数快收款与基金投资；自带PayLater先享后付额度（本地、跨境及淘宝购物可用，常有HKD360优惠券活动）。"
      },
      {
        title: "永久 0 账户管理费，阿里生态无缝衔接 AlipayHK",
        desc: "作为0成本备用港卡与香港扫码消费钱包极其实用。"
      }
    ],
    applyConditions: [
      { key: "资料时效与激活红线", val: "存款账户申请60天内未完成、投资账户申请90天内未完成资料会被删除；提交申请后须在【90天内】到达香港境内完成出入境证明激活，超期须重申！" },
      { key: "必备证件材料", val: "内地居民身份证实体正本（取出卡套扫描，拒收影印本/相片）+ 开通漫游的+86手机号与邮箱 + 抵港后微信/支付宝移民局小程序最新入境香港记录PDF" }
    ],
    openMethods: [
      { key: "阶段一：App 线上20屏填表提交", val: "App Store搜“螞蟻銀行” → 选内地居民身份证(访港旅客) → 选「餘額+综合理财账户」(含基金买卖) → 验+86手机 → 拍身份证原件+除口罩自拍 → 填资产用途/内地地址/TIN身份证号 → 设6位银行密码(可点铅笔调高默认1万第三方限额) → 顺手填完投资户口补充资料提交" },
      { key: "阶段二：90天内抵港转发/上传《出入境证明文件》激活", val: "到达香港境内后，从移民局小程序获取最近入境香港证明，按第20屏页面当次显示的指定邮箱（如 cdd@service.antbank.hk）与当次指定密码发送，或在港直接在App内上传提交激活" }
    ],
    cardAndFeeRules: [
      { key: "默认转账限额提醒", val: "默认单日同名转账限额 HK$30,000、单日第三方转账限额仅 HK$10,000（可在第15屏密码设置页点铅笔图标主动调高）" },
      { key: "管理费与退订推广", val: "永久 HK$0 管理费；开户勾选的市场推广资讯可随时在App设定或致电 +852 2325 0303 免费取消" }
    ]
  },
  {
    id: "airstar",
    name: "天星银行 (Airstar Bank)",
    shortName: "天星银行",
    logoText: "天星",
    logoGradient: "linear-gradient(135deg, #1e3a8a, #f59e0b)",
    typeBadge: "小米+富途系 · 富途银证5分钟直连",
    badgeStyle: "badge-cyan",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "📱 纯线上在港App开户 (出入境PDF可7天内补传)",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐ 0管理费·富途独家银证互通",
    accountTier: "个人多币种储蓄+证券投资户 + Visa白金卡",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 不设最低结余",
    debitCardShort: "Visa白金借记卡 (卡费HK$50 EMS包邮内地)",
    speedShort: "在港17屏5分钟交 · 3~5工作日解限资户",
    summary: "小米集团与富途集团联合控股的香港持牌数字银行（后续升级品牌为大象EleBank，本词条完整收录天星原版17屏开户流程、限资户规则与富途银证细则）！不收管理费、不设最低结余，富途证券同名银证转账免费最快5分钟到账，Visa白金卡香港ATM取现免费！",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0 · 不设最低结余" },
      { label: "富途独家银证", value: "免费互转 · 最快5分钟到账" },
      { label: "Visa白金借记卡", value: "卡费HK$50包邮 · 港ATM免费" },
      { label: "初期限资户限额", value: "正式批核前日限额HK$50,000" }
    ],
    advantages: [
      {
        title: "独家对接富途证券免费「银证转账」，入金提现最快 5 分钟到账",
        desc: "港元、美元、人民币存入富途证券最快5分钟免费到账；交易日 9:00–15:55 发起从富途提现回银行同样最快5分钟到账！"
      },
      {
        title: "0 账户管理费 + 0 最低结余 + 出入境 PDF 宽限 7 天内补交",
        desc: "内地访客仅需在开户申请及提交时身处香港（内地身份证有效期>30日），出入境记录PDF支持当场App上传或离港后7天内发邮件（注明姓名+手机号后4位）补交。"
      },
      {
        title: "Visa 白金借记卡香港本地 ATM 免手续费 + 支持汇款回内地",
        desc: "实体卡费HK$50享EMS包邮内地，收到后贴手机NFC即可激活，香港ATM提现0手续费，并支持按笔（30港币/$4/¥30）跨境汇款至内地。"
      }
    ],
    applyConditions: [
      { key: "内地访客5项条件", val: "①年满18岁；②申请及提交时身处香港境内（开启精确位置）；③内地居民身份证原件（有效期>30日）；④开通香港漫游的+86手机号（或香港号）；⑤国家移民管理局出入境记录PDF（7天内提交）" },
      { key: "香港居民通道", val: "持2018版智能香港永居/非永居身份证不要求人在香港，随时可开" }
    ],
    openMethods: [
      { key: "在港纯线上17屏极速开户", val: "打开天星银行App点立即开户 → 验+86手机 → 授权香港定位 → 选内地居民身份证(访港旅客) → 同意声明(初期限资户日限5万) → 拍身份证正反面 → 简体填内地地址/用途/邮箱 → App上传(或7天内电邮)出入境PDF → 3-5工作日正式下户解除限资户" }
    ],
    cardAndFeeRules: [
      { key: "限资户与12个月不动户规则", val: "初步开立至正式批核(3-5工作日)期间为「限资户」，日转账限额临时5万港币且投资受限，正式下户自动解除；⚠️连续12个月无主动金融交易会变「不动户」，记得每年至少登录做一笔交易" },
      { key: "Visa白金卡与境外取现费", val: "卡费 HK$50（内地EMS包邮），每日提现限额2万港币、消费限额20万港币；香港ATM免费，非香港地区ATM提款收 3%/笔" }
    ]
  },
  {
    id: "elebank",
    name: "大象银行 (EleBank · 天星新品牌)",
    shortName: "大象银行",
    logoText: "大象",
    logoGradient: "linear-gradient(135deg, #0ea5e9, #6366f1)",
    typeBadge: "富途控股数字银行 · 30港币汇微信",
    badgeStyle: "badge-cyan",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "📱 纯线上在港App开户 · 2026.10起需10万境外资产",
    openModeStyle: "badge-cyan",
    friendlyScore: "⭐⭐⭐ 回内地最便宜·新增10万境外门槛",
    accountTier: "个人多币种数字账户 (银行编号395)",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "需 ≥10万港币境外(非内地)资产证明",
    debitCardShort: "Visa卡 (10款卡面 / 邮费HK$50)",
    speedShort: "在港线上提交 · 实测约17小时~5工作日",
    summary: "原天星/象象银行2026年8月全新定名品牌（富途控股持股约68.43%，编号395）！最值钱神技是30港币直汇内地微信钱包（首次免费，2小时到账）/支付宝；⚠️注意2026年10月起新增硬门槛：须上传近3个月≥10万港币境外（不含内地）资产证明！",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0" },
      { label: "汇款回国神技", value: "直汇微信/支付宝 HK$30(首笔免)" },
      { label: "2026.10新门槛", value: "需≥10万港币境外非内地资产单" },
      { label: "银行清算编号", value: "395 (同手机号互转搜395)" }
    ],
    advantages: [
      {
        title: "港币回内地省钱神器：直汇本人微信钱包（首笔免，约2小时达）",
        desc: "App内置「内地汇款」直汇微信钱包（首次免HK$30手续费）或支付宝，单笔上限5万人民币、年上限80万人民币，比传统电汇省心太多。"
      },
      {
        title: "富途大股东深度协同 + 永久 0 管理费 + 5种外币直扣",
        desc: "支持港币及美元/欧元/日元/新币多币种直扣，虚拟Visa卡即绑Apple Pay与WeChat Pay HK。"
      }
    ],
    applyConditions: [
      { key: "2026.10硬门槛", val: "近3个月内【≥10万港币境外资产证明】（香港或海外银行/券商月结单，明确不含中国内地资产！）" },
      { key: "基础证件", val: "身处香港境内 + 内地身份证(有效期>30日) + 当天12367出入境记录PDF + 漫游+86手机号" }
    ],
    openMethods: [
      { key: "在港App线上开户（首屏必改国籍！）", val: "打开EleBank App → ⚠️证件所属地区默认“中国香港”务必手动改为“中国内地” → 拍身份证核对拼音一致性 → 上传出入境PDF与10万境外资产结单" }
    ],
    cardAndFeeRules: [
      { key: "管理费与实体卡费", val: "永久 HK$0 管理费；虚拟Visa卡免费，申领10款卡面实体Visa卡收 HK$50 邮费（约10工作日）" }
    ]
  },
  {
    id: "mox",
    name: "Mox Bank",
    shortName: "Mox Bank",
    logoText: "Mox",
    logoGradient: "linear-gradient(135deg, #06b6d4, #0f172a)",
    typeBadge: "渣打系数字银行 · 港人高才必开",
    badgeStyle: "badge-cyan",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "📱 纯线上App 3分钟秒批 (仅限香港身份证)",
    openModeStyle: "badge-cyan",
    friendlyScore: "⭐⭐⭐ 需香港身份证 (纯内地游客暂未开)",
    accountTier: "Mox 个人全功能数字账户 (编号389)",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无门槛",
    debitCardShort: "Mox Card (无卡号海蓝磨砂万事达)",
    speedShort: "持香港身份证 App 3分钟获批",
    summary: "渣打银行联合电讯盈科、携程打造的高颜值数字银行，无卡号海蓝实体万事达卡支持一键切换扣账/信用模式！注：目前仅向持有香港居民身份证（含优才/高才/留学非永居）人士开放。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0" },
      { label: "硬性身份门槛", value: "须持香港身份证 (含非永居)" },
      { label: "招牌实体卡", value: "无卡号海蓝Mox Card免年费" },
      { label: "股东背书", value: "渣打银行控股 + 携程 + PCCW" }
    ],
    advantages: [
      {
        title: "全港颜值天花板无卡号 Mox Card + 扣账/信用一键切换",
        desc: "正面不印卡号与CVV极度安全，香港本地超市及Trip.com合作商户高达3%真现金实时回赠。"
      },
      {
        title: "避坑提示：纯内地旅游签暂勿白折腾",
        desc: "纯内地身份证访港游客请直接选众安、汇立、平安数字或蚂蚁银行；拿到高才/优才香港身份证后第一时间开Mox！"
      }
    ],
    applyConditions: [
      { key: "身份要求", val: "年满18岁，持有香港永久或非永久居民身份证 + 香港手机号 + 香港收卡地址" }
    ],
    openMethods: [
      { key: "App 刷脸秒批", val: "下载 Mox Bank App 拍香港身份证与自拍，3分钟开通虚拟卡并寄出实体卡" }
    ],
    cardAndFeeRules: [
      { key: "管理费与取现", val: "永久 HK$0 管理费与年费，全港 JETCO 银通ATM免费提款" }
    ]
  },
  {
    id: "livi",
    name: "理慧银行 (livi bank)",
    shortName: "理慧银行",
    logoText: "livi",
    logoGradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    typeBadge: "中银+京东系数字银行",
    badgeStyle: "badge-indigo",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "📱 纯线上App开户 (港人直开 / 访客需受邀码)",
    openModeStyle: "badge-indigo",
    friendlyScore: "⭐⭐⭐ 访客通道收紧需专用邀请码",
    accountTier: "liviSave 数字综合账户 (编号388)",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无门槛",
    debitCardShort: "livi Debit Mastercard (虚拟万事达)",
    speedShort: "线上App极速核验",
    summary: "中银香港、京东数科与怡和集团三大巨头合资创立的数字银行，永久0管理费，自带虚拟万事达卡支持Apple Pay；注：近期普通内地访客通道常要求专用受邀码（无码建议直开众安/汇立/平安）。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0" },
      { label: "三大股东", value: "中银香港 + 京东数科 + 怡和" },
      { label: "虚拟扣账卡", value: "livi Mastercard 秒绑Apple Pay" },
      { label: "存款保障", value: "HK$80万法定存款保障" }
    ],
    advantages: [
      {
        title: "中银香港第一大股东背书 + 虚拟万事达即绑 Apple Pay",
        desc: "清算极稳，永久0管理费，香港居民凭香港身份证随时秒开。"
      }
    ],
    applyConditions: [
      { key: "适用身份", val: "持有效香港居民身份证；或持有官方阶段性受邀专用码的内地访港旅客" }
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
