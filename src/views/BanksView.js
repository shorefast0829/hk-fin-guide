import { Icons } from "../components/icons.js";
import { BANKS_DATA, BANK_CATEGORIES } from "../data/banks.data.js";
import { getPromoByTarget } from "../data/promos.config.js";

export function renderBankCardsHtml(bankCategory, bankSearch) {
  const keyword = (bankSearch || "").trim().toLowerCase();
  const filtered = BANKS_DATA.filter((bank) => {
    const matchCat = bankCategory === "all" || bank.categories.includes(bankCategory);
    if (!matchCat) return false;
    if (!keyword) return true;
    const hay = `${bank.name} ${bank.typeBadge} ${bank.summary} ${bank.debitCardShort} ${bank.managementFeeShort}`.toLowerCase();
    return hay.includes(keyword);
  });

  if (filtered.length === 0) {
    return `<div class="lg-surface section-card" style="text-align:center;color:var(--text-muted);">
      未找到匹配的香港银行，请尝试切换分类或清空搜索词。
    </div>`;
  }
  return filtered.map((bank) => renderBankCard(bank)).join("");
}

export function renderBanksView(state) {
  const { bankCategory = "all", bankSearch = "" } = state;

  return `
    <main class="page-container">
      <section class="lg-surface hero-banner">
        <div class="hero-eyebrow">${Icons.bank} 香港银行开户实操 · 内置专属材料与费率计算</div>
        <h2>15 家最火港卡横向严选</h2>
        <p>覆盖汇丰、中银、渣打、恒生等传统大行及众安、大象、Mox、平安等永久 0 管理费数字银行。点进任一银行即可勾选<strong>该行专属准备材料</strong>并试算<strong>持卡与刷卡/汇款费率</strong>。</p>
        <div class="hero-stats-row">
          <div class="hero-stat-pill">
            <strong>15 家</strong>
            <span>热门港卡全收录</span>
          </div>
          <div class="hero-stat-pill">
            <strong>8 家</strong>
            <span>0 管理费无压力</span>
          </div>
          <div class="hero-stat-pill">
            <strong>一卡一表</strong>
            <span>专属材料+费率算</span>
          </div>
        </div>
      </section>

      <div class="search-glass">
        ${Icons.search}
        <input
          type="search"
          id="bank-search-input"
          placeholder="搜索银行名称、万事达卡、0管理费、跨境汇款..."
          value="${bankSearch.replace(/"/g, "&quot;")}"
        />
      </div>

      <!-- 液态玻璃水滴滑动分类胶囊栏 -->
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
    </main>
  `;
}

function renderBankCard(bank) {
  const promo = getPromoByTarget("bank", bank.id);

  return `
    <article class="lg-surface lg-interactive entity-card" data-nav="#/bank/${bank.id}">
      <div class="entity-card-top">
        <div class="entity-identity">
          <div class="entity-logo" style="background:${bank.logoGradient};">
            ${bank.logoText}
          </div>
          <div class="entity-title-box">
            <h3>${bank.name}</h3>
            <p class="entity-subtitle">${bank.friendlyScore}</p>
          </div>
        </div>
        <span class="tag-badge ${bank.badgeStyle}">${bank.typeBadge}</span>
      </div>

      <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.52;">
        ${bank.summary}
      </p>

      <div class="metrics-strip">
        <div class="metric-cell">
          <span>账户管理费</span>
          <strong style="color:${bank.managementFeeShort.includes("HK$0") ? "var(--accent-emerald)" : "var(--text-primary)"}">
            ${bank.managementFeeShort}
          </strong>
        </div>
        <div class="metric-cell">
          <span>银行卡 / 扣账卡</span>
          <strong>${bank.debitCardShort}</strong>
        </div>
        <div class="metric-cell">
          <span>最低结余要求</span>
          <strong>${bank.minBalanceShort}</strong>
        </div>
        <div class="metric-cell">
          <span>下户拿卡速度</span>
          <strong>${bank.speedShort}</strong>
        </div>
      </div>

      <div class="card-footer-bar">
        ${
          promo
            ? `<span class="promo-hint">${Icons.gift} ${promo.shortPromoHint}（已开通返利通道）</span>`
            : `<span style="font-size:11.5px;color:var(--text-muted);">含专属准备材料 & 费率计算</span>`
        }
        <span class="detail-arrow">材料与费率详情 ${Icons.chevronRight}</span>
      </div>
    </article>
  `;
}
