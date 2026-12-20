import { Icons } from "../components/icons.js?v=9.2";
import { PROMO_LIST, SITE_OWNER } from "../data/promos.config.js?v=9.2";
import { renderRealLogo } from "../components/ui.js?v=9.2";
import { escapeHtml, sanitizeSafeUrl } from "../components/securityGuard.js?v=9.2";

export const PROMO_FILTERS = [
  { id: "all", label: `全部 (${PROMO_LIST.length})` },
  { id: "zabank", label: "众安 最高555" },
  { id: "paobank", label: "平安 255" },
  { id: "usmart", label: "盈立 350" },
  { id: "fosun", label: "复星 350" },
  { id: "tengda", label: "腾达 400" },
  { id: "antbank_mo", label: "澳门蚂蚁 400" }
];

const POSTER_THEMES = {
  zabank: { cls: "za-poster-mint", bigHtml: `个人返利最高 <span class="za-poster-highlight">HK$555</span>` },
  paobank: { cls: "za-poster-amber", bigHtml: `个人返利 <span class="za-poster-highlight">HK$255</span>` },
  usmart: { cls: "za-poster-blue", bigHtml: `个人返利 <span class="za-poster-highlight">HK$350</span>` },
  fosun: { cls: "za-poster-amber", bigHtml: `个人返利 <span class="za-poster-highlight">HK$350</span>` },
  tengda: { cls: "za-poster-blue", bigHtml: `个人返利 <span class="za-poster-highlight">HK$400</span>` },
  antbank_mo: { cls: "za-poster-blue", bigHtml: `个人返利 <span class="za-poster-highlight">HK$400</span>` }
};

function renderImgGallery(imgs) {
  if (!imgs || imgs.length === 0) return "";
  return `
    <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
      ${imgs
        .map(
          (im) => `
        <figure style="margin:0;border-radius:12px;overflow:hidden;border:1px solid var(--card-border);background:var(--bg-card);">
          <img src="${escapeHtml(im.src)}" alt="${escapeHtml(im.caption || "")}" loading="lazy" style="width:100%;height:auto;display:block;" />
          ${im.caption ? `<figcaption style="padding:5px 8px;font-size:11px;color:var(--text-secondary);text-align:center;">${escapeHtml(im.caption)}</figcaption>` : ""}
        </figure>
      `
        )
        .join("")}
    </div>
  `;
}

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
          <span class="tag-badge badge-rose">⚠️ 开户福利必读 · 操作前请先联系站长</span>
          <span class="tag-badge badge-emerald">🛡️ 全程闲鱼担保交易</span>
        </div>

        <p style="margin:0 0 10px;font-size:12.5px;line-height:1.58;color:var(--text-primary);">
          1️⃣ <strong>所有返利活动请先联系站长再进行操作！</strong><br/>
          2️⃣ <strong>微信只用来交流，不涉及金钱交易</strong>；所有返利交易<strong>全程在闲鱼平台上进行</strong>。<br/>
          3️⃣ <strong>${escapeHtml(SITE_OWNER.rebateDisclaimer)}。</strong><br/>
          4️⃣ <strong>邀请链接与邀请码：</strong>记得都是<strong>先使用邀请链接再填入邀请码</strong>（众安邀请码需联系站长获取并备注任务几）。
        </p>

        <div style="display:flex;flex-direction:column;gap:8px;">
          <div class="invite-code-bar" style="padding:9px 12px;">
            <div class="code-meta">
              <span>💬 站长微信 (仅用来交流 · 不涉及金钱交易)</span>
              <code style="font-size:13.5px;">${escapeHtml(SITE_OWNER.wechatId)}</code>
            </div>
            <button class="lg-btn lg-btn-primary" style="padding:7px 12px;font-size:12px;flex-shrink:0;" data-copy-code="${escapeHtml(SITE_OWNER.wechatId)}" data-platform="站长微信号">
              ${Icons.copy} 复制微信
            </button>
          </div>
          <div class="invite-code-bar" style="padding:9px 12px;">
            <div class="code-meta">
              <span>🛡️ 闲鱼用户名 (返利交易全程在闲鱼平台上进行)</span>
              <code style="font-size:13.5px;">${escapeHtml(SITE_OWNER.xianyuId)}</code>
            </div>
            <button class="lg-btn" style="padding:7px 12px;font-size:12px;flex-shrink:0;" data-copy-code="${escapeHtml(SITE_OWNER.xianyuId)}" data-platform="站长闲鱼用户名">
              ${Icons.copy} 复制闲鱼号
            </button>
          </div>
        </div>
      </section>

      <div class="filter-pills" id="promo-filter-bar" role="tablist">
        ${PROMO_FILTERS.map(
          (f) => `
          <button
            class="filter-chip ${promoFilter === f.id ? "active" : ""}"
            data-promo-filter="${f.id}"
          >
            ${escapeHtml(f.label)}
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
  const promoDetailHash = `#/promo/${promo.targetId}`;
  const isLinkAndCode = promo.inviteMode === "link_and_code";
  const isContactOwner = promo.inviteMode === "contact_owner";
  const poster = POSTER_THEMES[promo.targetId] || POSTER_THEMES.zabank;
  const safeLink = sanitizeSafeUrl(promo.inviteLink);

  return `
    <article class="za-promo-banner-card">
      <div class="za-promo-poster ${poster.cls}" data-nav="${promoDetailHash}" style="cursor:pointer;padding:14px 16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <div style="display:flex;align-items:center;gap:9px;">
            ${renderRealLogo(promo.targetId, promo.platformName, promo.logoGradient, 34)}
            <strong style="font-size:15px;">${escapeHtml(promo.platformName)}</strong>
          </div>
          <span class="tag-badge" style="background:rgba(255,255,255,0.88);color:#111827;">
            ${isContactOwner ? "💬 联系站长领码" : isLinkAndCode ? "🔗 先链接 + 🔑 再填码" : "🔑 专属邀请码"}
          </span>
        </div>
        <div class="za-poster-headline" style="margin:0;">${poster.bigHtml}</div>
      </div>

      <div class="za-promo-body" style="gap:10px;">
        <!-- 外部直接展示邀请链接与邀请码（众安特殊：仅提示联系站长获取并备注任务几） -->
        ${
          isContactOwner
            ? `
          <div class="invite-code-bar">
            <div class="code-meta">
              <span>众安邀请码（特殊说明）</span>
              <code style="font-size:12.5px;">联系站长获取，添加时备注众安任务几</code>
            </div>
            <button
              class="lg-btn lg-btn-primary"
              data-copy-code="${escapeHtml(SITE_OWNER.wechatId)}"
              data-platform="站长微信号（请备注众安任务几）"
            >
              ${Icons.copy} 复制微信
            </button>
          </div>
        `
            : isLinkAndCode
            ? `
          <div class="invite-code-bar">
            <div class="code-meta">
              <span>① 先使用专属邀请链接注册</span>
              <code style="font-size:11.5px;word-break:break-all;">${escapeHtml(safeLink)}</code>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0;">
              <a
                class="lg-btn lg-btn-primary"
                style="padding:6px 10px;font-size:11.5px;justify-content:center;"
                href="${escapeHtml(safeLink)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                打开链接 ${Icons.externalLink}
              </a>
              <button
                class="lg-btn"
                style="padding:5px 10px;font-size:11.5px;justify-content:center;"
                data-copy-code="${escapeHtml(safeLink)}"
                data-platform="${escapeHtml(promo.platformName)}专属邀请链接"
              >
                ${Icons.copy} 复制链接
              </button>
            </div>
          </div>
          <div class="invite-code-bar">
            <div class="code-meta">
              <span>② 再填入专属邀请码</span>
              <code>${escapeHtml(promo.inviteCode)}</code>
            </div>
            <button
              class="lg-btn lg-btn-primary"
              data-copy-code="${escapeHtml(promo.inviteCode)}"
              data-platform="${escapeHtml(promo.platformName)}邀请码"
            >
              ${Icons.copy} 复制邀请码
            </button>
          </div>
        `
            : `
          <div class="invite-code-bar">
            <div class="code-meta">
              <span>专属邀请码（记得用复制粘贴）</span>
              <code>${escapeHtml(promo.inviteCode)}</code>
            </div>
            <button
              class="lg-btn lg-btn-primary"
              data-copy-code="${escapeHtml(promo.inviteCode)}"
              data-platform="${escapeHtml(promo.platformName)}邀请码"
            >
              ${Icons.copy} 复制邀请码
            </button>
          </div>
        `
        }

        <button
          type="button"
          class="lg-btn lg-btn-primary"
          data-nav="${promoDetailHash}"
          style="width:100%;justify-content:center;padding:11px 14px;font-size:13.5px;"
        >
          查看福利详情（个人返利 / 系统返利 / 注意事项） ${Icons.chevronRight}
        </button>
      </div>
    </article>
  `;
}

/**
 * 独立二级页面：开户福利详情页 (#/promo/:targetId)
 * 清晰展示三大板块：个人返利 / 系统返利 / 注意事项
 */
export function renderPromoDetailView(targetId) {
  const promo = PROMO_LIST.find((p) => p.targetId === targetId);
  if (!promo) {
    return `
      <main class="page-container">
        <div class="detail-nav-bar">
          <button class="lg-btn" data-nav="#/promos">${Icons.arrowLeft} 返回开户福利</button>
        </div>
        <section class="lg-surface section-card" style="text-align:center;">
          <h3>未找到该平台福利信息</h3>
        </section>
      </main>
    `;
  }

  const isLinkAndCode = promo.inviteMode === "link_and_code";
  const isContactOwner = promo.inviteMode === "contact_owner";
  const poster = POSTER_THEMES[promo.targetId] || POSTER_THEMES.zabank;
  const safeLink = sanitizeSafeUrl(promo.inviteLink);

  return `
    <main class="page-container">
      <div class="detail-nav-bar">
        <button class="lg-btn" data-nav="#/promos">
          ${Icons.arrowLeft} 返回开户福利
        </button>
        <button class="lg-btn" data-share-title="${escapeHtml(promo.platformName)}开户福利">
          ${Icons.share} 分享
        </button>
      </div>

      <!-- 福利头卡与邀请链接/邀请码 -->
      <article class="za-promo-banner-card">
        <div class="za-promo-poster ${poster.cls}" style="padding:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <div style="display:flex;align-items:center;gap:10px;">
              ${renderRealLogo(promo.targetId, promo.platformName, promo.logoGradient, 38)}
              <strong style="font-size:16.5px;">${escapeHtml(promo.platformName)}</strong>
            </div>
            <span class="tag-badge" style="background:rgba(255,255,255,0.9);color:#111827;">
              ${isContactOwner ? "💬 联系站长领码" : isLinkAndCode ? "🔗 先链接 + 🔑 再填码" : "🔑 专属邀请码"}
            </span>
          </div>
          <div class="za-poster-headline" style="margin:0;">${poster.bigHtml}</div>
        </div>

        <div class="za-promo-body" style="gap:10px;">
          ${
            isContactOwner
              ? `
            <div class="invite-code-bar">
              <div class="code-meta">
                <span>众安邀请码（特殊说明）</span>
                <code style="font-size:12.5px;">联系站长获取，添加时备注众安任务几</code>
              </div>
              <button
                class="lg-btn lg-btn-primary"
                data-copy-code="${escapeHtml(SITE_OWNER.wechatId)}"
                data-platform="站长微信号（请备注众安任务几）"
              >
                ${Icons.copy} 复制微信
              </button>
            </div>
          `
              : isLinkAndCode
              ? `
            <div class="invite-code-bar">
              <div class="code-meta">
                <span>① 先使用专属邀请链接注册</span>
                <code style="font-size:11.5px;word-break:break-all;">${escapeHtml(safeLink)}</code>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;flex-shrink:0;">
                <a
                  class="lg-btn lg-btn-primary"
                  style="padding:6px 10px;font-size:11.5px;justify-content:center;"
                  href="${escapeHtml(safeLink)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  打开链接 ${Icons.externalLink}
                </a>
                <button
                  class="lg-btn"
                  style="padding:5px 10px;font-size:11.5px;justify-content:center;"
                  data-copy-code="${escapeHtml(safeLink)}"
                  data-platform="${escapeHtml(promo.platformName)}专属邀请链接"
                >
                  ${Icons.copy} 复制链接
                </button>
              </div>
            </div>
            <div class="invite-code-bar">
              <div class="code-meta">
                <span>② 再填入专属邀请码</span>
                <code>${escapeHtml(promo.inviteCode)}</code>
              </div>
              <button
                class="lg-btn lg-btn-primary"
                data-copy-code="${escapeHtml(promo.inviteCode)}"
                data-platform="${escapeHtml(promo.platformName)}邀请码"
              >
                ${Icons.copy} 复制邀请码
              </button>
            </div>
          `
              : `
            <div class="invite-code-bar">
              <div class="code-meta">
                <span>专属邀请码（记得用复制粘贴）</span>
                <code>${escapeHtml(promo.inviteCode)}</code>
              </div>
              <button
                class="lg-btn lg-btn-primary"
                data-copy-code="${escapeHtml(promo.inviteCode)}"
                data-platform="${escapeHtml(promo.platformName)}邀请码"
              >
                ${Icons.copy} 复制邀请码
              </button>
            </div>
          `
          }
        </div>
      </article>

      <!-- 板块一：个人返利 -->
      <section class="lg-surface section-card" style="background:rgba(0,196,125,0.06);border:1px solid rgba(0,196,125,0.22);">
        <h3 class="section-title" style="color:var(--za-green-dark);margin-bottom:10px;">💰 一、个人返利（${escapeHtml(promo.ownerRebate)}）</h3>
        ${(promo.personalTasks || [])
          .map(
            (task) => `
          <div style="margin-bottom:10px;padding:11px 12px;border-radius:14px;background:var(--bg-card);">
            <strong style="font-size:13.5px;display:block;margin-bottom:4px;color:var(--text-primary);">${escapeHtml(task.title)}</strong>
            <p style="margin:0;font-size:12.5px;line-height:1.52;color:var(--text-secondary);">${escapeHtml(task.summary)}</p>
            ${
              task.bullets && task.bullets.length
                ? `<ul style="margin:6px 0 0;padding-left:16px;font-size:12px;line-height:1.55;color:var(--text-primary);display:flex;flex-direction:column;gap:4px;">
                    ${task.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
                   </ul>`
                : ""
            }
            ${renderImgGallery(task.images)}
          </div>
        `
          )
          .join("")}
      </section>

      <!-- 板块二：系统返利 -->
      <section class="lg-surface section-card" style="background:rgba(59,130,246,0.06);border:1px solid rgba(59,130,246,0.2);">
        <h3 class="section-title" style="color:#1d4ed8;margin-bottom:8px;">🎁 二、系统返利（官方活动发放）</h3>
        <ul style="margin:0;padding-left:16px;font-size:12.5px;line-height:1.55;color:var(--text-primary);display:flex;flex-direction:column;gap:5px;">
          ${(promo.systemRewardsText || []).map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ul>
        ${renderImgGallery(promo.systemRewardImages)}
      </section>

      <!-- 板块三：注意事项 -->
      <section class="lg-surface section-card" style="background:rgba(244,63,94,0.06);border:1px solid rgba(244,63,94,0.22);">
        <h3 class="section-title" style="color:#e11d48;margin-bottom:8px;">⚠️ 三、注意事项（防丢单必看）</h3>
        <ul style="margin:0;padding-left:16px;font-size:12.5px;line-height:1.55;color:var(--text-primary);display:flex;flex-direction:column;gap:5px;">
          ${(promo.noticeBullets || []).map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
        </ul>
        ${renderImgGallery(promo.noticeImages)}
      </section>
    </main>
  `;
}
