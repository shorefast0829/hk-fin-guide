import { Icons } from "../components/icons.js?v=3.0";
import { BANKS_DATA, BANK_CATEGORIES } from "../data/banks.data.js?v=3.0";
import { getPromoByTarget } from "../data/promos.config.js?v=3.0";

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
      <!-- 1:1 复刻参考视频 00:00 居中大字资产风看板 + 4列薄荷绿圆底快捷金刚区 -->
      <section class="za-balance-hero">
        <div class="za-balance-label">严选持牌港卡库 (HKD / 多币种)</div>
        <h2 class="za-balance-big">15 家主流港卡</h2>
        <p class="za-balance-sub">0管理费数字银行 8 家 &nbsp;|&nbsp; 配万事达/Visa卡 9 家</p>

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
            <span>港币回国</span>
          </button>
        </div>
      </section>

      <!-- 复刻视频 00:00 双拼并排快捷小白卡 -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div class="lg-surface lg-interactive" style="padding:13px 14px;" data-nav="#/bank/zabank">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
            <strong style="font-size:13.5px;">众安 ZA Bank</strong>
            <span style="color:var(--text-muted);display:flex;">${Icons.chevronRight}</span>
          </div>
          <span style="font-size:11px;color:var(--za-green-dark);font-weight:700;">0管理费 · 邀请码福利</span>
        </div>
        <div class="lg-surface lg-interactive" style="padding:13px 14px;" data-nav="#/bank/hsbc">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
            <strong style="font-size:13.5px;">汇丰蓝狮子卡</strong>
            <span style="color:var(--text-muted);display:flex;">${Icons.chevronRight}</span>
          </div>
          <span style="font-size:11px;color:var(--text-muted);">内地微信消费0货转+回赠</span>
        </div>
      </div>

      <!-- 清爽纯白胶囊搜索框 -->
      <div class="search-glass">
        ${Icons.search}
        <input
          type="search"
          id="bank-search-input"
          placeholder="搜索汇丰、众安、平安、0管理费、万事达卡..."
          value="${bankSearch.replace(/"/g, "&quot;")}"
        />
      </div>

      <!-- 无框清爽横向分类栏 + 液态胶囊滑块 -->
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

      <!-- 纯白圆润银行卡片列表 -->
      <div class="cards-grid" id="bank-cards-container">
        ${renderBankCardsHtml(bankCategory, bankSearch)}
      </div>

      <!-- 复刻视频 00:00 底部香港存款保障计划安心标识 -->
      <div style="text-align:center;padding:8px 12px 4px;color:var(--text-muted);font-size:11px;line-height:1.5;">
        🛡️ 以上收录机构均为香港金融管理局（HKMA）持牌银行<br/>符合资格存款受<strong>香港存款保障计划</strong>最高 HK$800,000 法定保障
      </div>
    </main>
  `;
}

function renderBankCard(bank) {
  const promo = getPromoByTarget("bank", bank.id);
  const isZeroFee = bank.managementFeeShort.includes("HK$0");

  return `
    <article class="lg-surface lg-interactive entity-card" data-nav="#/bank/${bank.id}">
      <div class="entity-card-top">
        <div class="entity-identity">
          <div class="entity-logo" style="background:${bank.logoGradient};">
            ${bank.logoText}
          </div>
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
          <span>最低结余要求</span>
          <strong>${bank.minBalanceShort}</strong>
        </div>
      </div>

      <div class="card-footer-bar">
        ${
          promo
            ? `<span class="promo-hint">${Icons.gift} ${promo.shortPromoHint}</span>`
            : `<span style="font-size:11.5px;color:var(--text-muted);">含专属准备材料 & 费率计算</span>`
        }
        <span class="detail-arrow">详情 ${Icons.chevronRight}</span>
      </div>
    </article>
  `;
}
