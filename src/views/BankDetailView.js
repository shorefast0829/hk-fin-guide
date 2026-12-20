import { Icons } from "../components/icons.js?v=9.2";
import { getBankById } from "../data/banks.data.js?v=9.2";
import { BROKERS_DATA } from "../data/brokers.data.js?v=9.2";
import { getPromoByTarget } from "../data/promos.config.js?v=9.2";
import { BANK_GUIDES_MAP } from "../data/bank_guides.data.js?v=9.2";
import { calculateBankEmbeddedCost } from "../data/practical.extras.js?v=9.2";
import { renderDetailPromoBanner, renderRealLogo } from "../components/ui.js?v=9.2";
import { renderIngestedUpdatesSection } from "../components/smartIngest.js?v=9.2";
import { renderBankCardsSection } from "./CardsAndTiersView.js?v=9.2";

export function renderBankFeeResultBox(bankId, balanceHkd, spendHkd) {
  const res = calculateBankEmbeddedCost(bankId, balanceHkd, spendHkd);

  return `
    <div class="fx-result-board" id="bank-calc-result-box">
      <div class="fx-loss-grid">
        <div class="fx-stat-card">
          <span>预计月度账户管理费</span>
          <strong style="color:${res.isWaived ? "var(--za-green-dark)" : "var(--accent-rose)"};">
            ${res.isWaived ? "HK$0 (已豁免)" : `HK$${res.monthlyFee} / 月`}
          </strong>
        </div>
        <div class="fx-stat-card">
          <span>同名汇回内地手续费</span>
          <strong style="color:${res.wireFee === 0 ? "var(--za-green-dark)" : "var(--text-primary)"};">
            ${res.wireFee === 0 ? "HK$0 免汇费" : `约 HK$${res.wireFee} / 笔`}
          </strong>
        </div>
        ${
          res.depositAprEst > 0
            ? `
          <div class="fx-stat-card" style="grid-column:span 2;">
            <span>💰 存 HK$${Number(balanceHkd || 0).toLocaleString()} 预计年度存款收益（参考年化 ${(res.depositAprEst * 100).toFixed(1)}%）</span>
            <strong style="color:var(--accent-amber);">+ HK$${res.depositAnnualInterest.toFixed(0)} / 年</strong>
          </div>
        `
            : `
          <div class="fx-stat-card">
            <span>消费回赠估值</span>
            <strong style="color:var(--za-green-dark);">+ HK$${res.cashback.toFixed(1)}</strong>
          </div>
          <div class="fx-stat-card">
            <span>外币转换损耗(FTF)</span>
            <strong style="color:${res.ftfFee === 0 ? "var(--za-green-dark)" : "var(--accent-amber)"};">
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

/**
 * 渲染单侧开户申请面板（严格顺序：①必备材料勾选 → ②打开PDF图文入口 → ③分步操作流程）
 */
function renderApplyChannelPane(channelData, checkedIds, channelKey) {
  if (!channelData) return "";
  const mats = channelData.materials || [];
  const done = mats.filter((m) => checkedIds.includes(m.id)).length;
  const pct = mats.length > 0 ? Math.round((done / mats.length) * 100) : 0;
  const pdf = channelData.pdfGuide || null;
  const video = channelData.videoGuide || null;
  const steps = channelData.steps || [];

  return `
    <div class="apply-channel-pane" data-channel-pane="${channelKey}">
      <!-- 1. 必备材料清单（默认折叠，节省首屏空间） -->
      <div class="collapsible-wrap" style="margin-bottom:12px;">
        <button
          type="button"
          class="collapsible-toggle-btn"
          data-toggle-collapse="1"
          data-label-open="核对必备材料（共 ${mats.length} 项 · 已备齐 ${done}/${mats.length}） ⌄"
          data-label-close="收起必备材料清单 ⌃"
        >
          核对必备材料（共 ${mats.length} 项 · 已备齐 ${done}/${mats.length}） ⌄
        </button>
        <div class="collapsible-body">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <strong style="font-size:13.5px;display:flex;align-items:center;gap:6px;">
              <span style="color:var(--za-green);display:flex;">${Icons.shield}</span> 第一步：核对必备材料
            </strong>
            <span class="tag-badge ${done === mats.length ? "badge-emerald" : "badge-indigo"}" data-pane-badge="${channelKey}">
              已备齐 ${done}/${mats.length} (${pct}%)
            </span>
          </div>

          <div style="height:5px;border-radius:999px;background:var(--divider-color);overflow:hidden;margin-bottom:10px;">
            <div data-pane-bar="${channelKey}" style="width:${pct}%;height:100%;border-radius:999px;background:var(--za-green);transition:width 0.3s ease;"></div>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;" data-chk-total="${mats.length}" data-chk-pane="${channelKey}">
            ${mats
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

      <!-- 2. 视频教程或 PDF 逐屏实拍图文文件入口 -->
      ${
        video
          ? `
        <div class="pdf-entry-card" style="margin-bottom:12px;">
          <div style="display:flex;align-items:flex-start;gap:11px;margin-bottom:10px;">
            <div class="pdf-icon-badge">🎬</div>
            <div style="min-width:0;flex:1;">
              <span class="tag-badge badge-emerald" style="margin-bottom:4px;">🎬 实拍开户演示视频</span>
              <strong style="display:block;font-size:14px;line-height:1.35;">${video.title}</strong>
              <p style="margin:3px 0 0;font-size:11.5px;color:var(--text-secondary);line-height:1.45;">
                ${video.desc}
              </p>
            </div>
          </div>
          <video
            controls
            playsinline
            preload="metadata"
            style="width:100%;border-radius:14px;background:#000;max-height:460px;display:block;"
            src="${video.url}"
          ></video>
        </div>
      `
          : pdf
          ? `
        <div class="pdf-entry-card" style="margin-bottom:12px;">
          <div style="display:flex;align-items:flex-start;gap:11px;margin-bottom:10px;">
            <div class="pdf-icon-badge">${Icons.fileText}</div>
            <div style="min-width:0;flex:1;">
              <span class="tag-badge badge-emerald" style="margin-bottom:4px;">📄 官方/实拍逐屏图文 PDF</span>
              <strong style="display:block;font-size:14px;line-height:1.35;">${pdf.title}</strong>
              <p style="margin:3px 0 0;font-size:11.5px;color:var(--text-secondary);line-height:1.45;">
                ${pdf.desc}
              </p>
            </div>
          </div>
          <a
            class="lg-btn lg-btn-primary"
            style="width:100%;padding:11px 16px;font-size:13.5px;"
            href="${pdf.url}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${Icons.fileText} 打开 PDF 查看逐屏实拍流程图 ${Icons.externalLink}
          </a>
        </div>
      `
          : ""
      }

      <!-- 3. 再给详细操作步骤（默认折叠，一键展开不占屏） -->
      <div class="collapsible-wrap" style="margin-bottom:4px;">
        <button
          type="button"
          class="collapsible-toggle-btn"
          data-toggle-collapse="1"
          data-label-open="展开详细开户步骤（共 ${steps.length} 步） ⌄"
          data-label-close="收起详细开户步骤 ⌃"
        >
          展开详细开户步骤（共 ${steps.length} 步） ⌄
        </button>
        <div class="collapsible-body">
          <div class="step-timeline">
            ${steps
              .map(
                (st, idx) => `
              <div class="timeline-card">
                <div class="timeline-num">${idx + 1}</div>
                <div class="timeline-body">
                  <strong>${st.title}</strong>
                  <p>${st.detail}</p>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderModeNoticeBanner(guide) {
  if (!guide?.modeNotice) return "";
  const isTwoStage = guide.openMode === "online_to_offline" || guide.openMode === "online_hk_activate";
  const isClosed = guide.openMode === "offline_now" || guide.openMode === "offline_only";

  const borderCol = isClosed
    ? "rgba(244, 63, 94, 0.35)"
    : isTwoStage
    ? "rgba(245, 158, 11, 0.42)"
    : "rgba(0, 196, 125, 0.32)";
  const bgCol = isClosed
    ? "rgba(244, 63, 94, 0.08)"
    : isTwoStage
    ? "rgba(245, 158, 11, 0.10)"
    : "rgba(0, 196, 125, 0.08)";

  return `
    <div style="padding:11px 13px;border-radius:14px;border:1px solid ${borderCol};background:${bgCol};font-size:12px;line-height:1.55;color:var(--text-primary);margin-bottom:13px;">
      ${guide.modeNotice}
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
          <button class="lg-btn lg-btn-primary" data-nav="#/banks">返回港澳银行列表</button>
        </div>
      </main>
    `;
  }

  const guide = BANK_GUIDES_MAP[bank.id];
  const promo = getPromoByTarget("bank", bank.id);
  const supportedBrokers = BROKERS_DATA.filter((br) => br.eddaBanks.includes(bank.id));

  const isDigital = guide ? guide.isDigital : bank.categories.includes("digital");
  // 当前选中的申请通道：数字银行恒为 online；实体银行支持 online <-> offline 丝滑左右滑动
  const applyTab = isDigital ? "online" : state.bankApplyTab || guide?.defaultApplyTab || "online";
  const slideOffset = applyTab === "offline" ? "-50%" : "0%";

  const onlineTabText =
    guide?.onlineTabLabel || `📱 线上申请${guide?.onlineApply?.pdfGuide ? " (含实拍PDF)" : ""}`;
  const offlineTabText = guide?.offlineTabLabel || "🏦 线下网点申请";

  const digitalModeBadge =
    guide?.openMode === "online_hk_activate"
      ? `<span class="tag-badge badge-amber">线上填表 + 90天赴港激活 · 无线下网点</span>`
      : `<span class="tag-badge badge-emerald">纯线上数字银行 · 无线下网点</span>`;

  const balVal = state.bankCalcBalance ?? 10000;
  const spendVal = state.bankCalcSpend ?? 5000;
  const checkedIds = state.checkedIds || [];

  return `
    <main class="page-container">
      <!-- 顶部返回与分享栏 -->
      <div class="detail-nav-bar">
        <button class="lg-btn" data-nav="#/banks">
          ${Icons.arrowLeft} 港澳银行列表
        </button>
        <button class="lg-btn" data-share-title="${bank.name}开户攻略">
          ${Icons.share} 分享攻略
        </button>
      </div>

      <!-- 银行真实官方 Logo 头卡 -->
      <section class="lg-surface detail-hero">
        <div class="entity-card-top" style="margin-bottom:10px;">
          <div class="entity-identity">
            ${renderRealLogo(bank.id, bank.logoText, bank.logoGradient, 54)}
            <div class="entity-title-box">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <span class="tag-badge ${isDigital ? "badge-emerald" : "badge-indigo"}">${isDigital ? "数字银行" : "实体银行"}</span>
                <span class="tag-badge ${bank.badgeStyle}">${bank.typeBadge}</span>
                ${guide?.bankCode ? `<span class="tag-badge badge-indigo">编号 ${guide.bankCode}</span>` : ""}
              </div>
              <h2 style="margin:0;font-size:19px;">${bank.name}</h2>
              <p class="entity-subtitle">${bank.friendlyScore} · ${bank.accountTier}</p>
            </div>
          </div>
        </div>

        ${
          bank.openModeBadge
            ? `
          <div style="margin-bottom:8px;">
            <span class="tag-badge ${bank.openModeStyle || "badge-emerald"}" style="font-size:11.5px;padding:4px 10px;white-space:normal;max-width:100%;line-height:1.4;">
              ${bank.openModeBadge}
            </span>
          </div>
        `
            : ""
        }

        <p style="margin:0;font-size:12.5px;color:var(--text-secondary);line-height:1.58;">
          ${guide?.strategySummary || bank.summary}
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

      <!-- ====================================================================
           第一核心模块：先开门见山介绍【优点】与【缺点】
           ==================================================================== -->
      ${
        guide
          ? `
        <section class="lg-surface section-card">
          <h3 class="section-title" style="margin-bottom:6px;">${Icons.sparkles} 一、${bank.shortName}优点与缺点实测对比</h3>
          <div class="collapsible-wrap">
            <button
              type="button"
              class="collapsible-toggle-btn"
              data-toggle-collapse="1"
              data-label-open="展开优点（${guide.pros.length}项）与缺点避坑（${guide.cons.length}项） ⌄"
              data-label-close="收起优点与缺点 ⌃"
            >
              展开优点（${guide.pros.length}项）与缺点避坑（${guide.cons.length}项） ⌄
            </button>
            <div class="collapsible-body">
              <div style="display:flex;flex-direction:column;gap:10px;">
                <div class="pros-box" style="padding:13px 14px;">
                  <strong style="font-size:13.5px;margin-bottom:6px;">✅ 核心优点与独特优势</strong>
                  <ul style="margin:0;padding-left:17px;display:flex;flex-direction:column;gap:5px;font-size:12.5px;">
                    ${guide.pros.map((p) => `<li>${p}</li>`).join("")}
                  </ul>
                </div>
                <div class="cons-box" style="padding:13px 14px;">
                  <strong style="font-size:13.5px;margin-bottom:6px;">⚠️ 真实缺点与避坑硬伤</strong>
                  <ul style="margin:0;padding-left:17px;display:flex;flex-direction:column;gap:5px;font-size:12.5px;">
                    ${guide.cons.map((c) => `<li>${c}</li>`).join("")}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      `
          : ""
      }

      ${renderIngestedUpdatesSection("bank", bank.id)}

      <!-- ====================================================================
           第二核心模块：【开户申请】
           - 实体银行分线上/线下（明确区分“双独立路径” vs “①线上申请预审 + ②线下网点激活” vs “线上已关/纯线下”）
           - 数字银行仅线上（明确标注“纯线上在港直开” vs “线上填表 + 90天内赴港境内激活”）
           内部严格顺序：必备材料 → PDF图文入口 → 详细步骤
           ==================================================================== -->
      ${
        guide
          ? `
        <section class="lg-surface section-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <h3 class="section-title" style="margin:0;">${Icons.fileText} 二、开户申请与激活指南</h3>
            ${
              isDigital
                ? digitalModeBadge
                : `<span style="font-size:11px;color:var(--text-muted);">点击或滑动切换阶段/渠道</span>`
            }
          </div>

          ${renderModeNoticeBanner(guide)}

          ${
            isDigital
              ? renderApplyChannelPane(guide.onlineApply, checkedIds, "online")
              : `
            <!-- 实体银行：线上申请/预审 <-> 线下网点申请/激活 真·滑动分段开关 + 双轨横向滑动面板 -->
            <div class="lg-segmented" id="bank-apply-seg" style="margin-bottom:14px;">
              <div class="lg-seg-glider" id="bank-apply-glider"></div>
              <button
                class="lg-seg-btn ${applyTab === "online" ? "active" : ""}"
                data-bank-apply-tab="online"
              >
                ${onlineTabText}
              </button>
              <button
                class="lg-seg-btn ${applyTab === "offline" ? "active" : ""}"
                data-bank-apply-tab="offline"
              >
                ${offlineTabText}
              </button>
            </div>

            <div class="sliding-track-viewport">
              <div
                class="sliding-track-2col"
                id="bank-apply-track"
                style="transform:translate3d(${slideOffset}, 0, 0);"
              >
                <div class="sliding-col">
                  ${renderApplyChannelPane(guide.onlineApply, checkedIds, "online")}
                </div>
                <div class="sliding-col">
                  ${renderApplyChannelPane(guide.offlineApply, checkedIds, "offline")}
                </div>
              </div>
            </div>
          `
          }
        </section>
      `
          : ""
      }

      ${renderBankCardsSection(bank.id)}

      <!-- ====================================================================
           第三模块：本行内嵌持卡管理费 & 刷卡/跨境资费试算器
           ==================================================================== -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.coins} 三、${bank.shortName}持卡 & 资费标准试算</h3>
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

        <div class="spec-table" style="margin-top:12px;">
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

      <!-- 支持该港卡 eDDA 免费秒入金的香港券商 -->
      ${
        supportedBrokers.length > 0
          ? `
        <section class="lg-surface section-card">
          <h3 class="section-title">${Icons.broker} 支持该卡 eDDA 秒入金的热门券商</h3>
          <div class="linked-entities">
            ${supportedBrokers
              .map(
                (br) => `
              <button class="linked-pill" data-nav="#/broker/${br.id}">
                <img src="./public/logos/${br.id}.png" alt="${br.shortName}" style="width:18px;height:18px;border-radius:5px;object-fit:cover;" />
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

      <!-- 底部专属邀请码/链接联动区 -->
      ${renderDetailPromoBanner(promo)}
    </main>
  `;
}
