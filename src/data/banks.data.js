/**
 * 17 家官网明确规定「中国内地居民可开」的热门港澳银行深度结构化数据库（v6.0）
 * 1. 已剔除：天星银行（已改名大象银行，去重）、Mox Bank（官网仅限香港居民身份证）、livi bank（个人户不开放普通内地游客自由直开）
 * 2. 新增收录：蚂蚁银行(澳门) (antbank_mo)、大新银行 (dahsing · 附25页官方PDF)、星展银行香港 (dbs · 附官网8步PDF)
 * 3. 排序规则：前四位严格固定为【中银香港 → 汇丰香港 → 众安银行 → 平安数字银行】，其余按内地居民办卡普遍度由高到低排序！
 * 4. 分类严格仅分：「实体银行 (11家)」与「数字银行 (6家)」
 */

export const BANK_CATEGORIES = [
  { id: "all", label: "全部银行 (17)" },
  { id: "physical", label: "实体银行 (11)" },
  { id: "digital", label: "数字银行 (6)" }
];

export const BANKS_DATA = [
  // ==================== TOP 1：中银香港（实体 #1） ====================
  {
    id: "bochk",
    name: "中银香港 (BOCHK)",
    shortName: "中银香港",
    logoText: "中银",
    logoGradient: "linear-gradient(135deg, #b91c1c, #ef4444)",
    typeBadge: "实体发钞行 · 内地客开户量第一",
    badgeStyle: "badge-emerald",
    categories: ["physical"],
    openMode: "dual",
    openModeBadge: "官网支持内地居民 · 在港线上直开 / 线下分行双通道",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 购汇中转第一主力卡",
    accountTier: "自在理财 / 智盈理财 / 中银理财",
    managementFeeShort: "HK$0 永久免管理费",
    minBalanceShort: "HK$0 不用存钱激活",
    debitCardShort: "银联双币提款卡 + 中银万事达卡",
    speedShort: "线下当场拿卡 / 线上通过率30-40%",
    summary: "香港三大发钞行之一，内地居民赴港开户普及度第一！内地中行 ↔ 中银香港同名「中银快汇」免手续费，不收管理费、开户不用存钱；支持在港纯线上申请或线下分行当场拿卡补签名。",
    kpis: [
      { label: "账户管理费", value: "HK$0 免管理费" },
      { label: "跨境汇款优势", value: "内地中行同名互转0手续费" },
      { label: "实体卡配置", value: "银联双币卡 + 万事达扣账卡" },
      { label: "内地居民资格", value: "官网明确支持 (线上/线下)" }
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
      { key: "内地居民资格", val: "18周岁或以上，持有效中国内地居民身份证 + 往来港澳通行证（有效期>6个月）" },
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

  // ==================== TOP 2：汇丰香港（实体 #2） ====================
  {
    id: "hsbc",
    name: "汇丰香港 (HSBC)",
    shortName: "汇丰香港",
    logoText: "HSBC",
    logoGradient: "linear-gradient(135deg, #dc2626, #991b1b)",
    typeBadge: "实体发钞行 · 港卡全能之王",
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
    summary: "官网专门发布内地居民丝滑开户教程：①在港手机19步直开；②内地先提交拿参考编号、90天内赴港App免网点激活；③铜锣湾/旺角/启德自助机当场领卡！蓝狮子内地汇丰ATM取现免费；50万窗口期可升Premier拿美国户与Pulse卡。",
    kpis: [
      { label: "One管理费(2026起)", value: "满1万免 (否则HK$100/月)" },
      { label: "Premier卓越门槛", value: "标准100万 (50万窗口期可升)" },
      { label: "双实体卡配置", value: "蓝狮子万事达+红狮子ATM卡" },
      { label: "内地居民资格", value: "官网明确支持三大开户路径" }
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

  // ==================== TOP 3：众安银行（数字 #1） ====================
  {
    id: "zabank",
    name: "众安银行 (ZA Bank)",
    shortName: "众安银行",
    logoText: "ZA",
    logoGradient: "linear-gradient(135deg, #10b981, #059669)",
    typeBadge: "香港第一数字银行 · 返利560港币",
    badgeStyle: "badge-emerald",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "📱 官网支持内地访客 · 纯线上在港App直开",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 数字银行第一必开",
    accountTier: "全功能个人数字综合+投资账户 (编号387)",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无门槛",
    debitCardShort: "ZA Card (可自选卡号Visa虚拟/实体卡)",
    speedShort: "在港10分钟提交 · 最快当晚23点批",
    summary: "全港用户量最大的第一持牌数字银行，官网专门开放「内地居民身份证（访港旅客）」通道！人在香港连Wi-Fi花10分钟纯线上搞定，永久0管理费，支持自选靓号Visa卡、跨境支付通秒到账（先联系站长填码 V8YS69 享个人返利 560 港币）。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0 (80万存款保障)" },
      { label: "内地居民资格", value: "官网支持访港旅客纯线上开" },
      { label: "专属扣账卡", value: "自选后6位 Visa卡(寄内地HK$35)" },
      { label: "本站专属返利", value: "邀请码 V8YS69 · 返560港币" }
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
      { key: "在港纯线上17屏直开（操作前请先联系站长！）", val: "先联系站长登记 → 下载ZA Bank App → 第06屏填入邀请码【V8YS69】 → 拍身份证人脸+填地址税务+内地卡验证+传出入境PDF → ⚠️提交后务必趁人在香港立刻点「继续开户」把投资户一并开了！" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费与存款保障", val: "永久 HK$0 管理费，HK$0 最低结余（享香港存款保障计划最高 HK$800,000 法定保障）" },
      { key: "实体卡邮费", val: "虚拟Visa卡完全免费；如需申领实体ZA Card寄内地收 HK$35 邮费，永久0年费" }
    ]
  },

  // ==================== TOP 4：平安数字银行（数字 #2） ====================
  {
    id: "paobank",
    name: "平安数字银行 (PAObank)",
    shortName: "平安数字银行",
    logoText: "PAO",
    logoGradient: "linear-gradient(135deg, #ea580c, #f59e0b)",
    typeBadge: "平安系数字行 · 返利277港币",
    badgeStyle: "badge-amber",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "📱 官网支持内地访客 · 纯线上在港次日批",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 20万日限额·高息定存王",
    accountTier: "个人数字储蓄+投资账户 (编号392)",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 无境外资产证明要求",
    debitCardShort: "无实体卡/无消费卡 (专攻高息与大额转账)",
    speedShort: "在港10分钟提交 · 次日邮件获批",
    summary: "中国平安集团旗下香港持牌数字银行，官网专门开放「内地居民身份证（访港旅客）」通道！无需境外资产证明，每日FPS转账限额最高可调至20万港币（先联系站长填码 P4RISR 享个人返利 277 港币，闲鱼担保结算）。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0" },
      { label: "每日转账上限", value: "最高可调至 HK$200,000/日" },
      { label: "内地居民资格", value: "官网支持访港旅客纯线上开" },
      { label: "本站专属返利", value: "邀请码 P4RISR · 返277港币" }
    ],
    advantages: [
      {
        title: "新客高息定存礼遇 + 闲钱定存 HK$100 起",
        desc: "日常港元/美元定存利率稳居全港第一梯队，配合本站邀请码【P4RISR】更享个人返利 277 港币（闲鱼结算，不含系统自动发放奖励）。"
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
      { key: "在港纯线上21步申请（操作前请先联系站长！）", val: "先联系站长确认 → 打开平安数字银行App → 选内地居民身份证(访港旅客) → 验手机与邮箱 → 设严苛密码并填入邀请码【P4RISR】 → 拍身份证+桌面NFC读卡+传当天出入境PDF → 顺手做完7题风险测评次日下户" }
    ],
    cardAndFeeRules: [
      { key: "无卡属性说明", val: "永久 HK$0 管理费；无实体卡亦无虚拟消费卡号，不可ATM取现或刷卡，专用于高息定存、券商资金停泊与20万/日大额FPS免费调拨" }
    ]
  },

  // ==================== 其余银行按内地居民办卡普遍度排序 ====================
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
    summary: "汇丰集团成员，官网支持内地居民持港澳通行证在港手机直开！传统大行里门槛最低的兜底神卡（中银众安被拒也能过），选「优进理财」明确不设低额结余费，万事达卡EMS包邮内地。",
    kpis: [
      { label: "优进理财月费", value: "HK$0 无低额结存费" },
      { label: "线上审批速度", value: "约30秒批 · 2分钟收短信" },
      { label: "实体卡寄送", value: "12币种万事达 EMS免费寄内地" },
      { label: "内地居民资格", value: "官网支持通行证NFC在港线上开" }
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
    summary: "宇宙行香港旗舰，官网明确接受内地居民申请！一般综合账户无管理费，e账通关联内地工行两地互转免手续费，且在内地工行ATM取现免手续费！注意：App线上提交仅为预审，短信通过后必须本人赴港分行激活（或排VTM现场拿卡）。",
    kpis: [
      { label: "一般综合户月费", value: "HK$0 无账户管理费" },
      { label: "取现独家王牌", value: "内地工行ATM取现免手续费" },
      { label: "两地同名互转", value: "e账通关联内地工行免汇费" },
      { label: "开户激活模式", value: "线上15屏预审 → 分行激活" }
    ],
    advantages: [
      {
        title: "内地工行 ATM 取现免手续费 + 银联优汇率（港卡取现王）",
        desc: "在遍布全国县城乡镇的内地工行ATM取人民币现钞免手续费，汇率贴近银联汇率；开通 ICBC Pay 还能直接在内地扫银联二维码消费！"
      },
      {
        title: "「e 账通（一账通）」关联内地工行双向免费互转",
        desc: "在 App 内一键绑定内地工商银行账户，活动期豁免汇款手续费，完美平替中银快汇。"
      },
      {
        title: "预约难度低于中银 + 留存5万港币可申工银亚洲信用卡",
        desc: "选冷门分行确定性极高；账户保持活跃并留存约5万港币即可进件申请工银亚洲信用卡。"
      }
    ],
    applyConditions: [
      { key: "证件有效期硬门槛", val: "内地身份证 + 港澳通行证（或护照）剩余有效期均须 > 100 天！" },
      { key: "线上地址证明铁律", val: "近3个月内纸质银行月结单或水电煤气单，拍摄必须露出完整四个边角，【严禁翻拍电子屏幕】！" },
      { key: "线下激活必带", val: "身份证 + 通行证/护照 + 香港过关小白条 + 内地银行流水（最好含工资）+ 约1万港币激活资金" }
    ],
    openMethods: [
      { key: "主路径：内地App线上预审 → 赴港分行激活", val: "提前1周在工银亚洲App选「一般综合账户」完成15屏预审并预约偏僻分行 → 1-2工作日收通过短信 → 本人赴港分行面谈激活拿密码函" },
      { key: "备选：香港 VTM 远程柜员机现场拿卡", val: "临时赴港未预约可高德搜“工银亚洲VTM”，远程客服核验当场出卡且无需先存钱（每人耗时约1小时）" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "一般综合账户 HK$0 无管理费（理财金需80万港币，内地客默认选一般综合账户！）" },
      { key: "开户后第一铁律", val: "⚠️新户默认转账限额为 0！下户登录App第一件事去「我的 → 限额设置」调高限额！" }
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
    summary: "官网明确支持内地居民身份证开户！对内地客材料包容度极高，支持在港手机开立e账户（27屏），更强烈推荐提前1-2周预约线下网点当天下户——做10万港币(或等值人民币)3个月定存即可无港薪稳批香港信用卡！",
    kpis: [
      { label: "内地居民友好度", value: "极高 (官网支持线上/线下)" },
      { label: "信用卡破局", value: "10万定存3个月稳批信用卡" },
      { label: "迎新叠加价值", value: "利息+银卡+返现超3000+" },
      { label: "开户激活方式", value: "线上e账户 或 线下当天下户" }
    ],
    advantages: [
      {
        title: "无香港工资流水破局香港信用卡：10万定存3个月锁定下卡",
        desc: "线下开户主动告知做10万港币（或等值人民币）3个月定存，即可当场递表锁定信用卡，叠加高息定存、9999足银卡与刷卡返现综合收益超3,000港币！"
      },
      {
        title: "中资背景沟通零障碍 + 内地建行两地资金联动丝滑",
        desc: "熟悉内地社保与流水材料，同名跨境汇款免中转行费，主流港美股券商eDDA全面支持。"
      }
    ],
    applyConditions: [
      { key: "线上 e 账户5件套", val: "身份证(≥30天) + 通行证(≥30天，双证NFC读卡) + 7日内签发且≤2MB的出入境PDF + 漫游手机号(验证码92秒失效) + 邮箱" },
      { key: "线下网点必带清单", val: "提前1-2周预约凭证 + 身份证 + 通行证 + 入境小白条 + 近3个月门牌号地址证明 + 社保记录 + 工资流水 + 激活/定存资金" }
    ],
    openMethods: [
      { key: "强烈推荐：线下预约网点当天下户", val: "提前1-2周约网点 → 现场填《客户个人资料问卷》(见PDF末页样本) → 口径答“办信用卡/买港美股+做10万定存”当场下户" },
      { key: "备选：在港App开立线上 e 账户", val: "人在香港打开建行亚洲App点「e账户服务 → 开立户口」双证NFC扫描提交" }
    ],
    cardAndFeeRules: [
      { key: "电子银行客户名称", val: "⚠️线上第27屏设定的客户名称提交后永久固定不可修改，务必设好并截图保存参考编号" }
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
    summary: "招商银行旗下香港全牌照银行！内地居民走官网指定的「全新客户网点开户」线上13步预审 → 收到短信后90天内赴港任意分行（推荐土瓜湾等居民区免排队）当面激活！一次申请同步开齐存款+11币种+环球证券+抵押融资。",
    kpis: [
      { label: "一般户免月费", value: "综合理财总值 ≥HK$10,000" },
      { label: "RM验资给限额", value: "约30万总资产可给50万日限额" },
      { label: "提款卡体验", value: "到付HK$65 · 免密码函App设密" },
      { label: "开户激活模式", value: "线上13步申请 → 90天内分行激活" }
    ],
    advantages: [
      {
        title: "一个申请全开齐：存款 + 11币种 + 九大证券市场 + 抵押融资",
        desc: "内地招行老客户填写招行卡号还能加快审批，提款卡收到后直接在App设密码无需苦等纸质密码函。"
      }
    ],
    applyConditions: [
      { key: "通道选择铁律", val: "首页「我要开户」中内地客必须选第1项【全新客户网点开户】（第3项“遥距开户”仅限香港身份证！）" },
      { key: "线下激活必带", val: "激活短信 + BK20申请编号 + 身份证 + 通行证 + 1万港币资金 + 手机银行/券商App供RM验资" }
    ],
    openMethods: [
      { key: "阶段一：内地App完成13步线上预审", val: "选一般银行服务(1万)拍双证提交，拿BK20申请编号等短信" },
      { key: "阶段二：收到短信90天内赴港任意分行激活", val: "选土瓜湾等居民区分行免排队，展示内地App资产拿50万日限额，存1万买货基1小时办妥" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费", val: "一般银行服务需维持综合理财总值 ≥ HK$10,000（买货基/定存均算），不足照收管理费" }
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
    summary: "三大发钞行中唯一纯外资大行，官网支持内地居民持通行证预审预约！切记SC Mobile线上18步只是预审，必须在60天内带通行证+最低1万港币初始存款亲临香港分行面签激活；内地50万人民币可走“一地优先全球优先”门槛减半。",
    kpis: [
      { label: "基础户管理费", value: "快易/Premium 免低额月费" },
      { label: "优先理财门槛", value: "香港100万 / 内地50万全球优先" },
      { label: "实体扣账卡", value: "11币种万事达卡(0.5%回赠)" },
      { label: "开户激活模式", value: "线上18步预审 → 60天内面签" }
    ],
    advantages: [
      {
        title: "百年纯外资发钞行 +「一地优先，全球优先」门槛减半",
        desc: "先在内地渣打存50万人民币达标优先理财，再见证/预约开香港及新加坡渣打，两边门槛直接砍半！"
      }
    ],
    applyConditions: [
      { key: "阶段一线上预审", val: "SC Mobile HK App（仅简体申请）+ 带NFC手机 + 港澳通行证 + 内地身份证号作TIN税号" },
      { key: "阶段二分行落地", val: "60天内带通行证 + 身份证 + 入境小白条 + 【最低HK$10,000初始开户现钞】+ 金融资产证明与纸质地址账单" }
    ],
    openMethods: [
      { key: "标准路径：App 18步预审 → 60天内香港分行面签", val: "App走完18/18步预约分行 → 携至少1万港币现钞到店激活" }
    ],
    cardAndFeeRules: [
      { key: "优先理财防扣费提醒", val: "优先理财若6个月宽限期后季度日均不足100万港币，每季收 HK$900！资金不够务必提前主动降级" }
    ]
  },

  // ==================== 澳门热门持牌数字银行：蚂蚁银行(澳门) ====================
  {
    id: "antbank_mo",
    name: "蚂蚁银行(澳门) (Ant Bank Macao)",
    shortName: "澳门蚂蚁银行",
    logoText: "澳蚂",
    logoGradient: "linear-gradient(135deg, #2563eb, #06b6d4)",
    typeBadge: "澳门持牌数字行 · 自带港美股 · 返利400港币",
    badgeStyle: "badge-emerald",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "🇲🇴 官网支持内地游客 · 人在澳门连本地网纯App直开",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 赴澳必开·内置港美股交易",
    accountTier: "个人多币种数字综合户 + 内置港美股证券户",
    managementFeeShort: "永久 MOP/HK$0",
    minBalanceShort: "0 资产要求 · 0 最低结余",
    debitCardShort: "打通支付宝生态 / 闪速收款回内地",
    speedShort: "人在澳门线上10分钟交 · 1~3工作日批",
    summary: "蚂蚁集团旗下澳门金管局持牌数字银行，官网专门针对「中国内地游客/居民」开放纯线上开户！人在澳门连本地Wi-Fi/澳门流量即可用内地身份证+通行证申办，永久0管理费，App内置港美股证券账户直接买卖股票，还支持资金便捷转回内地支付宝（先联系站长填码 LP4EUJ6H 享个人返利 400 港币）！",
    kpis: [
      { label: "账户管理费", value: "永久 0 管理费 · 0 年费" },
      { label: "王牌内置功能", value: "一户自带港股/美股证券交易" },
      { label: "内地居民资格", value: "官网支持赴澳内地游客线上开" },
      { label: "本站专属返利", value: "邀请码 LP4EUJ6H · 返400港币" }
    ],
    advantages: [
      {
        title: "银行账户自带「港美股证券功能」，绕开独立券商存量证明难题",
        desc: "下户激活后直接在蚂蚁银行(澳门) App 首页「财富/证券」专区做完风险测评即可秒开港美股证券服务，无需存量证明即可合规买卖港股、美股！"
      },
      {
        title: "0 门槛、0 资产证明、永久免管理费 + 支付宝生态打通",
        desc: "去澳门旅游顺手在酒店连Wi-Fi花10分钟提交即可，支持多币种储蓄与便捷跨境收付款（如闪速收款衔接内地支付宝等合规通道）。"
      },
      {
        title: "已开通本站专属邀请码福利（个人返利 400 港币 · 闲鱼结算）",
        desc: "操作前先联系站长（微信 Lzl17285712750），开户时填入专属邀请码【LP4EUJ6H】，达标享个人返利 400 港币（不含系统自动发放奖励）。"
      }
    ],
    applyConditions: [
      { key: "地理位置硬条件", val: "提交申请时本人【必须身处中国澳门境内】，开启手机GPS定位并连接【澳门本地Wi-Fi或澳门本地运营商流量】（内地或漫游IP无法提交）" },
      { key: "必备证件材料", val: "有效中国内地二代居民身份证 + 往来港澳通行证（含有效赴澳门签注）+ 移民局12367出入境记录PDF备用" }
    ],
    openMethods: [
      { key: "赴澳纯线上开户 + 秒开内置证券户（操作前请先联系站长！）", val: "先联系站长确认 → 提前下好「蚂蚁银行(澳门)」App → 抵澳连酒店/商场澳门本地Wi-Fi点立即开户 → 选「中国内地游客/居民」 → 拍身份证与通行证+人脸识别 → 填邀请码【LP4EUJ6H】提交（离澳回内地不影响后续1-3工作日审核，批核后在App内一键开通证券投资户）" }
    ],
    cardAndFeeRules: [
      { key: "账户管理费与年费", val: "永久 0 账户管理费、0 年费、0 最低存款门槛" },
      { key: "入金方式", val: "支持同名香港银行卡跨境汇入、其他澳门银行转入或在澳门本地ATM/合作渠道存入现金后划转至内置证券户买港美股" }
    ]
  },

  {
    id: "antbank",
    name: "蚂蚁银行(香港) (Ant Bank HK)",
    shortName: "香港蚂蚁银行",
    logoText: "港蚂",
    logoGradient: "linear-gradient(135deg, #1d4ed8, #38bdf8)",
    typeBadge: "阿里系香港数字行 · 线上填表+赴港激活",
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
    summary: "蚂蚁集团旗下香港持牌数字银行（注意与上方澳门蚂蚁区分）！官网开放内地居民（访港旅客）通道：可在App纯线上走完20屏填表提交，但必须在【90天内到达香港境内】转发/上传出入境证明完成激活！支持餘額+三币储蓄与基金买卖。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0 · 无最低结余" },
      { label: "核心业务板块", value: "餘額+三币 / 基金 / PayLater" },
      { label: "默认转账限额", value: "同名3万 / 第三方1万(可手动调)" },
      { label: "独特激活机制", value: "线上填表 → 90天内赴港激活" }
    ],
    advantages: [
      {
        title: "纯线上20屏极速填表免预约免面谈 + 90天宽裕赴港激活窗口",
        desc: "无需境外资产证明，凭内地身份证即可在App选「餘額+综合理财账户」完成填表提交，90天内赴港按页面加密指引发送/上传最新出入境记录即可激活。"
      }
    ],
    applyConditions: [
      { key: "资料时效与激活红线", val: "提交申请后须在【90天内】到达香港境内完成出入境证明激活，超期须重申！" },
      { key: "必备证件材料", val: "内地居民身份证实体正本 + 开通漫游的+86手机号与邮箱 + 抵港后12367最新入境香港记录PDF" }
    ],
    openMethods: [
      { key: "阶段一：App 线上20屏填表提交", val: "选内地居民身份证(访港旅客) → 选「餘額+综合理财账户」 → 拍身份证+自拍 → 设6位密码(点铅笔调高限额) → 填投资问卷提交" },
      { key: "阶段二：90天内抵港转发/上传《出入境证明文件》激活", val: "抵港后按第20屏当次指定邮箱（如 cdd@service.antbank.hk）与密码发送或直接在App上传激活" }
    ],
    cardAndFeeRules: [
      { key: "默认转账限额提醒", val: "默认单日同名限额 HK$30,000、第三方限额仅 HK$10,000（可在第15屏点铅笔图标主动调高）" }
    ]
  },
  {
    id: "welab",
    name: "汇立银行 (WeLab Bank)",
    shortName: "汇立银行",
    logoText: "WeLab",
    logoGradient: "linear-gradient(135deg, #2563eb, #f97316)",
    typeBadge: "首批持牌数字行 · 20%消费回赠",
    badgeStyle: "badge-emerald",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "📱 官网支持内地访客 · 在港纯线上免通行证验证",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐⭐ 极优汇率+全球汇款0费",
    accountTier: "个人多币种数字综合+智动投资账户",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "HK$0 (存5万维持60天享20%回赠)",
    debitCardShort: "WeLab 万事达扣账卡 (活动最高20%返现)",
    speedShort: "在港25屏提交 · 快则2小时~3工作日",
    summary: "香港金管局首批发牌的盈利数字银行，官网开放内地居民身份证通道！开户全程须身处香港境内，简化到免港澳通行证验证（仅凭内地身份证+出入境PDF）！零管理费、全球汇款0手续费实时到账、五周年万事达卡消费最高20%现金回赠！",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0 · 0最低存款" },
      { label: "消费回赠王炸", value: "万事达消费最高 20% 现金回赠" },
      { label: "外汇与汇款", value: "全港优汇率 · 全球汇款0手续费" },
      { label: "下户速度", value: "在港纯线上 · 2小时~3工作日" }
    ],
    advantages: [
      {
        title: "五周年活动：万事达扣账卡消费最高 20% 现金回赠 + 全球汇款0手续费",
        desc: "新客填官方当期渠道码首60天刷卡享10%回赠，14天内存5万维持60天再叠10%合计20%；港币活期活动高达4%。"
      }
    ],
    applyConditions: [
      { key: "硬性地理前提", val: "开户及同步开立投资账户全过程【本人必须身处香港境内】，开启GPS定位并连香港Wi-Fi或漫游" },
      { key: "精简材料清单", val: "内地二代居民身份证实体正本 + 移民局小程序最近入境香港记录PDF + 漫游+86手机号与邮箱" }
    ],
    openMethods: [
      { key: "在港纯线上25屏申请", val: "选内地居民身份证 → 授权香港定位 → 拍身份证+眨眼自拍 → 上传出入境PDF → 设三套密码登记FPS提交，顺手完成第23-25屏投资问卷" }
    ],
    cardAndFeeRules: [
      { key: "管理费与存款保障", val: "零管理费、零最低存款要求；享香港存款保障计划最高 HK$800,000 保障" }
    ]
  },
  {
    id: "elebank",
    name: "大象银行 (EleBank · 原天星银行)",
    shortName: "大象银行",
    logoText: "大象",
    logoGradient: "linear-gradient(135deg, #0ea5e9, #6366f1)",
    typeBadge: "富途+小米系数字行 · 30港币汇微信",
    badgeStyle: "badge-cyan",
    categories: ["digital"],
    openMode: "pure_online",
    openModeBadge: "📱 官网支持内地访客 · 在港纯线上 (需10万境外资产)",
    openModeStyle: "badge-cyan",
    friendlyScore: "⭐⭐⭐⭐ 富途银证5分直连·汇内地最省",
    accountTier: "个人多币种数字账户 (银行编号395)",
    managementFeeShort: "永久 HK$0",
    minBalanceShort: "2026.10起需 ≥10万港币境外资产单",
    debitCardShort: "Visa白金借记卡 (邮费HK$50·港ATM免费)",
    speedShort: "在港线上提交 · 实测约17小时~5工作日",
    summary: "原天星银行（Airstar Bank）改名升级品牌（富途控股+小米集团，编号395）！官网支持内地访客在港纯线上开户，独家对接富途证券免费银证转账5分钟到账，30港币直汇内地微信钱包（首笔免）/支付宝；注：2026年10月起需≥10万港币境外（非内地）资产证明。",
    kpis: [
      { label: "账户管理费", value: "永久 HK$0 · 不设最低结余" },
      { label: "汇款回国神技", value: "直汇微信/支付宝 HK$30(首笔免)" },
      { label: "富途亲生银证", value: "免费互转 · 最快5分钟到账" },
      { label: "2026.10新门槛", value: "需≥10万港币境外非内地资产单" }
    ],
    advantages: [
      {
        title: "港币回内地省钱神器：直汇本人微信钱包（首笔免，约2小时达）",
        desc: "App内置「内地汇款」直汇微信钱包（首次免HK$30手续费）或支付宝，单笔上限5万人民币、年上限80万人民币。"
      },
      {
        title: "独家对接富途牛牛免费「银证转账」最快 5 分钟到账",
        desc: "港/美/人三币存入富途证券及交易日 9:00–15:55 提现回银行均免费最快5分钟到账，Visa卡香港本地ATM取现免手续费。"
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
      { key: "管理费、限资户与不动户规则", val: "永久 HK$0 管理费；正式批核前初期日限额临时锁定，连续12个月无主动交易会变不动户；申领实体Visa卡邮费 HK$50（香港ATM免费，非港ATM收3%）" }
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
    openModeBadge: "🚫 2025.8后线上已关 · 官网预约赴港线下开户",
    openModeStyle: "badge-rose",
    friendlyScore: "⭐⭐⭐⭐ 存5万可同日申GBA信用卡",
    accountTier: "inMotion 综合账户 + 多币扣账卡 + GBA信用卡",
    managementFeeShort: "HK$0 免管理费",
    minBalanceShort: "开户0门槛 (申GBA信用卡存5万)",
    debitCardShort: "多币万事达扣账卡(全球ATM免手续费) + GBA卡",
    speedShort: "官网预约7工作日回电 → 赴港面谈20分钟",
    summary: "中信银行香港旗舰，官网明确接受内地居民预约赴港分行办理（注：2025年8月后线上通道已关，31屏PDF留档备查）！0管理费，多币扣账卡全球万事达ATM免费取现，3天内存5万港币还可同日申办高达10%返现的GBA大湾区信用卡！",
    kpis: [
      { label: "账户管理费", value: "HK$0 免管理费" },
      { label: "多币扣账卡", value: "全球万事达ATM取现免手续费" },
      { label: "GBA大湾区信用卡", value: "3天存5万港币可申·最高10%回赠" },
      { label: "现行开户路径", value: "官网预约 → 赴港分行面谈" }
    ],
    advantages: [
      {
        title: "开户同日可申「信银 GBA 大湾区双币信用卡」+ 扣账卡全球ATM免手续费",
        desc: "3天内存≥5万港币即可无港薪进件GBA卡（云闪付/线下刷卡高达10%回赠，年费可免）；多币借记卡App内秒激活且全球Mastercard ATM取现免本行手续费。"
      }
    ],
    applyConditions: [
      { key: "现行主路径材料", val: "信银国际官网预约（接听7工作日内回访）+ 身份证 + 通行证 + 入境小票 + 近3个月地址证明与他行结单备查" }
    ],
    openMethods: [
      { key: "现行路径：官网预约 → 赴港分行面谈20分钟", val: "面谈答“计划配置外币资产、汇丰汇率不友好且想办GBA信用卡”秒批" }
    ],
    cardAndFeeRules: [
      { key: "⚠️扣账卡海外ATM限额默认是 0！", val: "激活扣账卡后第一件事进App把【海外自动柜员机提款限额（默认0）】手动打开！" }
    ]
  },

  // ==================== 新增：大新银行（香港本地老牌 · 内地预填+赴港App激活） ====================
  {
    id: "dahsing",
    name: "大新银行 (Dah Sing Bank)",
    shortName: "大新银行",
    logoText: "大新",
    logoGradient: "linear-gradient(135deg, #dc2626, #f59e0b)",
    typeBadge: "1947本地老牌 · 内地预填+赴港App激活",
    badgeStyle: "badge-emerald",
    categories: ["physical"],
    openMode: "dual",
    openModeBadge: "📱 官方内地客通道：内地App预填 + 90天内赴港App激活",
    openModeStyle: "badge-emerald",
    friendlyScore: "⭐⭐⭐⭐ 个人留1万免月费·初创328友好",
    accountTier: "优易理财 (留1万免月费) / VIP (100万) / 328公司户",
    managementFeeShort: "满1万免 (否则HK$200/月)",
    minBalanceShort: "月均 ≥HK$10,000 免月费",
    debitCardShort: "11币种多货币Mastercard扣账卡(外币免手续费)",
    speedShort: "内地预填18步 → 抵港App上传当天PDF当场出号",
    summary: "1947年创立香港老牌实体银行，官方专门发布《适用于身处内地的申请者》遥距开户教学！支持身在内地先在App预填18步拿参考编号，90天内赴港用App上传当天≤200KB出境记录PDF+电子签署当场出账号（免排柜台）；同时是初创香港公司开328营商户的高通过率首选！",
    kpis: [
      { label: "优易理财免月费", value: "月均总值 ≥HK$10,000 (否则200/月)" },
      { label: "个人户开户模式", value: "内地预填18步 → 赴港App秒激活" },
      { label: "多币种扣账卡", value: "11种货币Mastercard免外币费" },
      { label: "公司户328营商", value: "初审通过率99%+ (预收1700不退)" }
    ],
    advantages: [
      {
        title: "官方专为内地居民定制「内地预填 + 90天赴港 App 激活」（免跑柜台）",
        desc: "在内地先用「大新银行 Hong Kong」App 的 e直通遥距开户完成第1-18步双证NFC与内地储蓄卡核验拿 CBARO 参考编号；90天内抵港连香港数据卡/WiFi打开App继续第19-26步传当天出境PDF+电子签名即实时出账号！"
      },
      {
        title: "11 币种多货币 Mastercard 扣账卡外币消费免手续费",
        desc: "个人优易理财不强制买理财，只要维持月均全面综合理财总值 ≥ 1 万港币即可免除 HK$200 月费。"
      },
      {
        title: "初创及无内地关联公司救星：「328 营商理财」公司户",
        desc: "开不到汇丰中银的香港初创公司，大新先初审资料通过才通知赴港328中心面签（通过率99%+）；查册+开户费透明共 HK$1,700（200查册+1500开户，预收不退）。"
      }
    ],
    applyConditions: [
      { key: "个人户官方10项要求", val: "18岁+、内地身份证原件 + 港澳通行证原件（双证NFC读取）+ 漫游+86手机号 + 邮箱 + 内地住址 + 内地储蓄卡号(13-19位仅核验不收费) + 抵港用香港数据卡/香港WiFi上传【当天12367下载≤200KB的出境至香港PDF】" },
      { key: "开户后客户认证", val: "下户后用转数快 FPS 从他行【本人同名账户】转入 ≥ HK$1 完成客户认证（未认证前转账限额10万港币，更高限额去分行认证）" }
    ],
    openMethods: [
      { key: "个人户：内地预填18步 → 90天内赴港App激活", val: "首页「网上开户 → e直通遥距开户 → 中华人民共和国居民身份证」选优易理财预填拿编号 → 抵港点「继续申请」上传当天≤200KB出境PDF并手写电子签署当场出号" },
      { key: "公司户：网上初审 → 328 营商理财中心面签", val: "备齐CI/BR/章程/董事股东证件与业务证明初审，通过后赴港328中心面签（注：全程免落分行仅限港人永居单一股东满1年公司）" }
    ],
    cardAndFeeRules: [
      { key: "优易理财低额服务费", val: "虽写“不设最低存款”，但一个月内平均全面综合理财总值低于 HK$10,000 会收 HK$200/月（务必放满1万港币！）；开户3个月内销户收 HK$200" },
      { key: "VIP与公司户收费", val: "VIP银行服务门槛100万港币（不足收HK$200/月）；香港注册公司开户共预收 HK$1,700（海外公司1万，三层股权等特殊公司另加1万，不论批否均不退回）" }
    ]
  },

  // ==================== 新增：星展银行香港（新加坡最大银行 · 20万/100万三路径） ====================
  {
    id: "dbs",
    name: "星展银行(香港) (DBS HK)",
    shortName: "星展香港",
    logoText: "DBS",
    logoGradient: "linear-gradient(135deg, #dc2626, #111827)",
    typeBadge: "新加坡第一大行 · 亚洲最安全银行",
    badgeStyle: "badge-rose",
    categories: ["physical"],
    openMode: "dual",
    openModeBadge: "在港App线上8步(20万门槛) / 港柜台或内地5城见证(100万)",
    openModeStyle: "badge-indigo",
    friendlyScore: "⭐⭐⭐⭐ 20万/100万中高净值首选",
    accountTier: "DBS Account (20万港币) / 丰盛理财 Treasures (100万)",
    managementFeeShort: "满20万免 (否则HK$200/月)",
    minBalanceShort: "普通户20万 / 丰盛理财100万",
    debitCardShort: "银联钻石扣账卡 · 一户统管14种货币",
    speedShort: "在港App线上1周顺丰寄卡 / 柜台当天开网银",
    summary: "新加坡最大银行（淡马锡控股，连续多年获评亚洲最安全银行），官网明确开放内地居民三大路径：①人在香港用 DBS digibank HK App 8步纯线上开普通户（20万港币门槛）；②香港柜台开丰盛理财（100万港币，首年免月费）；③内地北上广深杭5城存100万人民币免赴港远程见证！",
    kpis: [
      { label: "DBS普通户门槛", value: "3月均 ≥HK$20万 (不足200/月)" },
      { label: "丰盛理财门槛", value: "3月均 ≥HK$100万 (首年免月费)" },
      { label: "多币种能力", value: "14种主流货币 + 银联钻石卡" },
      { label: "内地远程见证", value: "北/上/广/深/杭 100万RMB可办" }
    ],
    advantages: [
      {
        title: "新加坡淡马锡背书「亚洲最安全银行」+ 14 种主流货币一户通",
        desc: "账户独立性与跨国安全性极高，支持新加坡/香港/内地/东南亚资金高效调拨，当期官方开户迎新奖赏最高达 HK$8,050 级别（按条款）。"
      },
      {
        title: "内地居民三条官方正规路径（在港App直开 / 港柜台 / 内地5城见证）",
        desc: "20万港币资金可在港用 digibank HK App 8步纯线上申办（1周顺丰寄卡到内地）；100万人民币更可在北京、上海、广州、深圳、杭州星展分行足不出户远程见证开香港或新加坡丰盛理财（两地同名跨境转账及时到账免手续费）！"
      }
    ],
    applyConditions: [
      { key: "在港 App 线上硬条件", val: "18–76岁（明确排除美国公民/居民/绿卡）+ 身处香港境内GPS定位 + 内地身份证与港澳通行证（有效期均>6个月含有效签注）+ 带NFC手机读芯片 + 香港漫游收短信 + 移民局出入境记录报告 + 英文/拼音住宅地址（禁填邮政信箱或工商业大厦）" },
      { key: "首次存款激活铁律", val: "App开户后【首次存款必须从本人名下其他香港本地银行账户转入或eDDA入账】（或亲临分行柜台核实身份存现金/支票），严禁用第三方或电子钱包转入！" }
    ],
    openMethods: [
      { key: "路径一：DBS digibank HK App 在港线上 8 步（普通户20万门槛）", val: "在港开GPS定位 → 拍双证 → NFC读芯片 → 自拍 → 填英文/拼音住宅地址 → 传出入境记录报告 → 同名他行港卡转入首笔存款激活，顺丰1周寄卡" },
      { key: "路径二：香港柜台预约丰盛理财（100万港币 · 首年免管理费）", val: "带双证(>6月)+入境小白条+100万资产证明+地址证明，当场开网银当天可用，首年豁免HK$300月费" },
      { key: "路径三：北上广深杭 5 城内地见证（100万人民币免赴港）", val: "内地星展存100万RMB升丰盛理财 → 远程见证开香港/新加坡子账户（约3周~1个月寄卡）" }
    ],
    cardAndFeeRules: [
      { key: "连续3个月平均计费规则", val: "普通 DBS Account 连续3个月日均理财总值不足20万港币收 HK$200/月；丰盛理财次年起不足100万港币收 HK$300/月（资金不足可申请降级为20万普通户）；建议每季度至少登录做一次小额交易防休眠冻结" }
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
    openModeBadge: "🏦 官网离岸通道：纯线下分行预约办理 (150万门槛)",
    openModeStyle: "badge-indigo",
    friendlyScore: "⭐⭐⭐ Citigold 150万港币高净值专属",
    accountTier: "Citigold (150万) / 私人客户 (800万)",
    managementFeeShort: "达150万免 (国际客不足HK$500/月)",
    minBalanceShort: "日均总结余 ≥HK$1,500,000",
    debitCardShort: "花旗提款卡 + Global Wallet多币种万事达",
    speedShort: "提前半月~1月预约国际个人银行中心",
    summary: "花旗香港官网专门设有面向内地访客的「离岸国际个人银行」线下通道！注意无线上App开户，必须提前半个月~1个月预约亲临香港国际个人银行中心办理（主开150万港币Citigold）；18+国家/地区海外花旗同名实时免费划转！",
    kpis: [
      { label: "Citigold门槛", value: "日均总结余 ≥HK$150万" },
      { label: "国际客未达标月费", value: "HK$500 / 月 (本地客300/月)" },
      { label: "全球花旗划转", value: "18+国家同名实时转账0费用" },
      { label: "开户激活模式", value: "纯线下预约国际个人银行中心" }
    ],
    advantages: [
      {
        title: "18+ 国家/地区海外花旗账户免费实时划转 + 1万美元应急现金",
        desc: "在香港、美国、新加坡等全球18个以上国家/地区花旗账户间实时调拨资金免手续费；地址证明现场若缺件支持30日内补传激活。"
      }
    ],
    applyConditions: [
      { key: "必备文件清单", val: "内地居民身份证原件 + 通行证/护照 + 近3个月内住宅地址证明（简/繁/英均可）+ TIN内地身份证号 + 150万港币级别资产佐证" }
    ],
    openMethods: [
      { key: "纯线下国际个人银行中心6步办理", val: "官网预传地址证明并提前半月预约 → 亲临中环会德丰/铜锣湾/尖沙咀弥敦道/旺角分行面谈 → 当场领花旗提款卡并开网银" }
    ],
    cardAndFeeRules: [
      { key: "⚠️官网月费口径纠偏", val: "Citigold连续3个月低于150万港币后，【国际个人银行客户每月收 HK$500】（并非网传每年500）！" }
    ]
  }
];

export function getBankById(id) {
  return BANKS_DATA.find((b) => b.id === id) || null;
}
