import { Icons } from "../components/icons.js?v=9.2";
import { getBrokerById } from "../data/brokers.data.js?v=9.2";
import { getBankById } from "../data/banks.data.js?v=9.2";
import { getPromoByTarget } from "../data/promos.config.js?v=9.2";
import { BROKER_PRACTICAL_MAP, calculateBrokerEmbeddedFee } from "../data/practical.extras.js?v=9.2";
import { renderDetailPromoBanner, renderRealLogo } from "../components/ui.js?v=9.2";
import { renderIngestedUpdatesSection } from "../components/smartIngest.js?v=9.2";
import { renderBrokerTiersSection } from "./CardsAndTiersView.js?v=9.2";

export function renderBrokerFeeResultBox(broker, market, hkAmt, usShares, usPrice) {
  const res = calculateBrokerEmbeddedFee(broker, market, hkAmt, usShares, usPrice);
  const boxId = market === "hk" ? "broker-calc-result-hk" : "broker-calc-result-us";

  return `
    <div class="fx-result-board" id="${boxId}">
      <div class="fx-loss-grid">
        <div class="fx-stat-card">
          <span>本平台佣金</span>
          <strong style="color:${res.comm === 0 ? "var(--za-green-dark)" : "var(--text-primary)"};">
            ${res.currency}${res.comm.toFixed(2)}
          </strong>
        </div>
        <div class="fx-stat-card">
          <span>本平台使用费</span>
          <strong style="color:${res.plat === 0 ? "var(--za-green-dark)" : "var(--text-primary)"};">
            ${res.currency}${res.plat.toFixed(2)}
          </strong>
        </div>
        <div class="fx-stat-card">
          <span>券商实收小计 (${res.ratePct}%)</span>
          <strong style="color:var(--za-green-dark);">
            ${res.currency}${res.brokerTake.toFixed(2)}
          </strong>
        </div>
        <div class="fx-stat-card">
          <span>交易所/印花税官方规费</span>
          <strong style="color:var(--text-secondary);">
            ${res.currency}${res.officialGovFee.toFixed(2)}
          </strong>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:14px;background:var(--bg-card);border:1px solid var(--card-border);">
        <div>
          <span style="font-size:11px;color:var(--text-muted);display:block;">单笔交易全包总成本（含官方税费）</span>
          <strong style="font-size:12px;color:var(--text-secondary);">订单总额 ${res.currency}${res.tradeVolume.toLocaleString()} · 综合占比 ${res.totalPct}%</strong>
        </div>
        <strong style="font-size:18px;font-weight:800;color:var(--accent-amber);">
          ${res.currency}${res.grandTotal.toFixed(2)}
        </strong>
      </div>

      <div style="font-size:11.5px;color:var(--text-secondary);line-height:1.48;">
        💡 <strong>计费说明：</strong>${res.note}
      </div>
    </div>
  `;
}

export function renderBrokerDetailView(brokerId, state) {
  const br = getBrokerById(brokerId);
  if (!br) {
    return `
      <main class="page-container">
        <div class="lg-surface section-card" style="text-align:center;">
          <h3>未找到该券商信息</h3>
          <button class="lg-btn lg-btn-primary" data-nav="#/brokers">返回香港券商列表</button>
        </div>
      </main>
    `;
  }

  const promo = getPromoByTarget("broker", br.id);
  const practical = BROKER_PRACTICAL_MAP[br.id] || { difficulty: "⭐⭐⭐ 标准审核", xhsTip: "", materials: [] };
  const linkedBanks = (br.eddaBanks || []).map((bid) => getBankById(bid)).filter(Boolean);

  const market = state.brokerCalcMarket || "hk";
  const hkAmt = state.brokerCalcHkAmt ?? 30000;
  const usShares = state.brokerCalcUsShares ?? 100;
  const usPrice = state.brokerCalcUsPrice ?? 180;
  const trackOffset = market === "us" ? "-50%" : "0%";

  const checkedIds = state.checkedIds || [];
  const matList = practical.materials || [];
  const doneCount = matList.filter((m) => checkedIds.includes(m.id)).length;
  const pct = matList.length > 0 ? Math.round((doneCount / matList.length) * 100) : 0;

  return `
    <main class="page-container">
      <div class="detail-nav-bar">
        <button class="lg-btn" data-nav="#/brokers">
          ${Icons.arrowLeft} 香港券商列表
        </button>
        <button class="lg-btn" data-share-title="${br.name}开户与费率攻略">
          ${Icons.share} 分享攻略
        </button>
      </div>

      <!-- 券商真实官方 Logo 头卡 -->
      <section class="lg-surface detail-hero">
        <div class="entity-card-top" style="margin-bottom:10px;">
          <div class="entity-identity">
            ${renderRealLogo(br.id, br.name, br.logoGradient, 54)}
            <div class="entity-title-box">
              <span class="tag-badge ${br.badgeStyle}" style="margin-bottom:4px;">${br.licenseBadge}</span>
              <h2 style="margin:0;font-size:19px;">${br.name}</h2>
              <p class="entity-subtitle">开户难度：${practical.difficulty}</p>
            </div>
          </div>
        </div>
        ${
          br.openModeBadge
            ? `<div style="margin-bottom:8px;"><span class="tag-badge badge-rose" style="font-size:11.5px;padding:4px 10px;white-space:normal;line-height:1.4;">${br.openModeBadge}</span></div>`
            : ""
        }
        <p style="margin:0;font-size:13px;color:var(--text-secondary);line-height:1.58;">
          ${br.summary}
        </p>

        <div class="detail-kpi-grid">
          ${br.kpis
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

      <!-- 核心优势亮点（默认折叠） -->
      <section class="lg-surface section-card">
        <h3 class="section-title" style="margin-bottom:6px;">${Icons.sparkles} 一、核心优势与平台特点</h3>
        <div class="collapsible-wrap">
          <button
            type="button"
            class="collapsible-toggle-btn"
            data-toggle-collapse="1"
            data-label-open="展开核心优势与特点（共 ${br.advantages.length} 项） ⌄"
            data-label-close="收起核心优势与特点 ⌃"
          >
            展开核心优势与特点（共 ${br.advantages.length} 项） ⌄
          </button>
          <div class="collapsible-body">
            <ul class="advantage-list">
              ${br.advantages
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
          </div>
        </div>
      </section>

      ${renderIngestedUpdatesSection("broker", br.id)}

      <!-- 专属开户准备材料清单（默认折叠，节省首屏空间） -->
      <section class="lg-surface section-card">
        <h3 class="section-title" style="margin-bottom:6px;">${Icons.shield} 二、${br.shortName}必备材料自查</h3>
        <div class="collapsible-wrap">
          <button
            type="button"
            class="collapsible-toggle-btn"
            data-toggle-collapse="1"
            data-label-open="核对必备材料（共 ${matList.length} 项 · 已备齐 ${doneCount}/${matList.length}） ⌄"
            data-label-close="收起必备材料清单 ⌃"
          >
            核对必备材料（共 ${matList.length} 项 · 已备齐 ${doneCount}/${matList.length}） ⌄
          </button>
          <div class="collapsible-body">
            <div style="display:flex;align-items:center;justify-content:flex-end;margin-bottom:8px;">
              <span class="tag-badge ${doneCount === matList.length ? "badge-emerald" : "badge-indigo"}" data-pane-badge="broker">
                已备齐 ${doneCount}/${matList.length} (${pct}%)
              </span>
            </div>

            ${
              practical.xhsTip
                ? `<div style="padding:10px 12px;border-radius:14px;background:var(--za-green-soft);font-size:12px;line-height:1.52;color:var(--text-primary);margin-bottom:11px;">
                    💡 <strong>${practical.xhsTip}</strong>
                   </div>`
                : ""
            }

            <div style="height:5px;border-radius:999px;background:var(--divider-color);overflow:hidden;margin-bottom:11px;">
              <div data-pane-bar="broker" style="width:${pct}%;height:100%;border-radius:999px;background:var(--za-green);transition:width 0.3s ease;"></div>
            </div>

            <div style="display:flex;flex-direction:column;gap:8px;" data-chk-total="${matList.length}" data-chk-pane="broker">
              ${matList
                .map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return `
                    <div class="checklist-item ${isChecked ? "checked" : ""}" data-toggle-check="${item.id}">
                      <div class="check-circle">${Icons.check}</div>
                      <div class="adv-text">
                        <strong style="${isChecked ? "text-decoration:line-through;opacity:0.72;" : ""}">${item.title}</strong>
                        <p>${item.desc}</p>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        </div>
      </section>

      ${renderBrokerTiersSection(br.id, br.shortName)}

      <!-- 内嵌单笔交易费率实时试算器（带真·横向双轨滑动切换） -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.coins} 三、${br.shortName}单笔交易费率实时计算</h3>

        <div class="lg-segmented" id="broker-calc-seg" style="margin-bottom:14px;">
          <div class="lg-seg-glider" id="broker-seg-glider"></div>
          <button
            class="lg-seg-btn ${market === "hk" ? "active" : ""}"
            data-broker-calc-market="hk"
            data-broker-id="${br.id}"
          >
            🇭🇰 测算买港股
          </button>
          <button
            class="lg-seg-btn ${market === "us" ? "active" : ""}"
            data-broker-calc-market="us"
            data-broker-id="${br.id}"
          >
            🇺🇸 测算买美股
          </button>
        </div>

        <div class="sliding-track-viewport">
          <div
            class="sliding-track-2col"
            id="broker-calc-track"
            style="transform:translate3d(${trackOffset}, 0, 0);"
          >
            <!-- 左轨：港股试算 -->
            <div class="sliding-col">
              <div class="calc-controls" style="margin-bottom:12px;">
                <div class="calc-input-group">
                  <label for="broker-hk-amt-input">单笔港股成交金额 (港元 HK$)</label>
                  <input
                    type="number"
                    id="broker-hk-amt-input"
                    data-broker-id="${br.id}"
                    min="1000"
                    step="5000"
                    value="${hkAmt}"
                  />
                </div>
                <div class="quick-amounts">
                  ${[10000, 30000, 100000, 300000]
                    .map(
                      (v) => `
                    <button class="quick-amt-pill ${Number(hkAmt) === v ? "active" : ""}" data-set-broker-hk="${v}" data-broker-id="${br.id}">
                      HK$${(v / 10000).toFixed(0)}万
                    </button>
                  `
                    )
                    .join("")}
                </div>
              </div>
              ${renderBrokerFeeResultBox(br, "hk", hkAmt, usShares, usPrice)}
            </div>

            <!-- 右轨：美股试算 -->
            <div class="sliding-col">
              <div class="calc-controls" style="margin-bottom:12px;">
                <div class="calc-row">
                  <div class="calc-input-group">
                    <label for="broker-us-shares-input">美股买卖股数 (股)</label>
                    <input
                      type="number"
                      id="broker-us-shares-input"
                      data-broker-id="${br.id}"
                      min="1"
                      step="10"
                      value="${usShares}"
                    />
                  </div>
                  <div class="calc-input-group">
                    <label for="broker-us-price-input">每股单价 (美元 US$)</label>
                    <input
                      type="number"
                      id="broker-us-price-input"
                      data-broker-id="${br.id}"
                      min="1"
                      step="10"
                      value="${usPrice}"
                    />
                  </div>
                </div>
                <div class="quick-amounts">
                  ${[10, 50, 100, 500]
                    .map(
                      (v) => `
                    <button class="quick-amt-pill ${Number(usShares) === v ? "active" : ""}" data-set-broker-us="${v}" data-broker-id="${br.id}">
                      ${v} 股
                    </button>
                  `
                    )
                    .join("")}
                </div>
              </div>
              ${renderBrokerFeeResultBox(br, "us", hkAmt, usShares, usPrice)}
            </div>
          </div>
        </div>
      </section>

      <!-- 官方费率标准与开户合规说明（默认折叠，一键展开） -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.fileText} 官方费率标准与开户合规说明</h3>
        <div class="collapsible-wrap">
          <button
            type="button"
            class="collapsible-toggle-btn"
            data-toggle-collapse="1"
            data-label-open="展开官方完整费率与开户合规条款 ⌄"
            data-label-close="收起官方费率与合规条款 ⌃"
          >
            展开官方完整费率与开户合规条款 ⌄
          </button>
          <div class="collapsible-body">
            <div class="spec-table">
              ${[...br.feeDetails, ...br.openConditions]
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
          </div>
        </div>
      </section>

      <!-- 支持 eDDA 5分钟免费秒入金的香港银行（带真实银行 Logo） -->
      ${
        linkedBanks.length > 0
          ? `
        <section class="lg-surface section-card">
          <h3 class="section-title">${Icons.bank} 支持 eDDA 免费秒入金的配套港卡</h3>
          <div class="linked-entities">
            ${linkedBanks
              .map(
                (bk) => `
              <button class="linked-pill" data-nav="#/bank/${bk.id}">
                <img src="./public/logos/${bk.id}.png" alt="${bk.shortName}" style="width:18px;height:18px;border-radius:5px;object-fit:cover;" />
                ${bk.shortName}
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

      ${renderDetailPromoBanner(promo)}
    </main>
  `;
}
