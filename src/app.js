import { Icons } from "./components/icons.js?v=9.2";
import { initI18nObserver, applyLanguage, getLangMeta } from "./components/i18n.js?v=9.6";
import { enforceAntiFraming, verifyCorePromoIntegrity } from "./components/securityGuard.js?v=9.2";
import { SITE_OWNER, PROMO_LIST } from "./data/promos.config.js?v=9.2";
import { getBankById, BANK_CATEGORIES } from "./data/banks.data.js?v=9.2";
import { BANK_GUIDES_MAP } from "./data/bank_guides.data.js?v=9.2";
import { getBrokerById, BROKER_CATEGORIES } from "./data/brokers.data.js?v=9.2";
import {
  DOCK_TABS,
  renderHeader,
  updateHeaderTitle,
  renderFloatingDock,
  updateDockSelection,
  copyText,
  openContactModal,
  showToast
} from "./components/ui.js?v=9.6";
import {
  syncFilterLiquidGlider,
  syncSegmentedGlider,
  syncDockGlider,
  applyDirectionalSlide
} from "./components/liquidMorph.js?v=9.2";
import {
  initSmartIngestStore,
  openSmartIngestModal,
  deleteIngestionById,
  launchDoubaoWithLink
} from "./components/smartIngest.js?v=9.2";
import { renderBanksView, renderBankCardsHtml } from "./views/BanksView.js?v=9.2";
import { renderBankDetailView, renderBankFeeResultBox } from "./views/BankDetailView.js?v=9.2";
import { renderBrokersView, renderBrokerCardsHtml } from "./views/BrokersView.js?v=9.2";
import { renderBrokerDetailView, renderBrokerFeeResultBox } from "./views/BrokerDetailView.js?v=9.2";
import { renderPromosView, renderPromoDetailView, renderPromoCoupon, PROMO_FILTERS } from "./views/PromosView.js?v=9.2";
import { renderRemitView, renderOutwardCalcBoard } from "./views/RemitView.js?v=9.2";
import { renderBankCardView, getBankCard } from "./views/CardsAndTiersView.js?v=9.2";
import { renderFaqView, renderFaqItemsList, DEFAULT_FAQ_ITEMS, FAQ_CATEGORIES } from "./views/FaqView.js?v=9.2";

// 启动即激活防点击劫持（Anti-Clickjacking）
enforceAntiFraming();

const state = {
  theme: localStorage.getItem("hk_fin_theme_za") || "light",
  wideMode: false,
  bankCategory: "all",
  bankSearch: "",
  brokerCategory: "all",
  brokerSearch: "",
  promoFilter: "all",

  // 银行详情页：线上申请 <-> 线下申请 滑动面板状态
  bankApplyTab: "online",
  bankCalcBalance: 10000,
  bankCalcSpend: 5000,

  // 券商详情页：港股 <-> 美股 滑动面板状态
  brokerCalcMarket: "hk",
  brokerCalcHkAmt: 30000,
  brokerCalcUsShares: 100,
  brokerCalcUsPrice: 180,

  // 出入金板块：出金 (跨境支付通) <-> 入金 (五大通道) 滑动面板状态
  ioTab: "outward",
  selectedCnBank: "cn_icbc",
  remitHkdAmount: 10000,
  fxMidRate: 0.8553,
  fxRateSource: "银行官网牌价",
  officialBankRates: {},
  manualFxOverride: "",

  // 常见问题互动问答状态
  faqCategory: "all",
  faqSearch: "",
  faqStorageMode: "local",
  faqItems: JSON.parse(localStorage.getItem("hk_fin_faq_v1") || "null") || DEFAULT_FAQ_ITEMS,

  checkedIds: JSON.parse(localStorage.getItem("hk_fin_checklist_v3") || "[]")
};

document.documentElement.setAttribute("data-theme", state.theme);

function syncThemeFavicon(theme) {
  const fav = document.getElementById("dynamic-favicon");
  if (fav && !fav.href.startsWith("data:")) {
    fav.href = theme === "light" ? "./public/favicon-light.png" : "./public/favicon-dark.png";
  }
}

/**
 * 三级精准实时外汇同步引擎：
 * 1. 本地后端直连：GET ./api/live-fx（实时聚合中行/招行/农行/建行四大行官网现汇卖出价 + 腾讯 1 秒级盘中 HKDCNY）
 * 2. 公网 GitHub Pages：读取 GitHub Actions 每 15 分钟更新的 ./public/live_fx.json 官网牌价，并叠加腾讯 1 秒级盘中 HKDCNY 动态微调
 * 3. 备源：Hexarate / open.er-api.com
 */
async function fetchLiveHkdCnyRate(manualNotify = false) {
  const labelEl = document.getElementById("fx-source-label");
  if (labelEl) labelEl.textContent = "同步官网牌价...";

  let mid = null;
  let timeTag = "";
  let officialBanks = null;
  let sourceLabel = "";

  // 层级 1：优先尝试本地/自建后端直连四大行官网实时接口 (/api/live-fx)
  try {
    const resApi = await fetch(`./api/live-fx?_=${Date.now()}`, { cache: "no-store" });
    if (resApi.ok) {
      const apiData = await resApi.json();
      const bankMap = apiData?.officialBanks || apiData?.banks;
      const apiMid = apiData?.midRate ?? apiData?.mid;
      if (apiData?.ok && bankMap && Object.keys(bankMap).length > 0) {
        officialBanks = bankMap;
        if (apiMid > 0.5 && apiMid < 1.5) mid = Number(Number(apiMid).toFixed(4));
        timeTag = apiData.time || apiData.updatedAt || "";
        sourceLabel = `官网牌价 ${timeTag}`.trim();
      }
    }
  } catch {}

  // 层级 2：静态部署环境（如 GitHub Pages）加载定时同步的官网牌价快照 + 腾讯 1 秒级盘中价动态对齐
  if (!officialBanks) {
    let snapMid = null;
    try {
      const resSnap = await fetch(`./public/live_fx.json?_=${Date.now()}`, { cache: "no-store" });
      if (resSnap.ok) {
        const snap = await resSnap.json();
        const bankMap = snap?.officialBanks || snap?.banks;
        const rawMid = snap?.midRate ?? snap?.mid;
        if (bankMap && Object.keys(bankMap).length > 0) {
          officialBanks = bankMap;
          if (rawMid > 0.5 && rawMid < 1.5) snapMid = Number(rawMid);
          if (snap.time || snap.updatedAt) timeTag = snap.time || snap.updatedAt;
        }
      }
    } catch {}

    // 同时拉取腾讯财经 1 秒级实时盘中 HKDCNY 外汇行情（CORS='*'）
    try {
      const res0 = await fetch(`https://qt.gtimg.cn/q=whHKDCNY&_=${Date.now()}`);
      if (res0.ok) {
        const txt = await res0.text();
        const parts = txt.split("~");
        const liveVal = Number(parts[3]);
        if (liveVal > 0.5 && liveVal < 1.5) {
          mid = Number(liveVal.toFixed(4));
          const ts = parts[5] || "";
          if (ts.length >= 14) {
            timeTag = `${ts.slice(8, 10)}:${ts.slice(10, 12)}:${ts.slice(12, 14)}`;
          }
        }
      }
    } catch {}

    // 若同时拿到官网快照和 1 秒级实时盘中价，按实时盘中波动比率动态校准各行牌价，确保零延迟
    if (officialBanks && mid && snapMid && Math.abs(mid - snapMid) / snapMid < 0.02) {
      const ratio = mid / snapMid;
      const adjusted = {};
      for (const [k, v] of Object.entries(officialBanks)) {
        adjusted[k] = {
          ...v,
          sellRate: Number((Number(v.sellRate) * ratio).toFixed(5))
        };
      }
      officialBanks = adjusted;
      sourceLabel = `官网+盘中 ${timeTag}`.trim();
    } else if (officialBanks) {
      if (!mid && snapMid) mid = Number(snapMid.toFixed(4));
      sourceLabel = `官网牌价 ${timeTag}`.trim();
    }
  }

  // 层级 3：国际汇率兜底源
  if (!mid) {
    try {
      const res1 = await fetch("https://hexarate.paikama.co/api/rates/latest/HKD?target=CNY");
      if (res1.ok) {
        const d1 = await res1.json();
        if (d1?.data?.mid) mid = Number(Number(d1.data.mid).toFixed(4));
      }
    } catch {}
  }
  if (!mid) {
    try {
      const res2 = await fetch("https://open.er-api.com/v6/latest/HKD");
      if (res2.ok) {
        const data2 = await res2.json();
        if (data2?.rates?.CNY) mid = Number(data2.rates.CNY.toFixed(4));
      }
    } catch {}
  }

  if (officialBanks) {
    state.officialBankRates = officialBanks;
  }

  if (mid) {
    state.fxMidRate = mid;
    state.fxRateSource = sourceLabel || (timeTag ? `盘中 ${timeTag}` : "实时");
    if (labelEl) labelEl.textContent = `${state.fxRateSource} · ${mid.toFixed(4)}`;
    const board = document.getElementById("outward-live-board");
    if (board) board.outerHTML = renderOutwardCalcBoard(state);
    if (manualNotify) {
      const bankCount = officialBanks ? Object.keys(officialBanks).length : 0;
      showToast(
        bankCount > 0
          ? `已同步银行官网实时现汇卖出价（${state.fxRateSource}）`
          : `已同步最新盘中实时汇率：1 HKD = ¥${mid.toFixed(4)}`
      );
    }
  } else {
    state.fxRateSource = "参考基准汇率";
    if (labelEl) labelEl.textContent = `${state.fxRateSource} (${state.fxMidRate.toFixed(4)})`;
    if (manualNotify) showToast("当前使用离线基准汇率");
  }
}

function parseRoute() {
  const raw = window.location.hash || "#/banks";
  const clean = raw.replace(/^#\/?/, "");
  const parts = clean.split("/");

  if (parts[0] === "bank" && parts[1] && parts[2] === "card" && parts[3]) {
    return { view: "bankCard", bankId: parts[1], cardId: parts[3], dockTab: "banks" };
  }
  if (parts[0] === "bank" && parts[1]) {
    return { view: "bankDetail", id: parts[1], dockTab: "banks" };
  }
  if (parts[0] === "brokers") {
    return { view: "brokers", dockTab: "brokers" };
  }
  if (parts[0] === "broker" && parts[1]) {
    return { view: "brokerDetail", id: parts[1], dockTab: "brokers" };
  }
  if (parts[0] === "promo" && parts[1]) {
    return { view: "promoDetail", id: parts[1], dockTab: "promos" };
  }
  if (parts[0] === "promos") {
    return { view: "promos", dockTab: "promos" };
  }
  if (parts[0] === "faq") {
    return { view: "faq", dockTab: "faq" };
  }
  if (parts[0] === "remit" || parts[0] === "tools") {
    return { view: "remit", dockTab: "remit" };
  }
  return { view: "banks", dockTab: "banks" };
}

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
    requestAnimationFrame(() => syncAllGliders(false));
  });
}

let shellMounted = false;
let lastDockIdx = 0;

function ensurePersistentShell(activeDockTab) {
  const app = document.getElementById("app");
  if (!app) return null;

  if (!shellMounted) {
    const integrity = verifyCorePromoIntegrity(SITE_OWNER, PROMO_LIST);
    const tamperBanner = integrity.ok
      ? ""
      : `<div id="security-tamper-banner" style="background:#dc2626;color:#fff;padding:10px 14px;font-size:12px;font-weight:700;text-align:center;line-height:1.45;">
           ⚠️ 安全完整性警报：检测到本站邀请码或站长联系方式配置签名异常（${integrity.actual}），请勿转账并立即核对官方网址 shorefast0829.github.io！
         </div>`;

    app.innerHTML = `
      ${tamperBanner}
      ${renderHeader(state.theme)}
      <div id="view-stage"></div>
      ${renderFloatingDock(activeDockTab, PROMO_LIST.length)}
    `;
    shellMounted = true;
    requestAnimationFrame(() => syncDockGlider(false));
  } else {
    updateDockSelection(activeDockTab, true);
  }
  return document.getElementById("view-stage");
}

function syncSlidingTrackHeights() {
  const specs = [
    { trackId: "bank-apply-track", colIdx: state.bankApplyTab === "offline" ? 1 : 0 },
    { trackId: "io-main-track", colIdx: state.ioTab === "inward" ? 1 : 0 },
    { trackId: "broker-calc-track", colIdx: state.brokerCalcMarket === "us" ? 1 : 0 }
  ];
  specs.forEach(({ trackId, colIdx }) => {
    const track = document.getElementById(trackId);
    if (!track) return;
    const viewport = track.parentElement;
    const cols = track.querySelectorAll(":scope > .sliding-col");
    const activeCol = cols[colIdx];
    if (viewport && activeCol) {
      const h = activeCol.scrollHeight;
      if (h > 0) viewport.style.height = `${h}px`;
    }
  });
}

function syncAllGliders(animate = false, includeDock = true) {
  if (includeDock) syncDockGlider(animate);
  ["bank-filter-bar", "broker-filter-bar", "promo-filter-bar", "faq-filter-bar"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) syncFilterLiquidGlider(el, animate);
  });
  ["bank-apply-seg", "broker-calc-seg", "io-main-seg"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) syncSegmentedGlider(el, animate);
  });
  syncSlidingTrackHeights();
}

function renderRouteView() {
  const route = parseRoute();
  const nextDockIdx = Math.max(0, DOCK_TABS.findIndex((t) => t.id === route.dockTab));
  const slideDir = route.view.endsWith("Detail") ? 1 : nextDockIdx >= lastDockIdx ? 1 : -1;
  lastDockIdx = nextDockIdx;

  const stage = ensurePersistentShell(route.dockTab);
  if (!stage) return;

  // 进入新的银行详情页时按该行推荐主路径定位（如信银国际线上已关、花旗纯线下、建亚推荐线下则默认定位至 offline，其余默认 online）
  if (route.view === "bankDetail" && state._lastBankId !== route.id) {
    state.bankApplyTab = BANK_GUIDES_MAP[route.id]?.defaultApplyTab || "online";
    state._lastBankId = route.id;
  }

  let html = "";
  switch (route.view) {
    case "bankCard": {
      const card = getBankCard(route.bankId, route.cardId);
      updateHeaderTitle(card ? card.name : "银行卡详情");
      html = renderBankCardView(route.bankId, route.cardId);
      break;
    }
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
    case "promoDetail":
      updateHeaderTitle("福利详情");
      html = renderPromoDetailView(route.id);
      break;
    case "promos":
      updateHeaderTitle("开户福利");
      html = renderPromosView(state);
      break;
    case "faq":
      updateHeaderTitle("常见问题");
      html = renderFaqView(state);
      break;
    case "remit":
      updateHeaderTitle("出入金");
      html = renderRemitView(state);
      break;
    case "banks":
    default:
      updateHeaderTitle("港澳银行");
      html = renderBanksView(state);
      break;
  }

  stage.innerHTML = html;
  const pageContainer = stage.querySelector(".page-container");
  applyDirectionalSlide(pageContainer, slideDir);
  // 注意：不要传 includeDock=true 且 animate=false，否则会打断底部 Dock 滑块正在进行的平滑滑动动画！
  requestAnimationFrame(() => syncAllGliders(false, false));
}

window.addEventListener("resize", () => {
  requestAnimationFrame(() => syncAllGliders(false));
});

/**
 * 全局输入事件委托（100% 局部 DOM 无感刷新）
 */
document.addEventListener("input", (e) => {
  const t = e.target;

  if (t.id === "bank-search-input") {
    state.bankSearch = t.value;
    const box = document.getElementById("bank-cards-container");
    if (box) box.innerHTML = renderBankCardsHtml(state.bankCategory, state.bankSearch);
    return;
  }

  if (t.id === "broker-search-input") {
    state.brokerSearch = t.value;
    const box = document.getElementById("broker-cards-container");
    if (box) box.innerHTML = renderBrokerCardsHtml(state.brokerCategory, state.brokerSearch);
    return;
  }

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
    if (br) {
      const hkBox = document.getElementById("broker-calc-result-hk");
      const usBox = document.getElementById("broker-calc-result-us");
      if (hkBox) hkBox.outerHTML = renderBrokerFeeResultBox(br, "hk", state.brokerCalcHkAmt, state.brokerCalcUsShares, state.brokerCalcUsPrice);
      if (usBox) usBox.outerHTML = renderBrokerFeeResultBox(br, "us", state.brokerCalcHkAmt, state.brokerCalcUsShares, state.brokerCalcUsPrice);
    }
    return;
  }

  if (t.id === "remit-hkd-input") {
    state.remitHkdAmount = t.value;
    const board = document.getElementById("outward-live-board");
    if (board) board.outerHTML = renderOutwardCalcBoard(state);
    document.querySelectorAll("[data-set-remit-amt]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.getAttribute("data-set-remit-amt")) === Number(state.remitHkdAmount));
    });
    return;
  }

  if (t.id === "manual-fx-override-input") {
    state.manualFxOverride = t.value;
    const board = document.getElementById("outward-live-board");
    if (board) board.outerHTML = renderOutwardCalcBoard(state);
    return;
  }
});

/**
 * 全局点击事件委托（所有按钮切换均驱动真实像素滑块 + 横向轨道平推滑动！）
 */
document.addEventListener("click", (e) => {
  // 语言切换下拉菜单展开 / 选择 / 点外部收起
  const langBtn = e.target.closest("#lang-toggle-btn");
  if (langBtn) {
    const switcher = document.getElementById("lang-switcher");
    if (switcher) {
      const open = switcher.classList.toggle("open");
      langBtn.setAttribute("aria-expanded", String(open));
    }
    return;
  }
  const langItem = e.target.closest(".lang-menu-item");
  if (langItem) {
    const langId = langItem.getAttribute("data-lang-id");
    const switcher = document.getElementById("lang-switcher");
    if (switcher) switcher.classList.remove("open");
    document.getElementById("lang-toggle-btn")?.setAttribute("aria-expanded", "false");
    if (langId) {
      applyLanguage(langId, true);
      const meta = getLangMeta(langId);
      requestAnimationFrame(() => {
        syncDockGlider(false);
        const f1 = document.getElementById("bank-cat-bar");
        const f2 = document.getElementById("broker-cat-bar");
        const f3 = document.getElementById("promo-filter-bar");
        const f4 = document.getElementById("faq-cat-bar");
        const s1 = document.getElementById("bank-apply-seg");
        const s2 = document.getElementById("broker-market-seg");
        const s3 = document.getElementById("io-main-seg");
        if (f1) syncFilterLiquidGlider(f1);
        if (f2) syncFilterLiquidGlider(f2);
        if (f3) syncFilterLiquidGlider(f3);
        if (f4) syncFilterLiquidGlider(f4);
        if (s1) syncSegmentedGlider(s1);
        if (s2) syncSegmentedGlider(s2);
        if (s3) syncSegmentedGlider(s3);
      });
      showToast(
        langId === "en"
          ? "Language switched to English"
          : langId === "zh-HK"
            ? "已切換為繁體中文（香港）"
            : "已切换为简体中文"
      );
    }
    return;
  }
  if (!e.target.closest("#lang-switcher")) {
    document.getElementById("lang-switcher")?.classList.remove("open");
    document.getElementById("lang-toggle-btn")?.setAttribute("aria-expanded", "false");
  }

  const themeBtn = e.target.closest("#theme-toggle-btn");
  if (themeBtn) {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("hk_fin_theme_za", state.theme);
    themeBtn.innerHTML = state.theme === "dark" ? Icons.sun : Icons.moon;
    syncThemeFavicon(state.theme);
    return;
  }

  if (e.target.closest("#refresh-fx-rate-btn")) {
    fetchLiveHkdCnyRate(true);
    return;
  }

  if (e.target.closest("#clear-manual-fx-btn")) {
    state.manualFxOverride = "";
    const inp = document.getElementById("manual-fx-override-input");
    if (inp) inp.value = "";
    const board = document.getElementById("outward-live-board");
    if (board) board.outerHTML = renderOutwardCalcBoard(state);
    showToast("已恢复银行官网实时牌价");
    return;
  }

  if (e.target.closest("#header-contact-btn")) {
    openContactModal("");
    return;
  }

  if (e.target.closest("#remit-jump-doubao-btn")) {
    const rawLink = document.getElementById("remit-quick-link-input")?.value.trim() || "";
    launchDoubaoWithLink(rawLink);
    return;
  }

  const openIngestBtn = e.target.closest("[data-open-smart-ingest]");
  if (openIngestBtn) {
    e.stopPropagation();
    const preset = openIngestBtn.getAttribute("data-open-smart-ingest") || "";
    const quickLink = document.getElementById("remit-quick-link-input")?.value.trim() || "";
    openSmartIngestModal(preset, () => renderRouteView(), quickLink);
    return;
  }

  const delIngestBtn = e.target.closest("[data-delete-ingestion]");
  if (delIngestBtn) {
    e.stopPropagation();
    const ingId = delIngestBtn.getAttribute("data-delete-ingestion");
    deleteIngestionById(ingId, () => renderRouteView());
    return;
  }
  const contactBtn = e.target.closest("[data-contact-platform]");
  if (contactBtn) {
    e.stopPropagation();
    openContactModal(contactBtn.getAttribute("data-contact-platform"));
    return;
  }

  const copyBtn = e.target.closest("[data-copy-code]");
  if (copyBtn) {
    e.stopPropagation();
    const code = copyBtn.getAttribute("data-copy-code");
    const plat = copyBtn.getAttribute("data-platform") || "";
    copyText(code, `${plat}【${code}】已成功复制！`);
    return;
  }

  const shareBtn = e.target.closest("[data-share-title]");
  if (shareBtn) {
    const title = shareBtn.getAttribute("data-share-title");
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title, url }).catch(() => {});
    } else {
      copyText(`${title} 👉 ${url}`, "本页攻略链接已复制！");
    }
    return;
  }

  // 0. 通用移动端长说明「展开详情 / 收起详情」折叠开关
  const colBtn = e.target.closest("[data-toggle-collapse]");
  if (colBtn) {
    e.stopPropagation();
    const wrap = colBtn.closest(".collapsible-wrap");
    if (wrap) {
      const isOpen = wrap.classList.toggle("is-open");
      colBtn.textContent = isOpen
        ? colBtn.getAttribute("data-label-close") || "收起详情 ⌃"
        : colBtn.getAttribute("data-label-open") || "展开详情 ⌄";
      requestAnimationFrame(() => syncSlidingTrackHeights());
      setTimeout(() => syncSlidingTrackHeights(), 180);
    }
    return;
  }

  // 0.5 常见问题分类筛选
  const faqCatBtn = e.target.closest("[data-faq-cat]");
  if (faqCatBtn) {
    const nextCat = faqCatBtn.getAttribute("data-faq-cat");
    if (state.faqCategory !== nextCat) {
      const prevIdx = FAQ_CATEGORIES.findIndex((c) => c.id === state.faqCategory);
      const nextIdx = FAQ_CATEGORIES.findIndex((c) => c.id === nextCat);
      state.faqCategory = nextCat;
      const bar = document.getElementById("faq-filter-bar");
      bar?.querySelectorAll(".filter-chip").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-faq-cat") === nextCat);
      });
      syncFilterLiquidGlider(bar, true);
      const box = document.getElementById("faq-list-container");
      if (box) {
        box.innerHTML = renderFaqItemsList(state.faqItems, state.faqCategory, state.faqSearch);
        applyDirectionalSlide(box, nextIdx >= prevIdx ? 1 : -1);
      }
    }
    return;
  }

  // 1. 银行详情页：线上申请 <-> 线下网点申请 真·双轨横向平推滑动！
  const bankApplyBtn = e.target.closest("[data-bank-apply-tab]");
  if (bankApplyBtn) {
    const nextTab = bankApplyBtn.getAttribute("data-bank-apply-tab");
    if (state.bankApplyTab !== nextTab) {
      state.bankApplyTab = nextTab;
      const seg = document.getElementById("bank-apply-seg");
      seg?.querySelectorAll(".lg-seg-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-bank-apply-tab") === nextTab);
      });
      syncSegmentedGlider(seg, true);
      const track = document.getElementById("bank-apply-track");
      if (track) {
        track.style.transform = `translate3d(${nextTab === "offline" ? "-50%" : "0%"}, 0, 0)`;
        requestAnimationFrame(() => syncSlidingTrackHeights());
      }
    }
    return;
  }

  // 2. 出入金板块：出金 (跨境支付通) <-> 入金 (五大通道) 真·双轨横向平推滑动！
  const ioTabBtn = e.target.closest("[data-io-tab]");
  if (ioTabBtn) {
    const nextTab = ioTabBtn.getAttribute("data-io-tab");
    if (state.ioTab !== nextTab) {
      state.ioTab = nextTab;
      const seg = document.getElementById("io-main-seg");
      seg?.querySelectorAll(".lg-seg-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-io-tab") === nextTab);
      });
      syncSegmentedGlider(seg, true);
      const track = document.getElementById("io-main-track");
      if (track) {
        track.style.transform = `translate3d(${nextTab === "inward" ? "-50%" : "0%"}, 0, 0)`;
        requestAnimationFrame(() => syncSlidingTrackHeights());
      }
    }
    return;
  }

  // 3. 出入金板块：点击内地六大行切换当前跨境支付通试算银行
  const cnBankRow = e.target.closest("[data-select-cn-bank]");
  if (cnBankRow) {
    const bid = cnBankRow.getAttribute("data-select-cn-bank");
    if (state.selectedCnBank !== bid) {
      state.selectedCnBank = bid;
      if (state.manualFxOverride) {
        state.manualFxOverride = "";
        const inp = document.getElementById("manual-fx-override-input");
        if (inp) inp.value = "";
      }
      const board = document.getElementById("outward-live-board");
      if (board) board.outerHTML = renderOutwardCalcBoard(state);
    }
    return;
  }

  // 4. 券商详情页：测算买港股 <-> 测算买美股 真·双轨横向平推滑动！
  const brokerSegBtn = e.target.closest("[data-broker-calc-market]");
  if (brokerSegBtn) {
    const nextMkt = brokerSegBtn.getAttribute("data-broker-calc-market");
    if (state.brokerCalcMarket !== nextMkt) {
      state.brokerCalcMarket = nextMkt;
      const seg = document.getElementById("broker-calc-seg");
      seg?.querySelectorAll(".lg-seg-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-broker-calc-market") === nextMkt);
      });
      syncSegmentedGlider(seg, true);
      const track = document.getElementById("broker-calc-track");
      if (track) {
        track.style.transform = `translate3d(${nextMkt === "us" ? "-50%" : "0%"}, 0, 0)`;
      }
    }
    return;
  }

  // 5. 银行列表分类筛选：胶囊平滑滑移 + 列表左右方向感知滑入
  const bankCatBtn = e.target.closest("[data-bank-cat]");
  if (bankCatBtn) {
    const nextCat = bankCatBtn.getAttribute("data-bank-cat");
    if (state.bankCategory !== nextCat) {
      const prevIdx = BANK_CATEGORIES.findIndex((c) => c.id === state.bankCategory);
      const nextIdx = BANK_CATEGORIES.findIndex((c) => c.id === nextCat);
      state.bankCategory = nextCat;
      const bar = document.getElementById("bank-filter-bar");
      bar?.querySelectorAll(".filter-chip").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-bank-cat") === nextCat);
      });
      syncFilterLiquidGlider(bar, true);
      const box = document.getElementById("bank-cards-container");
      if (box) {
        box.innerHTML = renderBankCardsHtml(state.bankCategory, state.bankSearch);
        applyDirectionalSlide(box, nextIdx >= prevIdx ? 1 : -1);
      }
    }
    return;
  }

  // 6. 券商列表分类筛选：胶囊平滑滑移 + 列表左右方向感知滑入
  const brokerCatBtn = e.target.closest("[data-broker-cat]");
  if (brokerCatBtn) {
    const nextCat = brokerCatBtn.getAttribute("data-broker-cat");
    if (state.brokerCategory !== nextCat) {
      const prevIdx = BROKER_CATEGORIES.findIndex((c) => c.id === state.brokerCategory);
      const nextIdx = BROKER_CATEGORIES.findIndex((c) => c.id === nextCat);
      state.brokerCategory = nextCat;
      const bar = document.getElementById("broker-filter-bar");
      bar?.querySelectorAll(".filter-chip").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-broker-cat") === nextCat);
      });
      syncFilterLiquidGlider(bar, true);
      const box = document.getElementById("broker-cards-container");
      if (box) {
        box.innerHTML = renderBrokerCardsHtml(state.brokerCategory, state.brokerSearch);
        applyDirectionalSlide(box, nextIdx >= prevIdx ? 1 : -1);
      }
    }
    return;
  }

  // 7. 优惠页分类筛选：胶囊平滑滑移 + 列表左右滑入
  const promoFilterBtn = e.target.closest("[data-promo-filter]");
  if (promoFilterBtn) {
    const order = PROMO_FILTERS.map((f) => f.id);
    const nextFilter = promoFilterBtn.getAttribute("data-promo-filter");
    if (state.promoFilter !== nextFilter) {
      const prevIdx = order.indexOf(state.promoFilter);
      const nextIdx = order.indexOf(nextFilter);
      state.promoFilter = nextFilter;
      const bar = document.getElementById("promo-filter-bar");
      bar?.querySelectorAll(".filter-chip").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-promo-filter") === nextFilter);
      });
      syncFilterLiquidGlider(bar, true);
      const box = document.getElementById("promo-cards-container");
      if (box) {
        const list = PROMO_LIST.filter((item) => (nextFilter === "all" ? true : item.targetId === nextFilter));
        box.innerHTML = list.map((p) => renderPromoCoupon(p)).join("");
        applyDirectionalSlide(box, nextIdx >= prevIdx ? 1 : -1);
      }
    }
    return;
  }

  // 8. 快捷金额胶囊点击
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
    const box = document.getElementById("broker-calc-result-hk");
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
    const box = document.getElementById("broker-calc-result-us");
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
    const board = document.getElementById("outward-live-board");
    if (board) board.outerHTML = renderOutwardCalcBoard(state);
    return;
  }

  // 9. 必备材料勾选 -> 精准更新当前通道面板进度条
  const checkItem = e.target.closest("[data-toggle-check]");
  if (checkItem) {
    const cid = checkItem.getAttribute("data-toggle-check");
    const isNowChecked = !state.checkedIds.includes(cid);
    if (isNowChecked) {
      state.checkedIds = [...state.checkedIds, cid];
    } else {
      state.checkedIds = state.checkedIds.filter((x) => x !== cid);
    }
    localStorage.setItem("hk_fin_checklist_v3", JSON.stringify(state.checkedIds));

    checkItem.classList.toggle("checked", isNowChecked);
    const titleStrong = checkItem.querySelector(".adv-text strong");
    if (titleStrong) {
      titleStrong.style.textDecoration = isNowChecked ? "line-through" : "none";
      titleStrong.style.opacity = isNowChecked ? "0.72" : "1";
    }

    const listWrap = checkItem.parentElement;
    if (listWrap) {
      const total = Number(listWrap.getAttribute("data-chk-total") || 1);
      const paneKey = listWrap.getAttribute("data-chk-pane");
      const done = listWrap.querySelectorAll(".checklist-item.checked").length;
      const pct = Math.round((done / total) * 100);
      if (paneKey) {
        const badge = document.querySelector(`[data-pane-badge="${paneKey}"]`);
        const bar = document.querySelector(`[data-pane-bar="${paneKey}"]`);
        if (badge) {
          badge.textContent = `已备齐 ${done}/${total} (${pct}%)`;
          badge.className = `tag-badge ${done === total ? "badge-emerald" : "badge-indigo"}`;
        }
        if (bar) bar.style.width = `${pct}%`;
      }
    }
    return;
  }

  // 10. 路由跳转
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

// 初始化启动（零启动动画，直显 SF Logo + shorefast，自动每 60 秒静默同步秒级盘中汇率）
syncThemeFavicon(state.theme);
renderDesktopToolbar();
renderRouteView();
fetchLiveHkdCnyRate(false);
setInterval(() => {
  if (parseRoute().view === "remit") fetchLiveHkdCnyRate(false);
}, 60000);
initSmartIngestStore(() => {
  const r = parseRoute();
  if (r.view === "bankDetail" || r.view === "brokerDetail") renderRouteView();
});

// FAQ 问答搜索、提问、回复与后端共享库同步
async function initFaqStore() {
  try {
    const res = await fetch("./api/faq?_=" + Date.now(), { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data?.ok && Array.isArray(data.items) && data.items.length > 0) {
        state.faqItems = data.items;
        state.faqStorageMode = "server";
        if (parseRoute().view === "faq") renderRouteView();
      }
    }
  } catch {}
}

function saveFaqLocal() {
  localStorage.setItem("hk_fin_faq_v1", JSON.stringify(state.faqItems));
}

document.addEventListener("input", (e) => {
  if (e.target && e.target.id === "faq-search-input") {
    state.faqSearch = e.target.value;
    const box = document.getElementById("faq-list-container");
    if (box) box.innerHTML = renderFaqItemsList(state.faqItems, state.faqCategory, state.faqSearch);
  }
});

document.addEventListener("submit", async (e) => {
  const askForm = e.target.closest("#faq-ask-form");
  if (askForm) {
    e.preventDefault();
    const fd = new FormData(askForm);
    const question = String(fd.get("question") || "").trim();
    const author = String(fd.get("author") || "").trim() || "匿名访客";
    const category = String(fd.get("category") || "bank");
    if (!question) return;
    const today = new Date().toISOString().slice(0, 10);
    const newItem = { id: `faq-${Date.now()}`, category, author, question, createdAt: today, answers: [] };
    try {
      const res = await fetch("./api/faq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "ask", item: newItem })
      });
      if (res.ok) {
        const d = await res.json();
        if (d?.ok && Array.isArray(d.items)) {
          state.faqItems = d.items;
          state.faqStorageMode = "server";
        } else {
          state.faqItems = [newItem, ...state.faqItems];
        }
      } else {
        state.faqItems = [newItem, ...state.faqItems];
      }
    } catch {
      state.faqItems = [newItem, ...state.faqItems];
    }
    saveFaqLocal();
    askForm.reset();
    showToast("问题已发布！欢迎大家一起来解答");
    renderRouteView();
    return;
  }

  const ansForm = e.target.closest(".faq-answer-form");
  if (ansForm) {
    e.preventDefault();
    const faqId = ansForm.getAttribute("data-faq-id");
    const fd = new FormData(ansForm);
    const text = String(fd.get("text") || "").trim();
    const author = String(fd.get("author") || "").trim() || "热心网友";
    if (!faqId || !text) return;
    const today = new Date().toISOString().slice(0, 10);
    const newAns = { id: `ans-${Date.now()}`, author, text, createdAt: today };
    let updatedRemote = false;
    try {
      const res = await fetch("./api/faq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "answer", faqId, answer: newAns })
      });
      if (res.ok) {
        const d = await res.json();
        if (d?.ok && Array.isArray(d.items)) {
          state.faqItems = d.items;
          state.faqStorageMode = "server";
          updatedRemote = true;
        }
      }
    } catch {}
    if (!updatedRemote) {
      state.faqItems = state.faqItems.map((it) =>
        it.id === faqId ? { ...it, answers: [...(it.answers || []), newAns] } : it
      );
    }
    saveFaqLocal();
    showToast("回答已提交，感谢分享！");
    const box = document.getElementById("faq-list-container");
    if (box) box.innerHTML = renderFaqItemsList(state.faqItems, state.faqCategory, state.faqSearch);
  }
});

initFaqStore();
initI18nObserver();
