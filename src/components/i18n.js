/**
 * shorefast 三语国际化引擎 (简体中文 zh-CN / 繁體中文（香港） zh-HK / English en)
 *
 * 设计要点：
 * 1. 使用 WeakMap 记录每个节点/属性的原始简体文本，切换任何语言后均能 100% 无损还原。
 * 2. 繁體中文（香港）：内置香港金融术语短语映射 + 高频简繁字对照表，确保全站长文自动地道港繁化。
 * 3. English：内置全站 UI 精准整句词典 + 银行/券商/金融高频术语替换，保留代码/链接/邀请码/数字金额原样。
 * 4. 内置 MutationObserver 自动跟随路由切换、筛选刷新、弹窗和 Toast 实时翻译。
 */

import { EN_EXACT, EN_TERMS } from "../data/en_dict.js?v=9.6";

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

const SORTED_EN_TERMS = [...EN_TERMS].sort((a, b) => b[0].length - a[0].length);

function translateSegmentEN(seg) {
  const t = seg.trim();
  if (!t) return seg;
  if (EN_EXACT[t]) return seg.replace(t, EN_EXACT[t]);

  // Dynamic numeric/count patterns
  const patterns = [
    [/^全部银行\s*\((\d+)\)$/, (_, n) => `All Banks (${n})`],
    [/^实体银行\s*\((\d+)\)$/, (_, n) => `Traditional (${n})`],
    [/^数字银行\s*\((\d+)\)$/, (_, n) => `Digital (${n})`],
    [/^全部券商\s*\((\d+)\)$/, (_, n) => `All Brokers (${n})`],
    [/^全部\s*\((\d+)\)$/, (_, n) => `All (${n})`],
    [/^展开详细开户步骤\s*\(共\s*(\d+)\s*步\)$/, (_, n) => `Expand Steps (${n} steps)`],
    [/^收起详细开户步骤\s*\(共\s*(\d+)\s*步\)$/, (_, n) => `Collapse Steps (${n} steps)`],
    [/^已备齐\s*(\d+\/\d+)\s*\((\d+%)\)$/, (_, a, b) => `Ready ${a} (${b})`],
    [/^查看回答[（(](\d+)\s*条[)）]并参与回复$/, (_, n) => `View ${n} answer(s) & reply`],
    [/^(\d+)\s*张$/, (_, n) => `${n} cards`],
    [/^最高\s*(\d+)$/, (_, n) => `Max ${n}`],
    [/^汇1万需\s*(¥[\d,.]+)$/, (_, amt) => `HK$10k ≈ ${amt}`],
    [/^参考\s*([\d.]+)\s*·\s*单笔最高\s*(¥[\d,]+)\s*[（(]等值[)）]$/, (_, r, m) => `Ref ${r} · Max ${m}/txn`],
    [/^官网\+盘中\s*([\d:]+)\s*·\s*([\d.]+)$/, (_, tm, r) => `Live ${tm} · ${r}`],
    [/^满1万免\s*\(否则HK\$100\/月\)$/, () => `Waived ≥HK$10k (else HK$100/mo)`],
    [/^基准\s*([\d.]+)$/, (_, r) => `Mid ${r}`],
    [/^约\s*(¥[\d,.]+)\s*\(([\d.]+%)\)$/, (_, amt, pct) => `≈ ${amt} (${pct})`],
    [/^(\d+)\s*大主流港美券商$/, (_, n) => `${n} Major HK & US Brokers`],
    [/^HK\$(\d+)万$/, (_, n) => `HK$${n}0k`]
  ];
  for (const [re, fn] of patterns) {
    if (re.test(t)) return seg.replace(t, t.replace(re, fn));
  }

  let out = seg;
  // For short UI labels / badges (<= 22 chars), apply term glossary cleanly;
  // for long prose paragraphs without an exact match, avoid ugly half-English splicing.
  if (t.length <= 24 && /[\u4e00-\u9fa5]/.test(out) && !/^https?:\/\//.test(t)) {
    for (let i = 0; i < SORTED_EN_TERMS.length; i++) {
      const [zh, en] = SORTED_EN_TERMS[i];
      if (out.includes(zh)) out = out.split(zh).join(en);
    }
  }
  return out;
}

function convertZhCNToEN(text) {
  if (!text) return text;
  const trimmed = text.trim();
  if (!trimmed) return text;
  if (EN_EXACT[trimmed]) {
    return text.replace(trimmed, EN_EXACT[trimmed]);
  }
  const directPattern = translateSegmentEN(text);
  if (directPattern !== text && !/[\u4e00-\u9fa5]/.test(directPattern)) {
    return directPattern;
  }
  // Segment-by-segment lookup for composite strings separated by " · " or " / "
  if (text.includes(" · ") || text.includes(" / ")) {
    const parts = text.split(/( · | \/ )/);
    const mapped = parts.map((p) => (p === " · " || p === " / " ? p : translateSegmentEN(p))).join("");
    if (mapped !== text) return mapped;
  }
  return directPattern;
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
