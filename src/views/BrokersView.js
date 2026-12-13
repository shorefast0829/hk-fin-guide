import { Icons } from "../components/icons.js";
import { BROKERS_DATA, BROKER_CATEGORIES } from "../data/brokers.data.js";
import { getPromoByTarget } from "../data/promos.config.js";

export function renderBrokerCardsHtml(brokerCategory, brokerSearch) {
  const keyword = (brokerSearch || "").trim().toLowerCase();
  const filtered = BROKERS_DATA.filter((br) => {
    const matchCat = brokerCategory === "all" || br.categories.includes(brokerCategory);
    if (!matchCat) return false;
    if (!keyword) return true;
    const hay = `${br.name} ${br.licenseBadge} ${br.summary} ${br.hkCommShort} ${br.hkPlatformShort} ${br.usCommShort}`.toLowerCase();
    return hay.includes(keyword);
  });

  if (filtered.length === 0) {
    return `<div class="lg-surface section-card" style="text-align:center;color:var(--text-muted);">
      未找到匹配的香港券商，请尝试切换分类标签或重新搜索。
    </div>`;
  }
  return filtered.map((br) => renderBrokerCard(br)).join("");
}

export function renderBrokersView(state) {
  const { brokerCategory = "all", brokerSearch = "" } = state;

  return `
    <main class="page-container">
      <section class="lg-surface hero-banner">
        <div class="hero-eyebrow">${Icons.broker} 香港证监会 SFC 持牌券商 · 内置单笔费率试算</div>
        <h2>12 大香港券商佣金 & 开户材料拆解</h2>
        <p>涵盖盈立、复星、长桥、富途、老虎、华盛、大象、平安、盈透等主流平台。点进任一券商即可使用<strong>该平台专属港美股佣金+平台费计算器</strong>并核对<strong>存量/无存量开户材料</strong>。</p>
        <div class="hero-stats-row">
          <div class="hero-stat-pill">
            <strong>12 家</strong>
            <span>SFC 持牌正规军</span>
          </div>
          <div class="hero-stat-pill">
            <strong>内嵌算费</strong>
            <span>含印花税全包试算</span>
          </div>
          <div class="hero-stat-pill">
            <strong>实操避坑</strong>
            <span>区分存量门槛要求</span>
          </div>
        </div>
      </section>

      <div class="search-glass">
        ${Icons.search}
        <input
          type="search"
          id="broker-search-input"
          placeholder="搜索券商名称、终生免佣、无需存量、美债、加密货币..."
          value="${brokerSearch.replace(/"/g, "&quot;")}"
        />
      </div>

      <!-- 液态玻璃水滴滑动分类胶囊栏 -->
      <div class="filter-pills" id="broker-filter-bar" role="tablist">
        ${BROKER_CATEGORIES.map(
          (cat) => `
          <button
            class="filter-chip ${brokerCategory === cat.id ? "active" : ""}"
            data-broker-cat="${cat.id}"
          >
            ${cat.label}
          </button>
        `
        ).join("")}
      </div>

      <div class="cards-grid" id="broker-cards-container">
        ${renderBrokerCardsHtml(brokerCategory, brokerSearch)}
      </div>
    </main>
  `;
}

function renderBrokerCard(br) {
  const promo = getPromoByTarget("broker", br.id);

  return `
    <article class="lg-surface lg-interactive entity-card" data-nav="#/broker/${br.id}">
      <div class="entity-card-top">
        <div class="entity-identity">
          <div class="entity-logo" style="background:${br.logoGradient};">
            ${br.logoText}
          </div>
          <div class="entity-title-box">
            <h3>${br.name}</h3>
            <p class="entity-subtitle">${br.licenseBadge}</p>
          </div>
        </div>
        <span class="tag-badge ${br.badgeStyle}">推荐 ${br.recommendScore}</span>
      </div>

      <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.52;">
        ${br.summary}
      </p>

      <div class="metrics-strip">
        <div class="metric-cell">
          <span>🇭🇰 港股佣金</span>
          <strong style="color:${br.hkCommShort.includes("0") ? "var(--accent-emerald)" : "var(--text-primary)"}">
            ${br.hkCommShort}
          </strong>
        </div>
        <div class="metric-cell">
          <span>🇭🇰 港股平台费</span>
          <strong>${br.hkPlatformShort}</strong>
        </div>
        <div class="metric-cell">
          <span>🇺🇸 美股佣金</span>
          <strong style="color:${br.usCommShort.includes("US$0") ? "var(--accent-emerald)" : "var(--text-primary)"}">
            ${br.usCommShort}
          </strong>
        </div>
        <div class="metric-cell">
          <span>🇺🇸 美股平台费</span>
          <strong>${br.usPlatformShort}</strong>
        </div>
      </div>

      <div class="card-footer-bar">
        ${
          promo
            ? `<span class="promo-hint">${Icons.gift} ${promo.shortPromoHint}（必须走专属链接）</span>`
            : `<span style="font-size:11.5px;color:var(--text-muted);">含单笔交易费率计算器 & 材料清单</span>`
        }
        <span class="detail-arrow">算费率与看材料 ${Icons.chevronRight}</span>
      </div>
    </article>
  `;
}
