import { Icons } from "../components/icons.js";
import { getBrokerById } from "../data/brokers.data.js";
import { getBankById } from "../data/banks.data.js";
import { getPromoByTarget } from "../data/promos.config.js";
import { renderDetailPromoBanner } from "../components/ui.js";

export function renderBrokerDetailView(brokerId) {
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
  const linkedBanks = (br.eddaBanks || []).map((bid) => getBankById(bid)).filter(Boolean);

  return `
    <main class="page-container">
      <!-- 顶部返回与单页分享栏 -->
      <div class="detail-nav-bar">
        <button class="lg-btn" data-nav="#/brokers">
          ${Icons.arrowLeft} 香港券商列表
        </button>
        <button class="lg-btn" data-share-title="${br.name}佣金平台费评测与专属返利邀请码">
          ${Icons.share} 分享单页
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
              <p class="entity-subtitle">综合评测得分：${br.recommendScore} · 激活门槛：${br.minDepositShort}</p>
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
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <h3 class="section-title" style="margin:0;">${Icons.coins} 佣金、平台费与收费明细</h3>
          <button class="tag-badge badge-cyan" style="cursor:pointer;" data-nav="#/tools">
            去算单笔成本 ${Icons.chevronRight}
          </button>
        </div>
        <div class="spec-table">
          ${br.feeDetails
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

      <!-- 开户条件与合规资料要求 -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.shield} 开户条件与身份资料要求</h3>
        <div class="spec-table">
          ${br.openConditions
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

      <!-- 支持 eDDA 5分钟免费秒入金的香港银行（点击直跳对应港卡攻略） -->
      ${
        linkedBanks.length > 0
          ? `
        <section class="lg-surface section-card">
          <h3 class="section-title">${Icons.bank} 支持 eDDA 免费秒入金的配套港卡</h3>
          <p style="margin:0 0 10px;font-size:12px;color:var(--text-muted);">
            持有以下任意香港银行账户，均可在 ${br.shortName} App 内直接发起 eDDA 授权，5 分钟免费极速入金（点击查看各港卡开户攻略）：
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

      <!-- 底部专属邀请码与站长返利转化卡片 -->
      ${renderDetailPromoBanner(promo)}
    </main>
  `;
}
