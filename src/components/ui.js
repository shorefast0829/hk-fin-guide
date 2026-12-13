import { Icons } from "./icons.js";
import { SITE_OWNER } from "../data/promos.config.js";

/**
 * 弹出顶部液态玻璃吐司通知
 */
export function showToast(message) {
  const root = document.getElementById("toast-root");
  if (!root) return;
  const el = document.createElement("div");
  el.className = "lg-toast";
  el.innerHTML = `<span style="color:var(--accent-emerald);display:flex">${Icons.check}</span><span>${message}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(-10px) scale(0.95)";
    el.style.transition = "all 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 2400);
}

/**
 * 复制文本至剪贴板并触发液态玻璃提示
 */
export async function copyText(text, successMsg = "已成功复制到剪贴板") {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(successMsg);
  } catch {
    showToast(`请手动长按复制：${text}`);
  }
}

/**
 * 打开「联系站长登记领返利」液态玻璃弹窗
 */
export function openContactModal(platformLabel = "") {
  const root = document.getElementById("modal-root");
  if (!root) return;

  const subHint = platformLabel
    ? `你正在咨询【${platformLabel}】专属开户返利登记`
    : "开户入金达标后，凭截图联系站长结算专属现金返利";

  root.innerHTML = `
    <div class="modal-overlay" id="contact-modal-overlay">
      <div class="lg-surface modal-sheet">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <span class="tag-badge badge-amber">${Icons.sparkles} 专属返利登记通道</span>
          <button class="icon-pill" id="close-contact-modal" aria-label="关闭" style="width:30px;height:30px;font-size:15px;">✕</button>
        </div>
        <h3 style="margin:0 0 6px;font-size:18px;">联系站长 · 核对返利</h3>
        <p style="margin:0 0 14px;font-size:12.5px;color:var(--text-secondary);line-height:1.55;">
          ${subHint}。${SITE_OWNER.telegramOrNote}。
        </p>

        <div class="invite-code-bar" style="margin-bottom:14px;">
          <div class="code-meta">
            <span>站长专属微信号（点击右侧一键复制）</span>
            <code>${SITE_OWNER.wechatId}</code>
          </div>
          <button class="lg-btn lg-btn-primary" id="copy-wechat-btn">
            ${Icons.copy} 复制微信
          </button>
        </div>

        <div class="steps-guide" style="margin-bottom:16px;">
          ${SITE_OWNER.antiLossRules
            .map(
              (r, idx) => `
            <div class="step-node">
              <div class="step-num">${idx + 1}</div>
              <strong>${r.step}</strong>
              <span>${r.desc}</span>
            </div>
          `
            )
            .join("")}
        </div>

        <button class="lg-btn" id="dismiss-modal-btn" style="width:100%;justify-content:center;padding:11px;">
          我知道了
        </button>
      </div>
    </div>
  `;

  document.getElementById("close-contact-modal")?.addEventListener("click", () => (root.innerHTML = ""));
  document.getElementById("dismiss-modal-btn")?.addEventListener("click", () => (root.innerHTML = ""));
  document.getElementById("contact-modal-overlay")?.addEventListener("click", (e) => {
    if (e.target.id === "contact-modal-overlay") root.innerHTML = "";
  });
  document.getElementById("copy-wechat-btn")?.addEventListener("click", () => {
    copyText(SITE_OWNER.wechatId, `站长微信号 ${SITE_OWNER.wechatId} 已复制！`);
  });
}

/**
 * 渲染顶部粘性液态玻璃 Header
 */
export function renderHeader(theme) {
  return `
    <header class="lg-header">
      <div class="header-bar">
        <div class="brand-cluster" data-nav="#/banks" style="cursor:pointer;">
          <div class="brand-orb">${Icons.sparkles}</div>
          <div class="brand-titles">
            <h1>${SITE_OWNER.brandName}</h1>
            <p>${SITE_OWNER.brandSlogan}</p>
          </div>
        </div>
        <div class="header-actions">
          <button class="icon-pill" id="header-contact-btn" title="联系站长领返利" aria-label="联系站长">
            ${Icons.message}
          </button>
          <button class="icon-pill" id="theme-toggle-btn" title="切换深海暗色/冰川亮色玻璃" aria-label="切换主题">
            ${theme === "dark" ? Icons.sun : Icons.moon}
          </button>
        </div>
      </div>
    </header>
  `;
}

/**
 * 渲染底部悬浮液态玻璃胶囊导航 Dock
 */
export function renderFloatingDock(activeTab, promoCount) {
  const tabs = [
    { id: "banks", hash: "#/banks", label: "香港银行", icon: Icons.bank },
    { id: "brokers", hash: "#/brokers", label: "香港券商", icon: Icons.broker },
    { id: "promos", hash: "#/promos", label: "优惠返利", icon: Icons.gift, badge: `${promoCount}福利` },
    { id: "tools", hash: "#/tools", label: "费率/工具", icon: Icons.tools }
  ];

  return `
    <nav class="lg-dock-wrap" aria-label="主导航">
      <div class="lg-dock">
        ${tabs
          .map(
            (t) => `
          <button class="dock-tab ${activeTab === t.id ? "active" : ""}" data-nav="${t.hash}">
            ${t.badge ? `<span class="dock-badge">${t.badge}</span>` : ""}
            ${t.icon}
            <span>${t.label}</span>
          </button>
        `
          )
          .join("")}
      </div>
    </nav>
  `;
}

/**
 * 详情页底部联动的「专属邀请码 & 返利标准」液态玻璃转化卡
 */
export function renderDetailPromoBanner(promo) {
  if (!promo) {
    return `
      <div class="lg-surface section-card" style="text-align:center;">
        <p style="margin:0 0 10px;font-size:12.5px;color:var(--text-secondary);">
          该机构目前以官方直申为主，你也可以前往「优惠返利中心」查看正在进行的高额开户返利平台。
        </p>
        <button class="lg-btn lg-btn-primary" data-nav="#/promos">
          ${Icons.gift} 查看全部高额返利活动
        </button>
      </div>
    `;
  }

  return `
    <section class="lg-surface detail-promo-sticky">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
        <span class="tag-badge badge-amber">${promo.badge}</span>
        <span style="font-size:11.5px;font-weight:700;color:var(--accent-emerald);">${promo.totalValueEst}</span>
      </div>
      <h3 style="margin:0 0 6px;font-size:15.5px;">🎁 本站专属开户福利叠加包</h3>
      <div class="reward-formula" style="margin-bottom:10px;">
        <div class="reward-box">
          <span>官方迎新奖赏</span>
          <strong style="color:var(--accent-cyan);font-size:12px;">${promo.officialReward}</strong>
        </div>
        <div class="reward-plus">+</div>
        <div class="reward-box">
          <span>站长额外返利</span>
          <strong style="color:var(--accent-amber);font-size:13px;">${promo.ownerRebate}</strong>
        </div>
      </div>

      <div class="invite-code-bar" style="margin-bottom:10px;">
        <div class="code-meta">
          <span>专属邀请码 / 兑换码（入金前必填）</span>
          <code>${promo.inviteCode}</code>
        </div>
        <button class="lg-btn lg-btn-primary" data-copy-code="${promo.inviteCode}" data-platform="${promo.platformName}">
          ${Icons.copy} 复制邀请码
        </button>
      </div>

      <p style="margin:0 0 12px;font-size:11.5px;color:var(--text-secondary);line-height:1.5;">
        📌 <strong>达标要求：</strong>${promo.minDeposit}，${promo.holdRequirement}。<br/>
        💡 <strong>防丢单提示：</strong>${promo.tips}
      </p>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <a class="lg-btn lg-btn-amber" href="${promo.inviteLink}" target="_blank" rel="noopener noreferrer">
          专属开户链接 ${Icons.externalLink}
        </a>
        <button class="lg-btn" data-contact-platform="${promo.platformName}">
          ${Icons.message} 登记领返利
        </button>
      </div>
    </section>
  `;
}
