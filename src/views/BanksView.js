import { Icons } from "../components/icons.js?v=4.0";
import { BANKS_DATA, BANK_CATEGORIES } from "../data/banks.data.js?v=4.0";
import { getPromoByTarget } from "../data/promos.config.js?v=4.0";
import { renderRealLogo } from "../components/ui.js?v=4.0";

export function renderBankCardsHtml(bankCategory, bankSearch) {
  const keyword = (bankSearch || "").trim().toLowerCase();
  const filtered = BANKS_DATA.filter((bank) => {
    const matchCat = bankCategory === "all" || bank.categories.includes(bankCategory);
    if (!matchCat) return false;
    if (!keyword) return true;
    const hay = `${bank.name} ${bank.typeBadge} ${bank.summary} ${bank.debitCardShort} ${bank.managementFeeShort}`.toLowerCase();
    return hay.includes(keyword);
  });

  if (filtered.length === 0) {
    return `<div class="lg-surface section-card" style="text-align:center;color:var(--text-muted);">
      未找到匹配的香港银行，请尝试切换分类或清空搜索词。
    </div>`;
  }
  return filtered.map((bank) => renderBankCard(bank)).join("");
}

export function renderBanksView(state) {
  const { bankCategory = "all", bankSearch = "" } = state;

  return `
    <main class="page-container">
      <!-- 居中大字资产风看板 + 4列薄荷绿圆底快捷金刚区 -->
      <section class="za-balance-hero">
        <div class="za-balance-label">内地居民赴港办卡实拍严选库 (HKD / 多币种)</div>
        <h2 class="za-balance-big">15 家主流港卡</h2>
        <p class="za-balance-sub">优缺点直读 &nbsp;|&nbsp; 线上/线下步骤 &nbsp;|&nbsp; 实拍流程 PDF</p>

        <div class="za-quick-actions">
          <button class="za-action-item" data-bank-cat="zero_fee">
            <div class="za-action-circle">${Icons.shield}</div>
            <span>0管理费卡</span>
          </button>
          <button class="za-action-item" data-bank-cat="debit_card">
            <div class="za-action-circle">${Icons.card}</div>
            <span>万事达/Visa</span>
          </button>
          <button class="za-action-item" data-nav="#/promos">
            <div class="za-action-circle">${Icons.gift}</div>
            <span>开户福利</span>
          </button>
          <button class="za-action-item" data-nav="#/remit">
            <div class="za-action-circle">${Icons.exchange}</div>
            <span>出入金</span>
          </button>
        </div>
      </section>

      <!-- 双拼并排实拍精选直达小白卡 -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div class="lg-surface lg-interactive" style="padding:12px 13px;display:flex;align-items:center;gap:10px;" data-nav="#/bank/zabank">
          ${renderRealLogo("zabank", "众安银行", "", 36)}
          <div style="min-width:0;flex:1;">
            <strong style="font-size:13px;display:block;">众安 ZA Bank</strong>
            <span style="font-size:10.5px;color:var(--za-green-dark);font-weight:700;">17屏实拍PDF · 邀请码</span>
          </div>
        </div>
        <div class="lg-surface lg-interactive" style="padding:12px 13px;display:flex;align-items:center;gap:10px;" data-nav="#/bank/bochk">
          ${renderRealLogo("bochk", "中银香港", "", 36)}
          <div style="min-width:0;flex:1;">
            <strong style="font-size:13px;display:block;">中银香港</strong>
            <span style="font-size:10.5px;color:var(--text-muted);">线上+线下全攻略PDF</span>
          </div>
        </div>
      </div>

      <div class="search-glass">
        ${Icons.search}
        <input
          type="search"
          id="bank-search-input"
          placeholder="搜索中银、众安、恒生、平安、大象、渣打..."
          value="${bankSearch.replace(/"/g, "&quot;")}"
        />
      </div>

      <!-- 横向分类栏 + 像素级平滑滑动胶囊 -->
      <div class="filter-pills" id="bank-filter-bar" role="tablist">
        ${BANK_CATEGORIES.map(
          (cat) => `
          <button
            class="filter-chip ${bankCategory === cat.id ? "active" : ""}"
            data-bank-cat="${cat.id}"
          >
            ${cat.label}
          </button>
        `
        ).join("")}
      </div>

      <div class="cards-grid" id="bank-cards-container">
        ${renderBankCardsHtml(bankCategory, bankSearch)}
      </div>

      <div style="text-align:center;padding:8px 12px 4px;color:var(--text-muted);font-size:11px;line-height:1.5;">
        🛡️ 以上收录机构均为香港金融管理局（HKMA）持牌银行<br/>符合资格存款受<strong>香港存款保障计划</strong>最高 HK$800,000 法定保障
      </div>
    </main>
  `;
}

const PDF_READY_BANKS = new Set(["bochk", "zabank", "hangseng", "elebank", "paobank", "sc"]);

function renderBankCard(bank) {
  const promo = getPromoByTarget("bank", bank.id);
  const isZeroFee = bank.managementFeeShort.includes("HK$0");
  const hasPdf = PDF_READY_BANKS.has(bank.id);

  return `
    <article class="lg-surface lg-interactive entity-card" data-nav="#/bank/${bank.id}">
      <div class="entity-card-top">
        <div class="entity-identity">
          ${renderRealLogo(bank.id, bank.name, bank.logoGradient, 44)}
          <div class="entity-title-box">
            <h3>${bank.name}</h3>
            <p class="entity-subtitle">${bank.typeBadge} · ${bank.friendlyScore}</p>
          </div>
        </div>
        <span class="tag-badge ${isZeroFee ? "badge-emerald" : "badge-indigo"}">
          ${isZeroFee ? "HK$0 管理费" : bank.managementFeeShort}
        </span>
      </div>

      <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.52;">
        ${bank.summary}
      </p>

      <div class="metrics-strip">
        <div class="metric-cell">
          <span>实体卡 / 扣账卡</span>
          <strong>${bank.debitCardShort}</strong>
        </div>
        <div class="metric-cell">
          <span>门槛与结余要求</span>
          <strong>${bank.minBalanceShort}</strong>
        </div>
      </div>

      <div class="card-footer-bar">
        ${
          promo
            ? `<span class="promo-hint">${Icons.gift} ${promo.shortPromoHint}${hasPdf ? " · 附实拍PDF" : ""}</span>`
            : hasPdf
            ? `<span class="promo-hint">${Icons.fileText} 含优缺点 · 逐屏实拍流程 PDF</span>`
            : `<span style="font-size:11.5px;color:var(--text-muted);">含优缺点对比 & 开户申请步骤</span>`
        }
        <span class="detail-arrow">看攻略 ${Icons.chevronRight}</span>
      </div>
    </article>
  `;
}
