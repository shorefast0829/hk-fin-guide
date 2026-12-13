import { Icons } from "../components/icons.js";
import { BROKERS_DATA, BROKER_CATEGORIES } from "../data/brokers.data.js";
import { getPromoByTarget } from "../data/promos.config.js";

export function renderBrokersView(state) {
  const { brokerCategory = "all", brokerSearch = "" } = state;
  const keyword = brokerSearch.trim().toLowerCase();

  const filtered = BROKERS_DATA.filter((br) => {
    const matchCat = brokerCategory === "all" || br.categories.includes(brokerCategory);
    if (!matchCat) return false;
    if (!keyword) return true;
    const hay = `${br.name} ${br.licenseBadge} ${br.summary} ${br.hkCommShort} ${br.hkPlatformShort} ${br.usCommShort}`.toLowerCase();
    return hay.includes(keyword);
  });

  return `
    <main class="page-container">
      <!-- 顶部券商总览英雄卡 -->
      <section class="lg-surface hero-banner">
        <div class="hero-eyebrow">${Icons.broker} 香港证监会 SFC 持牌券商严选</div>
        <h2>12 大香港券商佣金 & 平台费全拆解</h2>
        <p>涵盖盈立、复星、长桥、富途、老虎、华盛、大象、平安、盈透等主流平台。拒绝隐形收费，点击任一券商查看港美股佣金、平台费、存量/赴港开户条件及专属返利。</p>
        <div class="hero-stats-row">
          <div class="hero-stat-pill">
            <strong>12 家</strong>
            <span>SFC 持牌正规军</span>
          </div>
          <div class="hero-stat-pill">
            <strong>0 佣金</strong>
            <span>多家港美终生免佣</span>
          </div>
          <div class="hero-stat-pill">
            <strong>双倍礼</strong>
            <span>官方奖+本站返现</span>
          </div>
        </div>
      </section>

      <!-- 搜索框 -->
      <div class="search-glass">
        ${Icons.search}
        <input
          type="search"
          id="broker-search-input"
          placeholder="搜索券商名称、终生免佣、0平台费、美债、加密货币..."
          value="${brokerSearch.replace(/"/g, "&quot;")}"
        />
      </div>

      <!-- 分类横向胶囊 -->
      <div class="filter-pills" role="tablist">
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

      <!-- 券商卡片列表 -->
      <div class="cards-grid">
        ${
          filtered.length === 0
            ? `<div class="lg-surface section-card" style="text-align:center;color:var(--text-muted);">
                未找到匹配的香港券商，请尝试切换分类标签或重新搜索。
               </div>`
            : filtered.map((br) => renderBrokerCard(br)).join("")
        }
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

      <!-- 核心佣金与平台费四格直读 -->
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
            ? `<span class="promo-hint">${Icons.gift} 邀请码享官方礼 + ${promo.ownerRebate}</span>`
            : `<span style="font-size:11.5px;color:var(--text-muted);">激活门槛：${br.minDepositShort}</span>`
        }
        <span class="detail-arrow">费率与开户详情 ${Icons.chevronRight}</span>
      </div>
    </article>
  `;
}
