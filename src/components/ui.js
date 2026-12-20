import { Icons } from "./icons.js?v=9.2";
import { SITE_OWNER } from "../data/promos.config.js?v=9.2";
import { SUPPORTED_LANGS, getCurrentLang, getLangMeta } from "./i18n.js?v=9.4";
import { syncDockGlider } from "./liquidMorph.js?v=9.2";

export const DOCK_TABS = [
  { id: "banks", hash: "#/banks", label: "港澳银行", title: "港澳银行", icon: Icons.bank },
  { id: "brokers", hash: "#/brokers", label: "香港券商", title: "香港券商", icon: Icons.broker },
  { id: "promos", hash: "#/promos", label: "开户福利", title: "开户福利", icon: Icons.gift, badgeKey: true },
  { id: "remit", hash: "#/remit", label: "出入金", title: "出入金", icon: Icons.exchange },
  { id: "faq", hash: "#/faq", label: "常见问题", title: "常见问题", icon: Icons.helpCircle }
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
    ? `你正在咨询【${platformLabel}】专属开户返利（操作前请务必先联系站长确认！）`
    : "当前已开通众安(最高555)、平安(255)、盈立(350)、复星(350)、腾达(400)、澳门蚂蚁(400)专属返利";

  root.innerHTML = `
    <div class="modal-overlay" id="contact-modal-overlay">
      <div class="lg-surface modal-sheet">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <span class="tag-badge badge-emerald">${Icons.sparkles} 站长交流与闲鱼担保结算</span>
          <button class="icon-pill" id="close-contact-modal" aria-label="关闭" style="width:30px;height:30px;font-size:14px;">✕</button>
        </div>
        <h3 style="margin:0 0 6px;font-size:18px;">先联系站长 · 闲鱼安全结算</h3>
        <p style="margin:0 0 10px;font-size:12.5px;color:var(--text-secondary);line-height:1.55;">
          ${subHint}
        </p>

        <div style="padding:10px 12px;border-radius:13px;border:1px solid rgba(244,63,94,0.35);background:rgba(244,63,94,0.08);font-size:12px;line-height:1.55;color:var(--text-primary);margin-bottom:12px;">
          ⚠️ <strong>重要必读：</strong>所有返利活动请<strong>先联系站长再进行操作</strong>！微信只用来交流，<strong>不涉及金钱交易</strong>；交易全程在<strong>闲鱼平台</strong>上进行。<br/>
          📌 <strong>${SITE_OWNER.rebateDisclaimer}。</strong>
        </div>

        <div class="invite-code-bar" style="margin-bottom:10px;">
          <div class="code-meta">
            <span>💬 站长微信（仅作开户交流核对 · 不涉及金钱交易）</span>
            <code>${SITE_OWNER.wechatId}</code>
          </div>
          <button class="lg-btn lg-btn-primary" id="copy-wechat-btn">
            ${Icons.copy} 复制微信
          </button>
        </div>

        <div class="invite-code-bar" style="margin-bottom:14px;">
          <div class="code-meta">
            <span>🛡️ 站长闲鱼用户名（返利交易全程在闲鱼平台上进行）</span>
            <code>${SITE_OWNER.xianyuId}</code>
          </div>
          <button class="lg-btn" id="copy-xianyu-btn">
            ${Icons.copy} 复制闲鱼号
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
          我已了解（先联系站长再操作）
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
    copyText(SITE_OWNER.wechatId, `站长微信号【${SITE_OWNER.wechatId}】已复制（仅用于交流）！`);
  });
  document.getElementById("copy-xianyu-btn")?.addEventListener("click", () => {
    copyText(SITE_OWNER.xianyuId, `站长闲鱼用户名【${SITE_OWNER.xianyuId}】已复制！`);
  });
}

export function renderHeader(theme) {
  return `
    <header class="lg-header" id="persistent-header">
      <div class="header-bar">
        <div class="brand-cluster" data-nav="#/banks" style="cursor:pointer;">
          <div class="brand-orb">
            <img class="theme-logo logo-for-dark" src="./public/logo-for-dark.png?v=9.2" alt="shorefast Logo" />
            <img class="theme-logo logo-for-light" src="./public/logo-for-light.png?v=9.2" alt="shorefast Logo" />
          </div>
          <div class="brand-titles">
            <h1 id="header-page-title" style="letter-spacing:-0.3px;">shorefast</h1>
          </div>
        </div>
        <div class="header-actions">
          <div class="lang-switcher" id="lang-switcher" data-no-i18n="1">
            <button class="icon-pill lang-pill" id="lang-toggle-btn" title="切换语言 / Language" aria-label="切换语言" aria-haspopup="true" aria-expanded="false">
              <span id="lang-toggle-short">${getLangMeta().short}</span>
            </button>
            <div class="lang-dropdown" id="lang-dropdown" role="menu">
              ${SUPPORTED_LANGS.map(
                (l) => `
                <button class="lang-menu-item ${getCurrentLang() === l.id ? "active" : ""}" data-lang-id="${l.id}" role="menuitem">
                  <span class="lang-item-short">${l.short}</span>
                  <span class="lang-item-label">${l.label}</span>
                  <span class="lang-item-check">✓</span>
                </button>`
              ).join("")}
            </div>
          </div>
          <button class="icon-pill" id="header-contact-btn" title="联系站长 (微信/闲鱼)" aria-label="联系站长">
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

export function updateHeaderTitle() {
  // 顶部栏始终固定展示 SF Logo + shorefast 品牌名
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
          该平台目前暂未设额外返利（按上方攻略直申即可）。查看已开通的 5 大高额个人返利通道（众安560 / 澳门蚂蚁400 / 盈立350 / 复星350 / 平安277）：
        </p>
        <button class="lg-btn lg-btn-primary" style="width:100%;padding:12px;" data-nav="#/promos">
          ${Icons.gift} 查看 5 大专属返利与闲鱼结算说明
        </button>
      </div>
    `;
  }

  const isLinkAndCode = promo.inviteMode === "link_and_code";
  const isLinkOnly = promo.inviteMode === "link_only";

  return `
    <section class="lg-surface detail-promo-sticky">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
        <span class="tag-badge badge-emerald">${promo.badge}</span>
        <span style="font-size:11.5px;font-weight:700;color:var(--za-green-dark);">
          ${isLinkAndCode ? "①先走邀请链接 + ②再填邀请码" : isLinkOnly ? "专属链接注册" : "填写专属邀请码"}
        </span>
      </div>
      <h3 style="margin:0 0 8px;font-size:16px;">🎁 本站专属返利：${promo.ownerRebate}</h3>

      <div style="padding:9px 11px;border-radius:12px;border:1px solid rgba(244,63,94,0.32);background:rgba(244,63,94,0.07);font-size:11.5px;line-height:1.5;margin-bottom:10px;">
        ⚠️ <strong>所有返利活动请先联系站长（微信：<code>${SITE_OWNER.wechatId}</code>）再进行操作！</strong><br/>
        🛡️ 微信只用来交流不涉及金钱交易，交易全程在<strong>闲鱼平台（用户名：<code>${SITE_OWNER.xianyuId}</code>）</strong>上进行。<br/>
        📌 <strong>${promo.rebateNote || SITE_OWNER.rebateDisclaimer}。</strong>
      </div>

      <div class="reward-formula" style="margin-bottom:12px;">
        <div class="reward-box">
          <span>官方系统迎新</span>
          <strong style="color:var(--za-green-dark);font-size:11.5px;">${promo.officialReward}</strong>
        </div>
        <div class="reward-plus">+</div>
        <div class="reward-box">
          <span>个人返利 (闲鱼结算)</span>
          <strong style="color:var(--accent-amber);font-size:13px;">${promo.ownerRebate}</strong>
        </div>
      </div>

      ${
        isLinkAndCode
          ? `
        <div class="invite-code-bar" style="margin-bottom:8px;">
          <div class="code-meta">
            <span>第一步：先使用专属邀请链接打开完成注册</span>
            <code style="font-size:12px;word-break:break-all;">${promo.inviteLink}</code>
          </div>
          <button class="lg-btn" data-copy-code="${promo.inviteLink}" data-platform="${promo.platformName}专属链接">
            ${Icons.copy} 复制链接
          </button>
        </div>
        <div class="invite-code-bar" style="margin-bottom:10px;">
          <div class="code-meta">
            <span>第二步：注册/开户时再填入专属邀请码</span>
            <code>${promo.inviteCode}</code>
          </div>
          <button class="lg-btn lg-btn-primary" data-copy-code="${promo.inviteCode}" data-platform="${promo.platformName}邀请码">
            ${Icons.copy} 复制邀请码
          </button>
        </div>
        <p style="margin:0 0 12px;font-size:11.5px;color:var(--text-secondary);line-height:1.5;">
          💡 ${promo.tips}
        </p>
        <div style="display:grid;grid-template-columns:1.1fr 1.25fr;gap:8px;">
          <button class="lg-btn" data-contact-platform="${promo.platformName}">
            ${Icons.message} 先联站长登记
          </button>
          <a class="lg-btn lg-btn-primary" style="padding:11px;justify-content:center;" href="${promo.inviteLink}" target="_blank" rel="noopener noreferrer">
            打开专属邀请链接 ${Icons.externalLink}
          </a>
        </div>
      `
          : `
        <div class="invite-code-bar" style="margin-bottom:10px;">
          <div class="code-meta">
            <span>专属邀请码（先联系站长确认，开户时填入绑定）</span>
            <code>${promo.inviteCode}</code>
          </div>
          <button class="lg-btn lg-btn-primary" data-copy-code="${promo.inviteCode}" data-platform="${promo.platformName}邀请码">
            ${Icons.copy} 复制邀请码
          </button>
        </div>
        <p style="margin:0 0 12px;font-size:11.5px;color:var(--text-secondary);line-height:1.5;">
          💡 ${promo.tips}
        </p>
        <button class="lg-btn lg-btn-primary" style="width:100%;padding:11px;justify-content:center;" data-contact-platform="${promo.platformName}">
          ${Icons.message} 先联系站长微信 / 闲鱼 shorefast 登记
        </button>
      `
      }
    </section>
  `;
}
