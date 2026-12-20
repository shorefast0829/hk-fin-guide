import { Icons } from "../components/icons.js?v=9.1";
import { BANKS_DATA, BANK_CATEGORIES } from "../data/banks.data.js?v=9.1";
import { getPromoByTarget } from "../data/promos.config.js?v=9.1";
import { renderRealLogo } from "../components/ui.js?v=9.1";
import { renderMiniCardsStrip } from "./CardsAndTiersView.js?v=9.1";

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
      <!-- 极简清爽看板：仅保留「港澳银行」与 4 列薄荷绿圆底快捷按钮 -->
      <section class="za-balance-hero" style="padding-top:6px;padding-bottom:6px;">
        <h2 class="za-balance-big" style="margin-bottom:4px;">港澳银行</h2>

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
    <article class="lg-surface lg-interactive entity-card has-promo-banner" data-nav="#/bank/${bank.id}">
      <div class="entity-banner-backdrop" aria-hidden="true">
        <img class="entity-banner-img" src="./public/banners/${bank.id}.jpg?v=9.1" alt="" loading="lazy" />
      </div>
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

      ${renderMiniCardsStrip(bank.id)}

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
