import { Icons } from "./icons.js?v=8.2";
import { BANKS_DATA } from "../data/banks.data.js?v=8.2";
import { BROKERS_DATA } from "../data/brokers.data.js?v=8.2";
import { showToast, copyText } from "./ui.js?v=8.2";
import { escapeHtml, sanitizeSafeUrl } from "./securityGuard.js?v=8.2";

const LOCAL_STORAGE_KEY = "hk_fin_smart_ingestions_v6";
const DOUBAO_CHAT_URL = "https://www.doubao.com/chat/";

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

export async function initSmartIngestStore(onUpdated) {
  try {
    const localRaw = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || "[]");
    if (Array.isArray(localRaw)) runtimeIngestions = localRaw;
  } catch {
    runtimeIngestions = [];
  }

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
    const staticRes = await fetch("./src/data/custom_ingestions.json?v=7.0");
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
 * 构建发给「豆包 AI」的一键结构化提取指令
 */
export function buildDoubaoPrompt(rawLink) {
  const linkText = (rawLink || "").trim();
  return [
    "请帮我解析这条抖音/小红书链接里关于港澳银行或香港券商的最新开户、费用与实操信息，严格按以下 6 项简洁分条输出（不要废话，方便我直接导入网站）：",
    "【机构名称】：",
    "【开户方式变动】：",
    "【核心优点】：",
    "【避坑与缺点】：",
    "【必备材料】：",
    "【开户与激活步骤】：",
    "",
    linkText ? `链接/口令：\n${linkText}` : "（请把抖音或小红书分享链接粘贴在这里）"
  ].join("\n");
}

/**
 * 核心解析引擎：同时支持「豆包 AI 结构化输出」与「小红书/抖音自由文本」
 */
export function analyzeFinancialContent(combinedText, sourceUrl = "", platform = "web") {
  const clean = (combinedText || "").replace(/\r/g, "").trim();
  const lower = clean.toLowerCase();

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
  if (!bestMatch) bestMatch = ENTITY_MATCHERS[0];

  const pros = [];
  const cons = [];
  const materials = [];
  const steps = [];
  let openModeHint = "";

  // 优先解析豆包结构化分段（【核心优点】/【避坑与缺点】/【必备材料】/【开户与激活步骤】/【开户方式变动】）
  const hasDoubaoSections = /【(?:核心优点|避坑与缺点|必备材料|开户与激活步骤|开户方式变动)】/.test(clean);
  if (hasDoubaoSections) {
    const lines = clean.split("\n").map((l) => l.trim()).filter(Boolean);
    let curSec = "";
    for (const line of lines) {
      const secMatch = line.match(/^[-*•\d.\s]*【(机构名称|开户方式变动|核心优点|避坑与缺点|必备材料|开户与激活步骤)】[：:\s]*(.*)$/);
      if (secMatch) {
        curSec = secMatch[1];
        const rest = secMatch[2].trim();
        if (rest && rest !== "无" && rest !== "暂无") {
          if (curSec === "开户方式变动") openModeHint = rest;
          else if (curSec === "核心优点") pros.push(rest);
          else if (curSec === "避坑与缺点") cons.push(rest);
          else if (curSec === "必备材料") materials.push(rest);
          else if (curSec === "开户与激活步骤") steps.push(rest);
        }
        continue;
      }
      const cleanedItem = line.replace(/^[-*•·\d、.)）]+\s*/, "").trim();
      if (!cleanedItem || cleanedItem.length < 3 || cleanedItem === "无" || cleanedItem === "暂无") continue;
      if (curSec === "开户方式变动" && !openModeHint) openModeHint = cleanedItem;
      else if (curSec === "核心优点" && pros.length < 6) pros.push(cleanedItem);
      else if (curSec === "避坑与缺点" && cons.length < 6) cons.push(cleanedItem);
      else if (curSec === "必备材料" && materials.length < 6) materials.push(cleanedItem);
      else if (curSec === "开户与激活步骤" && steps.length < 8) steps.push(cleanedItem);
    }
  } else {
    const rawSentences = clean
      .split(/[\n。！？；!?;]+/)
      .map((s) =>
        s
          .replace(/https?:\/\/[^\s]+/g, "")
          .replace(/复制打开(?:抖音|小红书).*$/g, "")
          .replace(/^\d+\.\d+\s+[A-Za-z0-9:/@]+\s*/g, "")
          .trim()
      )
      .filter((s) => s.length >= 6 && s.length <= 220);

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
      if (steps.length < 4) steps.push(s);
    }
  }

  if (pros.length === 0 && cons.length === 0 && materials.length === 0 && steps.length === 0 && clean.length > 0) {
    steps.push(clean.slice(0, 180));
  }

  const platformLabel = hasDoubaoSections
    ? "豆包AI解析 · 社媒实测"
    : platform === "xiaohongshu" || /xiaohongshu|xhslink|小红书/i.test(combinedText + sourceUrl)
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
 * 出入金页面最底部的专属入口卡片（集成「豆包 AI 一键联动解析」+ 弹窗打开）
 */
export function renderRemitBottomIngestCard() {
  return `
    <section class="lg-surface section-card" style="border:1px solid rgba(0,196,125,0.32);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
        <h3 class="section-title" style="margin:0;">${Icons.sparkles} 抖音 / 小红书链接识别 · 联动豆包改进网站</h3>
        <span class="tag-badge badge-emerald">豆包 AI 联动</span>
      </div>
      <p style="margin:0 0 11px;font-size:12px;color:var(--text-secondary);line-height:1.52;">
        由于抖音/小红书链接有平台登录保护，直接点<strong>「复制指令并去豆包解析」</strong>让豆包 3 秒读完视频/笔记，再把豆包结果粘贴回来，即可一键识别银行与券商并更新本站！
      </p>

      <div style="display:flex;flex-direction:column;gap:8px;">
        <input
          type="text"
          id="remit-quick-link-input"
          placeholder="在此粘贴抖音分享链接或小红书笔记链接..."
          style="width:100%;box-sizing:border-box;border-radius:12px;border:1px solid var(--divider-color);padding:10px 12px;font-size:12.5px;background:var(--bg-primary);color:var(--text-primary);"
        />
        <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:8px;">
          <button class="lg-btn lg-btn-primary" id="remit-jump-doubao-btn" style="padding:10px;justify-content:center;font-size:12.5px;">
            🤖 复制指令并去豆包解析 ${Icons.externalLink}
          </button>
          <button class="lg-btn" data-open-smart-ingest="" style="padding:10px;justify-content:center;font-size:12.5px;">
            ${Icons.sparkles} 粘贴豆包结果写入
          </button>
        </div>
      </div>
    </section>
  `;
}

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
          + 继续导入
        </button>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;">
        ${list
          .map((item) => {
            const safeUrl = sanitizeSafeUrl(item.sourceUrl);
            return `
          <div style="padding:12px;border-radius:14px;background:var(--za-green-soft);position:relative;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
              <span class="tag-badge badge-emerald">${escapeHtml(item.platformLabel)} · ${escapeHtml(item.dateStr || "最新")}</span>
              <div style="display:flex;align-items:center;gap:8px;">
                ${
                  safeUrl
                    ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:11px;color:var(--za-green-dark);font-weight:700;text-decoration:none;">原链接 ↗</a>`
                    : ""
                }
                <button
                  class="icon-pill"
                  style="width:24px;height:24px;font-size:11px;"
                  title="删除该条补充"
                  data-delete-ingestion="${escapeHtml(item.id)}"
                >✕</button>
              </div>
            </div>

            ${
              item.openModeHint
                ? `<div style="padding:7px 10px;border-radius:10px;background:rgba(245,158,11,0.14);font-size:12px;font-weight:700;margin-bottom:6px;">
                    🔔 开户渠道动态：${escapeHtml(item.openModeHint)}
                   </div>`
                : ""
            }
            ${
              item.pros?.length
                ? `<div style="font-size:12px;line-height:1.52;margin-bottom:5px;">
                    <strong style="color:var(--za-green-dark);">✅ 新增亮点：</strong>
                    <ul style="margin:3px 0 0;padding-left:17px;">${item.pros.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
                   </div>`
                : ""
            }
            ${
              item.cons?.length
                ? `<div style="font-size:12px;line-height:1.52;margin-bottom:5px;">
                    <strong style="color:var(--accent-rose);">⚠️ 最新避坑：</strong>
                    <ul style="margin:3px 0 0;padding-left:17px;">${item.cons.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
                   </div>`
                : ""
            }
            ${
              item.materials?.length
                ? `<div style="font-size:12px;line-height:1.52;margin-bottom:5px;">
                    <strong>📋 材料补充：</strong>
                    <ul style="margin:3px 0 0;padding-left:17px;">${item.materials.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}</ul>
                   </div>`
                : ""
            }
            ${
              item.steps?.length
                ? `<div style="font-size:12px;line-height:1.52;">
                    <strong>⚡ 实操要点：</strong>
                    <ul style="margin:3px 0 0;padding-left:17px;">${item.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
                   </div>`
                : ""
            }
          </div>
        `;
          })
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

export function launchDoubaoWithLink(rawLink = "") {
  const prompt = buildDoubaoPrompt(rawLink);
  copyText(prompt, "已复制豆包专属提取指令！跳转豆包后直接粘贴发送即可");
  window.open(DOUBAO_CHAT_URL, "_blank", "noopener,noreferrer");
}

/**
 * 打开「豆包 AI 联动 · 小红书 / 抖音智能识别改进网站」弹窗
 */
export function openSmartIngestModal(presetTarget = "", onAppliedCallback = null, presetLink = "") {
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
          <span class="tag-badge badge-emerald">${Icons.sparkles} 豆包 AI 联动 · 链接识别改进器</span>
          <button class="icon-pill" id="close-ingest-modal" aria-label="关闭" style="width:30px;height:30px;font-size:14px;">✕</button>
        </div>

        <h3 style="margin:0 0 5px;font-size:17px;">小红书 / 抖音链接 → 豆包解析 → 一键改进网站</h3>
        <p style="margin:0 0 12px;font-size:12px;color:var(--text-secondary);line-height:1.5;">
          第①步粘贴抖音/小红书链接点<strong>「跳转豆包解析」</strong>（自动复制结构化提取指令）；第②步把豆包回复粘贴到下方，点击识别即可一键写入对应银行或券商详情页！
        </p>

        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:12px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:700;margin-bottom:5px;">
              第 1 步：粘贴小红书笔记 / 抖音视频链接
            </label>
            <textarea
              id="ingest-link-input"
              rows="2"
              placeholder="例如：https://v.douyin.com/xxxx/ 或 http://xhslink.com/a/xxxx"
              style="width:100%;box-sizing:border-box;border-radius:14px;border:1px solid var(--divider-color);padding:9px 12px;font-size:12.5px;background:var(--bg-primary);color:var(--text-primary);font-family:inherit;resize:vertical;"
            >${(presetLink || "").replace(/</g, "&lt;")}</textarea>
            <button
              class="lg-btn"
              id="modal-jump-doubao-btn"
              style="width:100%;margin-top:6px;padding:9px;justify-content:center;font-size:12.5px;background:var(--za-green-soft);color:var(--za-green-dark);font-weight:700;border:1px solid rgba(0,196,125,0.32);"
            >
              🤖 一键复制提取指令 + 打开豆包解析该链接 ${Icons.externalLink}
            </button>
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:700;margin-bottom:5px;">
              第 2 步：粘贴豆包解析结果（或笔记正文 / 字幕要点）
            </label>
            <textarea
              id="ingest-extra-input"
              rows="4"
              placeholder="在豆包发完链接后，一键复制豆包总结的【机构名称 / 核心优点 / 避坑与缺点 / 必备材料 / 开户步骤】粘贴在这里..."
              style="width:100%;box-sizing:border-box;border-radius:14px;border:1px solid var(--divider-color);padding:9px 12px;font-size:12.5px;background:var(--bg-primary);color:var(--text-primary);font-family:inherit;resize:vertical;"
            ></textarea>
          </div>

          <button class="lg-btn lg-btn-primary" id="run-smart-parse-btn" style="width:100%;padding:11px;justify-content:center;font-size:13.5px;">
            ${Icons.sparkles} 智能识别并预览改进内容
          </button>
        </div>

        <div id="ingest-preview-stage" style="display:none;border-top:1px solid var(--divider-color);padding-top:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <strong style="font-size:13.5px;">🎯 识别结果预览（可编辑）</strong>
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
  let parsedPlatformLabel = "豆包AI解析 · 社媒实测";

  const closeModal = () => {
    root.innerHTML = "";
  };
  document.getElementById("close-ingest-modal")?.addEventListener("click", closeModal);
  document.getElementById("smart-ingest-overlay")?.addEventListener("click", (e) => {
    if (e.target.id === "smart-ingest-overlay") closeModal();
  });

  document.getElementById("modal-jump-doubao-btn")?.addEventListener("click", () => {
    const rawInput = document.getElementById("ingest-link-input")?.value.trim() || "";
    launchDoubaoWithLink(rawInput);
  });

  document.getElementById("run-smart-parse-btn")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    const rawInput = document.getElementById("ingest-link-input")?.value.trim() || "";
    const extraText = document.getElementById("ingest-extra-input")?.value.trim() || "";
    if (!rawInput && !extraText) {
      showToast("请先粘贴豆包解析结果或小红书/抖音链接！");
      return;
    }

    btn.disabled = true;
    btn.innerHTML = "⏳ 正在智能识别银行/券商要素...";

    let remoteTextParts = [extraText, rawInput];
    let resolvedUrl = (rawInput.match(/https?:\/\/[^\s<>\"'，。！？；）】\]]+/) || [""])[0];
    let platform = "web";
    let gatedHint = "";

    // 如果用户还没粘贴豆包结果、只贴了裸链接，尝试调用本地解析服务
    if (!extraText && resolvedUrl) {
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
            if (Array.isArray(data.meta.extraSnippets)) remoteTextParts.push(...data.meta.extraSnippets);
          }
        }
      } catch {
        gatedHint = "该平台链接受登录保护，建议直接点击上方「🤖 打开豆包解析该链接」，把豆包总结粘贴进第2步输入框即可秒速识别！";
      }
    }

    const analysis = analyzeFinancialContent(remoteTextParts.filter(Boolean).join("\n"), resolvedUrl, platform);
    parsedMetaUrl = analysis.sourceUrl;
    parsedPlatformLabel = analysis.platformLabel;

    const previewStage = document.getElementById("ingest-preview-stage");
    if (previewStage) previewStage.style.display = "block";

    const badgeEl = document.getElementById("ingest-source-badge");
    if (badgeEl) {
      badgeEl.textContent = `${analysis.platformLabel}${analysis.confidenceMatched ? " · 已匹配机构" : " · 请确认机构"}`;
    }

    const gatedEl = document.getElementById("ingest-gated-tip");
    if (gatedEl) {
      if (gatedHint || (!analysis.confidenceMatched && !extraText)) {
        gatedEl.style.display = "block";
        gatedEl.textContent =
          gatedHint ||
          "提示：未能从裸链接中读到完整正文，推荐点上方「🤖 打开豆包解析该链接」让豆包读完后把结果粘入第2步框中再识别！";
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
        ? "✅ 已永久写入 D 盘并同步更新离线版与详情页！"
        : "✅ 已写入并实时改进对应详情页！"
    );

    const targetHash = targetType === "bank" ? `#/bank/${targetId}` : `#/broker/${targetId}`;
    if (window.location.hash === targetHash) {
      if (onAppliedCallback) onAppliedCallback();
    } else {
      window.location.hash = targetHash;
    }
  });
}
