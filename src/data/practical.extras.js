/**
 * 结合小红书一线实操经验定制：
 * 15 家香港银行 & 12 家香港券商各自专属的「申请难度、避坑实操、差异化材料自查清单 & 内嵌费率计算模型」
 */

export const BANK_PRACTICAL_MAP = {
  hsbc: {
    difficulty: "⭐⭐ 较易（支持App预审 + 抵港NFC激活或网点拿卡）",
    xhsTip: "小红书实操避坑：手机必须带 NFC 功能（刷身份证与通行证芯片）；职业切勿选金融/区块链，开户用途统一答「港美股储蓄投资与日常消费」，绝口不提虚拟货币！",
    calcConfig: {
      minFreeBalance: 10000,
      monthlyFeeBelow: 100,
      wireToMainlandHkFee: 115,
      wireLabel: "汇丰电汇内地约 HK$115/笔（小额推荐蓝狮子刷卡或转中银）",
      debitCashbackRate: 0.004,
      debitFtfRate: 0,
      debitNote: "蓝狮子万事达卡可绑微信/支付宝/Apple Pay，且内地汇丰 ATM 取人民币免手续费！"
    },
    materials: [
      { id: "hsbc-1", title: "带 NFC 功能的智能手机 + 提前下好 HSBC HK App", desc: "支持过关前预填或抵港连香港网络直接 NFC 感应证件芯片开户" },
      { id: "hsbc-2", title: "有效期内二代身份证 + 港澳通行证（有效期>6个月）", desc: "确保签注有效，线下网点核验原件" },
      { id: "hsbc-3", title: "过关机打「入境小白条」+ 移民局12367出入境记录PDF", desc: "网点柜员必查小白条；线上流程需上传当天下午刷新出的PDF记录" },
      { id: "hsbc-4", title: "近 3 个月住址证明 + 内地英文/拼音收卡地址", desc: "信用卡账单或水电单备查；拼音地址用于免费邮寄蓝狮子万事达扣账卡回国" },
      { id: "hsbc-5", title: "HK$1,000 ~ HK$10,000 港币现钞（或同名港卡转入）", desc: "网点当场存钞激活；2026新户保持 1 万港币以上日均总值免 HK$100 月费" }
    ]
  },
  bochk: {
    difficulty: "⭐⭐⭐ 中等（热门网点需提前7天凌晨抢号，柜台看重流水）",
    xhsTip: "小红书实操避坑：优先预约新界/港岛非核心旅游区网点；面签时明确说开「i-Free 自在理财」（0管理费），柜员极爱查A股/基金截图核实你有真实投资经验！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "中银快汇 → 内地同名中国银行 HK$0 免汇出手续费！",
      debitCashbackRate: 0.002,
      debitFtfRate: 0,
      debitNote: "中银万事达扣账卡消费 0 外币转换费，内地中行购汇互转第一主力"
    },
    materials: [
      { id: "boc-1", title: "「中银香港微服务」提前 7 天预约成功截图", desc: "Walk-in 现场筹号极少，强烈建议提前线上锁定冷门分行时段" },
      { id: "boc-2", title: "二代身份证 + 港澳通行证 + 海关入境小白条原件", desc: "小白条丢失会导致柜台直接拒办" },
      { id: "boc-3", title: "A 股 / 基金理财持仓截图 + 近 3 个月工资流水 PDF", desc: "小红书高频必查项！证明开户用于合法港美股理财而非闲置僵尸户" },
      { id: "boc-4", title: "近 3 个月信用卡账单或水电燃气地址证明", desc: "当身份证地址与现居住收件地址不一致时必看" },
      { id: "boc-5", title: "至少 HK$1,000 ~ HK$10,000 港币现钞当场激活", desc: "柜台下户拿红白银联提款卡后需当场在 ATM 存入港币激活" }
    ]
  },
  zabank: {
    difficulty: "⭐ 极易（0排队免面签！过关连香港网 10 分钟纯线上搞定）",
    xhsTip: "小红书实操贴士：过关后建议等 1~2 小时再上「移民局12367」导出 PDF，确保当天最新的香港入境记录已经同步显示在 PDF 第一行！开户途中记得填邀请码！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "FPS 免费秒转中银/汇丰回内地；直刷 ZA Visa 消费更省事",
      debitCashbackRate: 0,
      debitFtfRate: 0.0195,
      debitNote: "ZA Card (Visa) 支持绑内地微信/支付宝及海淘订阅，永久 0 年费"
    },
    materials: [
      { id: "za-1", title: "人在香港境内 + 开启手机 GPS 定位 + 香港流量/Wi-Fi", desc: "严禁开内地 VPN/代理软件，确保真实香港本地 IP 与香港定位" },
      { id: "za-2", title: "内地二代身份证 + 港澳通行证原件（现场拍照识别）", desc: "光线充足处拍摄证件正反面，勿反光" },
      { id: "za-3", title: "当天最新「移民局12367」出入境记录 PDF 文件", desc: "微信搜“移民局12367”导出带红章 PDF 保存在手机本地上传" },
      { id: "za-4", title: "内地一类储蓄卡卡号 + 该卡绑定的实名漫游手机号", desc: "仅作四要素实名交叉核验，不会扣任何钱，手机号需能收短信" },
      { id: "za-5", title: "复制好本站众安银行专属邀请码 + 内地收卡地址", desc: "开户流程中填入邀请码锁迎新礼；下户后可申请实体 Visa 卡直邮内地" }
    ]
  },
  paobank: {
    difficulty: "⭐ 极易（纯线上 App 极速审批，0门槛吃平安系高息定存）",
    xhsTip: "小红书实操贴士：PAObank 定期存款HK$100起存且常年利率稳居全港前列，很多港美股玩家专门开它用来在空仓期停泊闲钱吃高息！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "永久 0 管理费，FPS 转数快 0 手续费秒转全港银行",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      depositAprEst: 0.038,
      debitNote: "特色高息定存：闲置港币停泊预计年化约 3.5%~4.2%+ 稳健收益"
    },
    materials: [
      { id: "pao-1", title: "人在香港境内连接本地网络 + 下载「PAObank 个人银行」App", desc: "开启定位权限，保持网络稳定" },
      { id: "pao-2", title: "有效身份证件（香港身份证 或 符合指引的内地身份证+通行证）", desc: "按 App 最新身份通道拍摄原件并进行人脸活体识别" },
      { id: "pao-3", title: "移民局 12367 出入境记录 PDF（内地访港通道必备）", desc: "提前保存在手机文件管理器中便于一键选取上传" },
      { id: "pao-4", title: "开通国际漫游的实名手机号 + 个人电子邮箱", desc: "用于接收开户审批通知与动态验证码" }
    ]
  },
  elebank: {
    difficulty: "⭐ 极易（小米+富途系数字银行，赴港纯线上 5 分钟提交）",
    xhsTip: "小红书实操贴士：原天星银行升级为大象银行后，最大亮点是和富途牛牛秒级免费银证互转，开富途的人赴港必顺手开一张！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "永久 0 管理费 · 与富途牛牛银证转账 0 手续费秒到",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      depositAprEst: 0.035,
      debitNote: "活期宝阶梯高息，港币兑美元点差在数字银行中极优"
    },
    materials: [
      { id: "ele-1", title: "人在香港开启手机定位 + 下载大象银行 (EleBank) App", desc: "全程线上自助操作，无需预约任何线下网点" },
      { id: "ele-2", title: "内地身份证 + 港澳通行证原件", desc: "剩余有效期建议大于 3 个月" },
      { id: "ele-3", title: "移民局 12367 最新出入境记录 PDF", desc: "确认包含本次入境香港记录" },
      { id: "ele-4", title: "同名内地一类银行卡号 + 开通漫游的预留手机号", desc: "用于线上实名交叉验证" }
    ]
  },
  hangseng: {
    difficulty: "⭐⭐⭐ 中等（与汇丰同集团标准，需合理理财用途证明）",
    xhsTip: "小红书实操避坑：恒生与汇丰风控互通，已有汇丰户开恒生时会被问为什么还要开恒生，回答「看重恒生地铁网点便利及港股打新资金分仓管理」即可顺利通过。",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 110,
      wireLabel: "优进理财 HK$0 无低额结存服务费；支持跨境支付通免费入金",
      debitCashbackRate: 0.004,
      debitFtfRate: 0,
      debitNote: "恒生多币种万事达扣账卡 12 币种直扣 0 外币转换费（注：暂不支持绑Apple Pay）"
    },
    materials: [
      { id: "hs-1", title: "提前在线预约恒生分行开户号", desc: "带好预约确认编号按时到店" },
      { id: "hs-2", title: "内地身份证 + 通行证 + 入境小白条原件", desc: "三件套缺一不可" },
      { id: "hs-3", title: "近 3 个月纸质住址证明 + 股票/存款资产截图", desc: "向客户经理展示真实投资需求" },
      { id: "hs-4", title: "HK$5,000 ~ HK$10,000 港币现钞当场激活", desc: "建议账户长期保持 1 万港币以上结余规避低额服务费" }
    ]
  },
  sc: {
    difficulty: "⭐⭐⭐⭐ 偏严（普通柜台门槛高，无资产证明极易吃闭门羹）",
    xhsTip: "小红书血泪避坑：千万不要空手去渣打 Walk-in！渣打线下网点对无存款证明的普通游客常直接婉拒或推销储蓄险；备齐 30~50万+ 资产截图或走内地50万优先理财见证最稳！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 120,
      wireLabel: "基础户电汇约 HK$120/笔；优先理财(100万)全球同名秒转免费",
      debitCashbackRate: 0.003,
      debitFtfRate: 0,
      debitNote: "渣打多币种万事达扣账卡支持 10+ 外币直扣免货转费"
    },
    materials: [
      { id: "sc-1", title: "20万 ~ 50万+ 人民币存款/理财/股票持仓证明（关键！）", desc: "没有资产实力证明去渣打线下网点通过率极低" },
      { id: "sc-2", title: "近 3~6 个月银行工资流水 PDF + 纸质住址证明", desc: "外资行合规 KYC 审核严密，纸质信用卡账单最稳" },
      { id: "sc-3", title: "二代身份证 + 通行证 + 入境小白条", desc: "确认开户级别为快易理财/Premium（若开优先理财未满100万收HK$900/季！）" },
      { id: "sc-4", title: "HK$10,000 港币现钞现场存款激活", desc: "当场存入资金大幅提升经理批核意愿" }
    ]
  },
  citi: {
    difficulty: "⭐⭐⭐⭐⭐ 高净值专属（内地客需 150 万港币 Citigold 门槛）",
    xhsTip: "小红书实操提示：纯内地身份目前基本只批 150 万港币门槛的 Citigold；如果你拿到了香港优才/高才身份证，直接手机下 App 开 Citi Plus 即可 0 门槛 0 管理费！",
    calcConfig: {
      minFreeBalance: 1500000,
      monthlyFeeBelow: 500,
      wireToMainlandHkFee: 0,
      wireLabel: "Citigold 18+国家海外花旗同名实时划转 HK$0 免手续费（国际客未满150万收HK$500/月）",
      debitCashbackRate: 0.004,
      debitFtfRate: 0,
      debitNote: "Global Wallet 多币种钱包，全球花旗及万事达 ATM 取现免花旗手续费"
    },
    materials: [
      { id: "citi-1", title: "官网预约 Citigold 专属财富经理确认邮件/短信", desc: "花旗香港已精简零售网点，务必预约财富管理中心" },
      { id: "citi-2", title: "150 万港币（约 140 万人民币）以上资产实力证明", desc: "下户后需在规定宽限期内达标 150 万港币资产，否则收 HK$300/月" },
      { id: "citi-3", title: "近 3 个月正式纸质住址证明 + 收入来源文件", desc: "信用卡纸质对账单、水电单、税单或分红流水" },
      { id: "citi-4", title: "身份证 + 通行证/护照 + 入境小白条", desc: "港人身份则仅需香港身份证 + 香港住址直接线上开 Citi Plus" }
    ]
  },
  antbank_mo: {
    difficulty: "⭐ 极易（人在澳门连本地网 10 分钟纯线上 · 自带港美股证券功能）",
    xhsTip: "实操亮点：赴澳门旅游必开！0管理费且App内置港美股证券账户，先联系站长填码 LP4EUJ6H 享个人返利 400 港币（闲鱼结算）！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "永久 0 管理费 · 支持闪速收款等合规通道便捷衔接内地支付宝",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      depositAprEst: 0.032,
      debitNote: "一户打通多币种储蓄与内置港美股证券买卖，无存量证明烦恼"
    },
    materials: []
  },
  dahsing: {
    difficulty: "⭐⭐ 较易（官方内地居民通道：内地App预填18步 + 90天赴港App激活）",
    xhsTip: "实操避坑：优易理财虽写不设最低存款，但月均低于1万港币会收 HK$200/月，务必放满1万港币；出境记录PDF须当天下载且≤200KB！",
    calcConfig: {
      minFreeBalance: 10000,
      monthlyFeeBelow: 200,
      wireToMainlandHkFee: 100,
      wireLabel: "优易理财月均总值满 HK$10,000 免 HK$200 月费；FPS 本地互转免费",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      debitNote: "大新多货币 Mastercard 扣账卡支持 11 种主流货币消费免外币手续费"
    },
    materials: []
  },
  dbs: {
    difficulty: "⭐⭐⭐ 中高净值友好（在港App线上20万门槛 / 港柜台或北上广深杭100万见证）",
    xhsTip: "实操亮点：新加坡淡马锡控股亚洲最安全银行！普通DBS Account连续3月均20万港币免HK$200月费；100万人民币可在北上广深杭5城免赴港见证！",
    calcConfig: {
      minFreeBalance: 200000,
      monthlyFeeBelow: 200,
      wireToMainlandHkFee: 0,
      wireLabel: "DBS Account 满20万免HK$200月费(丰盛100万免300)；两地同名星展跨境转账便利",
      debitCashbackRate: 0.004,
      debitFtfRate: 0,
      debitNote: "一户支持 14 种主流货币 + 银联钻石扣账卡"
    },
    materials: []
  },
  ccba: {
    difficulty: "⭐⭐⭐ 中等（提前微信/官网预约网点，陆港建行联动友好）",
    xhsTip: "实操贴士：10万港币(或等值人民币)定存3个月即可无港薪稳批建亚信用卡！",
    calcConfig: {
      minFreeBalance: 10000,
      monthlyFeeBelow: 50,
      wireToMainlandHkFee: 80,
      wireLabel: "建行陆港直联汇款约 HK$80/笔（免中转费）",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      debitNote: "银联双币提款卡在内地建行 ATM 取现手续费极低"
    },
    materials: []
  },
  icbca: {
    difficulty: "⭐⭐⭐ 中等（线上预审+线下分行激活 / VTM现场拿卡）",
    xhsTip: "实操避坑：选「一般综合账户」（0管理费），开户后第一件事把默认0的限额调高！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "一般综合账户 HK$0 无管理费 · e账通关联内地工行两地互转免手续费！",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      debitNote: "内地工行 ATM 取现免手续费（汇率近银联），支持 ICBC Pay 扫银联码消费"
    },
    materials: []
  },
  cmbwl: {
    difficulty: "⭐⭐ 较易（App 13步预审 + 90天内分行激活）",
    xhsTip: "实操技巧：1万港币买成App里的货币基金既吃息又免月费；提款卡App直设密码无需密码函！",
    calcConfig: {
      minFreeBalance: 10000,
      monthlyFeeBelow: 100,
      wireToMainlandHkFee: 100,
      wireLabel: "同名跨境汇款约 HK$100/笔；维持1万港币总值（含货基）免月费",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      debitNote: "十余家主流港美股券商支持招商永隆免费银证转账与 eDDA"
    },
    materials: []
  },
  cncbi: {
    difficulty: "⭐⭐⭐ 中等（2025.8后线上已关 · 官网预约赴港面谈20分钟）",
    xhsTip: "实操提醒：扣账卡激活后务必在App手动打开默认是0的海外ATM提款限额；存5万可同日申GBA卡！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 80,
      wireLabel: "账户 HK$0 免管理费；多币扣账卡全球万事达 ATM 取现免本行手续费",
      debitCashbackRate: 0.04,
      debitFtfRate: 0.0195,
      debitNote: "多币扣账卡外币消费收1.95%转换费；GBA大湾区信用卡免外币签账费且返现4%~10%"
    },
    materials: []
  },
  antbank: {
    difficulty: "⭐ 极易（纯线上20屏填表 + 90天内赴港境内激活）",
    xhsTip: "实操贴士：蚂蚁银行香港默认第三方转账限额仅1万港币，记得在第15屏点铅笔图标主动调高！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "永久 0 管理费 · FPS 免费秒转全港",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      depositAprEst: 0.036,
      debitNote: "餘額+覆盖港/人/美三币储蓄与基金买卖，自带PayLater先享后付"
    },
    materials: []
  },
  welab: {
    difficulty: "⭐ 极易（人在香港纯线上 25 屏提交 · 免通行证验证）",
    xhsTip: "实操亮点：汇立银行外汇汇率极优且全球汇款 0 手续费实时到账，五周年新客填渠道码刷万事达扣账卡享 10%~20% 现金回赠！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "永久 0 管理费 · 全球汇款 0 手续费实时到账，外汇点差极优",
      debitCashbackRate: 0.1,
      debitFtfRate: 0,
      depositAprEst: 0.04,
      debitNote: "港币活期活动高达 4%；新客万事达扣账卡消费基础 10% 回赠（存5万维持60天叠至20%）"
    },
    materials: []
  }
};

export const BROKER_PRACTICAL_MAP = {
  usmart: {
    difficulty: "⭐⭐ 新手极友好（官网支持内地居民 · 先走链接再填邀请码 vfize）",
    xhsTip: "实操铁律：① 操作前请先联系站长（微信 Lzl17285712750）；② 必须先打开专属邀请链接完成手机号注册，再填入邀请码【vfize】！享个人返利350港币（闲鱼 shorefast 结算，不含系统自动发放奖励）。",
    materials: [
      { id: "us-1", title: "先联系站长确认 → ①先打开盈立专属邀请链接注册 → ②再填邀请码【vfize】", desc: "先走链接再填码双重绑定！个人返利 350 港币全程在闲鱼（shorefast）担保结算" },
      { id: "us-2", title: "有效期内的中国内地二代身份证（签署内地投资者合规声明）", desc: "配合合规存量/境外证明或赴港现场网络见证，线上直接拍摄原件人脸识别" },
      { id: "us-3", title: "本人同名香港银行账户（如中银、汇丰、众安等）", desc: "用于绑定 eDDA 5分钟免费秒入金激活账户（首笔建议 ≥HK$10,000）" },
      { id: "us-4", title: "内地一类储蓄银行卡号（仅用于内地身份实名验证）", desc: "绝不从内地卡扣款，出入金 100% 走你的香港银行卡" }
    ]
  },
  fosun: {
    difficulty: "⭐⭐ 内地居民极友好（支持线上合规及赴港现场开户 · 先链接后填码 QWGRDJ）",
    xhsTip: "实操铁律：① 操作前请先联系站长（微信 Lzl17285712750）；② 复星必须先打开专属邀请链接完成注册，再填入邀请码【QWGRDJ】！享个人返利350港币（闲鱼 shorefast 结算，不含系统自动发放奖励）。",
    materials: [
      { id: "fs-1", title: "先联系站长确认 → ①先使用复星专属邀请链接注册 → ②再填邀请码【QWGRDJ】", desc: "先走链接再填码！个人返利 350 港币全程在闲鱼（shorefast）担保结算" },
      { id: "fs-2", title: "中国内地二代身份证 / 通行证或护照原件拍摄", desc: "官网支持合规证明线上申请，亦支持亲赴香港现场凭内地身份证+银行卡开户" },
      { id: "fs-3", title: "本人同名香港银行账户（首笔净入金 ≥ HK$10,000 激活终生0佣）", desc: "支持中银、汇丰、建亚、工亚、永隆等 eDDA / FPS 免费入金" }
    ]
  },
  tengda: {
    difficulty: "⭐⭐ 简单（支持内地居民身份证纯线上直开，1–3 个工作日审核）",
    xhsTip: "实操亮点：腾达证券（GigaMoney，SFC 中央编号 AAB856）支持内地居民凭身份证+内地银行卡辅助核验在线直开，无需亲临香港！港美股均享终身 0 佣金，下户后绑定本人同名港卡走 FPS/eDDA 出入金最丝滑。",
    materials: [
      { id: "td-1", title: "有效期内中国内地二代身份证（拍摄清晰无反光）", desc: "在线上传正反面并完成人脸活体识别" },
      { id: "td-2", title: "本人名下内地储蓄卡号（仅用于辅助实名核验）", desc: "开户流程中填写核验身份，不用于跨境出入金" },
      { id: "td-3", title: "本人同名香港银行账户（如众安、中银、汇丰等）", desc: "开户审核约 1–3 个工作日，通过后用同名港卡 FPS / eDDA 免费充提" }
    ]
  },
  chief: {
    difficulty: "⭐⭐⭐ 中等（1979年香港老牌券商，在线注册需香港/海外网络环境 + 同名港卡）",
    xhsTip: "实操必看：致富证券（致富通 App，SFC 编号 AAE216）注册环节会检测 IP，建议使用香港/海外网络环境完成开户（日常看盘交易不限制）；港股 0.0288% 全免最低佣金限制，美股终生 0 佣，免存仓费/不动户费且送免费 LV1 行情！",
    materials: [
      { id: "cf-1", title: "有效中国内地二代身份证 + 港/海外网络环境注册", desc: "通过港/美区 App Store 或官网下载「致富通 (Chief Trade)」在线提交" },
      { id: "cf-2", title: "本人同名香港银行账户（如中银香港、汇丰、众安等）", desc: "开户阶段须绑定同名港卡完成 eDDA 授权或满足 HK$10,000 入金要求激活" },
      { id: "cf-3", title: "（可选）关注当月新客入金留存奖励活动", desc: "首笔净入金 ≥ HK$10,000 并留存 30 天常可叠加官方股票现金券奖励" }
    ]
  },
  beta: {
    difficulty: "⭐⭐ 简单（1992年香港持牌券商，凭身份证免地址证明在线直申）",
    xhsTip: "实操亮点：贝塔国际证券（贝塔国际 App，SFC 编号 ABN652）支持内地居民凭身份证免地址证明线上极速开户！首次需通过本人同名香港银行卡一次性转入 ≥ HK$10,000 激活账户。",
    materials: [
      { id: "bt-1", title: "有效中国内地二代身份证（免纸质地址证明）", desc: "下载「贝塔国际」App 在线填写资料与人脸核验" },
      { id: "bt-2", title: "本人同名香港银行账户（首次一次性转账 ≥ HK$10,000 激活）", desc: "支持通过香港本地银行转账或 FPS 转数快极速入金激活账户" }
    ]
  },
  longbridge: {
    difficulty: "⭐⭐⭐ 中等（港美双市场真·终生免佣，依通道核验存量或境外凭证）",
    xhsTip: "小红书省钱秘籍：富途/老虎美股每笔最低共收 $1.99，而长桥美股终生免佣每笔仅收 $1 平台费（立省一半）！香港主体开户需合规存量证明或境外工作居住证明，港人身份可直接秒开。",
    materials: [
      { id: "lb-1", title: "有效身份证件（内地身份证 或 香港/海外身份证件）", desc: "年满 18 周岁" },
      { id: "lb-2", title: "存量投资者证明 PDF（或海外居住/工作证明）", desc: "2024年2月及以前其他非内地券商/香港银行投资户结单（严禁PS假图！）" },
      { id: "lb-3", title: "本人同名香港银行卡 + 首笔净入金 ≥ HK$10,000", desc: "入金达标后永久解锁港股 + 美股双市场终生 0 佣金" }
    ]
  },
  futu: {
    difficulty: "⭐⭐⭐ 严格审核存量证明（App体验与暗盘全港第一）",
    xhsTip: "小红书血泪警告：富途对「存量证明」人工稽查极严，千万别信闲鱼/淘宝PS假结单（会被永久拉黑封号）！如果没有旧券商结单，可先开无需存量的盈透(IBKR)或友好平台积累真实海外账户记录，或拿香港身份直开。",
    materials: [
      { id: "ft-1", title: "真实合规的「存量投资者证明」原件 PDF（内地身份必查）", desc: "规定时间节点前其他海外/香港券商的日结单、月结单或开户确认邮件" },
      { id: "ft-2", title: "内地二代身份证 + 内地银行卡号实名核验", desc: "若持香港身份证则无需存量证明直接秒批" },
      { id: "ft-3", title: "同名香港银行卡（搭配大象银行/汇丰/中银体验最佳）", desc: "首次净入金 ≥ HK$10,000 并留存 60 天拿满官方迎新奖" }
    ]
  },
  tiger: {
    difficulty: "⭐⭐⭐⭐ 必须赴港线下开户（中国内地居民已不支持境内纯线上直开）",
    xhsTip: "⚠️重要合规提醒：老虎证券针对中国内地居民【必须本人亲赴香港线下现场办理开户】，不支持在内地远程纯线上直开！去香港办港卡时可一并备齐证件赴港线下办理。",
    materials: [
      { id: "tg-1", title: "本人亲赴香港线下办理（内地居民硬性条件！）", desc: "已关闭内地远程纯线上直开，须本人在港通过线下现场见证/门店渠道提交" },
      { id: "tg-2", title: "有效中国内地二代身份证 + 港澳通行证/护照 + 香港入境凭证", desc: "融资孖展账户建议年满 21 周岁（18~20岁先开现金账户）" },
      { id: "tg-3", title: "本人同名香港银行账户（单笔入金 ≥ HK$10,000 激活）", desc: "用于完成同名港卡绑定与首笔入金验证" }
    ]
  },
  valuable: {
    difficulty: "⭐⭐⭐ 中等（新浪微博旗下，需合规存量证明或港人身份）",
    xhsTip: "小红书实操贴士：华盛通打新 20 倍融资额度很足，开户审查严格遵循香港证监会 KYC 标准，存量结单务必带清晰姓名与日期。",
    materials: [
      { id: "vb-1", title: "内地二代身份证（或香港居民身份证）", desc: "线上人脸识别认证" },
      { id: "vb-2", title: "2024年2月29日或之前的境外券商/投资户结单 PDF", desc: "内地身份线上开户必备合规文件" },
      { id: "vb-3", title: "本人同名香港银行账户（支持 eDDA 秒入金）", desc: "首笔净入金 ≥ HK$10,000 激活账户与迎新礼" }
    ]
  },
  ibkr: {
    difficulty: "⭐⭐ 无需存量证明！（对无旧账户的内地新手最友好的全球大券商）",
    xhsTip: "小红书公认破局神器：盈透证券(IBKR) 不要求内地存量证明！只要有真实身份证 + 住址证明 + 港卡（或Wise）就能堂堂正正合规开户，美股每笔最低仅 $0.35 且 0 平台费！填表时记得把定价方案从“固定式”改成“阶梯式(Tiered)”！",
    materials: [
      { id: "ib-1", title: "内地二代身份证（或护照）—— 无需任何存量证明！", desc: "税务识别号 TIN 直接填写你的 18 位内地身份证号码即可" },
      { id: "ib-2", title: "近 3 个月家庭住址证明（信用卡对账单 / 水电单）", desc: "若居住地址与身份证正面地址完全一致，有时直接拍身份证即可过审" },
      { id: "ib-3", title: "本人同名香港银行卡（汇丰/中银/众安等）或 Wise 账户", desc: "0 最低入金门槛！入金港币后可在 IBKR 内按全球最低点差换美元买美股" }
    ]
  },
  huatai: {
    difficulty: "⭐⭐⭐ 中等（头部中资华泰旗下，高频交易开V+月卡0佣0平台费）",
    xhsTip: "小红书省钱技巧：如果你每月买卖港美股超过 3 笔，一开好户马上在涨乐全球通里买张 V+ 会员月卡，连每笔 15 港币的平台费都全免了！",
    materials: [
      { id: "ht-1", title: "内地身份证 + 合规境外存量证明（或赴港/港人身份）", desc: "华泰证券香港子公司合规标准清晰" },
      { id: "ht-2", title: "同名香港银行账户（支持主流中资及外资港卡 eDDA）", desc: "eDDA 授权后 5 分钟免费极速到账" }
    ]
  },
  elephantsec: {
    difficulty: "⭐⭐⭐ 中等（光大系中资稳健背景，需同名港卡与地址证明）",
    xhsTip: "区分贴士：这家是光大证券数码金融旗下的「大象证券」；如果你想找的是原天星银行改名的小米+富途系数字银行，请看【港澳银行 - 大象银行 EleBank】！",
    materials: [
      { id: "es-1", title: "有效身份证件 + 近 3 个月地址证明（信用卡单/水电单）", desc: "传统中资券商数码平台标准合规 KYC 文件" },
      { id: "es-2", title: "本人同名香港银行卡首笔入金 ≥ HK$10,000 认证", desc: "用于完成香港证监会要求的非面对面银行同名见证" }
    ]
  },
  pingansec: {
    difficulty: "⭐⭐⭐ 传统严谨（需3个月内地址证明 + 同名港卡首笔1万港币见证）",
    xhsTip: "小红书实操贴士：世界500强平安集团香港老牌券商，不搞花哨噱头但大资金托管极安心；如果资金量大（50万~100万+），下户后可联系客服申请调低佣金率！",
    materials: [
      { id: "pa-1", title: "有效身份证 + 港澳通行证/护照（须声明非美国税务居民）", desc: "香港居民直接提供香港身份证" },
      { id: "pa-2", title: "近 3 个月内发出的正式地址证明（必传！）", desc: "水电煤气账单或银行/信用卡月结单（带姓名与详细住宅地址）" },
      { id: "pa-3", title: "同名香港银行账户首笔转账 ≥ HK$10,000 完成见证", desc: "推荐搭配 PAObank、中银香港或汇丰香港同名转账" }
    ]
  },
  victory: {
    difficulty: "⭐⭐⭐ 特色合规（买合规BTC/ETH需额外完成虚拟资产知识小测验）",
    xhsTip: "小红书 Web3 玩家圣经：香港证监会亲批的合规零售买币+币进币出上市券商（VictoryX App）！卖币变现港币提回你的众安/汇丰港卡属于合法券商结算资金，彻底告别黑钱冻卡！",
    materials: [
      { id: "vc-1", title: "有效身份证件 + 近 3 个月有效地址证明", desc: "非内地网络环境或香港/海外身份及赴港见证申请" },
      { id: "vc-2", title: "在线完成「虚拟资产知识评估问卷」（约 5~8 道选择题）", desc: "香港证监会规定开通零售加密货币权限前须通过基础风险知识小测验" },
      { id: "vc-3", title: "同名香港银行账户（强烈推荐搭配众安银行 ZA Bank！）", desc: "众安银行对香港持牌虚拟资产券商法币出入金最为丝滑友好" }
    ]
  }
};

/**
 * 银行内嵌成本试算器纯函数：
 * 根据用户输入「账户预计留存余额(HK$)」与「单笔跨境回款/内地刷卡消费金额(HK$)」实时输出本行费用
 */
export function calculateBankEmbeddedCost(bankId, balanceHkd, spendOrWireHkd) {
  const ext = BANK_PRACTICAL_MAP[bankId] || {
    calcConfig: { minFreeBalance: 0, monthlyFeeBelow: 0, wireToMainlandHkFee: 80, debitCashbackRate: 0, debitFtfRate: 0 }
  };
  const cfg = ext.calcConfig;
  const bal = Math.max(0, Number(balanceHkd) || 0);
  const amt = Math.max(0, Number(spendOrWireHkd) || 0);

  const monthlyFee = bal >= cfg.minFreeBalance ? 0 : cfg.monthlyFeeBelow;
  const annualHoldFee = monthlyFee * 12;
  const cashback = amt * (cfg.debitCashbackRate || 0);
  const ftfFee = amt * (cfg.debitFtfRate || 0);
  const depositAnnualInterest = cfg.depositAprEst ? bal * cfg.depositAprEst : 0;

  return {
    monthlyFee,
    annualHoldFee,
    isWaived: monthlyFee === 0,
    minFreeBalance: cfg.minFreeBalance,
    wireFee: cfg.wireToMainlandHkFee,
    wireLabel: cfg.wireLabel || "",
    cashback,
    ftfFee,
    netCardBenefit: cashback - ftfFee,
    depositAnnualInterest,
    depositAprEst: cfg.depositAprEst || 0,
    debitNote: cfg.debitNote || ""
  };
}

/**
 * 券商内嵌单笔交易费率试算器纯函数：
 * 精确拆解：本平台佣金 + 平台使用费 + 交易所/证监会/印花税官方规费 = 单笔总成本
 */
export function calculateBrokerEmbeddedFee(broker, market, hkTradeAmount, usShares, usPrice = 180) {
  const m = broker.calcModel;
  if (market === "hk") {
    const amt = Math.max(0, Number(hkTradeAmount) || 0);
    const comm = m.hkCommRate > 0 ? Math.max(amt * m.hkCommRate, m.hkCommMin) : 0;
    const plat = m.hkPlatformFixed;
    // 香港官方代收规费：印花税 0.1%(向上取整至1港元) + 证监会交易征费 0.0027% + 财汇局征费 0.00015% + 港交所交易费 0.00565% + 交收费 0.002%(最低HK$2,最高HK$100)
    const stampDuty = amt > 0 ? Math.ceil(amt * 0.001) : 0;
    const settlementFee = amt > 0 ? Math.min(100, Math.max(2, amt * 0.00002)) : 0;
    const levies = amt * (0.000027 + 0.0000015 + 0.0000565);
    const officialGovFee = stampDuty + settlementFee + levies;
    const brokerTake = comm + plat;
    const grandTotal = brokerTake + officialGovFee;

    return {
      currency: "HK$",
      tradeVolume: amt,
      comm,
      plat,
      brokerTake,
      officialGovFee,
      stampDuty,
      grandTotal,
      ratePct: amt > 0 ? ((brokerTake / amt) * 100).toFixed(3) : "0.000",
      totalPct: amt > 0 ? ((grandTotal / amt) * 100).toFixed(3) : "0.000",
      note: m.note
    };
  } else {
    const shares = Math.max(1, Number(usShares) || 1);
    const price = Math.max(1, Number(usPrice) || 100);
    const amt = shares * price;
    const comm = m.usCommPerShare > 0 ? Math.max(shares * m.usCommPerShare, m.usCommMin) : 0;
    const plat = m.usPlatformPerShare > 0 ? Math.max(shares * m.usPlatformPerShare, m.usPlatformMin) : 0;
    // 美股官方交收/证监会活动费估算（买入仅收交收费约 $0.003/股，极低）
    const officialGovFee = shares * 0.003;
    const brokerTake = comm + plat;
    const grandTotal = brokerTake + officialGovFee;

    return {
      currency: "US$",
      tradeVolume: amt,
      comm,
      plat,
      brokerTake,
      officialGovFee,
      stampDuty: 0,
      grandTotal,
      ratePct: amt > 0 ? ((brokerTake / amt) * 100).toFixed(3) : "0.000",
      totalPct: amt > 0 ? ((grandTotal / amt) * 100).toFixed(3) : "0.000",
      note: m.note
    };
  }
}
