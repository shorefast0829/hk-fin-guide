import { Icons } from "../components/icons.js";
import { BANKS_DATA, BANK_CATEGORIES } from "../data/banks.data.js";
import { getPromoByTarget } from "../data/promos.config.js";

export function renderBanksView(state) {
  const { bankCategory = "all", bankSearch = "" } = state;
  const keyword = bankSearch.trim().toLowerCase();

  const filtered = BANKS_DATA.filter((bank) => {
    const matchCat = bankCategory === "all" || bank.categories.includes(bankCategory);
    if (!matchCat) return false;
    if (!keyword) return true;
    const hay = `${bank.name} ${bank.typeBadge} ${bank.summary} ${bank.debitCardShort} ${bank.managementFeeShort}`.toLowerCase();
    return hay.includes(keyword);
  });

  return `
    <main class="page-container">
      <!-- 顶部液态玻璃总览卡 -->
      <section class="lg-surface hero-banner">
        <div class="hero-eyebrow">${Icons.bank} 香港银行开户全攻略 · 实时政策版</div>
        <h2>15 家最火港卡横向严选</h2>
        <p>覆盖汇丰、中银、渣打、恒生等传统大行及众安、大象、Mox、平安等永久 0 管理费数字银行。点击任一银行查看独立开户条件、扣账卡及管理费豁免明细。</p>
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
            <strong>9 家</strong>
            <span>配万事达/Visa卡</span>
          </div>
        </div>
      </section>

      <!-- 搜索框 -->
      <div class="search-glass">
        ${Icons.search}
        <input
          type="search"
          id="bank-search-input"
          placeholder="搜索银行名称、万事达卡、0管理费、跨境汇款..."
          value="${bankSearch.replace(/"/g, "&quot;")}"
        />
      </div>

      <!-- 分类横向胶囊 -->
      <div class="filter-pills" role="tablist">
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

      <!-- 银行卡片列表 -->
      <div class="cards-grid">
        ${
          filtered.length === 0
            ? `<div class="lg-surface section-card" style="text-align:center;color:var(--text-muted);">
                未找到匹配的香港银行，请尝试切换分类或清空搜索词。
               </div>`
            : filtered.map((bank) => renderBankCard(bank)).join("")
        }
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
            ? `<span class="promo-hint">${Icons.gift} 邀请码开户领奖 + ${promo.ownerRebate}</span>`
            : `<span style="font-size:11.5px;color:var(--text-muted);">${bank.accountTier}</span>`
        }
        <span class="detail-arrow">申请条件与详情 ${Icons.chevronRight}</span>
      </div>
    </article>
  `;
}
