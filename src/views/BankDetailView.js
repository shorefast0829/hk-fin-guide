import { Icons } from "../components/icons.js";
import { getBankById } from "../data/banks.data.js";
import { BROKERS_DATA } from "../data/brokers.data.js";
import { getPromoByTarget } from "../data/promos.config.js";
import { renderDetailPromoBanner } from "../components/ui.js";

export function renderBankDetailView(bankId) {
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
  // 反向检索支持该银行 eDDA 秒入金的持牌券商，实现站内双向引流
  const supportedBrokers = BROKERS_DATA.filter((br) => br.eddaBanks.includes(bank.id));

  return `
    <main class="page-container">
      <!-- 顶部返回与独立链接分享栏 -->
      <div class="detail-nav-bar">
        <button class="lg-btn" data-nav="#/banks">
          ${Icons.arrowLeft} 香港银行列表
        </button>
        <button class="lg-btn" data-share-title="${bank.name}最新开户条件与管理费攻略">
          ${Icons.share} 分享单页
        </button>
      </div>

      <!-- 银行英雄卡 -->
      <section class="lg-surface detail-hero">
        <div class="entity-card-top" style="margin-bottom:10px;">
          <div class="entity-identity">
            <div class="entity-logo" style="width:54px;height:54px;font-size:16px;background:${bank.logoGradient};">
              ${bank.logoText}
            </div>
            <div class="entity-title-box">
              <span class="tag-badge ${bank.badgeStyle}" style="margin-bottom:4px;">${bank.typeBadge}</span>
              <h2 style="margin:0;font-size:19px;">${bank.name}</h2>
              <p class="entity-subtitle">${bank.friendlyScore} · ${bank.accountTier}</p>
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

      <!-- 申请条件与必备材料清单 -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.fileText} 申请条件与开户必备资料</h3>
        <div class="spec-table">
          ${bank.applyConditions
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

      <!-- 开户方式与办理路径 -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.zap} 开户办理方式</h3>
        <div class="spec-table">
          ${bank.openMethods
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

      <!-- 银行卡申请条件、年费与管理费豁免明细 -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.card} 银行卡配置、管理费与转账资费</h3>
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
          <h3 class="section-title">${Icons.broker} 支持该卡 eDDA / 快捷入金的热门券商</h3>
          <p style="margin:0 0 10px;font-size:12px;color:var(--text-muted);">
            开好 ${bank.shortName} 后，可直接绑定以下持牌券商实现港币5分钟免费秒入金（点击可查看券商佣金与返利）：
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

      <!-- 底部专属邀请码与返利联动区 -->
      ${renderDetailPromoBanner(promo)}
    </main>
  `;
}
