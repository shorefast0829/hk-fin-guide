import { Icons } from "../components/icons.js";
import { PROMO_LIST, SITE_OWNER } from "../data/promos.config.js";

const PROMO_FILTERS = [
  { id: "all", label: `已开通福利 (${PROMO_LIST.length})` },
  { id: "bank", label: "🏦 香港银行 (众安 / 平安)" },
  { id: "broker", label: "📈 香港券商 (盈立证券)" }
];

export function renderPromosView(state) {
  const { promoFilter = "all" } = state;

  const list = PROMO_LIST.filter((item) => {
    if (promoFilter === "broker") return item.targetType === "broker";
    if (promoFilter === "bank") return item.targetType === "bank";
    return true;
  });

  return `
    <main class="page-container">
      <!-- 顶部精选返利总览 -->
      <section class="lg-surface hero-banner">
        <div class="hero-eyebrow" style="color:var(--accent-amber);background:rgba(251,191,36,0.15);border-color:rgba(251,191,36,0.35);">
          ${Icons.gift} 首批精选开通 · 3 大官方迎新与返利通道
        </div>
        <h2>专属开户优惠 & 返利中心</h2>
        <p>目前首批精选开通 <strong>众安银行、盈立证券、平安数字银行</strong> 三大高口碑平台。请严格区分各平台的绑定方式（众安仅用邀请码，盈立必须走专属邀请链接），具体额外返利金额标准将陆续在此页更新公布。</p>

        <div class="steps-guide" style="margin-top:14px;">
          ${SITE_OWNER.antiLossRules
            .map(
              (r, i) => `
            <div class="step-node">
              <div class="step-num">${i + 1}</div>
              <strong>${r.step}</strong>
              <span>${r.desc}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <!-- 液态玻璃滑动分类筛选栏 -->
      <div class="filter-pills" id="promo-filter-bar" role="tablist">
        ${PROMO_FILTERS.map(
          (f) => `
          <button
            class="filter-chip ${promoFilter === f.id ? "active" : ""}"
            data-promo-filter="${f.id}"
          >
            ${f.label}
          </button>
        `
        ).join("")}
      </div>

      <!-- 3 家精选优惠卡片列表 -->
      <div class="cards-grid" id="promo-cards-container">
        ${list.map((promo) => renderPromoCoupon(promo)).join("")}
      </div>
    </main>
  `;
}

export function renderPromoCoupon(promo) {
  const detailHash = promo.targetType === "bank" ? `#/bank/${promo.targetId}` : `#/broker/${promo.targetId}`;
  const isLinkOnly = promo.inviteMode === "link_only";

  return `
    <article class="lg-surface promo-card">
      <div class="entity-card-top">
        <div class="entity-identity" data-nav="${detailHash}" style="cursor:pointer;">
          <div class="entity-logo" style="background:${promo.logoGradient};">
            ${promo.logoText}
          </div>
          <div class="entity-title-box">
            <h3>${promo.platformName}</h3>
            <p class="entity-subtitle" style="color:var(--accent-cyan);font-weight:600;">
              ${isLinkOnly ? "🔗 必须通过专属邀请链接注册" : "🔑 仅通过官方App填邀请码绑定"}
            </p>
          </div>
        </div>
        <span class="tag-badge badge-amber">${promo.badge}</span>
      </div>

      <!-- 双重福利盒 -->
      <div class="reward-formula">
        <div class="reward-box">
          <span>🎁 官方迎新礼遇</span>
          <strong style="color:var(--accent-cyan);font-size:12px;">${promo.officialReward}</strong>
        </div>
        <div class="reward-plus">+</div>
        <div class="reward-box">
          <span>💰 本站专属返利</span>
          <strong style="color:var(--accent-amber);font-size:12.5px;">${promo.ownerRebate}</strong>
        </div>
      </div>

      <!-- 按邀请模式差异化渲染：众安/平安仅展示邀请码 vs 盈立必须展示专属链接 -->
      ${
        isLinkOnly
          ? `
        <div class="invite-code-bar" style="border-color:rgba(251,191,36,0.55);">
          <div class="code-meta">
            <span>⚠️ 盈立专属注册链接（必须点此链接注册手机号，无单独填码框）</span>
            <code style="font-size:13px;color:var(--accent-amber);">${promo.inviteLink}</code>
          </div>
          <button
            class="lg-btn"
            data-copy-code="${promo.inviteLink}"
            data-platform="${promo.platformName}专属链接"
          >
            ${Icons.copy} 复制链接
          </button>
        </div>
      `
          : `
        <div class="invite-code-bar">
          <div class="code-meta">
            <span>专属邀请码（下载官方 App 开户时填入，无网页链接）</span>
            <code>${promo.inviteCode}</code>
          </div>
          <button
            class="lg-btn lg-btn-primary"
            data-copy-code="${promo.inviteCode}"
            data-platform="${promo.platformName}"
          >
            ${Icons.copy} 复制邀请码
          </button>
        </div>
      `
      }

      <!-- 规则明细表 -->
      <div class="spec-table">
        <div class="spec-row">
          <span class="spec-key">绑定与开户要求</span>
          <span class="spec-val">${promo.minDeposit}</span>
        </div>
        <div class="spec-row">
          <span class="spec-key">达标留存条件</span>
          <span class="spec-val">${promo.holdRequirement}</span>
        </div>
        <div class="spec-row">
          <span class="spec-key">返利说明</span>
          <span class="spec-val">${promo.settlementTime}</span>
        </div>
      </div>

      <p style="margin:0;font-size:11.5px;color:var(--text-secondary);line-height:1.5;">
        💡 ${promo.tips}
      </p>

      <!-- 底部行动按钮组（严格遵守众安不放外链、盈立突出专属外链） -->
      ${
        isLinkOnly
          ? `
        <div style="display:grid;grid-template-columns:1.35fr 1fr 0.9fr;gap:8px;">
          <a
            class="lg-btn lg-btn-amber"
            href="${promo.inviteLink}"
            target="_blank"
            rel="noopener noreferrer"
          >
            专属链接开户 ${Icons.externalLink}
          </a>
          <button class="lg-btn" data-contact-platform="${promo.platformName}">
            ${Icons.message} 咨询/登记
          </button>
          <button class="lg-btn" data-nav="${detailHash}">
            详情 ${Icons.chevronRight}
          </button>
        </div>
      `
          : `
        <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:8px;">
          <button class="lg-btn" data-contact-platform="${promo.platformName}">
            ${Icons.message} 咨询/登记返利
          </button>
          <button class="lg-btn lg-btn-primary" data-nav="${detailHash}">
            查看开户材料与评测 ${Icons.chevronRight}
          </button>
        </div>
      `
      }
    </article>
  `;
}
