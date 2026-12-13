import { Icons } from "../components/icons.js?v=3.0";
import { getBrokerById } from "../data/brokers.data.js?v=3.0";
import { getBankById } from "../data/banks.data.js?v=3.0";
import { getPromoByTarget } from "../data/promos.config.js?v=3.0";
import { BROKER_PRACTICAL_MAP, calculateBrokerEmbeddedFee } from "../data/practical.extras.js?v=3.0";
import { renderDetailPromoBanner } from "../components/ui.js?v=3.0";

export function renderBrokerFeeResultBox(broker, market, hkAmt, usShares, usPrice) {
  const res = calculateBrokerEmbeddedFee(broker, market, hkAmt, usShares, usPrice);

  return `
    <div class="fx-result-board" id="broker-calc-result-box">
      <div class="fx-loss-grid">
        <div class="fx-stat-card">
          <span>本平台佣金</span>
          <strong style="color:${res.comm === 0 ? "var(--accent-emerald)" : "var(--text-primary)"};">
            ${res.currency}${res.comm.toFixed(2)}
          </strong>
        </div>
        <div class="fx-stat-card">
          <span>本平台使用费</span>
          <strong style="color:${res.plat === 0 ? "var(--accent-emerald)" : "var(--text-primary)"};">
            ${res.currency}${res.plat.toFixed(2)}
          </strong>
        </div>
        <div class="fx-stat-card">
          <span>券商实收小计 (${res.ratePct}%)</span>
          <strong style="color:var(--accent-cyan);">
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

      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:14px;background:var(--input-bg);border:1px solid var(--divider-color);">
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

  const checkedIds = state.checkedIds || [];
  const matList = practical.materials || [];
  const doneCount = matList.filter((m) => checkedIds.includes(m.id)).length;
  const pct = matList.length > 0 ? Math.round((doneCount / matList.length) * 100) : 0;

  return `
    <main class="page-container">
      <!-- 顶部返回与单页分享栏 -->
      <div class="detail-nav-bar">
        <button class="lg-btn" data-nav="#/brokers">
          ${Icons.arrowLeft} 香港券商列表
        </button>
        <button class="lg-btn" data-share-title="${br.name}佣金平台费计算与开户材料清单">
          ${Icons.share} 分享本页
        </button>
      </div>

      <!-- 券商英雄头卡 -->
      <section class="lg-surface detail-hero">
        <div class="entity-card-top" style="margin-bottom:10px;">
          <div class="entity-identity">
            <div class="entity-logo" style="width:54px;height:54px;font-size:16px;background:${br.logoGradient};">
              ${br.logoText}
            </div>
            <div class="entity-title-box">
              <span class="tag-badge ${br.badgeStyle}" style="margin-bottom:4px;">${br.licenseBadge}</span>
              <h2 style="margin:0;font-size:19px;">${br.name}</h2>
              <p class="entity-subtitle">开户难度：${practical.difficulty}</p>
            </div>
          </div>
        </div>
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

      <!-- 🧮 本券商内嵌专属：港股 / 美股实时费率试算器（带液态玻璃滑动切换器） -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.coins} ${br.shortName}单笔交易费率实时计算</h3>

        <!-- 液态水滴分段滑动开关 -->
        <div class="lg-segmented" style="--seg-count:2;--seg-index:${market === "hk" ? 0 : 1};margin-bottom:12px;">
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

        <div class="calc-controls" style="margin-bottom:12px;" id="broker-calc-inputs-wrap">
          ${
            market === "hk"
              ? `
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
          `
              : `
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
          `
          }
        </div>

        ${renderBrokerFeeResultBox(br, market, hkAmt, usShares, usPrice)}
      </section>

      <!-- ✅ 本券商专属开户准备材料清单（结合小红书存量/无存量实操经验） -->
      <section class="lg-surface section-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <h3 class="section-title" style="margin:0;">${Icons.shield} ${br.shortName}专属开户材料自查</h3>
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

      <!-- 核心差异化优势 -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.sparkles} 核心优势与平台杀手锏</h3>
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
      </section>

      <!-- 港股 & 美股佣金、平台费与增值收费全拆解 -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.fileText} 官方费率标准与开户合规说明</h3>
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
      </section>

      <!-- 支持 eDDA 5分钟免费秒入金的香港银行 -->
      ${
        linkedBanks.length > 0
          ? `
        <section class="lg-surface section-card">
          <h3 class="section-title">${Icons.bank} 支持 eDDA 免费秒入金的配套港卡</h3>
          <p style="margin:0 0 10px;font-size:12px;color:var(--text-muted);">
            持有以下任意香港银行账户，均可在 ${br.shortName} App 内直接发起 eDDA 授权，5 分钟免费极速入金：
          </p>
          <div class="linked-entities">
            ${linkedBanks
              .map(
                (bk) => `
              <button class="linked-pill" data-nav="#/bank/${bk.id}">
                <span style="width:8px;height:8px;border-radius:50%;background:var(--accent-emerald);"></span>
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

      <!-- 底部专属福利转化卡片 -->
      ${renderDetailPromoBanner(promo)}
    </main>
  `;
}
