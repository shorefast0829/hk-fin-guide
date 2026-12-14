import { Icons } from "../components/icons.js?v=6.0";
import { BROKERS_DATA, BROKER_CATEGORIES } from "../data/brokers.data.js?v=6.0";
import { getPromoByTarget } from "../data/promos.config.js?v=6.0";
import { renderRealLogo } from "../components/ui.js?v=6.0";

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
      <section class="lg-surface" style="padding:18px 16px;">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:4px;">
          <span style="font-size:12px;color:var(--text-muted);">官网明确规定「中国内地居民可开」持牌严选</span>
          <span style="font-size:12px;color:var(--za-green-dark);font-weight:700;">最高 HK$50万 ICF赔偿保障</span>
        </div>
        <div style="font-size:26px;font-weight:800;letter-spacing:-0.5px;margin-bottom:10px;">
          11 大主流港美券商
        </div>

        <div class="za-quick-actions" style="padding-top:4px;">
          <button class="za-action-item" data-broker-cat="zero_comm">
            <div class="za-action-circle">${Icons.zap}</div>
            <span>终生免佣</span>
          </button>
          <button class="za-action-item" data-broker-cat="low_platform">
            <div class="za-action-circle">${Icons.coins}</div>
            <span>低平台费</span>
          </button>
          <button class="za-action-item" data-nav="#/broker/usmart">
            <div class="za-action-circle">${Icons.gift}</div>
            <span>盈立返350</span>
          </button>
          <button class="za-action-item" data-nav="#/broker/fosun">
            <div class="za-action-circle">${Icons.gift}</div>
            <span>复星返350</span>
          </button>
        </div>
      </section>

      <!-- 小红书 / 抖音链接智能识别入口 -->
      <div
        class="lg-surface lg-interactive"
        data-open-smart-ingest=""
        style="padding:11px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid rgba(0,196,125,0.32);cursor:pointer;"
      >
        <div style="display:flex;align-items:center;gap:9px;min-width:0;">
          <span style="color:var(--za-green-dark);display:flex;">${Icons.sparkles}</span>
          <div style="min-width:0;">
            <strong style="font-size:12.5px;display:block;">粘贴小红书笔记 / 抖音链接 · 智能识别券商最新动态</strong>
            <span style="font-size:11px;color:var(--text-muted);">自动识别存量规则、线下开户变动、平台费与迎新福利</span>
          </div>
        </div>
        <span class="tag-badge badge-emerald" style="flex-shrink:0;">立即识别 →</span>
      </div>

      <div class="search-glass">
        ${Icons.search}
        <input
          type="search"
          id="broker-search-input"
          placeholder="搜索盈立、长桥、富途、复星、无需存量、美债..."
          value="${brokerSearch.replace(/"/g, "&quot;")}"
        />
      </div>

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
  const isZeroHk = br.hkCommShort.includes("0");

  return `
    <article class="lg-surface lg-interactive entity-card" data-nav="#/broker/${br.id}">
      <div class="entity-card-top">
        <div class="entity-identity">
          ${renderRealLogo(br.id, br.name, br.logoGradient, 44)}
          <div class="entity-title-box">
            <h3>${br.name}</h3>
            <p class="entity-subtitle">${br.licenseBadge}</p>
          </div>
        </div>
        <span class="tag-badge ${isZeroHk ? "badge-emerald" : "badge-indigo"}">
          港股 ${br.hkCommShort}
        </span>
      </div>

      ${
        br.openModeBadge
          ? `
        <div style="margin:-2px 0 2px;">
          <span class="tag-badge badge-rose" style="font-size:11px;padding:3px 9px;white-space:normal;max-width:100%;line-height:1.4;">
            ${br.openModeBadge}
          </span>
        </div>
      `
          : ""
      }

      <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.52;">
        ${br.summary}
      </p>

      <div class="metrics-strip">
        <div class="metric-cell">
          <span>🇭🇰 港股平台费</span>
          <strong>${br.hkPlatformShort}</strong>
        </div>
        <div class="metric-cell">
          <span>🇺🇸 美股佣金 / 平台费</span>
          <strong>${br.usCommShort} / ${br.usPlatformShort}</strong>
        </div>
      </div>

      <div class="card-footer-bar">
        ${
          promo
            ? `<span class="promo-hint">${Icons.gift} ${promo.shortPromoHint}</span>`
            : `<span style="font-size:11.5px;color:var(--text-muted);">内嵌单笔费率计算器 & 开户材料</span>`
        }
        <span class="detail-arrow">试算费率 ${Icons.chevronRight}</span>
      </div>
    </article>
  `;
}
