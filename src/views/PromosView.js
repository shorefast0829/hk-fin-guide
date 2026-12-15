import { Icons } from "../components/icons.js?v=8.0";
import { PROMO_LIST, SITE_OWNER } from "../data/promos.config.js?v=8.0";
import { renderRealLogo } from "../components/ui.js?v=8.0";

export const PROMO_FILTERS = [
  { id: "all", label: `全部 (${PROMO_LIST.length})` },
  { id: "zabank", label: "众安 HK$560" },
  { id: "paobank", label: "平安 HK$277" },
  { id: "antbank_mo", label: "澳门蚂蚁 HK$400" },
  { id: "usmart", label: "盈立 HK$350" },
  { id: "fosun", label: "复星 HK$350" }
];

const POSTER_THEMES = {
  zabank: {
    cls: "za-poster-mint",
    kicker: "香港第一持牌数字银行 · 邀请码 V8YS69",
    bigHtml: `个人返利 <span class="za-poster-highlight">HK$560</span><br/>永久 0 管理费 · 自选靓号 Visa`
  },
  paobank: {
    cls: "za-poster-amber",
    kicker: "中国平安集团旗下数字银行 · 邀请码 P4RISR",
    bigHtml: `个人返利 <span class="za-poster-highlight">HK$277</span><br/>20万日转账限额 · 高息定存`
  },
  antbank_mo: {
    cls: "za-poster-blue",
    kicker: "澳门持牌数字银行 · 邀请码 LP4EUJ6H",
    bigHtml: `个人返利 <span class="za-poster-highlight">HK$400</span><br/>0管理费 · 内置港美股交易`
  },
  usmart: {
    cls: "za-poster-blue",
    kicker: "先走邀请链接 + 再填邀请码 vfize",
    bigHtml: `个人返利 <span class="za-poster-highlight">HK$350</span><br/>共享高达 HK$2,880* 精选股票礼`
  },
  fosun: {
    cls: "za-poster-amber",
    kicker: "先走邀请链接 + 再填邀请码 QWGRDJ",
    bigHtml: `个人返利 <span class="za-poster-highlight">HK$350</span><br/>港美股终生0佣 · 美债三费全免`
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
      <!-- 顶部强制防丢单 & 闲鱼担保交易规则总声明 -->
      <section class="lg-surface" style="padding:14px;border:1px solid rgba(244,63,94,0.34);">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
          <span class="tag-badge badge-rose">⚠️ 返利必读铁律 · 操作前请先联系站长</span>
          <span class="tag-badge badge-emerald">🛡️ 全程闲鱼担保交易</span>
        </div>

        <p style="margin:0 0 10px;font-size:12.5px;line-height:1.58;color:var(--text-primary);">
          1️⃣ <strong>所有返利活动请先联系站长再进行操作！</strong><br/>
          2️⃣ <strong>微信只用来交流，不涉及金钱交易</strong>；所有返利交易<strong>全程在闲鱼平台上进行</strong>。<br/>
          3️⃣ <strong>${SITE_OWNER.rebateDisclaimer}。</strong>
        </p>

        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
          <div class="invite-code-bar" style="padding:9px 12px;">
            <div class="code-meta">
              <span>💬 站长微信 (仅用来交流 · 不涉及金钱交易)</span>
              <code style="font-size:13.5px;">${SITE_OWNER.wechatId}</code>
            </div>
            <button class="lg-btn lg-btn-primary" style="padding:7px 12px;font-size:12px;flex-shrink:0;" data-copy-code="${SITE_OWNER.wechatId}" data-platform="站长微信号">
              ${Icons.copy} 复制微信
            </button>
          </div>
          <div class="invite-code-bar" style="padding:9px 12px;">
            <div class="code-meta">
              <span>🛡️ 闲鱼用户名 (返利交易全程在闲鱼平台上进行)</span>
              <code style="font-size:13.5px;">${SITE_OWNER.xianyuId}</code>
            </div>
            <button class="lg-btn" style="padding:7px 12px;font-size:12px;flex-shrink:0;" data-copy-code="${SITE_OWNER.xianyuId}" data-platform="站长闲鱼用户名">
              ${Icons.copy} 复制闲鱼号
            </button>
          </div>
        </div>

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
  const isLinkAndCode = promo.inviteMode === "link_and_code";
  const poster = POSTER_THEMES[promo.targetId] || POSTER_THEMES.zabank;

  return `
    <article class="za-promo-banner-card">
      <div class="za-promo-poster ${poster.cls}" data-nav="${detailHash}" style="cursor:pointer;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="display:flex;align-items:center;gap:9px;">
            ${renderRealLogo(promo.targetId, promo.platformName, promo.logoGradient, 34)}
            <strong style="font-size:14.5px;">${promo.platformName}</strong>
          </div>
          <span class="tag-badge" style="background:rgba(255,255,255,0.86);color:#111827;">
            ${isLinkAndCode ? "🔗 先链接 + 🔑 再填码" : "🔑 专属邀请码"}
          </span>
        </div>
        <div class="za-poster-headline">${poster.bigHtml}</div>
        <div style="font-size:11.5px;opacity:0.84;">${poster.kicker}</div>
      </div>

      <div class="za-promo-body">
        <div class="reward-formula">
          <div class="reward-box">
            <span>🎁 官方活动奖励 (系统发放)</span>
            <strong style="color:var(--za-green-dark);font-size:11.5px;">${promo.officialReward}</strong>
          </div>
          <div class="reward-plus">+</div>
          <div class="reward-box">
            <span>💰 个人返利 (闲鱼 shorefast)</span>
            <strong style="color:var(--accent-amber);font-size:13px;">${promo.ownerRebate}</strong>
          </div>
        </div>

        <div style="padding:7px 10px;border-radius:10px;background:rgba(245,158,11,0.11);font-size:11.5px;font-weight:700;color:var(--text-primary);line-height:1.45;">
          📌 ${promo.rebateNote || SITE_OWNER.rebateDisclaimer}（请先联系站长微信 <code>${SITE_OWNER.wechatId}</code> 再操作）
        </div>

        ${
          isLinkAndCode
            ? `
          <div class="invite-code-bar">
            <div class="code-meta">
              <span>第一步：先使用此专属邀请链接打开注册</span>
              <code style="font-size:12px;word-break:break-all;">${promo.inviteLink}</code>
            </div>
            <button
              class="lg-btn"
              data-copy-code="${promo.inviteLink}"
              data-platform="${promo.platformName}专属邀请链接"
            >
              ${Icons.copy} 复制链接
            </button>
          </div>
          <div class="invite-code-bar">
            <div class="code-meta">
              <span>第二步：再填入专属邀请码</span>
              <code>${promo.inviteCode}</code>
            </div>
            <button
              class="lg-btn lg-btn-primary"
              data-copy-code="${promo.inviteCode}"
              data-platform="${promo.platformName}邀请码"
            >
              ${Icons.copy} 复制邀请码
            </button>
          </div>
        `
            : `
          <div class="invite-code-bar">
            <div class="code-meta">
              <span>专属邀请码（先联系站长确认，开户时填入）</span>
              <code>${promo.inviteCode}</code>
            </div>
            <button
              class="lg-btn lg-btn-primary"
              data-copy-code="${promo.inviteCode}"
              data-platform="${promo.platformName}邀请码"
            >
              ${Icons.copy} 复制邀请码
            </button>
          </div>
        `
        }

        <div class="spec-table">
          <div class="spec-row">
            <span class="spec-key">操作顺序</span>
            <span class="spec-val">${promo.minDeposit}</span>
          </div>
          <div class="spec-row">
            <span class="spec-key">结算方式</span>
            <span class="spec-val">${promo.settlementTime}</span>
          </div>
        </div>

        <p style="margin:0;font-size:11.5px;color:var(--text-muted);line-height:1.48;">
          💡 ${promo.tips}
        </p>

        ${
          isLinkAndCode
            ? `
          <div style="display:grid;grid-template-columns:1.05fr 1.3fr 0.75fr;gap:8px;">
            <button class="lg-btn" data-contact-platform="${promo.platformName}">
              ${Icons.message} 先联站长
            </button>
            <a
              class="lg-btn lg-btn-primary"
              style="justify-content:center;"
              href="${promo.inviteLink}"
              target="_blank"
              rel="noopener noreferrer"
            >
              打开邀请链接 ${Icons.externalLink}
            </a>
            <button class="lg-btn" data-nav="${detailHash}" style="justify-content:center;">
              攻略 ${Icons.chevronRight}
            </button>
          </div>
        `
            : `
          <div style="display:grid;grid-template-columns:1.1fr 1.15fr;gap:8px;">
            <button class="lg-btn" data-contact-platform="${promo.platformName}">
              ${Icons.message} 先联系站长
            </button>
            <button class="lg-btn lg-btn-primary" data-nav="${detailHash}" style="justify-content:center;">
              查看开户攻略 ${Icons.chevronRight}
            </button>
          </div>
        `
        }
      </div>
    </article>
  `;
}
