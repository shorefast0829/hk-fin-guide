import { Icons } from "../components/icons.js";
import { PROMO_LIST, SITE_OWNER } from "../data/promos.config.js";

const PROMO_FILTERS = [
  { id: "all", label: `全部福利 (${PROMO_LIST.length})` },
  { id: "featured", label: "🔥 严选高返主推" },
  { id: "broker", label: "📈 券商入金返利" },
  { id: "bank", label: "🏦 港卡开户羊毛" }
];

export function renderPromosView(state) {
  const { promoFilter = "all" } = state;

  const list = PROMO_LIST.filter((item) => {
    if (promoFilter === "featured") return item.featured;
    if (promoFilter === "broker") return item.targetType === "broker";
    if (promoFilter === "bank") return item.targetType === "bank";
    return true;
  });

  return `
    <main class="page-container">
      <!-- 顶部高转化返利总览英雄卡 -->
      <section class="lg-surface hero-banner">
        <div class="hero-eyebrow" style="color:var(--accent-amber);background:rgba(251,191,36,0.15);border-color:rgba(251,191,36,0.35);">
          ${Icons.gift} 官方迎新全额拿 + 站长专属现金返利
        </div>
        <h2>开户优惠活动 & 专属返利中心</h2>
        <p>使用下方专属邀请码或专属链接完成开户及首笔入金，你不仅能 100% 拿满平台官方迎新奖励，还能额外领取本站专属现金返利！</p>

        <!-- 防丢单黄金三步流程 -->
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

      <!-- 站长快捷联系条 -->
      <section class="lg-surface" style="padding:12px 15px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <strong style="font-size:13px;display:block;">已完成入金？点击登记领现金返利</strong>
          <span style="font-size:11px;color:var(--text-muted);">站长微信：${SITE_OWNER.wechatId}（极速核验结算）</span>
        </div>
        <button class="lg-btn lg-btn-primary" data-contact-platform="开户返利结算">
          ${Icons.message} 领返利
        </button>
      </section>

      <!-- 优惠分类胶囊 -->
      <div class="filter-pills" role="tablist">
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

      <!-- 液态玻璃返利礼券卡片列表 -->
      <div class="cards-grid">
        ${list.map((promo) => renderPromoCoupon(promo)).join("")}
      </div>
    </main>
  `;
}

function renderPromoCoupon(promo) {
  const detailHash = promo.targetType === "bank" ? `#/bank/${promo.targetId}` : `#/broker/${promo.targetId}`;

  return `
    <article class="lg-surface promo-card">
      <div class="entity-card-top">
        <div class="entity-identity" data-nav="${detailHash}" style="cursor:pointer;">
          <div class="entity-logo" style="background:${promo.logoGradient};">
            ${promo.logoText}
          </div>
          <div class="entity-title-box">
            <h3>${promo.platformName}</h3>
            <p class="entity-subtitle" style="color:var(--accent-emerald);font-weight:700;">
              ${promo.totalValueEst}
            </p>
          </div>
        </div>
        <span class="tag-badge badge-amber">${promo.badge}</span>
      </div>

      <!-- 双倍收益公式盒 -->
      <div class="reward-formula">
        <div class="reward-box">
          <span>🎁 官方迎新礼</span>
          <strong style="color:var(--accent-cyan);font-size:12px;">${promo.officialReward}</strong>
        </div>
        <div class="reward-plus">+</div>
        <div class="reward-box">
          <span>💰 本站额外返利</span>
          <strong style="color:var(--accent-amber);font-size:13.5px;">${promo.ownerRebate}</strong>
        </div>
      </div>

      <!-- 专属邀请码一键复制栏 -->
      <div class="invite-code-bar">
        <div class="code-meta">
          <span>专属邀请码 / 兑换码（入金前绑定）</span>
          <code>${promo.inviteCode}</code>
        </div>
        <button
          class="lg-btn lg-btn-primary"
          data-copy-code="${promo.inviteCode}"
          data-platform="${promo.platformName}"
        >
          ${Icons.copy} 一键复制
        </button>
      </div>

      <!-- 返利达标标准明细 -->
      <div class="spec-table">
        <div class="spec-row">
          <span class="spec-key">首笔入金标准</span>
          <span class="spec-val">${promo.minDeposit}</span>
        </div>
        <div class="spec-row">
          <span class="spec-key">留存与交易要求</span>
          <span class="spec-val">${promo.holdRequirement}</span>
        </div>
        <div class="spec-row">
          <span class="spec-key">返利结算周期</span>
          <span class="spec-val">${promo.settlementTime}</span>
        </div>
      </div>

      <p style="margin:0;font-size:11.5px;color:var(--text-muted);line-height:1.45;">
        ⚠️ 防丢单贴士：${promo.tips}
      </p>

      <!-- 三联行动栏 -->
      <div style="display:grid;grid-template-columns:1.2fr 1fr 0.9fr;gap:7px;">
        <a
          class="lg-btn lg-btn-amber"
          href="${promo.inviteLink}"
          target="_blank"
          rel="noopener noreferrer"
        >
          直达开户 ${Icons.externalLink}
        </a>
        <button class="lg-btn" data-contact-platform="${promo.platformName}">
          ${Icons.message} 登记返利
        </button>
        <button class="lg-btn" data-nav="${detailHash}">
          看评测 ${Icons.chevronRight}
        </button>
      </div>
    </article>
  `;
}
