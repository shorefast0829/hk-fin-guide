import { Icons } from "../components/icons.js?v=3.0";
import { PROMO_LIST, SITE_OWNER } from "../data/promos.config.js?v=3.0";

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
    bigHtml: `永久 <span class="za-poster-highlight">HK$0</span> 管理费<br/>送自选靓号 Visa 扣账卡`
  },
  usmart: {
    cls: "za-poster-blue",
    kicker: "周大福入股 SFC 持牌券商 · 必须走专属链接",
    bigHtml: `港股平台费低至 <span class="za-poster-highlight">HK$12</span><br/>新客迎新 + 渠道专属福利`
  },
  paobank: {
    cls: "za-poster-amber",
    kicker: "中国平安集团旗下香港数字银行 · 邀请码迎新",
    bigHtml: `高息港美定存 <span class="za-poster-highlight">HK$100</span> 起<br/>永久 0 账户管理费`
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
      <!-- 复刻参考视频 00:02 顶部圆形精选入口排 -->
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

      <!-- 视频 00:02 同款极简无框分类栏：全部 | ZA Bank | 盈立证券 | PAObank -->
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

      <!-- 视频 00:03 ~ 00:05 同款柔和彩色渐变海报主题大卡列表 -->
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
      <!-- 顶部彩色渐变海报头（1:1 复刻视频 00:03 优惠横幅视觉） -->
      <div class="za-promo-poster ${poster.cls}" data-nav="${detailHash}" style="cursor:pointer;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="entity-logo" style="width:30px;height:30px;font-size:11px;background:${promo.logoGradient};">
              ${promo.logoText}
            </div>
            <strong style="font-size:14px;">${promo.platformName}</strong>
          </div>
          <span class="tag-badge" style="background:rgba(255,255,255,0.75);color:#111827;">
            ${isLinkOnly ? "🔗 专属链接注册" : "🔑 仅填邀请码"}
          </span>
        </div>
        <div class="za-poster-headline">${poster.bigHtml}</div>
        <div style="font-size:11.5px;opacity:0.78;">${poster.kicker}</div>
      </div>

      <!-- 纯白清爽操作与规则底区 -->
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
              查看开户材料与评测 ${Icons.chevronRight}
            </button>
          </div>
        `
        }
      </div>
    </article>
  `;
}
