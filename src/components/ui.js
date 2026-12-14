import { Icons } from "./icons.js?v=5.0";
import { SITE_OWNER } from "../data/promos.config.js?v=5.0";
import { syncDockGlider } from "./liquidMorph.js?v=5.0";

export const DOCK_TABS = [
  { id: "banks", hash: "#/banks", label: "港澳银行", title: "港澳银行", icon: Icons.bank },
  { id: "brokers", hash: "#/brokers", label: "香港券商", title: "香港券商", icon: Icons.broker },
  { id: "promos", hash: "#/promos", label: "优惠", title: "优惠", icon: Icons.gift, badgeKey: true },
  { id: "remit", hash: "#/remit", label: "出入金", title: "出入金", icon: Icons.exchange }
];

/**
 * 统一渲染真实官方高清品牌 Logo（离线打包时亦自动转为内联 Base64）
 */
export function renderRealLogo(entityId, altText = "", fallbackGradient = "", size = 42) {
  const radius = Math.round(size * 0.27);
  return `<img
    class="real-entity-logo"
    src="./public/logos/${entityId}.png"
    alt="${altText}"
    style="width:${size}px;height:${size}px;border-radius:${radius}px;"
    loading="lazy"
  />`;
}

export function showToast(message) {
  const root = document.getElementById("toast-root");
  if (!root) return;
  const el = document.createElement("div");
  el.className = "lg-toast";
  el.innerHTML = `<span style="color:var(--za-green);display:flex">${Icons.check}</span><span>${message}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(-10px) scale(0.95)";
    el.style.transition = "all 0.24s ease";
    setTimeout(() => el.remove(), 250);
  }, 2400);
}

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
    showToast(`请手动复制：${text}`);
  }
}

export function openContactModal(platformLabel = "") {
  const root = document.getElementById("modal-root");
  if (!root) return;

  const subHint = platformLabel
    ? `你正在查看【${platformLabel}】开户福利与返利登记说明`
    : "目前首批精选开通众安银行、盈立证券与平安数字银行专属福利通道";

  root.innerHTML = `
    <div class="modal-overlay" id="contact-modal-overlay">
      <div class="lg-surface modal-sheet">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <span class="tag-badge badge-emerald">${Icons.sparkles} 专属返利登记通道</span>
          <button class="icon-pill" id="close-contact-modal" aria-label="关闭" style="width:30px;height:30px;font-size:14px;">✕</button>
        </div>
        <h3 style="margin:0 0 6px;font-size:18px;">联系站长 · 登记核对</h3>
        <p style="margin:0 0 14px;font-size:12.5px;color:var(--text-secondary);line-height:1.55;">
          ${subHint}。${SITE_OWNER.telegramOrNote}。
        </p>

        <div class="invite-code-bar" style="margin-bottom:14px;">
          <div class="code-meta">
            <span>站长联系微信（可在 promos.config.js 中替换）</span>
            <code>${SITE_OWNER.wechatId}</code>
          </div>
          <button class="lg-btn lg-btn-primary" id="copy-wechat-btn">
            ${Icons.copy} 复制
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

        <button class="lg-btn lg-btn-primary" id="dismiss-modal-btn" style="width:100%;justify-content:center;padding:11px;">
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
    copyText(SITE_OWNER.wechatId, `站长联系方式【${SITE_OWNER.wechatId}】已复制！`);
  });
}

export function renderHeader(theme, pageTitle = "港澳银行") {
  return `
    <header class="lg-header" id="persistent-header">
      <div class="header-bar">
        <div class="brand-cluster" id="replay-splash-trigger" title="点击重播 Hi, shorefast 流线启动动画" style="cursor:pointer;">
          <div class="brand-orb">
            <img class="theme-logo logo-for-dark" src="./public/logo-for-dark.png" alt="SF Logo" />
            <img class="theme-logo logo-for-light" src="./public/logo-for-light.png" alt="SF Logo" />
          </div>
          <div class="brand-titles">
            <h1 id="header-page-title">${pageTitle}</h1>
          </div>
        </div>
        <div class="header-actions">
          <button class="icon-pill" id="header-contact-btn" title="联系站长" aria-label="联系站长">
            ${Icons.message}
          </button>
          <button class="icon-pill" id="theme-toggle-btn" title="切换云白薄荷/暗夜薄荷主题" aria-label="切换主题">
            ${theme === "dark" ? Icons.sun : Icons.moon}
          </button>
        </div>
      </div>
    </header>
  `;
}

export function updateHeaderTitle(title) {
  const el = document.getElementById("header-page-title");
  if (el) el.textContent = title;
}

export function renderFloatingDock(activeTab, promoCount) {
  return `
    <nav class="lg-dock-wrap" aria-label="主导航" id="persistent-dock">
      <div class="lg-dock">
        <div class="dock-liquid-glider" id="dock-liquid-glider"></div>
        ${DOCK_TABS.map(
          (t) => `
          <button class="dock-tab ${activeTab === t.id ? "active" : ""}" data-nav="${t.hash}" data-dock-id="${t.id}">
            ${t.badgeKey ? `<span class="dock-badge">${promoCount}</span>` : ""}
            ${t.icon}
            <span>${t.label}</span>
          </button>
        `
        ).join("")}
      </div>
    </nav>
  `;
}

export function updateDockSelection(activeTab, animate = true) {
  const dock = document.querySelector("#persistent-dock .lg-dock");
  if (!dock) return;

  const tabObj = DOCK_TABS.find((t) => t.id === activeTab);
  if (tabObj) updateHeaderTitle(tabObj.title);

  dock.querySelectorAll(".dock-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-dock-id") === activeTab);
  });

  syncDockGlider(animate);
}

export function renderDetailPromoBanner(promo) {
  if (!promo) {
    return `
      <div class="lg-surface section-card" style="text-align:center;">
        <p style="margin:0 0 12px;font-size:12.5px;color:var(--text-secondary);">
          该平台目前暂未开通本站额外返利（按上方准备材料直申即可）。查看当前精选开通的 3 大优惠福利通道：
        </p>
        <button class="lg-btn lg-btn-primary" style="width:100%;padding:12px;" data-nav="#/promos">
          ${Icons.gift} 查看众安 / 盈立 / 平安专属福利
        </button>
      </div>
    `;
  }

  const isLinkOnly = promo.inviteMode === "link_only";

  return `
    <section class="lg-surface detail-promo-sticky">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
        <span class="tag-badge badge-emerald">${promo.badge}</span>
        <span style="font-size:11.5px;font-weight:700;color:var(--za-green-dark);">
          ${isLinkOnly ? "必须走专属链接" : "仅凭邀请码绑定"}
        </span>
      </div>
      <h3 style="margin:0 0 8px;font-size:16px;">🎁 本站已开通专属开户福利</h3>

      <div class="reward-formula" style="margin-bottom:12px;">
        <div class="reward-box">
          <span>官方迎新礼遇</span>
          <strong style="color:var(--za-green-dark);font-size:12px;">${promo.officialReward}</strong>
        </div>
        <div class="reward-plus">+</div>
        <div class="reward-box">
          <span>本站额外返利</span>
          <strong style="color:var(--accent-amber);font-size:12.5px;">${promo.ownerRebate}</strong>
        </div>
      </div>

      ${
        isLinkOnly
          ? `
        <div class="invite-code-bar" style="margin-bottom:10px;">
          <div class="code-meta">
            <span>⚠️ 盈立证券必须点击专属邀请链接注册（无单独邀请码输入框）</span>
            <code style="font-size:13px;">${promo.inviteLink}</code>
          </div>
          <button class="lg-btn" data-copy-code="${promo.inviteLink}" data-platform="${promo.platformName}专属链接">
            ${Icons.copy} 复制链接
          </button>
        </div>
        <p style="margin:0 0 12px;font-size:11.5px;color:var(--text-secondary);line-height:1.5;">
          💡 ${promo.tips}
        </p>
        <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:8px;">
          <a class="lg-btn lg-btn-primary" style="padding:11px;" href="${promo.inviteLink}" target="_blank" rel="noopener noreferrer">
            直达专属链接开户 ${Icons.externalLink}
          </a>
          <button class="lg-btn" data-contact-platform="${promo.platformName}">
            ${Icons.message} 咨询/登记
          </button>
        </div>
      `
          : `
        <div class="invite-code-bar" style="margin-bottom:10px;">
          <div class="code-meta">
            <span>专属邀请码（下载官方 App 开户时填入绑定）</span>
            <code>${promo.inviteCode}</code>
          </div>
          <button class="lg-btn lg-btn-primary" data-copy-code="${promo.inviteCode}" data-platform="${promo.platformName}">
            ${Icons.copy} 复制邀请码
          </button>
        </div>
        <p style="margin:0 0 12px;font-size:11.5px;color:var(--text-secondary);line-height:1.5;">
          💡 ${promo.tips}
        </p>
        <button class="lg-btn lg-btn-primary" style="width:100%;padding:11px;" data-contact-platform="${promo.platformName}">
          ${Icons.message} 联系站长咨询 / 登记返利
        </button>
      `
      }
    </section>
  `;
}
