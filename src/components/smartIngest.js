import { Icons } from "./icons.js?v=6.0";
import { BANKS_DATA } from "../data/banks.data.js?v=6.0";
import { BROKERS_DATA } from "../data/brokers.data.js?v=6.0";
import { showToast, copyText, renderRealLogo } from "./ui.js?v=6.0";

const LOCAL_STORAGE_KEY = "hk_fin_smart_ingestions_v6";

/**
 * 17家港澳银行 + 11家香港券商多维别名与口语昵称识别词典
 */
const ENTITY_MATCHERS = [
  // 港澳银行 (17家)
  { type: "bank", id: "bochk", name: "中银香港", keywords: ["中银香港", "香港中银", "bochk", "中银快汇", "自在理财", "中银卡"] },
  { type: "bank", id: "hsbc", name: "汇丰香港", keywords: ["汇丰", "hsbc", "蓝狮子", "红狮子", "汇丰one", "卓越理财", "premier", "pulse卡"] },
  { type: "bank", id: "zabank", name: "众安银行", keywords: ["众安", "za bank", "zabank", "za card", "zacard", "众安银行"] },
  { type: "bank", id: "paobank", name: "平安数字银行", keywords: ["平安数字", "paobank", "pao bank", "平安虚拟银行", "香港平安银行"] },
  { type: "bank", id: "antbank_mo", name: "蚂蚁银行(澳门)", keywords: ["澳门蚂蚁", "蚂蚁银行澳门", "蚂蚁银行(澳门)", "蚂蚁银行（澳门）", "ant bank macao", "赴澳开户"] },
  { type: "bank", id: "antbank", name: "蚂蚁银行(香港)", keywords: ["蚂蚁银行香港", "蚂蚁银行(香港)", "蚂蚁银行（香港）", "香港蚂蚁", "ant bank hk", "余额+", "餘額+", "paylater"] },
  { type: "bank", id: "hangseng", name: "恒生银行", keywords: ["恒生", "hang seng", "hangseng", "优进理财", "优越理财"] },
  { type: "bank", id: "icbca", name: "工银亚洲", keywords: ["工银亚洲", "工亚", "icbc asia", "工银速汇", "e账通", "香港工行"] },
  { type: "bank", id: "ccba", name: "建行亚洲", keywords: ["建行亚洲", "建亚", "建银亚洲", "ccb asia", "智富通", "香港建行"] },
  { type: "bank", id: "cmbwl", name: "招商永隆", keywords: ["招商永隆", "永隆", "一点通", "wing lung", "香港招行"] },
  { type: "bank", id: "sc", name: "渣打香港", keywords: ["渣打", "standard chartered", "sc mobile", "优先理财", "快易理财"] },
  { type: "bank", id: "welab", name: "汇立银行", keywords: ["汇立", "welab", "we lab"] },
  { type: "bank", id: "elebank", name: "大象银行", keywords: ["大象银行", "象象银行", "elebank", "天星银行", "airstar"] },
  { type: "bank", id: "cncbi", name: "信银国际", keywords: ["信银国际", "中信国际", "中信银行国际", "inmotion", "动感银行", "gba信用卡", "gba卡"] },
  { type: "bank", id: "dahsing", name: "大新银行", keywords: ["大新银行", "大新", "dah sing", "优易理财", "328营商"] },
  { type: "bank", id: "dbs", name: "星展香港", keywords: ["星展", "dbs", "丰盛理财", "digibank"] },
  { type: "bank", id: "citi", name: "花旗香港", keywords: ["花旗", "citibank", "citigold", "citi plus"] },

  // 香港券商 (11家)
  { type: "broker", id: "usmart", name: "盈立证券", keywords: ["盈立", "盈利证券", "usmart"] },
  { type: "broker", id: "fosun", name: "复星国际证券", keywords: ["复星证券", "复星国际证券", "星财富", "复星财富", "fotech"] },
  { type: "broker", id: "futu", name: "富途牛牛", keywords: ["富途", "牛牛", "futu"] },
  { type: "broker", id: "longbridge", name: "长桥证券", keywords: ["长桥", "longbridge", "portai"] },
  { type: "broker", id: "tiger", name: "老虎证券", keywords: ["老虎证券", "老虎国际", "tiger brokers", "itiger"] },
  { type: "broker", id: "ibkr", name: "盈透 IBKR", keywords: ["盈透", "ibkr", "interactive brokers"] },
  { type: "broker", id: "valuable", name: "华盛通", keywords: ["华盛", "华盛通", "valuable capital"] },
  { type: "broker", id: "huatai", name: "涨乐全球通", keywords: ["涨乐全球通", "华泰国际", "华泰香港", "v+会员"] },
  { type: "broker", id: "victory", name: "胜利证券", keywords: ["胜利证券", "victoryx", "victory sec"] },
  { type: "broker", id: "pingansec", name: "平安证券(香港)", keywords: ["平安证券香港", "平安证券(香港)", "中国平安证券"] },
  { type: "broker", id: "elephantsec", name: "大象证券", keywords: ["大象证券", "大象财富", "光证"] }
];

let runtimeIngestions = [];
let backendAvailable = false;

export function getIngestionsForTarget(targetType, targetId) {
  return runtimeIngestions.filter((x) => x.targetType === targetType && x.targetId === targetId);
}

export function getAllIngestions() {
  return runtimeIngestions;
}

export async function initSmartIngestStore(onUpdated) {
  try {
    const localRaw = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "[]");
    if (Array.isArray(localRaw)) runtimeIngestions = localRaw;
  } catch {
    runtimeIngestions = [];
  }

  // 尝试同步本地 Python 服务持久化的 custom_ingestions.json（兼顾静态 GitHub Pages 直接读取 JSON 文件）
  try {
    const res = await fetch("./api/ingestions", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data?.ok && Array.isArray(data.items)) {
        backendAvailable = true;
        const mergedMap = new Map();
        [...data.items, ...runtimeIngestions].forEach((item) => {
          if (item?.id) mergedMap.set(item.id, item);
        });
        runtimeIngestions = Array.from(mergedMap.values());
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(runtimeIngestions));
        if (onUpdated) onUpdated();
        return;
      }
    }
  } catch {}

  try {
    const staticRes = await fetch("./src/data/custom_ingestions.json?v=6.0");
    if (staticRes.ok) {
      const arr = await staticRes.json();
      if (Array.isArray(arr) && arr.length > 0) {
        const mergedMap = new Map();
        [...arr, ...runtimeIngestions].forEach((item) => {
          if (item?.id) mergedMap.set(item.id, item);
        });
        runtimeIngestions = Array.from(mergedMap.values());
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(runtimeIngestions));
        if (onUpdated) onUpdated();
      }
    }
  } catch {}
}

/**
 * 核心自然语言要素提取器：从小红书/抖音标题、分享文案与补充字幕中自动拆解银行/券商开户要素
 */
export function analyzeFinancialContent(combinedText, sourceUrl = "", platform = "web") {
  const clean = (combinedText || "").replace(/\s+/g, " ").trim();
  const lower = clean.toLowerCase();

  // 1. 匹配机构（按命中关键词权重排序）
  let bestMatch = null;
  let bestScore = 0;
  for (const ent of ENTITY_MATCHERS) {
    let score = 0;
    for (const kw of ent.keywords) {
      const kl = kw.toLowerCase();
      if (lower.includes(kl)) {
        score += kl.length >= 4 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = ent;
    }
  }

  if (!bestMatch) {
    // 默认兜底给当前最热门的中银香港，用户可在下拉框一键切换任意银行或券商
    bestMatch = ENTITY_MATCHERS[0];
  }

  // 2. 分句清洗（过滤分享口令尾巴如“复制打开抖音/小红书看看...”）
  const rawSentences = (combinedText || "")
    .split(/[\n\r。！？；!?;]+/)
    .map((s) =>
      s
        .replace(/https?:\/\/[^\s]+/g, "")
        .replace(/复制打开(?:抖音|小红书).*$/g, "")
        .replace(/^\d+\.\d+\s+[A-Za-z0-9:/@]+\s*/g, "")
        .trim()
    )
    .filter((s) => s.length >= 6 && s.length <= 220);

  const pros = [];
  const cons = [];
  const materials = [];
  const steps = [];
  let openModeHint = "";

  for (const s of rawSentences) {
    if (/(必须线下|仅限线下|线上已关|线上关闭|线上预审|线下激活|赴港激活|赴澳|内地见证|自助机)/.test(s) && !openModeHint) {
      openModeHint = s;
    }
    if (/(避坑|注意|缺点|被拒|管理费|月费|不退|不支持|不能|限额|门槛|卡住|扣费|冻结|暂停)/.test(s)) {
      if (cons.length < 5) cons.push(s);
      continue;
    }
    if (/(身份证|通行证|护照|小白条|出入境|12367|地址证明|账单|流水|存量证明|资产证明|漫游|nfc)/i.test(s)) {
      if (materials.length < 4) materials.push(s);
      continue;
    }
    if (/(第一步|第二步|第三步|步骤|流程|预约|打开app|点击|上传|激活|输入邀请码|客服)/i.test(s)) {
      if (steps.length < 5) steps.push(s);
      continue;
    }
    if (/(免管理费|0管理费|免手续费|回赠|返现|秒批|免费|高息|免佣|划算|优势|优点|好开|丝滑)/.test(s)) {
      if (pros.length < 5) pros.push(s);
      continue;
    }
    // 其余有效实操长句归入实操步骤/补充要点
    if (steps.length < 4) {
      steps.push(s);
    }
  }

  if (pros.length === 0 && cons.length === 0 && materials.length === 0 && steps.length === 0 && clean.length > 0) {
    steps.push(clean.slice(0, 180));
  }

  const platformLabel =
    platform === "xiaohongshu" || /xiaohongshu|xhslink|小红书/i.test(combinedText + sourceUrl)
      ? "小红书实测笔记"
      : platform === "douyin" || /douyin|抖音/i.test(combinedText + sourceUrl)
      ? "抖音实操视频"
      : "社媒链接实测";

  return {
    matchedEntity: bestMatch,
    confidenceMatched: bestScore > 0,
    platformLabel,
    sourceUrl,
    openModeHint,
    pros,
    cons,
    materials,
    steps
  };
}

/**
 * 在银行或券商详情页渲染「小红书 / 抖音智能识别动态改进」区块
 */
export function renderIngestedUpdatesSection(targetType, targetId) {
  const list = getIngestionsForTarget(targetType, targetId);
  if (list.length === 0) return "";

  return `
    <section class="lg-surface section-card" style="border:1px solid rgba(0,196,125,0.35);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
        <h3 class="section-title" style="margin:0;">
          ${Icons.sparkles} 社媒实测动态补充 (${list.length}条)
        </h3>
        <button class="lg-btn" style="padding:5px 10px;font-size:11.5px;" data-open-smart-ingest="${targetType}:${targetId}">
          + 继续导入链接
        </button>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;">
        ${list
          .map(
            (item) => `
          <div style="padding:12px;border-radius:14px;background:var(--za-green-soft);position:relative;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
              <span class="tag-badge badge-emerald">${item.platformLabel} · ${item.dateStr || "最新"}</span>
              <div style="display:flex;align-items:center;gap:8px;">
                ${
                  item.sourceUrl
                    ? `<a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer" style="font-size:11px;color:var(--za-green-dark);font-weight:700;text-decoration:none;">原链接 ↗</a>`
                    : ""
                }
                <button
                  class="icon-pill"
                  style="width:24px;height:24px;font-size:11px;"
                  title="删除该条补充"
                  data-delete-ingestion="${item.id}"
                >✕</button>
              </div>
            </div>

            ${
              item.openModeHint
                ? `<div style="padding:7px 10px;border-radius:10px;background:rgba(245,158,11,0.14);font-size:12px;font-weight:700;margin-bottom:6px;">
                    🔔 开户渠道动态：${item.openModeHint}
                   </div>`
                : ""
            }

            ${
              item.pros?.length
                ? `<div style="font-size:12px;line-height:1.52;margin-bottom:5px;">
                    <strong style="color:var(--za-green-dark);">✅ 新增亮点：</strong>
                    <ul style="margin:3px 0 0;padding-left:17px;">${item.pros.map((p) => `<li>${p}</li>`).join("")}</ul>
                   </div>`
                : ""
            }
            ${
              item.cons?.length
                ? `<div style="font-size:12px;line-height:1.52;margin-bottom:5px;">
                    <strong style="color:var(--accent-rose);">⚠️ 最新避坑：</strong>
                    <ul style="margin:3px 0 0;padding-left:17px;">${item.cons.map((c) => `<li>${c}</li>`).join("")}</ul>
                   </div>`
                : ""
            }
            ${
              item.materials?.length
                ? `<div style="font-size:12px;line-height:1.52;margin-bottom:5px;">
                    <strong>📋 材料补充：</strong>
                    <ul style="margin:3px 0 0;padding-left:17px;">${item.materials.map((m) => `<li>${m}</li>`).join("")}</ul>
                   </div>`
                : ""
            }
            ${
              item.steps?.length
                ? `<div style="font-size:12px;line-height:1.52;">
                    <strong>⚡ 实操要点：</strong>
                    <ul style="margin:3px 0 0;padding-left:17px;">${item.steps.map((s) => `<li>${s}</li>`).join("")}</ul>
                   </div>`
                : ""
            }
          </div>
        `
          )
          .join("")}
      </div>
    </section>
  `;
}

export async function deleteIngestionById(id, onUpdated) {
  runtimeIngestions = runtimeIngestions.filter((x) => x.id !== id);
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(runtimeIngestions));
  try {
    await fetch("./api/delete-ingestion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
  } catch {}
  showToast("已移除该条动态补充");
  if (onUpdated) onUpdated();
}

/**
 * 打开「小红书 / 抖音链接智能识别并改进网站」交互弹窗
 */
export function openSmartIngestModal(presetTarget = "", onAppliedCallback = null) {
  const root = document.getElementById("modal-root");
  if (!root) return;

  const allOptionsHtml = [
    `<optgroup label="港澳银行 (${BANKS_DATA.length}家)">`,
    ...BANKS_DATA.map(
      (b) =>
        `<option value="bank:${b.id}" ${presetTarget === `bank:${b.id}` ? "selected" : ""}>🏦 ${b.shortName} (${b.name})</option>`
    ),
    `</optgroup>`,
    `<optgroup label="香港券商 (${BROKERS_DATA.length}家)">`,
    ...BROKERS_DATA.map(
      (br) =>
        `<option value="broker:${br.id}" ${presetTarget === `broker:${br.id}` ? "selected" : ""}>📈 ${br.shortName} (${br.name})</option>`
    ),
    `</optgroup>`
  ].join("");

  root.innerHTML = `
    <div class="modal-overlay" id="smart-ingest-overlay">
      <div class="lg-surface modal-sheet" style="max-height:88vh;overflow-y:auto;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <span class="tag-badge badge-emerald">${Icons.sparkles} 小红书 / 抖音智能识别改进器</span>
          <button class="icon-pill" id="close-ingest-modal" aria-label="关闭" style="width:30px;height:30px;font-size:14px;">✕</button>
        </div>

        <h3 style="margin:0 0 5px;font-size:17px;">粘贴笔记 / 视频链接 · 自动改进网站</h3>
        <p style="margin:0 0 12px;font-size:12px;color:var(--text-secondary);line-height:1.5;">
          支持直接粘贴<strong>小红书分享口令/链接</strong>或<strong>抖音分享口令/链接</strong>，自动识别对应的港澳银行或香港券商，提取开户变动、优点、避坑、材料与步骤并实时写入本站${
            backendAvailable ? "（已连接本地 D 盘持久化引擎，自动同步离线版）" : ""
          }。
        </p>

        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:12px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:700;margin-bottom:5px;">
              1. 粘贴小红书笔记链接 / 抖音视频分享口令
            </label>
            <textarea
              id="ingest-link-input"
              rows="3"
              placeholder="例如：4.87 复制打开抖音看看【工银亚洲最新开户实测...】https://v.douyin.com/xxxx/ 或 http://xhslink.com/a/xxxx"
              style="width:100%;box-sizing:border-box;border-radius:14px;border:1px solid var(--divider-color);padding:10px 12px;font-size:12.5px;background:var(--bg-primary);color:var(--text-primary);font-family:inherit;resize:vertical;"
            ></textarea>
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:700;margin-bottom:5px;">
              2. 补充正文 / 字幕 / 评论区实操要点（可选，识别更精准）
            </label>
            <textarea
              id="ingest-extra-input"
              rows="3"
              placeholder="若链接受平台登录墙保护，可顺手将笔记正文或视频核心字幕粘贴在此，系统将自动按优缺点/材料/步骤拆解..."
              style="width:100%;box-sizing:border-box;border-radius:14px;border:1px solid var(--divider-color);padding:10px 12px;font-size:12.5px;background:var(--bg-primary);color:var(--text-primary);font-family:inherit;resize:vertical;"
            ></textarea>
          </div>

          <button class="lg-btn lg-btn-primary" id="run-smart-parse-btn" style="width:100%;padding:11px;justify-content:center;font-size:13.5px;">
            ${Icons.sparkles} 立即智能识别银行/证券要素
          </button>
        </div>

        <div id="ingest-preview-stage" style="display:none;border-top:1px solid var(--divider-color);padding-top:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <strong style="font-size:13.5px;">🎯 识别结果预览（可修改确认）</strong>
            <span id="ingest-source-badge" class="tag-badge badge-indigo">识别成功</span>
          </div>

          <div id="ingest-gated-tip" style="display:none;padding:8px 10px;border-radius:10px;background:rgba(245,158,11,0.12);font-size:11.5px;color:var(--text-secondary);margin-bottom:10px;line-height:1.45;"></div>

          <div style="margin-bottom:9px;">
            <label style="display:block;font-size:11.5px;font-weight:700;margin-bottom:4px;">对应港澳银行 / 香港券商</label>
            <select
              id="ingest-target-select"
              style="width:100%;border-radius:12px;border:1px solid var(--divider-color);padding:9px 10px;font-size:13px;background:var(--bg-primary);color:var(--text-primary);font-weight:700;"
            >
              ${allOptionsHtml}
            </select>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
            <div>
              <label style="display:block;font-size:11.5px;font-weight:700;margin-bottom:3px;">🔔 开户方式/渠道最新变动（选填）</label>
              <input id="ing-mode-input" type="text" placeholder="如：线上仅预审须60天内赴港激活 / 必须线下开户" style="width:100%;box-sizing:border-box;border-radius:10px;border:1px solid var(--divider-color);padding:8px 10px;font-size:12px;background:var(--bg-primary);color:var(--text-primary);" />
            </div>
            <div>
              <label style="display:block;font-size:11.5px;font-weight:700;margin-bottom:3px;">✅ 识别出的优点/福利（每行一条）</label>
              <textarea id="ing-pros-input" rows="2" style="width:100%;box-sizing:border-box;border-radius:10px;border:1px solid var(--divider-color);padding:8px 10px;font-size:12px;background:var(--bg-primary);color:var(--text-primary);font-family:inherit;"></textarea>
            </div>
            <div>
              <label style="display:block;font-size:11.5px;font-weight:700;margin-bottom:3px;">⚠️ 识别出的避坑/缺点/门槛（每行一条）</label>
              <textarea id="ing-cons-input" rows="2" style="width:100%;box-sizing:border-box;border-radius:10px;border:1px solid var(--divider-color);padding:8px 10px;font-size:12px;background:var(--bg-primary);color:var(--text-primary);font-family:inherit;"></textarea>
            </div>
            <div>
              <label style="display:block;font-size:11.5px;font-weight:700;margin-bottom:3px;">📋 识别出的必备材料补充（每行一条）</label>
              <textarea id="ing-mats-input" rows="2" style="width:100%;box-sizing:border-box;border-radius:10px;border:1px solid var(--divider-color);padding:8px 10px;font-size:12px;background:var(--bg-primary);color:var(--text-primary);font-family:inherit;"></textarea>
            </div>
            <div>
              <label style="display:block;font-size:11.5px;font-weight:700;margin-bottom:3px;">⚡ 识别出的开户步骤/实操技巧（每行一条）</label>
              <textarea id="ing-steps-input" rows="2" style="width:100%;box-sizing:border-box;border-radius:10px;border:1px solid var(--divider-color);padding:8px 10px;font-size:12px;background:var(--bg-primary);color:var(--text-primary);font-family:inherit;"></textarea>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:8px;">
            <button class="lg-btn lg-btn-primary" id="apply-ingest-btn" style="padding:11px;justify-content:center;">
              🚀 一键写入并改进网站
            </button>
            <button class="lg-btn" id="copy-ingest-json-btn" style="padding:11px;justify-content:center;">
              ${Icons.copy} 复制摘要
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  let parsedMetaUrl = "";
  let parsedPlatformLabel = "社媒链接实测";

  const closeModal = () => {
    root.innerHTML = "";
  };
  document.getElementById("close-ingest-modal")?.addEventListener("click", closeModal);
  document.getElementById("smart-ingest-overlay")?.addEventListener("click", (e) => {
    if (e.target.id === "smart-ingest-overlay") closeModal();
  });

  document.getElementById("run-smart-parse-btn")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    const rawInput = document.getElementById("ingest-link-input")?.value.trim() || "";
    const extraText = document.getElementById("ingest-extra-input")?.value.trim() || "";
    if (!rawInput && !extraText) {
      showToast("请先粘贴小红书/抖音分享链接或笔记内容！");
      return;
    }

    btn.disabled = true;
    btn.innerHTML = "⏳ 正在解析链接并识别银行/券商...";

    let remoteTextParts = [rawInput, extraText];
    let resolvedUrl = (rawInput.match(/https?:\/\/[^\s<>\"'，。！？；）】\]]+/) || [""])[0];
    let platform = "web";
    let gatedHint = "";

    try {
      const res = await fetch("./api/parse-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rawInput, extraText })
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.ok && data.meta) {
          backendAvailable = true;
          resolvedUrl = data.meta.resolvedUrl || data.meta.inputUrl || resolvedUrl;
          platform = data.meta.platform || "web";
          gatedHint = data.meta.gatedHint || "";
          if (data.meta.title) remoteTextParts.push(data.meta.title);
          if (data.meta.description) remoteTextParts.push(data.meta.description);
          if (Array.isArray(data.meta.extraSnippets)) {
            remoteTextParts.push(...data.meta.extraSnippets);
          }
        }
      }
    } catch {}

    const analysis = analyzeFinancialContent(remoteTextParts.filter(Boolean).join("\n"), resolvedUrl, platform);
    parsedMetaUrl = analysis.sourceUrl;
    parsedPlatformLabel = analysis.platformLabel;

    const previewStage = document.getElementById("ingest-preview-stage");
    if (previewStage) previewStage.style.display = "block";

    const badgeEl = document.getElementById("ingest-source-badge");
    if (badgeEl) {
      badgeEl.textContent = `${analysis.platformLabel}${analysis.confidenceMatched ? " · 已自动匹配机构" : " · 请确认机构"}`;
    }

    const gatedEl = document.getElementById("ingest-gated-tip");
    if (gatedEl) {
      if (gatedHint) {
        gatedEl.style.display = "block";
        gatedEl.textContent = `ℹ️ ${gatedHint}`;
      } else {
        gatedEl.style.display = "none";
      }
    }

    const sel = document.getElementById("ingest-target-select");
    if (sel && (!presetTarget || analysis.confidenceMatched)) {
      sel.value = `${analysis.matchedEntity.type}:${analysis.matchedEntity.id}`;
    }

    document.getElementById("ing-mode-input").value = analysis.openModeHint || "";
    document.getElementById("ing-pros-input").value = analysis.pros.join("\n");
    document.getElementById("ing-cons-input").value = analysis.cons.join("\n");
    document.getElementById("ing-mats-input").value = analysis.materials.join("\n");
    document.getElementById("ing-steps-input").value = analysis.steps.join("\n");

    btn.disabled = false;
    btn.innerHTML = `${Icons.sparkles} 重新识别`;
    showToast(`已识别为【${analysis.matchedEntity.name}】相关内容！`);
  });

  const collectLines = (elId) =>
    (document.getElementById(elId)?.value || "")
      .split(/\r?\n/)
      .map((x) => x.trim())
      .filter(Boolean);

  document.getElementById("copy-ingest-json-btn")?.addEventListener("click", () => {
    const targetVal = document.getElementById("ingest-target-select")?.value || "bank:bochk";
    const summaryObj = {
      target: targetVal,
      source: parsedPlatformLabel,
      url: parsedMetaUrl,
      openModeHint: document.getElementById("ing-mode-input")?.value.trim() || "",
      pros: collectLines("ing-pros-input"),
      cons: collectLines("ing-cons-input"),
      materials: collectLines("ing-mats-input"),
      steps: collectLines("ing-steps-input")
    };
    copyText(JSON.stringify(summaryObj, null, 2), "结构化识别摘要已复制！");
  });

  document.getElementById("apply-ingest-btn")?.addEventListener("click", async () => {
    const targetVal = document.getElementById("ingest-target-select")?.value || "bank:bochk";
    const [targetType, targetId] = targetVal.split(":");
    const now = new Date();
    const entry = {
      id: `ing_${Date.now()}`,
      targetType,
      targetId,
      platformLabel: parsedPlatformLabel,
      sourceUrl: parsedMetaUrl,
      dateStr: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`,
      openModeHint: document.getElementById("ing-mode-input")?.value.trim() || "",
      pros: collectLines("ing-pros-input"),
      cons: collectLines("ing-cons-input"),
      materials: collectLines("ing-mats-input"),
      steps: collectLines("ing-steps-input")
    };

    if (
      !entry.openModeHint &&
      entry.pros.length === 0 &&
      entry.cons.length === 0 &&
      entry.materials.length === 0 &&
      entry.steps.length === 0
    ) {
      showToast("请至少保留一条识别内容再写入！");
      return;
    }

    runtimeIngestions = [entry, ...runtimeIngestions];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(runtimeIngestions));

    let savedToDisk = false;
    try {
      const res = await fetch("./api/save-ingestion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entry })
      });
      if (res.ok) {
        const d = await res.json();
        savedToDisk = Boolean(d?.ok);
      }
    } catch {}

    closeModal();
    showToast(
      savedToDisk
        ? "✅ 已永久写入 D 盘数据库并同步更新离线版与详情页！"
        : "✅ 已写入当前浏览器并实时改进对应详情页！"
    );

    const targetHash = targetType === "bank" ? `#/bank/${targetId}` : `#/broker/${targetId}`;
    if (window.location.hash === targetHash) {
      if (onAppliedCallback) onAppliedCallback();
    } else {
      window.location.hash = targetHash;
    }
  });
}
