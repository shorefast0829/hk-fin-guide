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
  mox: {
    difficulty: "⭐⭐ 港人专属极易（需香港身份证，App 3分钟刷脸秒批）",
    xhsTip: "小红书避坑提醒：纯内地旅游签游客目前打不开 Mox（别白折腾定位），它是优才、高才、专才、留学拿香港居民身份证后的第一张必开海蓝神卡！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "永久 0 管理费 · 支持香港跨境支付通直转内地免手续费！",
      debitCashbackRate: 0.01,
      debitFtfRate: 0.0195,
      debitNote: "香港本地超市与合作商户高达 1%~3% 真现金回赠"
    },
    materials: [
      { id: "mox-1", title: "香港居民身份证原件（永居或非永居优才/高才均可）", desc: "纯内地身份证暂不支持申请" },
      { id: "mox-2", title: "香港本地实名手机号（如 Club Sim / SoSIM / 中移香港）", desc: "用于接收香港本地绑定短信" },
      { id: "mox-3", title: "香港本地有效收件地址", desc: "用于接收高颜值无卡号海蓝实体 Mox Card" }
    ]
  },
  ccba: {
    difficulty: "⭐⭐⭐ 中等（提前微信/官网预约网点，陆港建行联动友好）",
    xhsTip: "小红书实操贴士：如果你平时主力用内地建设银行，开建行亚洲同名跨境汇款省中转行费，而且全中文网点柜员态度非常温和。",
    calcConfig: {
      minFreeBalance: 10000,
      monthlyFeeBelow: 50,
      wireToMainlandHkFee: 80,
      wireLabel: "建行陆港直联汇款约 HK$80/笔（免中转费）；港人身份可用跨境支付通0费",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      debitNote: "银联双币提款卡在内地建行 ATM 取现手续费极低"
    },
    materials: [
      { id: "ccb-1", title: "建行亚洲官网/公众号提前预约成功凭证", desc: "提前5~7天填表选分行" },
      { id: "ccb-2", title: "内地身份证 + 通行证 + 入境小白条", desc: "签注剩余有效期需充足" },
      { id: "ccb-3", title: "近 3 个月住址证明（信用卡对账单/水电单）", desc: "若现住址与身份证完全一致部分分行可豁免，但备上纸质单最稳" },
      { id: "ccb-4", title: "HK$5,000 ~ HK$10,000 港币现钞现场存款激活", desc: "维持 1 万港币以上日均结余免低额管理费" }
    ]
  },
  icbca: {
    difficulty: "⭐⭐⭐ 中等（工银速汇口碑王，预约网点或内地50万见证）",
    xhsTip: "小红书实操避坑：柜台开户时一定看清申请表勾选的是「综合账户」（满1万免月费），不要误开成高门槛「理财金账户」！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "一般综合账户 HK$0 无管理费 · e账通关联内地工行两地互转免手续费！",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      debitNote: "内地工行 ATM 取现免手续费（汇率近银联），支持 ICBC Pay 扫银联码消费"
    },
    materials: [
      { id: "icbc-1", title: "工银亚洲 App / 官网提前提交「预约开户预填表」", desc: "拿到预审编号后按预约时段到分行柜台" },
      { id: "icbc-2", title: "二代身份证 + 港澳通行证 + 入境小白条", desc: "通关小票妥善夹在通行证内" },
      { id: "icbc-3", title: "近 3 个月住址证明 + 个税App截图或银行工资流水", desc: "工银亚洲部分分行会核实职业与合法收入来源" },
      { id: "icbc-4", title: "HK$10,000 港币现钞（或当日从他行 FPS 转入）", desc: "直接一步满足 1 万港币免月费门槛" }
    ]
  },
  cmbwl: {
    difficulty: "⭐⭐ 较易（一点通 App 预审极丝滑，下户率高）",
    xhsTip: "小红书实操技巧：出发前在家里先用「招商永隆一点通」App 填好预申请拿到二维码，去香港柜台15分钟就能办完；1万港币买成App里的货币基金既吃4%+利息又免掉HK$100月费！",
    calcConfig: {
      minFreeBalance: 10000,
      monthlyFeeBelow: 100,
      wireToMainlandHkFee: 100,
      wireLabel: "同名跨境汇款约 HK$100/笔；维持1万港币总值（含货基）免月费",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      debitNote: "十余家主流港美股券商支持招商永隆免费银证转账与 eDDA"
    },
    materials: [
      { id: "wl-1", title: "「招商永隆一点通」App 预申请二维码", desc: "出发前在内地即可提前填好资料并预约网点时段" },
      { id: "wl-2", title: "内地身份证 + 港澳通行证 + 入境小白条", desc: "柜台核验原件" },
      { id: "wl-3", title: "近 3 个月地址证明（信用卡账单/水电单）", desc: "部分情况认可身份证地址，备一张纸质信用卡账单万无一失" },
      { id: "wl-4", title: "HK$10,000 港币现钞当场存入", desc: "低于1万港币会收 HK$100/月，当场存满1万一劳永逸" }
    ]
  },
  cncbi: {
    difficulty: "⭐ 极易（宝藏传统银行！人在香港用 inMotion App 免跑网点线上开）",
    xhsTip: "小红书宝藏攻略：如果你既想要传统实体银行全牌照（非虚拟银行），又不想抢号排柜台，过关后在茶餐厅连网打开 inMotion App 10分钟就能申办，0管理费且万事达卡免费寄内地！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 80,
      wireLabel: "账户 HK$0 免管理费；多币扣账卡全球万事达 ATM 取现免本行手续费",
      debitCashbackRate: 0.04,
      debitFtfRate: 0.0195,
      debitNote: "多币扣账卡外币消费收1.95%转换费；GBA大湾区信用卡免外币签账费且返现4%~10%"
    },
    materials: [
      { id: "cnc-1", title: "人在香港境内开启 GPS + 下载「inMotion 动感银行」App", desc: "全程纯线上提交（除非名字与敏感名单重名才需去网点补签）" },
      { id: "cnc-2", title: "内地二代身份证 + 港澳通行证（非贴纸签注需清晰拍摄）", desc: "证件有效期需大于 6 个月" },
      { id: "cnc-3", title: "移民局 12367 当天出入境记录 PDF", desc: "按 App 提示上传电子凭证" },
      { id: "cnc-4", title: "内地实名漫游手机号 + 准确拼音/中文内地邮寄地址", desc: "下户后在 App 内一键申领万事达实体扣账卡寄回家" }
    ]
  },
  antbank: {
    difficulty: "⭐ 极易（阿里系极速秒批，过关顺手 5 分钟多备一张 0 费港卡）",
    xhsTip: "小红书实操贴士：蚂蚁银行审批速度在数字银行里最快，经常提交完吃顿饭功夫就批了，存款宝活期利息高，适合做备用防风控港卡。",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "永久 0 管理费 · FPS 免费秒转全港",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      depositAprEst: 0.036,
      debitNote: "无缝绑定 AlipayHK 在港扫码消费，存款宝活期随存随取高息"
    },
    materials: [
      { id: "ant-1", title: "人在香港开启定位 + 下载「Ant Bank (Hong Kong)」App", desc: "连接香港漫游流量或商场/酒店 Wi-Fi" },
      { id: "ant-2", title: "内地身份证 + 港澳通行证 + 移民局12367出入境记录PDF", desc: "标准数字银行三件套" },
      { id: "ant-3", title: "同名内地储蓄卡号 + 预留实名漫游手机号", desc: "完成线上交叉实名认证" }
    ]
  },
  livi: {
    difficulty: "⭐⭐ 较易（中银香港+京东股东背景，按App开放通道线上秒核）",
    xhsTip: "小红书实操贴士：中银香港控股的数字银行，开户即配虚拟 livi Debit Mastercard，绑进 Apple Pay 在香港拍卡坐车买东西超方便。",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 0,
      wireLabel: "永久 0 管理费 · 中银系清算极稳，FPS 秒到",
      debitCashbackRate: 0.004,
      debitFtfRate: 0.0195,
      debitNote: "自带虚拟 Mastercard 秒绑 Apple Pay / Google Pay，0 年费"
    },
    materials: [
      { id: "livi-1", title: "人在香港境内 + 下载「livi bank」App", desc: "开启手机 GPS 与相机权限" },
      { id: "livi-2", title: "香港居民身份证（或符合阶段性访港开放的内地身份证+通行证+出入境PDF）", desc: "以 App 首页当前开放证件选项为准" },
      { id: "livi-3", title: "实名手机号 + 电子邮箱", desc: "接收开户动态码" }
    ]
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
  },
  airstar: {
    difficulty: "⭐ 极易（小米+富途系数字银行 · 在港 5 分钟纯线上提交）",
    xhsTip: "实操亮点：天星银行与同名富途证券银证转账完全免费且最快 5 分钟到账，出入境记录 PDF 支持 7 天内补交！",
    calcConfig: {
      minFreeBalance: 0,
      monthlyFeeBelow: 0,
      wireToMainlandHkFee: 30,
      wireLabel: "永久 0 管理费 · 跨境汇款至内地每笔 30 港币 / 4 美元 / 30 人民币",
      debitCashbackRate: 0,
      debitFtfRate: 0,
      depositAprEst: 0.035,
      debitNote: "富途证券独家银证转账免费 5 分钟到账；Visa 白金卡香港 ATM 免费（非港 ATM 3%）"
    },
    materials: []
  }
};

export const BROKER_PRACTICAL_MAP = {
  usmart: {
    difficulty: "⭐⭐ 新手极友好（渠道政策灵活 · 必须通过专属邀请链接注册）",
    xhsTip: "小红书实操重点：① 盈立证券必须先点专属邀请链接完成手机号注册再去下 App 登录，否则拿不到渠道福利！② 港股平台费低至 HK$12/笔，比普遍 HK$15 更省钱，对新入局无老存量单的用户也更友好。",
    materials: [
      { id: "us-1", title: "通过本站「盈立专属邀请链接」完成手机号注册（关键第一步！）", desc: "切勿先自行下载 App 裸注册，否则系统无法绑定返利归属" },
      { id: "us-2", title: "有效期内的中国内地二代身份证（或香港/海外证件）", desc: "线上直接拍摄原件并进行人脸活体认证" },
      { id: "us-3", title: "本人同名香港银行账户（如众安、汇丰、中银香港等）", desc: "用于绑定 eDDA 5分钟免费秒入金激活账户（首笔建议 ≥HK$10,000）" },
      { id: "us-4", title: "内地一类储蓄银行卡号（仅用于内地身份实名验证）", desc: "绝不从内地卡扣款，出入金 100% 走你的香港银行卡" }
    ]
  },
  fosun: {
    difficulty: "⭐⭐ 友好（对内地用户流程便捷，美债0佣0平台费0托管费）",
    xhsTip: "小红书实操贴士：复星国际（00656.HK）亲儿子，审核速度快；首笔净入金满 1 万港币即可激活港美股终生 0 佣金，买美债更是三费全免无对手。",
    materials: [
      { id: "fs-1", title: "二代身份证 / 护照（或香港身份证）原件拍摄", desc: "下载「星财富」App 线上全流程认证" },
      { id: "fs-2", title: "本人同名香港银行账户（含不少于 HK$10,000 激活资金）", desc: "支持汇丰、中银、建行亚洲、招商永隆等 eDDA / FPS 免费入金" },
      { id: "fs-3", title: "合规境外生活/工作或存量投资辅助文件（视通道提示）", desc: "按 App 页面指引上传对应合规凭证" }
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
    difficulty: "⭐⭐⭐ 中等（需存量证明或海外/香港身份，美股碎股期权极强）",
    xhsTip: "小红书实操贴士：支持 1 美元起定投美股碎股；注意若想开通保证金（孖展融资/期权卖方）账户通常要求年满 21 周岁，18~20岁可先开现金账户。",
    materials: [
      { id: "tg-1", title: "有效身份证件（融资孖展户建议年满 21 周岁）", desc: "内地身份证+护照/通行证 或 香港身份证" },
      { id: "tg-2", title: "合规境外存量券商结单证明 或 地址证明", desc: "按注册通道要求上传真实 PDF 结单" },
      { id: "tg-3", title: "同名香港银行卡单笔入金 ≥ HK$10,000 见证激活", desc: "每个新增港卡通常需完成一笔不少于1万港币的同名转账认证" }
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
    xhsTip: "小红书区分贴士：这家是光大证券数码金融旗下的「大象证券」；如果你想找的是小米+富途旗下的 0 管理费银行，请看【港澳银行 - 大象银行 EleBank / 天星银行】！",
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
  },
  hafoo: {
    difficulty: "⭐⭐⭐ 中等（东方财富旗下，看盘最贴合A股股民习惯）",
    xhsTip: "小红书实操贴士：天天基金/东方财富亲儿子（原东财国际证券），即使过了免佣期基础佣金也仅万分之2.5且无最低佣金限制，小单买卖港股很友好。",
    materials: [
      { id: "hf-1", title: "内地二代身份证 + 2024年2月前境外券商存量证明（或港人身份）", desc: "线上全流程自助审核" },
      { id: "hf-2", title: "本人同名香港银行账户绑定 eDDA 或 FPS 入金", desc: "支持汇丰、中银、众安、建行亚洲等主流港卡免费入金" }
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
