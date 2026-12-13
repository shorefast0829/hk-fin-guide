import { Icons } from "../components/icons.js?v=3.0";
import { BROKERS_DATA, BROKER_CATEGORIES } from "../data/brokers.data.js?v=3.0";
import { getPromoByTarget } from "../data/promos.config.js?v=3.0";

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
      <!-- 复刻参考视频 00:06 存款/投资页左上大数字 + 4列薄荷绿快捷图标风格 -->
      <section class="lg-surface" style="padding:18px 16px;">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:4px;">
          <span style="font-size:12px;color:var(--text-muted);">香港证监会 SFC 持牌券商严选</span>
          <span style="font-size:12px;color:var(--za-green-dark);font-weight:700;">最高 HK$50万 ICF赔偿保障</span>
        </div>
        <div style="font-size:26px;font-weight:800;letter-spacing:-0.5px;margin-bottom:10px;">
          12 大主流港美券商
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
            <span>盈立专属礼</span>
          </button>
          <button class="za-action-item" data-nav="#/broker/ibkr">
            <div class="za-action-circle">${Icons.shield}</div>
            <span>无需存量</span>
          </button>
        </div>
      </section>

      <div class="search-glass">
        ${Icons.search}
        <input
          type="search"
          id="broker-search-input"
          placeholder="搜索盈立、长桥、富途、复星、无需存量、美债..."
          value="${brokerSearch.replace(/"/g, "&quot;")}"
        />
      </div>

      <!-- 视频 00:07 同款极简无框横向分类条 -->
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
          <div class="entity-logo" style="background:${br.logoGradient};">
            ${br.logoText}
          </div>
          <div class="entity-title-box">
            <h3>${br.name}</h3>
            <p class="entity-subtitle">${br.licenseBadge}</p>
          </div>
        </div>
        <span class="tag-badge ${isZeroHk ? "badge-emerald" : "badge-indigo"}">
          港股 ${br.hkCommShort}
        </span>
      </div>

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
            ? `<span class="promo-hint">${Icons.gift} ${promo.shortPromoHint}（必须走专属链接）</span>`
            : `<span style="font-size:11.5px;color:var(--text-muted);">内嵌单笔费率计算器 & 开户材料</span>`
        }
        <span class="detail-arrow">试算费率 ${Icons.chevronRight}</span>
      </div>
    </article>
  `;
}
