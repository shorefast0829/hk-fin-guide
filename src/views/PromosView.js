import { Icons } from "../components/icons.js?v=4.0";
import { PROMO_LIST, SITE_OWNER } from "../data/promos.config.js?v=4.0";
import { renderRealLogo } from "../components/ui.js?v=4.0";

const PROMO_FILTERS = [
  { id: "all", label: `全部 (${PROMO_LIST.length})` },
  { id: "zabank", label: "ZA Bank 众安" },
  { id: "usmart", label: "盈立证券" },
  { id: "paobank", label: "PAObank 平安" }
];

const POSTER_THEMES = {
  zabank: {
    cls: "za-poster-mint",
    kicker: "香港第一持牌数字银行 · 仅凭邀请码绑定",
    bigHtml: `永久 <span class="za-poster-highlight">HK$0</span> 管理费<br/>自定义靓号 Visa 扣账卡`
  },
  usmart: {
    cls: "za-poster-blue",
    kicker: "周大福入股 SFC 持牌券商 · 必须走专属链接",
    bigHtml: `港股平台费低至 <span class="za-poster-highlight">HK$12</span><br/>新客迎新 + 渠道专属福利`
  },
  paobank: {
    cls: "za-poster-amber",
    kicker: "中国平安集团旗下数字银行 · 新客礼约1500+港币",
    bigHtml: `存2万拿 <span class="za-poster-highlight">HK$200</span> + 20%定存券<br/>每日转账额度高达 20 万`
  }
};

export function renderPromosView(state) {
  const { promoFilter = "all" } = state;

  const list = PROMO_LIST.filter((item) => {
    if (promoFilter === "all") return true;
    return item.targetId === promoFilter;
  });

  return `
    <main class="page-container">
      <section class="lg-surface" style="padding:14px 14px 12px;">
        <div class="steps-guide">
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

      <div class="cards-grid" id="promo-cards-container">
        ${list.map((promo) => renderPromoCoupon(promo)).join("")}
      </div>
    </main>
  `;
}

export function renderPromoCoupon(promo) {
  const detailHash = promo.targetType === "bank" ? `#/bank/${promo.targetId}` : `#/broker/${promo.targetId}`;
  const isLinkOnly = promo.inviteMode === "link_only";
  const poster = POSTER_THEMES[promo.targetId] || POSTER_THEMES.zabank;

  return `
    <article class="za-promo-banner-card">
      <div class="za-promo-poster ${poster.cls}" data-nav="${detailHash}" style="cursor:pointer;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="display:flex;align-items:center;gap:9px;">
            ${renderRealLogo(promo.targetId, promo.platformName, promo.logoGradient, 34)}
            <strong style="font-size:14.5px;">${promo.platformName}</strong>
          </div>
          <span class="tag-badge" style="background:rgba(255,255,255,0.82);color:#111827;">
            ${isLinkOnly ? "🔗 专属链接注册" : "🔑 仅填邀请码"}
          </span>
        </div>
        <div class="za-poster-headline">${poster.bigHtml}</div>
        <div style="font-size:11.5px;opacity:0.78;">${poster.kicker}</div>
      </div>

      <div class="za-promo-body">
        <div class="reward-formula">
          <div class="reward-box">
            <span>🎁 官方迎新礼遇</span>
            <strong style="color:var(--za-green-dark);font-size:11.5px;">${promo.officialReward}</strong>
          </div>
          <div class="reward-plus">+</div>
          <div class="reward-box">
            <span>💰 本站专属返利</span>
            <strong style="color:var(--accent-amber);font-size:12px;">${promo.ownerRebate}</strong>
          </div>
        </div>

        ${
          isLinkOnly
            ? `
          <div class="invite-code-bar">
            <div class="code-meta">
              <span>⚠️ 盈立证券必须点击此专属邀请链接完成注册（无单独填码框）</span>
              <code style="font-size:12.5px;">${promo.inviteLink}</code>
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
              <span>专属邀请码（下载官方 App 开户时填入，无网页注册链接）</span>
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

        <div class="spec-table">
          <div class="spec-row">
            <span class="spec-key">绑定要求</span>
            <span class="spec-val">${promo.minDeposit}</span>
          </div>
          <div class="spec-row">
            <span class="spec-key">返利说明</span>
            <span class="spec-val">${promo.settlementTime}</span>
          </div>
        </div>

        <p style="margin:0;font-size:11.5px;color:var(--text-muted);line-height:1.48;">
          💡 ${promo.tips}
        </p>

        ${
          isLinkOnly
            ? `
          <div style="display:grid;grid-template-columns:1.35fr 1fr 0.85fr;gap:8px;">
            <a
              class="lg-btn lg-btn-primary"
              href="${promo.inviteLink}"
              target="_blank"
              rel="noopener noreferrer"
            >
              专属链接开户 ${Icons.externalLink}
            </a>
            <button class="lg-btn" data-contact-platform="${promo.platformName}">
              ${Icons.message} 咨询
            </button>
            <button class="lg-btn" data-nav="${detailHash}">
              详情 ${Icons.chevronRight}
            </button>
          </div>
        `
            : `
          <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:8px;">
            <button class="lg-btn" data-contact-platform="${promo.platformName}">
              ${Icons.message} 咨询/登记
            </button>
            <button class="lg-btn lg-btn-primary" data-nav="${detailHash}">
              查看开户攻略与PDF ${Icons.chevronRight}
            </button>
          </div>
        `
        }
      </div>
    </article>
  `;
}
