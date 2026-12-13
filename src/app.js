import { Icons } from "./components/icons.js";
import { PROMO_LIST } from "./data/promos.config.js";
import {
  renderHeader,
  renderFloatingDock,
  copyText,
  openContactModal
} from "./components/ui.js";
import { renderBanksView } from "./views/BanksView.js";
import { renderBankDetailView } from "./views/BankDetailView.js";
import { renderBrokersView } from "./views/BrokersView.js";
import { renderBrokerDetailView } from "./views/BrokerDetailView.js";
import { renderPromosView } from "./views/PromosView.js";
import { renderToolsView } from "./views/ToolsView.js";

/**
 * 全局应用状态（主题与自查清单支持 localStorage 持久化）
 */
const state = {
  theme: localStorage.getItem("hk_fin_theme") || "dark",
  wideMode: false,
  bankCategory: "all",
  bankSearch: "",
  brokerCategory: "all",
  brokerSearch: "",
  promoFilter: "all",
  calcMarket: "hk",
  calcHkAmount: 30000,
  calcUsShares: 100,
  checkedIds: JSON.parse(localStorage.getItem("hk_fin_checklist") || "[]")
};

document.documentElement.setAttribute("data-theme", state.theme);

/**
 * 解析当前 URL Hash 路由
 * 支持：#/banks | #/bank/:id | #/brokers | #/broker/:id | #/promos | #/tools
 */
function parseRoute() {
  const raw = window.location.hash || "#/banks";
  const clean = raw.replace(/^#\/?/, "");
  const parts = clean.split("/");

  if (parts[0] === "bank" && parts[1]) {
    return { view: "bankDetail", id: parts[1], dockTab: "banks" };
  }
  if (parts[0] === "brokers") {
    return { view: "brokers", dockTab: "brokers" };
  }
  if (parts[0] === "broker" && parts[1]) {
    return { view: "brokerDetail", id: parts[1], dockTab: "brokers" };
  }
  if (parts[0] === "promos") {
    return { view: "promos", dockTab: "promos" };
  }
  if (parts[0] === "tools") {
    return { view: "tools", dockTab: "tools" };
  }
  return { view: "banks", dockTab: "banks" };
}

/**
 * 渲染桌面端辅助预览控制栏（手机真机上通过 CSS 自动隐藏）
 */
function renderDesktopToolbar() {
  const bar = document.getElementById("desktop-toolbar");
  if (!bar) return;
  bar.innerHTML = `
    <button class="lg-btn" id="toggle-viewport-btn" title="切换手机真机视口 / 桌面宽屏网格">
      ${state.wideMode ? `${Icons.phone} 切换手机视口` : `${Icons.monitor} 展开宽屏模式`}
    </button>
  `;
  document.getElementById("toggle-viewport-btn")?.addEventListener("click", () => {
    state.wideMode = !state.wideMode;
    document.getElementById("phone-stage")?.classList.toggle("wide-mode", state.wideMode);
    renderDesktopToolbar();
  });
}

/**
 * 核心视图渲染函数（保持搜索输入框光标不丢失）
 */
function renderApp(preserveFocusId = null, cursorPos = null) {
  const app = document.getElementById("app");
  if (!app) return;

  const route = parseRoute();
  let mainHtml = "";

  switch (route.view) {
    case "bankDetail":
      mainHtml = renderBankDetailView(route.id);
      break;
    case "brokers":
      mainHtml = renderBrokersView(state);
      break;
    case "brokerDetail":
      mainHtml = renderBrokerDetailView(route.id);
      break;
    case "promos":
      mainHtml = renderPromosView(state);
      break;
    case "tools":
      mainHtml = renderToolsView(state);
      break;
    case "banks":
    default:
      mainHtml = renderBanksView(state);
      break;
  }

  app.innerHTML = `
    ${renderHeader(state.theme)}
    ${mainHtml}
    ${renderFloatingDock(route.dockTab, PROMO_LIST.length)}
  `;

  bindDynamicInputs(preserveFocusId, cursorPos);
}

/**
 * 绑定实时搜索输入框与计算器输入事件
 */
function bindDynamicInputs(preserveFocusId, cursorPos) {
  const bankInput = document.getElementById("bank-search-input");
  if (bankInput) {
    bankInput.addEventListener("input", (e) => {
      state.bankSearch = e.target.value;
      renderApp("bank-search-input", e.target.selectionStart);
    });
  }

  const brokerInput = document.getElementById("broker-search-input");
  if (brokerInput) {
    brokerInput.addEventListener("input", (e) => {
      state.brokerSearch = e.target.value;
      renderApp("broker-search-input", e.target.selectionStart);
    });
  }

  const hkCalcInput = document.getElementById("calc-hk-input");
  if (hkCalcInput) {
    hkCalcInput.addEventListener("input", (e) => {
      state.calcHkAmount = e.target.value;
      renderApp("calc-hk-input", e.target.selectionStart);
    });
  }

  const usCalcInput = document.getElementById("calc-us-input");
  if (usCalcInput) {
    usCalcInput.addEventListener("input", (e) => {
      state.calcUsShares = e.target.value;
      renderApp("calc-us-input", e.target.selectionStart);
    });
  }

  if (preserveFocusId) {
    const target = document.getElementById(preserveFocusId);
    if (target) {
      target.focus();
      if (typeof cursorPos === "number" && target.setSelectionRange && target.type !== "number") {
        target.setSelectionRange(cursorPos, cursorPos);
      }
    }
  }
}

/**
 * 全局点击事件委托（零延迟响应路由切换、复制邀请码、筛选、分享、主题切换）
 */
document.addEventListener("click", (e) => {
  // 1. 主题切换
  if (e.target.closest("#theme-toggle-btn")) {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("hk_fin_theme", state.theme);
    renderApp();
    return;
  }

  // 2. 顶部联系站长按钮 & 卡片登记返利按钮
  if (e.target.closest("#header-contact-btn")) {
    openContactModal("");
    return;
  }
  const contactBtn = e.target.closest("[data-contact-platform]");
  if (contactBtn) {
    e.stopPropagation();
    openContactModal(contactBtn.getAttribute("data-contact-platform"));
    return;
  }

  // 3. 一键复制专属邀请码
  const copyBtn = e.target.closest("[data-copy-code]");
  if (copyBtn) {
    e.stopPropagation();
    const code = copyBtn.getAttribute("data-copy-code");
    const plat = copyBtn.getAttribute("data-platform") || "";
    copyText(code, `${plat} 邀请码【${code}】已复制！请在入金前绑定`);
    return;
  }

  // 4. 独立详情页单页分享
  const shareBtn = e.target.closest("[data-share-title]");
  if (shareBtn) {
    const title = shareBtn.getAttribute("data-share-title");
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title, url }).catch(() => {});
    } else {
      copyText(`${title} 👉 ${url}`, "本页专属攻略+邀请码链接已复制，可直接发给好友！");
    }
    return;
  }

  // 5. 银行分类筛选
  const bankCatBtn = e.target.closest("[data-bank-cat]");
  if (bankCatBtn) {
    state.bankCategory = bankCatBtn.getAttribute("data-bank-cat");
    renderApp();
    return;
  }

  // 6. 券商分类筛选
  const brokerCatBtn = e.target.closest("[data-broker-cat]");
  if (brokerCatBtn) {
    state.brokerCategory = brokerCatBtn.getAttribute("data-broker-cat");
    renderApp();
    return;
  }

  // 7. 优惠活动筛选
  const promoFilterBtn = e.target.closest("[data-promo-filter]");
  if (promoFilterBtn) {
    state.promoFilter = promoFilterBtn.getAttribute("data-promo-filter");
    renderApp();
    return;
  }

  // 8. 费率计算器市场切换
  const calcMarketBtn = e.target.closest("[data-calc-market]");
  if (calcMarketBtn) {
    state.calcMarket = calcMarketBtn.getAttribute("data-calc-market");
    renderApp();
    return;
  }

  // 9. 赴港清单勾选切换
  const checkItem = e.target.closest("[data-toggle-check]");
  if (checkItem) {
    const cid = checkItem.getAttribute("data-toggle-check");
    if (state.checkedIds.includes(cid)) {
      state.checkedIds = state.checkedIds.filter((x) => x !== cid);
    } else {
      state.checkedIds = [...state.checkedIds, cid];
    }
    localStorage.setItem("hk_fin_checklist", JSON.stringify(state.checkedIds));
    renderApp();
    return;
  }

  // 10. 页面路由跳转
  const navEl = e.target.closest("[data-nav]");
  if (navEl) {
    const targetHash = navEl.getAttribute("data-nav");
    if (window.location.hash === targetHash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.location.hash = targetHash;
    }
  }
});

window.addEventListener("hashchange", () => {
  window.scrollTo({ top: 0, behavior: "instant" });
  renderApp();
});

// 初始化挂载
renderDesktopToolbar();
renderApp();
