import { Icons } from "../components/icons.js?v=8.8";
import { getBankById } from "../data/banks.data.js?v=8.8";
import { BANK_CARDS_MAP } from "../data/bank_cards.data.js?v=8.8";
import { BROKER_TIERS_MAP } from "../data/broker_tiers.data.js?v=8.8";
import { renderRealLogo } from "../components/ui.js?v=8.8";

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function getBankCards(bankId) {
  return BANK_CARDS_MAP[bankId] || [];
}

export function getBankCard(bankId, cardId) {
  return getBankCards(bankId).find((c) => c.id === cardId) || null;
}

/**
 * 银行卡卡面：优先真实卡面图；无图时以品牌渐变绘制拟真卡面（芯片 + 卡组织 + 卡名）
 */
export function renderCardFace(card, extraClass = "") {
  const hasImg = Boolean(card.faceImage);
  const imgSrc = hasImg ? `${card.faceImage}${card.faceImage.includes("?") ? "" : "?v=8.8"}` : "";
  return `
    <div class="card-face ${extraClass}" style="background:${esc(card.gradient || "linear-gradient(135deg,#334155,#0f172a)")};">
      ${
        hasImg
          ? `<img class="card-face-img" src="${esc(imgSrc)}" alt="" loading="lazy" />`
          : `<div class="card-face-chip"></div>
             <div class="card-face-name">${esc(card.name)}</div>
             <div class="card-face-net">${esc(card.network)}</div>`
      }
      <div class="card-face-gloss"></div>
    </div>`;
}

/** 第二界面：银行详情页内的「热门银行卡」列表，点击进入第三界面 */
export function renderBankCardsSection(bankId) {
  const cards = getBankCards(bankId);
  if (cards.length === 0) return "";
  const bank = getBankById(bankId);
  return `
    <section class="lg-surface section-card" id="bank-cards-section">
      <h3 class="section-title">${Icons.coins} ${esc(bank?.shortName || "")}热门银行卡（点击查看详情）</h3>
      <div class="bankcard-list">
        ${cards
          .map(
            (c) => `
          <div class="bankcard-row lg-interactive" data-nav="#/bank/${esc(bankId)}/card/${esc(c.id)}">
            ${renderCardFace(c, "card-face-sm")}
            <div class="bankcard-meta">
              <div class="bankcard-title">${esc(c.name)}</div>
              <div class="bankcard-tags">
                <span class="tag-badge badge-indigo">${esc(c.type)}</span>
                <span class="tag-badge badge-emerald">${esc(c.network)}</span>
              </div>
              <div class="bankcard-tagline">${esc(c.tagline)}</div>
              <div class="bankcard-fee">年费：${esc(c.annualFee)}</div>
            </div>
            <span class="bankcard-arrow">${Icons.chevronRight}</span>
          </div>`
          )
          .join("")}
      </div>
    </section>`;
}

/** 第一界面：银行列表卡片底部的迷你卡面条 */
export function renderMiniCardsStrip(bankId) {
  const cards = getBankCards(bankId);
  if (cards.length === 0) return "";
  return `
    <div class="mini-cards-strip">
      <span class="mini-cards-label">热门卡</span>
      ${cards
        .slice(0, 3)
        .map((c) => renderCardFace(c, "card-face-xs"))
        .join("")}
      <span class="mini-cards-count">${cards.length} 张</span>
    </div>`;
}

function renderRows(rows) {
  return (rows || [])
    .map(
      (r) => `
      <div class="spec-row">
        <span class="spec-key">${esc(r.key)}</span>
        <span class="spec-val">${esc(r.val)}</span>
      </div>`
    )
    .join("");
}

/** 第三界面：单张银行卡详情 */
export function renderBankCardView(bankId, cardId) {
  const bank = getBankById(bankId);
  const card = getBankCard(bankId, cardId);
  if (!bank || !card) {
    return `<main class="page-container">
      <div class="detail-nav-bar"><button class="lg-btn" data-nav="#/bank/${esc(bankId)}">${Icons.arrowLeft} 返回银行</button></div>
      <section class="lg-surface section-card"><h3>未找到该银行卡信息</h3></section>
    </main>`;
  }
  const siblings = getBankCards(bankId).filter((c) => c.id !== card.id);

  return `
    <main class="page-container">
      <div class="detail-nav-bar">
        <button class="lg-btn" data-nav="#/bank/${esc(bankId)}">${Icons.arrowLeft} ${esc(bank.shortName)}</button>
        <button class="lg-btn" data-share-title="${esc(card.name)}">${Icons.share} 分享</button>
      </div>

      <section class="lg-surface detail-hero" style="text-align:center;">
        ${renderCardFace(card, "card-face-lg")}
        <h2 style="margin:14px 0 6px;font-size:19px;line-height:1.3;">${esc(card.name)}</h2>
        <div style="display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="tag-badge badge-indigo">${esc(card.type)}</span>
          <span class="tag-badge badge-emerald">${esc(card.network)}</span>
          <span class="tag-badge badge-amber">${esc(card.tier)}</span>
        </div>
        <p style="margin:0;font-size:13px;color:var(--text-secondary);line-height:1.5;">${esc(card.tagline)}</p>
      </section>

      <section class="lg-surface section-card">
        <div class="metrics-strip">
          <div class="metric-cell"><span>年费</span><strong>${esc(card.annualFee)}</strong></div>
          <div class="metric-cell"><span>内地居民能否申请</span><strong>${esc(card.mainlandEligible)}</strong></div>
        </div>
      </section>

      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.shield} 一、申请条件</h3>
        <ul class="card-bullets">
          ${card.applyReq.map((t) => `<li>${esc(t)}</li>`).join("")}
        </ul>
      </section>

      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.sparkles} 二、优点与缺点</h3>
        <div class="pros-cons-grid">
          <div class="pros-box">
            <strong>✅ 优点</strong>
            <ul style="margin:0;padding-left:15px;">${card.pros.map((t) => `<li style="margin-bottom:4px;">${esc(t)}</li>`).join("")}</ul>
          </div>
          <div class="cons-box">
            <strong>⚠️ 缺点</strong>
            <ul style="margin:0;padding-left:15px;">${card.cons.map((t) => `<li style="margin-bottom:4px;">${esc(t)}</li>`).join("")}</ul>
          </div>
        </div>
      </section>

      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.coins} 三、年费、手续费与消费回馈</h3>
        <div class="collapsible-wrap">
          <button
            type="button"
            class="collapsible-toggle-btn"
            data-toggle-collapse="1"
            data-label-open="展开详细年费、手续费与回馈细则 ⌄"
            data-label-close="收起资费与回馈细则 ⌃"
          >
            展开详细年费、手续费与回馈细则 ⌄
          </button>
          <div class="collapsible-body">
            <div class="spec-table">${renderRows(card.fees)}</div>
            <div style="margin-top:12px;font-size:12.5px;font-weight:800;color:var(--text-primary);margin-bottom:6px;">🎁 积分与消费回馈</div>
            <div class="spec-table">${renderRows(card.rewards)}</div>
          </div>
        </div>
        ${
          card.tips
            ? `<div style="margin-top:12px;padding:10px 12px;border-radius:14px;background:var(--za-green-soft);font-size:12px;line-height:1.52;">💡 <strong>${esc(card.tips)}</strong></div>`
            : ""
        }
      </section>

      <section class="lg-surface section-card">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button class="lg-btn" data-nav="#/bank/${esc(bankId)}">${Icons.bank} 开户指南</button>
          ${
            /^https:\/\//.test(card.officialUrl || "")
              ? `<a class="lg-btn lg-btn-primary" style="justify-content:center;" href="${esc(card.officialUrl)}" target="_blank" rel="noopener noreferrer">官网卡片页 ${Icons.externalLink}</a>`
              : ""
          }
        </div>
        <p style="margin:10px 0 0;font-size:11px;color:var(--text-muted);line-height:1.45;">以上费用与条件整理自银行官网及公开资料，银行可能随时调整，请以官网最新公示为准。</p>
      </section>

      ${
        siblings.length
          ? `<section class="lg-surface section-card">
              <h3 class="section-title">${Icons.coins} ${esc(bank.shortName)}其他热门卡</h3>
              <div class="bankcard-list">
                ${siblings
                  .map(
                    (c) => `
                  <div class="bankcard-row lg-interactive" data-nav="#/bank/${esc(bankId)}/card/${esc(c.id)}">
                    ${renderCardFace(c, "card-face-sm")}
                    <div class="bankcard-meta">
                      <div class="bankcard-title">${esc(c.name)}</div>
                      <div class="bankcard-fee">年费：${esc(c.annualFee)}</div>
                    </div>
                    <span class="bankcard-arrow">${Icons.chevronRight}</span>
                  </div>`
                  )
                  .join("")}
              </div>
            </section>`
          : ""
      }
    </main>`;
}

/** 券商详情页：按客户类型/方案分栏展示佣金、平台费与手续费 */
export function renderBrokerTiersSection(brokerId, shortName = "") {
  const tiers = BROKER_TIERS_MAP[brokerId] || [];
  if (tiers.length === 0) return "";
  return `
    <section class="lg-surface section-card" id="broker-tiers-section">
      <h3 class="section-title">${Icons.coins} ${esc(shortName)}客户类型与费率（共 ${tiers.length} 类）</h3>
      <p style="margin:-4px 0 12px;font-size:12px;color:var(--text-secondary);line-height:1.5;">
        同一家券商对不同客户类型 / 账户方案收费不同，请对号入座：
      </p>
      <div style="display:flex;flex-direction:column;gap:14px;">
        ${tiers
          .map(
            (t) => `
          <article class="tier-card">
            <div class="tier-head">
              <strong>${esc(t.name)}</strong>
              <span class="tag-badge badge-indigo">${esc(t.badge)}</span>
            </div>
            <p class="tier-who">👤 ${esc(t.who)}</p>

            <div class="tier-fee-grid">
              <div class="tier-fee-box">
                <div class="tier-fee-title">🇭🇰 港股</div>
                <div><span>佣金</span><strong>${esc(t.hk.commission)}</strong></div>
                <div><span>平台费</span><strong>${esc(t.hk.platform)}</strong></div>
                <div><span>其他</span><strong>${esc(t.hk.other)}</strong></div>
              </div>
              <div class="tier-fee-box">
                <div class="tier-fee-title">🇺🇸 美股</div>
                <div><span>佣金</span><strong>${esc(t.us.commission)}</strong></div>
                <div><span>平台费</span><strong>${esc(t.us.platform)}</strong></div>
                <div><span>其他</span><strong>${esc(t.us.other)}</strong></div>
              </div>
            </div>

            <div class="collapsible-wrap">
              <button
                type="button"
                class="collapsible-toggle-btn"
                data-toggle-collapse="1"
                data-label-open="展开详细规费、特点与优缺点 ⌄"
                data-label-close="收起方案详情 ⌃"
              >
                展开详细规费、特点与优缺点 ⌄
              </button>
              <div class="collapsible-body">
                <div class="spec-table">${renderRows(t.extras)}</div>
                <div class="pros-cons-grid" style="margin-top:10px;">
                  <div class="pros-box"><strong>✅ 优点</strong>
                    <ul style="margin:0;padding-left:15px;">${(t.pros || []).map((x) => `<li style="margin-bottom:4px;">${esc(x)}</li>`).join("")}</ul>
                  </div>
                  <div class="cons-box"><strong>⚠️ 缺点</strong>
                    <ul style="margin:0;padding-left:15px;">${(t.cons || []).map((x) => `<li style="margin-bottom:4px;">${esc(x)}</li>`).join("")}</ul>
                  </div>
                </div>
              </div>
            </div>
            ${t.tip ? `<div class="tier-tip">💡 ${esc(t.tip)}</div>` : ""}
          </article>`
          )
          .join("")}
      </div>
    </section>`;
}
