import { Icons } from "../components/icons.js?v=3.0";
import { getBankById } from "../data/banks.data.js?v=3.0";
import { BROKERS_DATA } from "../data/brokers.data.js?v=3.0";
import { getPromoByTarget } from "../data/promos.config.js?v=3.0";
import { BANK_PRACTICAL_MAP, calculateBankEmbeddedCost } from "../data/practical.extras.js?v=3.0";
import { renderDetailPromoBanner } from "../components/ui.js?v=3.0";

export function renderBankFeeResultBox(bankId, balanceHkd, spendHkd) {
  const res = calculateBankEmbeddedCost(bankId, balanceHkd, spendHkd);

  return `
    <div class="fx-result-board" id="bank-calc-result-box">
      <div class="fx-loss-grid">
        <div class="fx-stat-card">
          <span>预计月度账户管理费</span>
          <strong style="color:${res.isWaived ? "var(--accent-emerald)" : "var(--accent-rose)"};">
            ${res.isWaived ? "HK$0 (已豁免)" : `HK$${res.monthlyFee} / 月`}
          </strong>
        </div>
        <div class="fx-stat-card">
          <span>同名电汇回内地手续费</span>
          <strong style="color:${res.wireFee === 0 ? "var(--accent-emerald)" : "var(--text-primary)"};">
            ${res.wireFee === 0 ? "HK$0 免汇费" : `约 HK$${res.wireFee} / 笔`}
          </strong>
        </div>
        ${
          res.depositAprEst > 0
            ? `
          <div class="fx-stat-card" style="grid-column:span 2;">
            <span>💰 存 HK$${Number(balanceHkd || 0).toLocaleString()} 预计年度存款利息收益（参考年化 ${(res.depositAprEst * 100).toFixed(1)}%）</span>
            <strong style="color:var(--accent-amber);">+ HK$${res.depositAnnualInterest.toFixed(0)} / 年</strong>
          </div>
        `
            : `
          <div class="fx-stat-card">
            <span>扣账卡消费回赠估值</span>
            <strong style="color:var(--accent-emerald);">+ HK$${res.cashback.toFixed(1)}</strong>
          </div>
          <div class="fx-stat-card">
            <span>外币转换损耗(FTF)</span>
            <strong style="color:${res.ftfFee === 0 ? "var(--accent-emerald)" : "var(--accent-amber)"};">
              ${res.ftfFee === 0 ? "HK$0 (免货转)" : `约 HK$${res.ftfFee.toFixed(1)}`}
            </strong>
          </div>
        `
        }
      </div>
      <div style="font-size:11.5px;color:var(--text-secondary);line-height:1.5;">
        💡 <strong>本行费用解读：</strong>${res.wireLabel}。${res.debitNote}
      </div>
    </div>
  `;
}

export function renderBankDetailView(bankId, state) {
  const bank = getBankById(bankId);
  if (!bank) {
    return `
      <main class="page-container">
        <div class="lg-surface section-card" style="text-align:center;">
          <h3>未找到该银行信息</h3>
          <button class="lg-btn lg-btn-primary" data-nav="#/banks">返回香港银行列表</button>
        </div>
      </main>
    `;
  }

  const promo = getPromoByTarget("bank", bank.id);
  const practical = BANK_PRACTICAL_MAP[bank.id] || { difficulty: bank.friendlyScore, xhsTip: "", materials: [] };
  const supportedBrokers = BROKERS_DATA.filter((br) => br.eddaBanks.includes(bank.id));

  const balVal = state.bankCalcBalance ?? 10000;
  const spendVal = state.bankCalcSpend ?? 5000;
  const checkedIds = state.checkedIds || [];
  const matList = practical.materials || [];
  const doneCount = matList.filter((m) => checkedIds.includes(m.id)).length;
  const pct = matList.length > 0 ? Math.round((doneCount / matList.length) * 100) : 0;

  return `
    <main class="page-container">
      <!-- 顶部返回与独立单页分享 -->
      <div class="detail-nav-bar">
        <button class="lg-btn" data-nav="#/banks">
          ${Icons.arrowLeft} 香港银行列表
        </button>
        <button class="lg-btn" data-share-title="${bank.name}开户材料清单与管理费实操攻略">
          ${Icons.share} 分享本行攻略
        </button>
      </div>

      <!-- 银行英雄头卡 -->
      <section class="lg-surface detail-hero">
        <div class="entity-card-top" style="margin-bottom:10px;">
          <div class="entity-identity">
            <div class="entity-logo" style="width:54px;height:54px;font-size:16px;background:${bank.logoGradient};">
              ${bank.logoText}
            </div>
            <div class="entity-title-box">
              <span class="tag-badge ${bank.badgeStyle}" style="margin-bottom:4px;">${bank.typeBadge}</span>
              <h2 style="margin:0;font-size:19px;">${bank.name}</h2>
              <p class="entity-subtitle">实操难度：${practical.difficulty}</p>
            </div>
          </div>
        </div>
        <p style="margin:0;font-size:13px;color:var(--text-secondary);line-height:1.58;">
          ${bank.summary}
        </p>

        <div class="detail-kpi-grid">
          ${bank.kpis
            .map(
              (k) => `
            <div class="kpi-box">
              <div class="kpi-label">${k.label}</div>
              <div class="kpi-val">${k.value}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <!-- ✅ 本行专属开户准备材料清单（结合小红书一线实操避坑 · 可逐项勾选保存） -->
      <section class="lg-surface section-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <h3 class="section-title" style="margin:0;">${Icons.shield} ${bank.shortName}专属准备材料自查</h3>
          <span id="detail-chk-badge" class="tag-badge ${doneCount === matList.length ? "badge-emerald" : "badge-cyan"}">
            已备齐 ${doneCount}/${matList.length} (${pct}%)
          </span>
        </div>

        ${
          practical.xhsTip
            ? `<div style="padding:10px 12px;border-radius:14px;background:rgba(251,191,36,0.11);border:1px solid rgba(251,191,36,0.32);font-size:12px;line-height:1.52;color:var(--text-primary);margin-bottom:11px;">
                📕 <strong>${practical.xhsTip}</strong>
               </div>`
            : ""
        }

        <div style="height:6px;border-radius:999px;background:var(--divider-color);overflow:hidden;margin-bottom:11px;">
          <div id="detail-chk-bar" style="width:${pct}%;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--accent-cyan),var(--accent-emerald));transition:width 0.3s ease;"></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;" data-chk-total="${matList.length}">
          ${matList
            .map((item) => {
              const isChecked = checkedIds.includes(item.id);
              return `
                <div class="checklist-item ${isChecked ? "checked" : ""}" data-toggle-check="${item.id}">
                  <div class="check-circle">${Icons.check}</div>
                  <div class="adv-text">
                    <strong style="${isChecked ? "text-decoration:line-through;opacity:0.75;" : ""}">${item.title}</strong>
                    <p>${item.desc}</p>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </section>

      <!-- 🧮 本行内嵌专属：持卡管理费 & 跨境汇款/刷卡费率试算器 -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.coins} ${bank.shortName}持卡 & 刷卡/汇款费率计算</h3>
        <div class="calc-controls" style="margin-bottom:12px;">
          <div class="calc-row">
            <div class="calc-input-group">
              <label for="bank-bal-input">预计账户日均结余 (HK$)</label>
              <input
                type="number"
                id="bank-bal-input"
                data-bank-id="${bank.id}"
                min="0"
                step="5000"
                value="${balVal}"
              />
            </div>
            <div class="calc-input-group">
              <label for="bank-spend-input">预计刷卡/汇款金额 (HK$)</label>
              <input
                type="number"
                id="bank-spend-input"
                data-bank-id="${bank.id}"
                min="0"
                step="1000"
                value="${spendVal}"
              />
            </div>
          </div>
          <div class="quick-amounts">
            ${[0, 5000, 10000, 50000, 200000]
              .map(
                (v) => `
              <button class="quick-amt-pill ${Number(balVal) === v ? "active" : ""}" data-set-bank-bal="${v}" data-bank-id="${bank.id}">
                结余 ${v === 0 ? "HK$0" : `HK$${(v / 10000).toFixed(v < 10000 ? 1 : 0)}万`}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
        ${renderBankFeeResultBox(bank.id, balVal, spendVal)}
      </section>

      <!-- 核心差异化优势 -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.sparkles} 核心优势与必开理由</h3>
        <ul class="advantage-list">
          ${bank.advantages
            .map(
              (adv) => `
            <li class="advantage-item">
              <div class="adv-icon">${Icons.check}</div>
              <div class="adv-text">
                <strong>${adv.title}</strong>
                <p>${adv.desc}</p>
              </div>
            </li>
          `
            )
            .join("")}
        </ul>
      </section>

      <!-- 申请条件、开户方式与资费标准明细表 -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.fileText} 申请条件与开户路径详情</h3>
        <div class="spec-table">
          ${[...bank.applyConditions, ...bank.openMethods]
            .map(
              (row) => `
            <div class="spec-row">
              <span class="spec-key">${row.key}</span>
              <span class="spec-val">${row.val}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.card} 银行卡年费、管理费与转账资费</h3>
        <div class="spec-table">
          ${bank.cardAndFeeRules
            .map(
              (row) => `
            <div class="spec-row">
              <span class="spec-key">${row.key}</span>
              <span class="spec-val">${row.val}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <!-- 银证联动：支持该港卡 eDDA 免费秒入金的香港券商 -->
      ${
        supportedBrokers.length > 0
          ? `
        <section class="lg-surface section-card">
          <h3 class="section-title">${Icons.broker} 支持该卡 eDDA 秒入金的热门券商</h3>
          <p style="margin:0 0 10px;font-size:12px;color:var(--text-muted);">
            开好 ${bank.shortName} 后，可绑定以下持牌券商实现港币 5 分钟免费极速入金：
          </p>
          <div class="linked-entities">
            ${supportedBrokers
              .map(
                (br) => `
              <button class="linked-pill" data-nav="#/broker/${br.id}">
                <span style="width:8px;height:8px;border-radius:50%;background:var(--accent-cyan);"></span>
                ${br.shortName}
                ${Icons.chevronRight}
              </button>
            `
              )
              .join("")}
          </div>
        </section>
      `
          : ""
      }

      <!-- 底部专属邀请码/链接联动区（仅对开通了优惠返利的平台显示专属码） -->
      ${renderDetailPromoBanner(promo)}
    </main>
  `;
}
