import { Icons } from "./components/icons.js?v=3.0";
import { PROMO_LIST } from "./data/promos.config.js?v=3.0";
import { getBankById } from "./data/banks.data.js?v=3.0";
import { getBrokerById } from "./data/brokers.data.js?v=3.0";
import {
  renderHeader,
  updateHeaderTitle,
  renderFloatingDock,
  updateDockSelection,
  copyText,
  openContactModal,
  showToast
} from "./components/ui.js?v=3.0";
import { syncFilterLiquidGlider, triggerGliderSquish } from "./components/liquidMorph.js?v=3.0";
import { renderBanksView, renderBankCardsHtml } from "./views/BanksView.js?v=3.0";
import { renderBankDetailView, renderBankFeeResultBox } from "./views/BankDetailView.js?v=3.0";
import { renderBrokersView, renderBrokerCardsHtml } from "./views/BrokersView.js?v=3.0";
import { renderBrokerDetailView, renderBrokerFeeResultBox } from "./views/BrokerDetailView.js?v=3.0";
import { renderPromosView, renderPromoCoupon } from "./views/PromosView.js?v=3.0";
import { renderRemitView, renderRemitCalcDynamicZone } from "./views/RemitView.js?v=3.0";

/**
 * 全局应用响应式状态
 */
const state = {
  theme: localStorage.getItem("hk_fin_theme_za") || "light",
  wideMode: false,
  bankCategory: "all",
  bankSearch: "",
  brokerCategory: "all",
  brokerSearch: "",
  promoFilter: "all",

  // 银行详情页内嵌计算器状态
  bankCalcBalance: 10000,
  bankCalcSpend: 5000,

  // 券商详情页内嵌计算器状态
  brokerCalcMarket: "hk",
  brokerCalcHkAmt: 30000,
  brokerCalcUsShares: 100,
  brokerCalcUsPrice: 180,

  // 跨境支付通与港币回国实时汇率亏损计算状态
  remitCalcMode: "precise",
  remitHkdAmount: 10000,
  fxMidRate: 0.9235,
  fxBankRate: 0.9181,
  fxExtraFee: 0,
  fxRateSource: "实时中间价",

  // 各银行/各券商专属材料勾选持久化列表
  checkedIds: JSON.parse(localStorage.getItem("hk_fin_checklist_v2") || "[]")
};

document.documentElement.setAttribute("data-theme", state.theme);

function syncThemeFavicon(theme) {
  const fav = document.getElementById("dynamic-favicon");
  if (fav && !fav.href.startsWith("data:")) {
    fav.href = theme === "light" ? "./public/favicon-light.png" : "./public/favicon-dark.png";
  }
}

let splashTimer = null;
function playShorefastSplash() {
  const splash = document.getElementById("shorefast-splash");
  if (!splash) return;
  if (splashTimer) clearTimeout(splashTimer);

  const inner = splash.querySelector(".sf-splash-inner");
  if (inner) {
    const clone = inner.cloneNode(true);
    inner.replaceWith(clone);
  }
  splash.classList.remove("is-leaving");

  splashTimer = setTimeout(() => {
    splash.classList.add("is-leaving");
  }, 2050);
}

/**
 * 自动从公开实时外汇接口拉取最新 HKD/CNY 市场中间汇率
 */
async function fetchLiveHkdCnyRate(manualNotify = false) {
  const labelEl = document.getElementById("fx-source-label");
  if (labelEl) labelEl.textContent = "同步中...";
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/HKD");
    if (!res.ok) throw new Error("FX HTTP Error");
    const data = await res.json();
    if (data && data.rates && typeof data.rates.CNY === "number") {
      const mid = Number(data.rates.CNY.toFixed(4));
      state.fxMidRate = mid;
      // 银行跨境支付通即期牌价通常比国际中间价低约 52~58 个基点 (约 0.58%)
      state.fxBankRate = Number((mid * 0.9942).toFixed(4));
      state.fxRateSource = "已同步实时汇率";

      // 若当前正在港币回国页，局部无闪烁刷新输入框与结果板
      const midInput = document.getElementById("fx-mid-input");
      const bankInput = document.getElementById("fx-bank-input");
      const heroMid = document.getElementById("hero-mid-rate-val");
      const zone = document.getElementById("fx-calc-dynamic-zone");
      if (midInput) midInput.value = state.fxMidRate.toFixed(4);
      if (bankInput) bankInput.value = state.fxBankRate.toFixed(4);
      if (heroMid) heroMid.textContent = state.fxMidRate.toFixed(4);
      if (labelEl) labelEl.textContent = state.fxRateSource;
      if (zone) zone.innerHTML = renderRemitCalcDynamicZone(state);
      if (manualNotify) showToast(`已同步最新国际中间价：1 HKD = ${state.fxMidRate.toFixed(4)} CNY`);
    }
  } catch {
    state.fxRateSource = "参考基准汇率";
    if (labelEl) labelEl.textContent = state.fxRateSource;
    if (manualNotify) showToast("当前使用离线基准汇率，你也可直接在输入框手动填入牌价");
  }
}

/**
 * 解析当前 URL Hash 路由
 * 支持：#/banks | #/bank/:id | #/brokers | #/broker/:id | #/promos | #/remit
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
  if (parts[0] === "remit" || parts[0] === "tools") {
    return { view: "remit", dockTab: "remit" };
  }
  return { view: "banks", dockTab: "banks" };
}

/**
 * 桌面端视口切换按钮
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
    requestAnimationFrame(() => initCurrentFilterGliders(false));
  });
}

/**
 * 120Hz 持久化外壳初始化（Header 与 FloatingDock 永不销毁重建，保证底部液态水滴丝滑游走）
 */
let shellMounted = false;
function ensurePersistentShell(activeDockTab) {
  const app = document.getElementById("app");
  if (!app) return null;

  if (!shellMounted) {
    app.innerHTML = `
      ${renderHeader(state.theme)}
      <div id="view-stage"></div>
      ${renderFloatingDock(activeDockTab, PROMO_LIST.length)}
    `;
    shellMounted = true;
  } else {
    updateDockSelection(activeDockTab);
  }
  return document.getElementById("view-stage");
}

function initCurrentFilterGliders(animate = false) {
  ["bank-filter-bar", "broker-filter-bar", "promo-filter-bar"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) syncFilterLiquidGlider(el, animate);
  });
}

/**
 * 渲染当前路由视图内容至 #view-stage
 */
function renderRouteView() {
  const route = parseRoute();
  const stage = ensurePersistentShell(route.dockTab);
  if (!stage) return;

  let html = "";
  switch (route.view) {
    case "bankDetail": {
      const bk = getBankById(route.id);
      updateHeaderTitle(bk ? bk.shortName : "银行详情");
      html = renderBankDetailView(route.id, state);
      break;
    }
    case "brokers":
      updateHeaderTitle("香港券商");
      html = renderBrokersView(state);
      break;
    case "brokerDetail": {
      const br = getBrokerById(route.id);
      updateHeaderTitle(br ? br.shortName : "券商详情");
      html = renderBrokerDetailView(route.id, state);
      break;
    }
    case "promos":
      updateHeaderTitle("优惠");
      html = renderPromosView(state);
      break;
    case "remit":
      updateHeaderTitle("港币回国");
      html = renderRemitView(state);
      break;
    case "banks":
    default:
      updateHeaderTitle("香港银行");
      html = renderBanksView(state);
      break;
  }

  stage.innerHTML = html;
  requestAnimationFrame(() => initCurrentFilterGliders(false));
}

/**
 * 全局输入事件委托（100% 局部 DOM 更新：打字搜索、算费率、算汇率均 0 闪烁、0 丢焦点！）
 */
document.addEventListener("input", (e) => {
  const t = e.target;

  // 1. 银行列表实时无闪烁搜索
  if (t.id === "bank-search-input") {
    state.bankSearch = t.value;
    const box = document.getElementById("bank-cards-container");
    if (box) box.innerHTML = renderBankCardsHtml(state.bankCategory, state.bankSearch);
    return;
  }

  // 2. 券商列表实时无闪烁搜索
  if (t.id === "broker-search-input") {
    state.brokerSearch = t.value;
    const box = document.getElementById("broker-cards-container");
    if (box) box.innerHTML = renderBrokerCardsHtml(state.brokerCategory, state.brokerSearch);
    return;
  }

  // 3. 银行详情页内嵌费率实时计算
  if (t.id === "bank-bal-input" || t.id === "bank-spend-input") {
    const bankId = t.getAttribute("data-bank-id");
    if (t.id === "bank-bal-input") state.bankCalcBalance = t.value;
    if (t.id === "bank-spend-input") state.bankCalcSpend = t.value;
    const box = document.getElementById("bank-calc-result-box");
    if (box && bankId) {
      box.outerHTML = renderBankFeeResultBox(bankId, state.bankCalcBalance, state.bankCalcSpend);
    }
    document.querySelectorAll("[data-set-bank-bal]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.getAttribute("data-set-bank-bal")) === Number(state.bankCalcBalance));
    });
    return;
  }

  // 4. 券商详情页内嵌费率实时计算
  if (
    t.id === "broker-hk-amt-input" ||
    t.id === "broker-us-shares-input" ||
    t.id === "broker-us-price-input"
  ) {
    const brokerId = t.getAttribute("data-broker-id");
    const br = getBrokerById(brokerId);
    if (t.id === "broker-hk-amt-input") state.brokerCalcHkAmt = t.value;
    if (t.id === "broker-us-shares-input") state.brokerCalcUsShares = t.value;
    if (t.id === "broker-us-price-input") state.brokerCalcUsPrice = t.value;
    const box = document.getElementById("broker-calc-result-box");
    if (box && br) {
      box.outerHTML = renderBrokerFeeResultBox(
        br,
        state.brokerCalcMarket,
        state.brokerCalcHkAmt,
        state.brokerCalcUsShares,
        state.brokerCalcUsPrice
      );
    }
    return;
  }

  // 5. 跨境支付通与港币回国实时汇率亏损计算
  if (
    t.id === "remit-hkd-input" ||
    t.id === "fx-mid-input" ||
    t.id === "fx-bank-input" ||
    t.id === "fx-fee-input"
  ) {
    if (t.id === "remit-hkd-input") state.remitHkdAmount = t.value;
    if (t.id === "fx-mid-input") state.fxMidRate = t.value;
    if (t.id === "fx-bank-input") state.fxBankRate = t.value;
    if (t.id === "fx-fee-input") state.fxExtraFee = t.value;
    const zone = document.getElementById("fx-calc-dynamic-zone");
    if (zone) zone.innerHTML = renderRemitCalcDynamicZone(state);
    document.querySelectorAll("[data-set-remit-amt]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.getAttribute("data-set-remit-amt")) === Number(state.remitHkdAmount));
    });
  }
});

/**
 * 全局点击事件委托（透明液态玻璃水滴滑动 + 局部列表瞬间响应）
 */
document.addEventListener("click", (e) => {
  // 0. 点击开屏遮罩即刻进入主页，点击左上角 SF Logo 可随时重播 Hi, shorefast 流线启动动画
  const splashOverlay = e.target.closest("#shorefast-splash");
  if (splashOverlay) {
    if (splashTimer) clearTimeout(splashTimer);
    splashOverlay.classList.add("is-leaving");
    return;
  }
  if (e.target.closest("#replay-splash-trigger")) {
    playShorefastSplash();
    return;
  }

  // 1. 云白薄荷(默认白用黑) / 暗夜薄荷(黑用白) 双主题切换
  const themeBtn = e.target.closest("#theme-toggle-btn");
  if (themeBtn) {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("hk_fin_theme_za", state.theme);
    themeBtn.innerHTML = state.theme === "dark" ? Icons.sun : Icons.moon;
    syncThemeFavicon(state.theme);
    return;
  }

  // 2. 手动刷新实时外汇汇率
  if (e.target.closest("#refresh-fx-rate-btn")) {
    fetchLiveHkdCnyRate(true);
    return;
  }

  // 3. 联系站长弹窗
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

  // 4. 一键复制邀请码或链接
  const copyBtn = e.target.closest("[data-copy-code]");
  if (copyBtn) {
    e.stopPropagation();
    const code = copyBtn.getAttribute("data-copy-code");
    const plat = copyBtn.getAttribute("data-platform") || "";
    copyText(code, `${plat}【${code}】已成功复制！`);
    return;
  }

  // 5. 单页分享
  const shareBtn = e.target.closest("[data-share-title]");
  if (shareBtn) {
    const title = shareBtn.getAttribute("data-share-title");
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title, url }).catch(() => {});
    } else {
      copyText(`${title} 👉 ${url}`, "本页攻略链接已复制，可直接发给微信好友！");
    }
    return;
  }

  // 6. 银行分类胶囊点击 -> 液态水滴丝滑滑动 + 局部更新卡片列表
  const bankCatBtn = e.target.closest("[data-bank-cat]");
  if (bankCatBtn) {
    const nextCat = bankCatBtn.getAttribute("data-bank-cat");
    if (state.bankCategory !== nextCat) {
      state.bankCategory = nextCat;
      const bar = document.getElementById("bank-filter-bar");
      bar?.querySelectorAll(".filter-chip").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-bank-cat") === nextCat);
      });
      syncFilterLiquidGlider(bar, true);
      const box = document.getElementById("bank-cards-container");
      if (box) box.innerHTML = renderBankCardsHtml(state.bankCategory, state.bankSearch);
    }
    return;
  }

  // 7. 券商分类胶囊点击 -> 液态水滴丝滑滑动 + 局部更新卡片列表
  const brokerCatBtn = e.target.closest("[data-broker-cat]");
  if (brokerCatBtn) {
    const nextCat = brokerCatBtn.getAttribute("data-broker-cat");
    if (state.brokerCategory !== nextCat) {
      state.brokerCategory = nextCat;
      const bar = document.getElementById("broker-filter-bar");
      bar?.querySelectorAll(".filter-chip").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-broker-cat") === nextCat);
      });
      syncFilterLiquidGlider(bar, true);
      const box = document.getElementById("broker-cards-container");
      if (box) box.innerHTML = renderBrokerCardsHtml(state.brokerCategory, state.brokerSearch);
    }
    return;
  }

  // 8. 优惠返利分类胶囊点击 -> 液态水滴丝滑滑动 + 局部更新列表
  const promoFilterBtn = e.target.closest("[data-promo-filter]");
  if (promoFilterBtn) {
    const nextFilter = promoFilterBtn.getAttribute("data-promo-filter");
    if (state.promoFilter !== nextFilter) {
      state.promoFilter = nextFilter;
      const bar = document.getElementById("promo-filter-bar");
      bar?.querySelectorAll(".filter-chip").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-promo-filter") === nextFilter);
      });
      syncFilterLiquidGlider(bar, true);
      const box = document.getElementById("promo-cards-container");
      if (box) {
        const list = PROMO_LIST.filter((item) => {
          if (nextFilter === "all") return true;
          return item.targetId === nextFilter;
        });
        box.innerHTML = list.map((p) => renderPromoCoupon(p)).join("");
      }
    }
    return;
  }

  // 9. 券商详情页内嵌计算器：港股/美股 液态滑动分段开关
  const brokerSegBtn = e.target.closest("[data-broker-calc-market]");
  if (brokerSegBtn) {
    const nextMkt = brokerSegBtn.getAttribute("data-broker-calc-market");
    const brokerId = brokerSegBtn.getAttribute("data-broker-id");
    const br = getBrokerById(brokerId);
    if (br && state.brokerCalcMarket !== nextMkt) {
      state.brokerCalcMarket = nextMkt;
      const segWrap = brokerSegBtn.closest(".lg-segmented");
      const glider = document.getElementById("broker-seg-glider");
      segWrap?.style.setProperty("--seg-index", nextMkt === "hk" ? "0" : "1");
      segWrap?.querySelectorAll(".lg-seg-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-broker-calc-market") === nextMkt);
      });
      triggerGliderSquish(glider);

      const inputsWrap = document.getElementById("broker-calc-inputs-wrap");
      if (inputsWrap) {
        inputsWrap.innerHTML =
          nextMkt === "hk"
            ? `
            <div class="calc-input-group">
              <label for="broker-hk-amt-input">单笔港股成交金额 (港元 HK$)</label>
              <input type="number" id="broker-hk-amt-input" data-broker-id="${br.id}" min="1000" step="5000" value="${state.brokerCalcHkAmt}" />
            </div>
            <div class="quick-amounts">
              ${[10000, 30000, 100000, 300000]
                .map(
                  (v) =>
                    `<button class="quick-amt-pill ${Number(state.brokerCalcHkAmt) === v ? "active" : ""}" data-set-broker-hk="${v}" data-broker-id="${br.id}">HK$${v / 10000}万</button>`
                )
                .join("")}
            </div>`
            : `
            <div class="calc-row">
              <div class="calc-input-group">
                <label for="broker-us-shares-input">美股买卖股数 (股)</label>
                <input type="number" id="broker-us-shares-input" data-broker-id="${br.id}" min="1" step="10" value="${state.brokerCalcUsShares}" />
              </div>
              <div class="calc-input-group">
                <label for="broker-us-price-input">每股单价 (美元 US$)</label>
                <input type="number" id="broker-us-price-input" data-broker-id="${br.id}" min="1" step="10" value="${state.brokerCalcUsPrice}" />
              </div>
            </div>
            <div class="quick-amounts">
              ${[10, 50, 100, 500]
                .map(
                  (v) =>
                    `<button class="quick-amt-pill ${Number(state.brokerCalcUsShares) === v ? "active" : ""}" data-set-broker-us="${v}" data-broker-id="${br.id}">${v} 股</button>`
                )
                .join("")}
            </div>`;
      }
      const box = document.getElementById("broker-calc-result-box");
      if (box) {
        box.outerHTML = renderBrokerFeeResultBox(
          br,
          state.brokerCalcMarket,
          state.brokerCalcHkAmt,
          state.brokerCalcUsShares,
          state.brokerCalcUsPrice
        );
      }
    }
    return;
  }

  // 10. 详情页与汇率页快捷金额胶囊点击
  const quickBankBal = e.target.closest("[data-set-bank-bal]");
  if (quickBankBal) {
    const val = Number(quickBankBal.getAttribute("data-set-bank-bal"));
    const bankId = quickBankBal.getAttribute("data-bank-id");
    state.bankCalcBalance = val;
    const inp = document.getElementById("bank-bal-input");
    if (inp) inp.value = String(val);
    document.querySelectorAll("[data-set-bank-bal]").forEach((b) => {
      b.classList.toggle("active", Number(b.getAttribute("data-set-bank-bal")) === val);
    });
    const box = document.getElementById("bank-calc-result-box");
    if (box && bankId) box.outerHTML = renderBankFeeResultBox(bankId, val, state.bankCalcSpend);
    return;
  }

  const quickBrokerHk = e.target.closest("[data-set-broker-hk]");
  if (quickBrokerHk) {
    const val = Number(quickBrokerHk.getAttribute("data-set-broker-hk"));
    const brokerId = quickBrokerHk.getAttribute("data-broker-id");
    const br = getBrokerById(brokerId);
    state.brokerCalcHkAmt = val;
    const inp = document.getElementById("broker-hk-amt-input");
    if (inp) inp.value = String(val);
    document.querySelectorAll("[data-set-broker-hk]").forEach((b) => {
      b.classList.toggle("active", Number(b.getAttribute("data-set-broker-hk")) === val);
    });
    const box = document.getElementById("broker-calc-result-box");
    if (box && br) box.outerHTML = renderBrokerFeeResultBox(br, "hk", val, state.brokerCalcUsShares, state.brokerCalcUsPrice);
    return;
  }

  const quickBrokerUs = e.target.closest("[data-set-broker-us]");
  if (quickBrokerUs) {
    const val = Number(quickBrokerUs.getAttribute("data-set-broker-us"));
    const brokerId = quickBrokerUs.getAttribute("data-broker-id");
    const br = getBrokerById(brokerId);
    state.brokerCalcUsShares = val;
    const inp = document.getElementById("broker-us-shares-input");
    if (inp) inp.value = String(val);
    document.querySelectorAll("[data-set-broker-us]").forEach((b) => {
      b.classList.toggle("active", Number(b.getAttribute("data-set-broker-us")) === val);
    });
    const box = document.getElementById("broker-calc-result-box");
    if (box && br) box.outerHTML = renderBrokerFeeResultBox(br, "us", state.brokerCalcHkAmt, val, state.brokerCalcUsPrice);
    return;
  }

  const quickRemitAmt = e.target.closest("[data-set-remit-amt]");
  if (quickRemitAmt) {
    const val = Number(quickRemitAmt.getAttribute("data-set-remit-amt"));
    state.remitHkdAmount = val;
    const inp = document.getElementById("remit-hkd-input");
    if (inp) inp.value = String(val);
    document.querySelectorAll("[data-set-remit-amt]").forEach((b) => {
      b.classList.toggle("active", Number(b.getAttribute("data-set-remit-amt")) === val);
    });
    const zone = document.getElementById("fx-calc-dynamic-zone");
    if (zone) zone.innerHTML = renderRemitCalcDynamicZone(state);
    return;
  }

  // 11. 跨境支付通页：精算模式 / 6大方式同屏PK 液态滑动分段开关
  const remitModeBtn = e.target.closest("[data-remit-mode]");
  if (remitModeBtn) {
    const nextMode = remitModeBtn.getAttribute("data-remit-mode");
    if (state.remitCalcMode !== nextMode) {
      state.remitCalcMode = nextMode;
      const segWrap = remitModeBtn.closest(".lg-segmented");
      const glider = document.getElementById("remit-seg-glider");
      segWrap?.style.setProperty("--seg-index", nextMode === "precise" ? "0" : "1");
      segWrap?.querySelectorAll(".lg-seg-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-remit-mode") === nextMode);
      });
      triggerGliderSquish(glider);

      const pInputs = document.getElementById("remit-precise-inputs");
      const fRow = document.getElementById("remit-fee-row");
      if (pInputs) pInputs.style.display = nextMode === "precise" ? "flex" : "none";
      if (fRow) fRow.style.display = nextMode === "precise" ? "block" : "none";

      const zone = document.getElementById("fx-calc-dynamic-zone");
      if (zone) zone.innerHTML = renderRemitCalcDynamicZone(state);
    }
    return;
  }

  // 12. 详情页内专属准备材料勾选 -> 局部零重绘切换状态与进度条
  const checkItem = e.target.closest("[data-toggle-check]");
  if (checkItem) {
    const cid = checkItem.getAttribute("data-toggle-check");
    const isNowChecked = !state.checkedIds.includes(cid);
    if (isNowChecked) {
      state.checkedIds = [...state.checkedIds, cid];
    } else {
      state.checkedIds = state.checkedIds.filter((x) => x !== cid);
    }
    localStorage.setItem("hk_fin_checklist_v2", JSON.stringify(state.checkedIds));

    checkItem.classList.toggle("checked", isNowChecked);
    const titleStrong = checkItem.querySelector(".adv-text strong");
    if (titleStrong) {
      titleStrong.style.textDecoration = isNowChecked ? "line-through" : "none";
      titleStrong.style.opacity = isNowChecked ? "0.75" : "1";
    }

    const listWrap = checkItem.parentElement;
    if (listWrap) {
      const total = Number(listWrap.getAttribute("data-chk-total") || 1);
      const done = listWrap.querySelectorAll(".checklist-item.checked").length;
      const pct = Math.round((done / total) * 100);
      const badge = document.getElementById("detail-chk-badge");
      const bar = document.getElementById("detail-chk-bar");
      if (badge) {
        badge.textContent = `已备齐 ${done}/${total} (${pct}%)`;
        badge.className = `tag-badge ${done === total ? "badge-emerald" : "badge-cyan"}`;
      }
      if (bar) bar.style.width = `${pct}%`;
    }
    return;
  }

  // 13. 页面路由切换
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
  renderRouteView();
});

// 初始化启动
syncThemeFavicon(state.theme);
renderDesktopToolbar();
renderRouteView();
playShorefastSplash();
fetchLiveHkdCnyRate(false);
