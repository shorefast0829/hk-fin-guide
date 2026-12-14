import { Icons } from "../components/icons.js?v=6.0";
import { BANKS_DATA, BANK_CATEGORIES } from "../data/banks.data.js?v=6.0";
import { getPromoByTarget } from "../data/promos.config.js?v=6.0";
import { renderRealLogo } from "../components/ui.js?v=6.0";

export function renderBankCardsHtml(bankCategory, bankSearch) {
  const keyword = (bankSearch || "").trim().toLowerCase();
  const filtered = BANKS_DATA.filter((bank) => {
    const matchCat = bankCategory === "all" || bank.categories.includes(bankCategory);
    if (!matchCat) return false;
    if (!keyword) return true;
    const hay = `${bank.name} ${bank.shortName} ${bank.typeBadge} ${bank.openModeBadge || ""} ${bank.summary} ${bank.debitCardShort} ${bank.managementFeeShort}`.toLowerCase();
    return hay.includes(keyword);
  });

  if (filtered.length === 0) {
    return `<div class="lg-surface section-card" style="text-align:center;color:var(--text-muted);">
      未找到匹配的港澳银行，请尝试切换「实体银行 / 数字银行」或清空搜索词。
    </div>`;
  }
  return filtered.map((bank) => renderBankCard(bank)).join("");
}

export function renderBanksView(state) {
  const { bankCategory = "all", bankSearch = "" } = state;

  return `
    <main class="page-container">
      <!-- 居中大字资产风看板 + 4列薄荷绿圆底快捷金刚区 -->
      <section class="za-balance-hero">
        <div class="za-balance-label">官网明确规定「中国内地居民可开」严选库 (实体11家 · 数字6家)</div>
        <h2 class="za-balance-big">17 家主流港澳银行</h2>
        <p class="za-balance-sub">中银/汇丰/众安/平安置顶 &nbsp;|&nbsp; 线上预审/线下激活分明 &nbsp;|&nbsp; 15份流程PDF</p>

        <div class="za-quick-actions">
          <button class="za-action-item" data-bank-cat="physical">
            <div class="za-action-circle">${Icons.bank}</div>
            <span>实体银行</span>
          </button>
          <button class="za-action-item" data-bank-cat="digital">
            <div class="za-action-circle">${Icons.zap}</div>
            <span>数字银行</span>
          </button>
          <button class="za-action-item" data-nav="#/promos">
            <div class="za-action-circle">${Icons.gift}</div>
            <span>开户福利</span>
          </button>
          <button class="za-action-item" data-nav="#/remit">
            <div class="za-action-circle">${Icons.exchange}</div>
            <span>出入金</span>
          </button>
        </div>
      </section>

      <!-- 双拼并排 TOP 精选直达小白卡 -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div class="lg-surface lg-interactive" style="padding:12px 13px;display:flex;align-items:center;gap:10px;" data-nav="#/bank/bochk">
          ${renderRealLogo("bochk", "中银香港", "", 36)}
          <div style="min-width:0;flex:1;">
            <strong style="font-size:13px;display:block;">中银香港 (TOP 1)</strong>
            <span style="font-size:10.5px;color:var(--za-green-dark);font-weight:700;">0管理费 · 同名快汇0费</span>
          </div>
        </div>
        <div class="lg-surface lg-interactive" style="padding:12px 13px;display:flex;align-items:center;gap:10px;" data-nav="#/bank/zabank">
          ${renderRealLogo("zabank", "众安银行", "", 36)}
          <div style="min-width:0;flex:1;">
            <strong style="font-size:13px;display:block;">众安 ZA Bank</strong>
            <span style="font-size:10.5px;color:var(--za-green-dark);font-weight:700;">码 V8YS69 · 返560港币</span>
          </div>
        </div>
      </div>

      <!-- 小红书 / 抖音笔记链接一键智能识别改进网站入口 -->
      <div
        class="lg-surface lg-interactive"
        data-open-smart-ingest=""
        style="padding:11px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid rgba(0,196,125,0.32);cursor:pointer;"
      >
        <div style="display:flex;align-items:center;gap:9px;min-width:0;">
          <span style="color:var(--za-green-dark);display:flex;">${Icons.sparkles}</span>
          <div style="min-width:0;">
            <strong style="font-size:12.5px;display:block;">粘贴小红书笔记 / 抖音链接 · 智能识别改进网站</strong>
            <span style="font-size:11px;color:var(--text-muted);">自动匹配港澳银行与券商，拆解最新优缺点、门槛与步骤</span>
          </div>
        </div>
        <span class="tag-badge badge-emerald" style="flex-shrink:0;">立即识别 →</span>
      </div>

      <div class="search-glass">
        ${Icons.search}
        <input
          type="search"
          id="bank-search-input"
          placeholder="搜索中银、汇丰、众安、平安、澳门蚂蚁、大新、星展..."
          value="${bankSearch.replace(/"/g, "&quot;")}"
        />
      </div>

      <!-- 横向分类栏（严格仅分：全部银行 / 实体银行 / 数字银行）+ 像素级平滑滑动胶囊 -->
      <div class="filter-pills" id="bank-filter-bar" role="tablist">
        ${BANK_CATEGORIES.map(
          (cat) => `
          <button
            class="filter-chip ${bankCategory === cat.id ? "active" : ""}"
            data-bank-cat="${cat.id}"
          >
            ${cat.label}
          </button>
        `
        ).join("")}
      </div>

      <div class="cards-grid" id="bank-cards-container">
        ${renderBankCardsHtml(bankCategory, bankSearch)}
      </div>

      <div style="text-align:center;padding:8px 12px 4px;color:var(--text-muted);font-size:11px;line-height:1.5;">
        🛡️ 以上收录机构均为香港金管局（HKMA）/ 澳门金管局（AMCM）持牌银行，且官网明确支持中国内地居民开户
      </div>
    </main>
  `;
}

const PDF_READY_BANKS = new Set([
  "bochk",
  "hsbc",
  "zabank",
  "paobank",
  "hangseng",
  "icbca",
  "ccba",
  "cmbwl",
  "sc",
  "antbank",
  "welab",
  "elebank",
  "cncbi",
  "dahsing",
  "dbs"
]);

function renderBankCard(bank) {
  const promo = getPromoByTarget("bank", bank.id);
  const isZeroFee = bank.managementFeeShort.includes("HK$0");
  const hasPdf = PDF_READY_BANKS.has(bank.id);
  const isDigital = bank.categories.includes("digital");

  return `
    <article class="lg-surface lg-interactive entity-card" data-nav="#/bank/${bank.id}">
      <div class="entity-card-top">
        <div class="entity-identity">
          ${renderRealLogo(bank.id, bank.name, bank.logoGradient, 44)}
          <div class="entity-title-box">
            <h3>${bank.name}</h3>
            <p class="entity-subtitle">${isDigital ? "数字银行" : "实体银行"} · ${bank.typeBadge}</p>
          </div>
        </div>
        <span class="tag-badge ${isZeroFee ? "badge-emerald" : "badge-indigo"}">
          ${isZeroFee ? "HK$0 管理费" : bank.managementFeeShort}
        </span>
      </div>

      <!-- 醒目区分：纯线上直开 vs 线上预审+线下激活 vs 线上填表+赴港激活 vs 纯线下 -->
      ${
        bank.openModeBadge
          ? `
        <div style="margin:-2px 0 2px;">
          <span class="tag-badge ${bank.openModeStyle || "badge-emerald"}" style="font-size:11px;padding:3px 9px;white-space:normal;max-width:100%;line-height:1.4;">
            ${bank.openModeBadge}
          </span>
        </div>
      `
          : ""
      }

      <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.52;">
        ${bank.summary}
      </p>

      <div class="metrics-strip">
        <div class="metric-cell">
          <span>实体卡 / 扣账卡</span>
          <strong>${bank.debitCardShort}</strong>
        </div>
        <div class="metric-cell">
          <span>门槛与结余要求</span>
          <strong>${bank.minBalanceShort}</strong>
        </div>
      </div>

      <div class="card-footer-bar">
        ${
          promo
            ? `<span class="promo-hint">${Icons.gift} ${promo.shortPromoHint}${hasPdf ? " · 附实拍PDF" : ""}</span>`
            : hasPdf
            ? `<span class="promo-hint">${Icons.fileText} 含优缺点 · 逐屏流程 PDF</span>`
            : `<span style="font-size:11.5px;color:var(--text-muted);">含优缺点对比 & 开户申请步骤</span>`
        }
        <span class="detail-arrow">看攻略 ${Icons.chevronRight}</span>
      </div>
    </article>
  `;
}
