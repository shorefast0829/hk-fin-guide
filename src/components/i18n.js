/**
 * shorefast 三语国际化引擎 (简体中文 zh-CN / 繁體中文（香港） zh-HK / English en)
 *
 * 设计要点：
 * 1. 使用 WeakMap 记录每个节点/属性的原始简体文本，切换任何语言后均能 100% 无损还原。
 * 2. 繁體中文（香港）：内置香港金融术语短语映射 + 高频简繁字对照表，确保全站长文自动地道港繁化。
 * 3. English：内置全站 UI 精准整句词典 + 银行/券商/金融高频术语替换，保留代码/链接/邀请码/数字金额原样。
 * 4. 内置 MutationObserver 自动跟随路由切换、筛选刷新、弹窗和 Toast 实时翻译。
 */

export const LANG_STORAGE_KEY = "hk_fin_lang_v1";

export const SUPPORTED_LANGS = [
  { id: "zh-CN", short: "简", label: "简体中文", htmlLang: "zh-CN" },
  { id: "zh-HK", short: "繁", label: "繁體中文（香港）", htmlLang: "zh-HK" },
  { id: "en", short: "EN", label: "English", htmlLang: "en" }
];

const originalTextMap = new WeakMap();
const originalAttrMap = new WeakMap(); // el -> { placeholder, title, aria-label }

let currentLang = "zh-CN";
try {
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  if (saved && SUPPORTED_LANGS.some((l) => l.id === saved)) currentLang = saved;
} catch {}

let observer = null;
let isApplying = false;

export function getCurrentLang() {
  return currentLang;
}

export function getLangMeta(lang = currentLang) {
  return SUPPORTED_LANGS.find((l) => l.id === lang) || SUPPORTED_LANGS[0];
}

/* ==========================================================================
 * 一、简 → 繁體中文（香港）金融短语优先表 & 高频字符映射
 * ========================================================================== */
const HK_PHRASES = [
  ["阿裏系", "阿里系"],
  ["港澳银行", "港澳銀行"],
  ["香港银行", "香港銀行"],
  ["澳门银行", "澳門銀行"],
  ["香港券商", "香港券商"],
  ["实体银行", "實體銀行"],
  ["数字银行", "數字銀行"],
  ["虚拟银行", "虛擬銀行"],
  ["借记卡", "扣賬卡"],
  ["扣账卡", "扣賬卡"],
  ["信用卡", "信用卡"],
  ["提款卡", "提款卡"],
  ["综合理财户口", "綜合理財戶口"],
  ["账户", "戶口"],
  ["帐户", "戶口"],
  ["默认", "預設"],
  ["线上开户", "網上開戶"],
  ["线上直开", "網上直開"],
  ["线上申请", "網上申請"],
  ["线下开户", "線下開戶"],
  ["线下激活", "線下激活"],
  ["线下分行", "線下分行"],
  ["线上", "網上"],
  ["线下", "線下"],
  ["手续费", "手續費"],
  ["管理费", "管理費"],
  ["平台费", "平台費"],
  ["交收费", "交收費"],
  ["转账", "轉賬"],
  ["转数快", "轉數快"],
  ["跨境支付通", "跨境支付通"],
  ["实时汇率", "實時匯率"],
  ["实时牌价", "實時牌價"],
  ["官网牌价", "官網牌價"],
  ["个人返利", "個人回贈"],
  ["系统返利", "系統回贈"],
  ["返利", "回贈"],
  ["常见问题", "常見問題"],
  ["开户福利", "開戶福利"],
  ["出入金", "出入金"],
  ["内地居民", "內地居民"],
  ["内地游客", "內地旅客"],
  ["内地访客", "內地訪客"],
  ["港澳通行证", "港澳通行證"],
  ["往来港澳通行证", "往來港澳通行證"],
  ["身份证", "身份證"],
  ["住址证明", "住址證明"],
  ["出入境记录", "出入境紀錄"],
  ["入境小白条", "入境小白條"],
  ["联系方式", "聯絡方式"],
  ["联系站长", "聯絡站長"],
  ["复制微信号", "複製微信號"],
  ["复制微信", "複製微信"],
  ["复制闲鱼号", "複製閒魚號"],
  ["复制邀请码", "複製邀請碼"],
  ["复制链接", "複製連結"],
  ["打开链接", "開啟連結"],
  ["通过", "透過"],
  ["设置", "設定"],
  ["信息", "資訊"],
  ["软件", "軟件"],
  ["视频", "影片"],
  ["激活", "啟動"],
  ["达标", "達標"],
  ["支持", "支援"],
  ["数据", "數據"],
  ["记录", "紀錄"],
  ["联系", "聯絡"],
  ["闲鱼", "閒魚"],
  ["优惠", "優惠"],
  ["优缺点", "優缺點"],
  ["必备材料", "必備文件"],
  ["核对", "核對"],
  ["展开详情", "展開詳情"],
  ["收起详情", "收起詳情"],
  ["展开", "展開"],
  ["收起", "收起"],
  ["看攻略", "睇攻略"],
  ["查攻略", "睇攻略"],
  ["详情", "詳情"],
  ["点击", "點擊"],
  ["输入", "輸入"],
  ["搜索", "搜尋"],
  ["全部银行", "全部銀行"],
  ["全部券商", "全部券商"],
  ["全部", "全部"],
  ["人民币", "人民幣"],
  ["港币", "港幣"],
  ["港元", "港元"],
  ["美元", "美元"],
  ["永久免佣", "永久免佣"],
  ["终生免佣", "終生免佣"],
  ["免低佣", "免低佣"],
  ["切换", "切換"],
  ["主题", "主題"],
  ["保存", "儲存"],
  ["发布", "發佈"],
  ["提交", "提交"],
  ["关闭", "關閉"],
  ["返回", "返回"]
];

const S2T_MAP = {
  "银": "銀", "行": "行", "港": "港", "澳": "澳", "门": "門", "开": "開", "户": "戶", "账": "賬",
  "卡": "卡", "实": "實", "体": "體", "数": "數", "字": "字", "虚": "虛", "拟": "擬", "资": "資",
  "产": "產", "证": "證", "明": "明", "居": "居", "民": "民", "内": "內", "地": "地", "陆": "陸",
  "通": "通", "过": "過", "关": "關", "联": "聯", "系": "繫", "微": "微", "信": "信", "闲": "閒",
  "鱼": "魚", "复": "複", "制": "製", "链": "鏈", "接": "接", "码": "碼", "邀": "邀", "请": "請",
  "优": "優", "惠": "惠", "福": "福", "利": "利", "返": "返", "现": "現", "奖": "獎", "励": "勵",
  "团": "團", "队": "隊", "佣": "佣", "金": "金", "费": "費", "率": "率", "算": "算", "计": "計",
  "试": "試", "汇": "匯", "兑": "兌", "换": "換", "牌": "牌", "价": "價", "时": "時", "间": "間",
  "限": "限", "额": "額", "单": "單", "笔": "筆", "日": "日", "月": "月", "年": "年", "免": "免",
  "管": "管", "理": "理", "低": "低", "结": "結", "余": "餘", "标": "標", "准": "準", "条": "條",
  "件": "件", "申": "申", "办": "辦", "流": "流", "程": "程", "步": "步", "骤": "驟", "材": "材",
  "料": "料", "必": "必", "备": "備", "核": "核", "对": "對", "齐": "齊", "点": "點", "击": "擊",
  "展": "展", "收": "收", "详": "詳", "情": "情", "简": "簡", "繁": "繁", "英": "英", "语": "語",
  "言": "言", "切": "切", "主": "主", "题": "題", "白": "白", "黑": "黑", "夜": "夜", "暗": "暗",
  "常": "常", "见": "見", "问": "問", "答": "答", "提": "提", "交": "交", "发": "發", "布": "佈",
  "搜": "搜", "索": "尋", "筛": "篩", "选": "選", "类": "類", "型": "型", "别": "別", "排": "排",
  "序": "序", "热": "熱", "荐": "薦", "众": "眾", "安": "安", "汇": "匯", "丰": "豐", "恒": "恒",
  "生": "生", "渣": "渣", "打": "打", "中": "中", "花": "花", "旗": "旗", "大": "大", "象": "象",
  "平": "平", "建": "建", "设": "設", "工": "工", "商": "商", "招": "招", "农": "農", "业": "業",
  "东": "東", "亚": "亞", "信": "信", "星": "星", "南": "南", "洋": "洋", "永": "永", "隆": "隆",
  "创": "創", "兴": "興", "华": "華", "侨": "僑", "蚂": "螞", "蚁": "蟻", "盈": "盈", "立": "立",
  "腾": "騰", "达": "達", "星": "星", "致": "致", "富": "富", "贝": "貝", "塔": "塔", "长": "長",
  "桥": "橋", "途": "途", "老": "老", "虎": "虎", "透": "透", "尊": "尊", "嘉": "嘉", "盛": "盛",
  "宝": "寶", "辉": "輝", "华": "華", "盛": "盛", "通": "通", "众": "眾", "储": "儲", "蓄": "蓄",
  "转": "轉", "快": "快", "跨": "跨", "境": "境", "支": "支", "付": "付", "秒": "秒", "到": "到",
  "币": "幣", "种": "種", "国": "國", "际": "際", "损": "損", "耗": "耗", "误": "誤", "差": "差",
  "保": "保", "证": "證", "交": "交", "易": "易", "全": "全", "规": "規", "则": "則", "说": "說",
  "注": "注", "意": "意", "事": "事", "项": "項", "警": "警", "告": "告", "错": "錯", "填": "填",
  "写": "寫", "读": "讀", "取": "取", "拍": "拍", "摄": "攝", "图": "圖", "片": "片", "视": "影",
  "频": "片", "文": "文", "档": "檔", "页": "頁", "网": "網", "站": "站", "址": "址", "客": "客",
  "服": "服", "务": "務", "持": "持", "续": "續", "更": "更", "新": "新", "同": "同", "步": "步",
  "刷": "刷", "获": "獲", "成": "成", "功": "功", "失": "失", "败": "敗", "已": "已", "未": "未",
  "完": "完", "无": "無", "须": "須", "仅": "僅", "专": "專", "属": "屬", "个": "個", "人": "人",
  "统": "統", "自": "自", "动": "動", "放": "放", "包": "包", "含": "含", "不": "不", "只": "只",
  "涉": "涉", "及": "及", "钱": "錢", "担": "擔", "平": "平", "台": "台", "进": "進", "为": "為",
  "这": "這", "个": "個", "们": "們", "您": "您", "请": "請", "先": "先", "再": "再", "后": "後",
  "与": "與", "或": "或", "和": "和", "及": "及", "并": "並", "且": "且", "从": "從", "向": "向",
  "经": "經", "认": "認", "确": "確", "定": "定", "该": "該", "应": "應", "当": "當", "会": "會",
  "能": "能", "将": "將", "需": "需", "要": "要", "让": "讓", "给": "給", "把": "把", "被": "被",
  "还": "還", "就": "就", "都": "都", "也": "也", "很": "很", "最": "最", "高": "高", "多": "多",
  "少": "少", "约": "約", "级": "級", "档": "檔", "次": "次", "项": "項", "种": "種", "张": "張",
  "家": "家", "所": "所", "有": "有", "每": "每", "双": "雙", "两": "兩", "万": "萬", "亿": "億",
  "元": "元", "号": "號", "名": "名", "称": "稱", "地": "地", "址": "址", "话": "話", "机": "機",
  "脑": "腦", "端": "端", "屏": "屏", "幕": "幕", "面": "面", "版": "版", "样": "樣", "式": "式",
  "风": "風", "格": "格", "显": "顯", "示": "示", "隐": "隱", "藏": "藏", "滚": "滾", "滑": "滑",
  "钞": "鈔", "槛": "檻", "纯": "純", "钻": "鑽", "里": "裏", "阿": "阿",
  "跳": "跳", "转": "轉", "回": "回", "返": "返", "闭": "閉", "启": "啟", "停": "停", "止": "止",
  "删": "刪", "除": "除", "编": "編", "辑": "輯", "添": "添", "加": "加", "修": "修", "改": "改",
  "查": "查", "看": "看", "览": "覽", "下": "下", "载": "載", "上": "上", "传": "傳", "份": "份",
  "原": "原", "件": "件", "影": "影", "印": "印", "签": "簽", "押": "押", "存": "存", "款": "款",
  "取": "取", "现": "現", "消": "消", "买": "買", "卖": "賣", "股": "股", "票": "票", "基": "基",
  "债": "債", "券": "券", "市": "市", "场": "場", "美": "美", "港": "港", "沪": "滬", "深": "深",
  "权": "權", "期": "期", "货": "貨", "汇": "匯", "息": "息", "收": "收", "益": "益", "险": "險",
  "亏": "虧", "盈": "盈", "涨": "漲", "跌": "跌", "盘": "盤", "中": "中", "价": "價", "格": "格",
  "总": "總", "计": "計", "合": "合", "净": "淨", "值": "值", "比": "比", "例": "例", "占": "佔",
  "据": "據", "实": "實", "测": "測", "评": "評", "分": "分", "析": "析", "建": "建", "议": "議",
  "坑": "坑", "避": "避", "攻": "攻", "略": "略", "教": "教", "学": "學", "习": "習", "解": "解",
  "释": "釋", "答": "答", "疑": "疑", "难": "難", "点": "點", "轻": "輕", "松": "鬆", "速": "速",
  "极": "極", "稳": "穩", "定": "定", "安": "安", "靠": "靠", "真": "真", "伪": "偽", "伪": "偽",
  "假": "假", "正": "正", "确": "確", "错": "錯", "误": "誤", "范": "範", "例": "例", "示": "示",
  "意": "意", "图": "圖", "库": "庫", "类": "類", "属": "屬", "性": "性", "状": "狀", "态": "態",
  "进": "進", "度": "度", "完": "完", "毕": "畢", "开": "開", "始": "始", "结": "結", "束": "束",
  "暂": "暫", "无": "無", "载": "載", "入": "入", "等": "等", "待": "待", "处": "處", "理": "理",
  "验": "驗", "认": "認", "授": "授", "限": "限", "频": "頻", "繁": "繁", "护": "護", "击": "擊",
  "劫": "劫", "持": "持", "篡": "篡", "改": "改", "检": "檢", "测": "測", "异": "異", "常": "常",
  "广": "廣", "东": "東", "湾": "灣", "区": "區", "飞": "飛", "签": "簽", "注": "註", "护": "護",
  "照": "照", "邮": "郵", "箱": "箱", "号": "號", "码": "碼", "密": "密", "锁": "鎖", "解": "解",
  "绑": "綁", "定": "定", "刷": "刷", "脸": "臉", "指": "指", "纹": "紋", "识": "識", "别": "別",
  "风": "風", "控": "控", "审": "審", "核": "核", "批": "批", "准": "準", "拒": "拒", "绝": "絕",
  "预": "預", "约": "約", "排": "排", "队": "隊", "柜": "櫃", "台": "台", "网": "網", "点": "點",
  "钟": "鐘", "周": "週", "末": "末", "节": "節", "假": "假", "营": "營", "业": "業", "歇": "歇",
  "随": "隨", "便": "便", "另": "另", "外": "外", "其": "其", "他": "他", "除": "除", "了": "了",
  "仍": "仍", "然": "然", "虽": "雖", "但": "但", "却": "卻", "因": "因", "为": "為", "所": "所",
  "以": "以", "如": "如", "果": "果", "否": "否", "则": "則", "若": "若", "当": "當", "前": "前",
  "近": "近", "远": "遠", "里": "裏", "边": "邊", "头": "頭", "尾": "尾", "体": "體", "系": "系",
  "细": "細", "节": "節", "简": "簡", "单": "單", "复": "複", "杂": "雜", "清楚": "清楚",
  "区": "區", "域": "域", "线": "線", "路": "路", "径": "徑", "顺": "順", "序": "序", "层": "層",
  "次": "次", "轮": "輪", "宽": "寬", "窄": "窄", "长": "長", "短": "短", "强": "強", "弱": "弱",
  "好": "好", "坏": "壞", "优": "優", "劣": "劣", "缺": "缺", "硬": "硬", "伤": "傷", "亮": "亮",
  "显": "顯", "著": "著", "轻": "輕", "重": "重", "热": "熱", "冷": "冷", "温": "溫", "暖": "暖",
  "蓝": "藍", "红": "紅", "绿": "綠", "黄": "黃", "紫": "紫", "粉": "粉", "灰": "灰", "色": "色",
  "圆": "圓", "润": "潤", "透": "透", "亮": "亮", "光": "光", "影": "影", "玻": "玻", "璃": "璃",
  "液": "液", "态": "態", "流": "流", "畅": "暢", "顿": "頓", "卡": "卡", "慢": "慢", "快": "快",
  "独": "獨", "享": "享", "受": "受", "参": "參", "加": "加", "组": "組", "合": "合", "配": "配",
  "套": "套", "赠": "贈", "送": "送", "领": "領", "补": "補", "贴": "貼", "扣": "扣", "减": "減",
  "抵": "抵", "折": "折", "满": "滿", "足": "足", "够": "夠", "超": "超", "逾": "逾", "仅": "僅",
  "限": "限", "临": "臨", "时": "時", "长": "長", "期": "期", "永": "永", "久": "久", "终": "終",
  "身": "身", "随": "隨", "即": "即", "立": "立", "刻": "刻", "马": "馬", "上": "上", "尽": "盡",
  "早": "早", "晚": "晚", "旧": "舊", "新": "新", "启": "啟", "动": "動", "运": "運", "作": "作",
  "发": "發", "展": "展", "现": "現", "在": "在", "帮": "幫", "助": "助", "支": "支", "援": "援",
  "欢": "歡", "迎": "迎", "感": "感", "谢": "謝", "抱": "抱", "歉": "歉", "对": "對", "起": "起"
};

/* ==========================================================================
 * 二、English 精准词典（整句优先）+ 高频金融术语替换表
 * ========================================================================== */
const EN_EXACT = {
  // 顶栏与底栏导航
  "港澳银行": "HK & MO Banks",
  "香港券商": "HK Brokers",
  "开户福利": "Rewards",
  "出入金": "Funding",
  "常见问题": "FAQ",
  "优惠": "Rewards",
  "联系站长": "Contact Owner",
  "联系站长 (微信/闲鱼)": "Contact Owner (WeChat/Xianyu)",
  "切换云白薄荷/暗夜薄荷主题": "Toggle Light / Dark Theme",
  "切换语言": "Switch Language",
  "主导航": "Main Navigation",

  // 银行列表页
  "实体银行": "Traditional Banks",
  "数字银行": "Digital Banks",
  "全部银行 (17)": "All Banks (17)",
  "实体银行 (11)": "Traditional (11)",
  "数字银行 (6)": "Digital (6)",
  "搜索中银、汇丰、众安、平安、澳门蚂蚁、大新、星展...": "Search BOCHK, HSBC, ZA Bank, PAObank, Ant Bank, Dah Sing, DBS...",
  "含优缺点 · 逐屏流程 PDF": "Pros/Cons · Step-by-Step PDF",
  "看攻略": "View Guide",
  "实体卡 / 扣账卡": "Debit / Physical Card",
  "门槛与结余要求": "Min Balance / Tier",
  "热门卡": "Popular Cards",
  "HK$0 管理费": "HK$0 Monthly Fee",
  "HK$0 不用存钱激活": "HK$0 to Activate",
  "HK$0 无门槛": "HK$0 Min Balance",
  "HK$0 无低额结余费": "HK$0 Low-Balance Fee",
  "HK$0 无境外资产证明要求": "No Overseas Asset Proof Needed",

  // 券商列表页
  "终生免佣": "0 Commission",
  "低平台费": "Low Platform Fee",
  "盈立返350": "uSMART +350",
  "复星返350": "Fosun +350",
  "全部券商 (14)": "All Brokers (14)",
  "港美终生免佣": "HK/US $0 Comm",
  "互联网顶流": "Top Online",
  "低平台费/包月": "Low Fee / Monthly",
  "搜索盈立、腾达、复星、致富、贝塔、长桥、富途...": "Search uSMART, GigaMoney, Fosun, Chief, Beta, Longbridge, Futu...",
  "试算费率": "Fee Calc",
  "HK 港股平台费": "HK Platform Fee",
  "US 美股佣金 / 平台费": "US Comm / Platform Fee",

  // 银行/券商详情页通用
  "返回港澳银行列表": "Back to Banks",
  "返回香港券商列表": "Back to Brokers",
  "优点与缺点": "Pros & Cons",
  "展开优缺点对比": "Expand Pros & Cons",
  "收起优缺点对比": "Collapse Pros & Cons",
  "核对必备材料": "Required Documents Checklist",
  "展开核对必备材料": "Expand Checklist",
  "收起核对必备材料": "Collapse Checklist",
  "展开详细开户步骤": "Expand Detailed Steps",
  "收起详细开户步骤": "Collapse Detailed Steps",
  "线上开户": "Apply Online",
  "线下开户": "Apply In-Branch",
  "线下激活": "Activate In-Branch",
  "港股试算": "HK Stocks",
  "美股试算": "US Stocks",
  "查看完整开户 PDF": "Open Full PDF Guide",
  "观看实拍开户视频": "Watch Walkthrough Video",
  "热门银行卡": "Popular Cards",
  "点击查看卡片详情": "View Card Details",
  "展开详情": "Expand Details",
  "收起详情": "Collapse Details",

  // 出入金页
  "出金 (跨境支付通)": "Outward (CBPS)",
  "入金 / 双向五大通道": "Inward / 5 Channels",
  "内地居民跨境资金进出指南": "Cross-Border Funding Guide for Mainland Residents",
  "跨境支付通: 内地六大行实时汇率": "CBPS: Live Rates of 6 Major Banks",
  "与真实误差 ≤ ¥3 RMB": "Accuracy within ≤ ¥3 RMB",
  "实时联动六大行报价": "Live 6-Bank Quotes",
  "银行 App 参考汇率一键对表 (0误差)": "Sync Bank App Reference Rate (0 Error)",
  "恢复官网实时": "Reset Live Rate",
  "手续费 ¥0": "Fee ¥0",
  "锁定到账港卡金额": "Target HKD Amount",
  "银行参考汇率 (同App口径)": "Bank Ref Rate (App Match)",
  "对比国际中间价汇率损耗": "FX Spread vs Mid-Market",
  "内地居民「跨境支付通」实操填表与编号避坑": "CBPS Form-Filling & Bank Code Pitfalls",
  "同步官网牌价...": "Syncing official rates...",
  "官网牌价": "Official Rate",
  "盘中校准": "Intraday",
  "官网均价": "Avg Official",

  // 开户福利页
  "全部 (6)": "All (6)",
  "开户福利必读 · 操作前请先联系站长": "Must Read Before Applying · Contact Owner First",
  "全程闲鱼担保交易": "Escrow via Xianyu",
  "站长交流与闲鱼担保结算": "Owner Contact & Xianyu Escrow",
  "先联系站长 · 闲鱼安全结算": "Contact Owner First · Safe Xianyu Escrow",
  "复制微信": "Copy WeChat",
  "复制微信号": "Copy WeChat ID",
  "复制闲鱼号": "Copy Xianyu ID",
  "复制邀请码": "Copy Code",
  "复制链接": "Copy Link",
  "打开邀请链接": "Open Invite Link",
  "联系站长领码": "DM for Code",
  "专属邀请码": "Invite Code",
  "专属链接 + 邀请码": "Link + Invite Code",
  "查看福利详情 (个人返利 / 系统返利 / 注意事项)": "View Reward Details (Personal / Official / Notes)",
  "个人返利": "Personal Rebate",
  "系统返利": "Official Bonus",
  "注意事项": "Important Notes",
  "我已了解（先联系站长再操作）": "Got It (Contact Owner First)",
  "返回开户福利": "Back to Rewards",
  "众安银行 (ZA Bank)": "ZA Bank",
  "平安数字银行 (PAObank)": "PAObank",
  "盈立证券 (uSMART HK)": "uSMART HK",
  "腾达证券 (GigaMoney)": "GigaMoney",
  "复星国际证券 (星财富)": "Fosun Wealth",
  "蚂蚁银行 (澳门)": "Ant Bank (Macao)",

  // 常见问答页
  "互动问答": "Community Q&A",
  "我要提问": "Ask a Question",
  "发布问题": "Post Question",
  "提交回答": "Post Answer",
  "暂无回答，欢迎补充你的实操经验！": "No answers yet — share your experience!",
  "问题已发布！欢迎大家一起来解答": "Question posted! Thanks for asking.",
  "回答已提交，感谢分享！": "Answer posted! Thanks for sharing.",
  "写下你的回答或避坑提醒...": "Write your answer or tip...",
  "你的昵称（选填）": "Nickname (optional)",
  "描述你的问题，例如：去汇丰线下开户需要带什么？": "Describe your question, e.g., What documents are needed for HSBC in-branch?",
  "搜索常见问题...": "Search FAQ...",
  "展开宽屏模式": "Expand Wide View",
  "收起宽屏模式": "Mobile Width",
  "关闭": "Close",
  "取消": "Cancel",
  "确定": "Confirm"
};

const EN_TERMS = [
  ["中银香港 (BOCHK)", "BOCHK"],
  ["汇丰香港 (HSBC)", "HSBC HK"],
  ["恒生银行 (Hang Seng)", "Hang Seng Bank"],
  ["渣打银行 (Standard Chartered)", "Standard Chartered HK"],
  ["花旗银行 (Citi HK)", "Citibank HK"],
  ["工银亚洲 (ICBC Asia)", "ICBC Asia"],
  ["建行亚洲 (CCB Asia)", "CCB Asia"],
  ["招行永隆 (CMB Wing Lung)", "CMB Wing Lung"],
  ["信银国际 (CNCBI)", "CNCBI"],
  ["大象银行 (EleBank)", "EleBank"],
  ["平安数字银行 (PAObank)", "PAObank"],
  ["众安银行 (ZA Bank)", "ZA Bank"],
  ["蚂蚁银行(香港)", "Ant Bank (HK)"],
  ["蚂蚁银行(澳门)", "Ant Bank (Macao)"],
  ["致富证券 (Chief 致富通)", "Chief Securities"],
  ["贝塔国际证券 (Beta Int'l)", "Beta Int'l Securities"],
  ["复星国际证券 (星财富)", "Fosun Wealth"],
  ["腾达证券 (GigaMoney)", "GigaMoney"],
  ["盈立证券 (uSMART HK)", "uSMART HK"],
  ["长桥证券 (Longbridge)", "Longbridge"],
  ["富途牛牛 (Futu)", "Futu HK"],
  ["老虎证券 (Tiger)", "Tiger Brokers"],
  ["盈透证券 (IBKR)", "Interactive Brokers"],
  ["中国工商银行", "ICBC"],
  ["中国银行", "BOC"],
  ["招商银行", "CMB"],
  ["中国农业银行", "ABC"],
  ["中国建设银行", "CCB"],
  ["交通银行", "BoCom"],
  ["个人返利最高", "Max Rebate"],
  ["个人返利", "Personal Rebate"],
  ["系统返利", "Official Bonus"],
  ["港股终生免佣", "HK $0 Comm"],
  ["美股终生免佣", "US $0 Comm"],
  ["免管理费", "No Monthly Fee"],
  ["官网支持内地居民", "Official Mainland Access"],
  ["官网支持内地访客", "Mainland Visitor Eligible"],
  ["纯线上在港App直开", "100% Online in HK"],
  ["在港线上直开", "Online in HK"],
  ["线下分行双通道", "Online & Branch"],
  ["管理费", "Monthly Fee"],
  ["手续费", "Fee"],
  ["平台费", "Platform Fee"],
  ["港币", "HKD"],
  ["港元", "HKD"],
  ["人民币", "RMB"],
  ["美元", "USD"],
  ["实体银行", "Traditional"],
  ["数字银行", "Digital"],
  ["全部银行", "All Banks"],
  ["全部券商", "All Brokers"],
  ["看攻略", "Guide"],
  ["试算费率", "Fee Calc"],
  ["热门卡", "Cards"],
  ["张", " cards"],
  ["全部", "All"]
];

function convertZhCNToHK(text) {
  if (!text) return text;
  let out = text;
  for (let i = 0; i < HK_PHRASES.length; i++) {
    const [s, t] = HK_PHRASES[i];
    if (out.includes(s)) out = out.split(s).join(t);
  }
  let res = "";
  for (let i = 0; i < out.length; i++) {
    const ch = out[i];
    res += S2T_MAP[ch] || ch;
  }
  return res;
}

function convertZhCNToEN(text) {
  if (!text) return text;
  const trimmed = text.trim();
  if (!trimmed) return text;
  if (EN_EXACT[trimmed]) {
    return text.replace(trimmed, EN_EXACT[trimmed]);
  }
  // Pattern match common dynamic badges
  const mBanks = trimmed.match(/^全部银行\s*\((\d+)\)$/);
  if (mBanks) return text.replace(trimmed, `All Banks (${mBanks[1]})`);
  const mPhys = trimmed.match(/^实体银行\s*\((\d+)\)$/);
  if (mPhys) return text.replace(trimmed, `Traditional (${mPhys[1]})`);
  const mDig = trimmed.match(/^数字银行\s*\((\d+)\)$/);
  if (mDig) return text.replace(trimmed, `Digital (${mDig[1]})`);
  const mBrokers = trimmed.match(/^全部券商\s*\((\d+)\)$/);
  if (mBrokers) return text.replace(trimmed, `All Brokers (${mBrokers[1]})`);
  const mAll = trimmed.match(/^全部\s*\((\d+)\)$/);
  if (mAll) return text.replace(trimmed, `All (${mAll[1]})`);
  const mSteps = trimmed.match(/^展开详细开户步骤\s*\(共\s*(\d+)\s*步\)$/);
  if (mSteps) return text.replace(trimmed, `Expand Steps (${mSteps[1]} steps)`);
  const mHideSteps = trimmed.match(/^收起详细开户步骤\s*\(共\s*(\d+)\s*步\)$/);
  if (mHideSteps) return text.replace(trimmed, `Collapse Steps (${mHideSteps[1]} steps)`);
  const mReady = trimmed.match(/^已备齐\s*(\d+\/\d+)\s*\((\d+%)\)$/);
  if (mReady) return text.replace(trimmed, `Ready ${mReady[1]} (${mReady[2]})`);
  const mCards = trimmed.match(/^(\d+)\s*张$/);
  if (mCards) return text.replace(trimmed, `${mCards[1]} cards`);
  const mRebateMax = trimmed.match(/^最高\s*(\d+)$/);
  if (mRebateMax) return text.replace(trimmed, `Max ${mRebateMax[1]}`);

  let out = text;
  // Translate embedded Chinese terms cleanly while keeping URLs/codes intact
  if (/[\u4e00-\u9fa5]/.test(out) && !/^https?:\/\//.test(trimmed)) {
    for (let i = 0; i < EN_TERMS.length; i++) {
      const [zh, en] = EN_TERMS[i];
      if (out.includes(zh)) out = out.split(zh).join(en);
    }
  }
  return out;
}

export function translateText(text, lang = currentLang) {
  if (!text || lang === "zh-CN") return text;
  if (lang === "zh-HK") return convertZhCNToHK(text);
  if (lang === "en") return convertZhCNToEN(text);
  return text;
}

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "TEXTAREA"]);
const TRANSLATABLE_ATTRS = ["placeholder", "title", "aria-label"];

function translateElementAttrs(el, lang) {
  if (!el || el.nodeType !== 1) return;
  let saved = originalAttrMap.get(el);
  if (!saved) {
    saved = {};
    for (const attr of TRANSLATABLE_ATTRS) {
      if (el.hasAttribute(attr)) saved[attr] = el.getAttribute(attr);
    }
    originalAttrMap.set(el, saved);
  }
  for (const attr of Object.keys(saved)) {
    const raw = saved[attr];
    if (raw == null) continue;
    const next = lang === "zh-CN" ? raw : translateText(raw, lang);
    if (el.getAttribute(attr) !== next) {
      el.setAttribute(attr, next);
    }
  }
}

function translateSubtree(root, lang) {
  if (!root) return;
  if (root.nodeType === 1) {
    if (SKIP_TAGS.has(root.tagName) || root.hasAttribute("data-no-i18n")) return;
    translateElementAttrs(root, lang);
  }
  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
    {
      acceptNode(node) {
        if (node.nodeType === 1) {
          if (SKIP_TAGS.has(node.tagName) || node.hasAttribute("data-no-i18n")) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
        if (node.nodeType === 3) {
          const p = node.parentElement;
          if (!p || SKIP_TAGS.has(p.tagName) || p.closest("[data-no-i18n]")) {
            return NodeFilter.FILTER_REJECT;
          }
          if (!node.nodeValue || !node.nodeValue.trim()) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_SKIP;
      }
    }
  );

  let node;
  while ((node = walker.nextNode())) {
    if (node.nodeType === 1) {
      translateElementAttrs(node, lang);
    } else if (node.nodeType === 3) {
      let raw = originalTextMap.get(node);
      if (raw === undefined) {
        raw = node.nodeValue;
        originalTextMap.set(node, raw);
      }
      const next = lang === "zh-CN" ? raw : translateText(raw, lang);
      if (node.nodeValue !== next) {
        node.nodeValue = next;
      }
    }
  }
}

export function applyLanguage(lang, persist = true) {
  if (!SUPPORTED_LANGS.some((l) => l.id === lang)) lang = "zh-CN";
  currentLang = lang;
  const meta = getLangMeta(lang);
  document.documentElement.setAttribute("lang", meta.htmlLang);
  document.documentElement.setAttribute("data-lang", lang);
  if (persist) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {}
  }

  // Update page <title>
  if (lang === "en") {
    document.title = "shorefast · HK & MO Banking & Broker Guide";
  } else if (lang === "zh-HK") {
    document.title = "shorefast · 港澳銀行 & 港美券商實操指南";
  } else {
    document.title = "shorefast · 港澳银行 & 港美券商实操指南";
  }

  // Update header badge label
  const shortEl = document.getElementById("lang-toggle-short");
  if (shortEl) shortEl.textContent = meta.short;

  // Update active state in dropdown
  document.querySelectorAll(".lang-menu-item").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang-id") === lang);
  });

  // Translate entire document body safely
  isApplying = true;
  try {
    translateSubtree(document.body, lang);
  } finally {
    isApplying = false;
  }
}

export function initI18nObserver() {
  applyLanguage(currentLang, false);
  if (observer) observer.disconnect();
  observer = new MutationObserver((mutations) => {
    if (isApplying || currentLang === "zh-CN") return;
    isApplying = true;
    try {
      for (const m of mutations) {
        if (m.type === "childList") {
          for (const added of m.addedNodes) {
            if (added.nodeType === 1) {
              translateSubtree(added, currentLang);
            } else if (added.nodeType === 3 && added.nodeValue?.trim()) {
              const p = added.parentElement;
              if (p && !SKIP_TAGS.has(p.tagName) && !p.closest("[data-no-i18n]")) {
                if (!originalTextMap.has(added)) originalTextMap.set(added, added.nodeValue);
                const raw = originalTextMap.get(added);
                const next = translateText(raw, currentLang);
                if (added.nodeValue !== next) added.nodeValue = next;
              }
            }
          }
        } else if (m.type === "characterData" && m.target?.nodeType === 3) {
          const p = m.target.parentElement;
          if (p && !SKIP_TAGS.has(p.tagName) && !p.closest("[data-no-i18n]")) {
            // Only record original text if node was never seen before — NEVER overwrite with translated text!
            if (!originalTextMap.has(m.target)) {
              originalTextMap.set(m.target, m.target.nodeValue);
              const next = translateText(m.target.nodeValue, currentLang);
              if (m.target.nodeValue !== next) m.target.nodeValue = next;
            }
          }
        }
      }
    } finally {
      isApplying = false;
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
}
