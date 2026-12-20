import { Icons } from "../components/icons.js?v=9.0";
import { escapeHtml } from "../components/securityGuard.js?v=9.0";

export const FAQ_CATEGORIES = [
  { id: "all", label: "全部" },
  { id: "bank", label: "银行开户" },
  { id: "broker", label: "券商交易" },
  { id: "remit", label: "出入金" },
  { id: "promo", label: "开户福利" }
];

export const DEFAULT_FAQ_ITEMS = [
  {
    id: "faq-seed-1",
    category: "promo",
    author: "新手访客",
    question: "众安银行个人返利的三个任务（188 / 333 / 555）可以同时拿吗？邀请码在哪里领？",
    createdAt: "2026-12-20",
    answers: [
      {
        id: "ans-seed-1",
        author: "站长 shorefast",
        text: "三个任务只能选一个参与！众安邀请码需要加站长微信（Lzl17285712750）获取，添加时请务必备注【众安任务几】。个人返利全程在闲鱼（shorefast）担保结算。",
        createdAt: "2026-12-20"
      }
    ]
  },
  {
    id: "faq-seed-2",
    category: "promo",
    author: "小陈",
    question: "盈立证券有两个地方能填邀请码，怎么避免填错导致丢返利？",
    createdAt: "2026-12-20",
    answers: [
      {
        id: "ans-seed-2",
        author: "站长 shorefast",
        text: "必须先点专属邀请链接注册！第 1 个页面（注册输入手机号弹窗“使用邀请码”）一定要填 vfize；第 2 个页面（开户第 4 步账户选择页）千万不能填任何邀请码，否则会算到内部经理名下。",
        createdAt: "2026-12-20"
      }
    ]
  },
  {
    id: "faq-seed-3",
    category: "bank",
    author: "港卡入门",
    question: "12367 出入境记录可以用微信截图吗？还是必须上传 PDF？",
    createdAt: "2026-12-20",
    answers: [
      {
        id: "ans-seed-3",
        author: "实测经验",
        text: "汇丰、众安、平安等几乎所有银行都明确要求【当天在移民局 12367 小程序下载的原始 PDF 文件】，严禁使用截图，否则会被直接退回。",
        createdAt: "2026-12-20"
      }
    ]
  },
  {
    id: "faq-seed-4",
    category: "remit",
    author: "阿凯",
    question: "跨境支付通汇 1 万港币和工行 App 实际扣款差多少？",
    createdAt: "2026-12-20",
    answers: [
      {
        id: "ans-seed-4",
        author: "站长 shorefast",
        text: "本站已直连中/招/农/建官网实时现汇卖出价并叠加盘中微调，试算结果与银行 App 实际扣款误差保持在 ¥3 RMB 以内；也可在输入框填入银行 App 的参考汇率实现 ¥0.00 零误差对表。",
        createdAt: "2026-12-20"
      }
    ]
  }
];

const FAQ_CAT_LABELS = {
  bank: "银行开户",
  broker: "券商交易",
  remit: "出入金",
  promo: "开户福利"
};

export function renderFaqItemsList(items, faqCategory = "all", faqSearch = "") {
  const kw = (faqSearch || "").trim().toLowerCase();
  const filtered = (items || []).filter((it) => {
    const matchCat = faqCategory === "all" || it.category === faqCategory;
    if (!matchCat) return false;
    if (!kw) return true;
    const ansText = (it.answers || []).map((a) => `${a.author} ${a.text}`).join(" ");
    return `${it.question} ${it.author} ${ansText}`.toLowerCase().includes(kw);
  });

  if (filtered.length === 0) {
    return `<div class="lg-surface section-card" style="text-align:center;color:var(--text-muted);font-size:12.5px;">
      暂无匹配的问题，欢迎在上方直接发布你的提问！
    </div>`;
  }

  return filtered
    .map((item) => {
      const ansList = item.answers || [];
      return `
        <article class="lg-surface section-card" style="padding:14px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
            <span class="tag-badge badge-emerald" style="font-size:10.5px;">${escapeHtml(FAQ_CAT_LABELS[item.category] || "问答")}</span>
            <span style="font-size:11px;color:var(--text-muted);">${escapeHtml(item.author || "匿名访客")} · ${escapeHtml(item.createdAt || "")}</span>
          </div>
          <h4 style="margin:0 0 8px;font-size:14.5px;line-height:1.45;color:var(--text-primary);">
            ❓ ${escapeHtml(item.question)}
          </h4>

          <div class="collapsible-wrap">
            <button
              type="button"
              class="collapsible-toggle-btn"
              data-toggle-collapse="1"
              data-label-open="查看回答（${ansList.length} 条）并参与回复 ⌄"
              data-label-close="收起回答与回复框 ⌃"
            >
              查看回答（${ansList.length} 条）并参与回复 ⌄
            </button>
            <div class="collapsible-body">
              <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px;">
                ${
                  ansList.length > 0
                    ? ansList
                        .map(
                          (ans) => `
                      <div style="padding:10px 11px;border-radius:12px;background:var(--bg-card-subtle);font-size:12.5px;line-height:1.52;">
                        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:3px;font-size:11px;color:var(--text-muted);">
                          <strong style="color:var(--za-green-dark);">${escapeHtml(ans.author || "热心网友")}</strong>
                          <span>${escapeHtml(ans.createdAt || "")}</span>
                        </div>
                        <div style="color:var(--text-primary);white-space:pre-wrap;">${escapeHtml(ans.text)}</div>
                      </div>
                    `
                        )
                        .join("")
                    : `<div style="font-size:12px;color:var(--text-muted);padding:4px 0;">还没有人回答，欢迎抢沙发！</div>`
                }
              </div>

              <form class="faq-answer-form" data-faq-id="${escapeHtml(item.id)}" style="display:flex;flex-direction:column;gap:7px;">
                <input
                  type="text"
                  name="author"
                  maxlength="20"
                  placeholder="你的昵称（选填，默认热心网友）"
                  style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid var(--card-border);background:var(--bg-card);color:var(--text-primary);font-size:12.5px;font-family:inherit;"
                />
                <textarea
                  name="text"
                  rows="2"
                  maxlength="500"
                  required
                  placeholder="输入你的回答或实操经验..."
                  style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid var(--card-border);background:var(--bg-card);color:var(--text-primary);font-size:12.5px;font-family:inherit;resize:vertical;"
                ></textarea>
                <button type="submit" class="lg-btn lg-btn-primary" style="justify-content:center;padding:8px 14px;font-size:12.5px;">
                  提交回答
                </button>
              </form>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

export function renderFaqView(state) {
  const { faqItems = DEFAULT_FAQ_ITEMS, faqCategory = "all", faqSearch = "", faqStorageMode = "local" } = state;

  return `
    <main class="page-container">
      <div class="detail-nav-bar">
        <button class="lg-btn" data-nav="#/banks">
          ${Icons.arrowLeft} 返回港澳银行
        </button>
        <span class="tag-badge badge-emerald">
          ${faqStorageMode === "server" ? "已连接共享问答库" : "访客本地 + 精选库"}
        </span>
      </div>

      <section class="lg-surface section-card">
        <h2 style="margin:0 0 6px;font-size:19px;">💬 常见问题 & 互动问答</h2>
        <p style="margin:0 0 12px;font-size:12.5px;color:var(--text-secondary);line-height:1.5;">
          遇到开户卡审、邀请码、出入金或银行卡问题？欢迎随时<strong>提问</strong>，也欢迎分享你的真实经验<strong>回答他人</strong>！
        </p>

        <div class="collapsible-wrap">
          <button
            type="button"
            class="collapsible-toggle-btn"
            data-toggle-collapse="1"
            data-label-open="➕ 我要提问（点击展开提问表单） ⌄"
            data-label-close="收起提问表单 ⌃"
            style="background:var(--za-green-soft);border-color:rgba(0,196,125,0.34);"
          >
            ➕ 我要提问（点击展开提问表单） ⌄
          </button>
          <div class="collapsible-body">
            <form id="faq-ask-form" style="display:flex;flex-direction:column;gap:8px;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <select
                  name="category"
                  style="width:100%;padding:9px 10px;border-radius:10px;border:1px solid var(--card-border);background:var(--bg-card);color:var(--text-primary);font-size:12.5px;font-family:inherit;"
                >
                  <option value="bank">银行开户</option>
                  <option value="broker">券商交易</option>
                  <option value="remit">出入金</option>
                  <option value="promo">开户福利</option>
                </select>
                <input
                  type="text"
                  name="author"
                  maxlength="20"
                  placeholder="昵称（选填）"
                  style="width:100%;box-sizing:border-box;padding:9px 10px;border-radius:10px;border:1px solid var(--card-border);background:var(--bg-card);color:var(--text-primary);font-size:12.5px;font-family:inherit;"
                />
              </div>
              <textarea
                name="question"
                rows="3"
                maxlength="300"
                required
                placeholder="请描述你的问题（例如：某某银行内地居民线下开户需要什么证明？）"
                style="width:100%;box-sizing:border-box;padding:9px 10px;border-radius:10px;border:1px solid var(--card-border);background:var(--bg-card);color:var(--text-primary);font-size:12.5px;font-family:inherit;resize:vertical;"
              ></textarea>
              <button type="submit" class="lg-btn lg-btn-primary" style="justify-content:center;padding:10px 14px;font-size:13.5px;">
                发布问题
              </button>
            </form>
          </div>
        </div>
      </section>

      <div class="search-glass">
        ${Icons.search}
        <input
          type="search"
          id="faq-search-input"
          placeholder="搜索常见问题关键字..."
          value="${escapeHtml(faqSearch)}"
        />
      </div>

      <div class="filter-pills" id="faq-filter-bar" role="tablist">
        ${FAQ_CATEGORIES.map(
          (cat) => `
          <button
            class="filter-chip ${faqCategory === cat.id ? "active" : ""}"
            data-faq-cat="${cat.id}"
          >
            ${escapeHtml(cat.label)}
          </button>
        `
        ).join("")}
      </div>

      <div class="cards-grid" id="faq-list-container">
        ${renderFaqItemsList(faqItems, faqCategory, faqSearch)}
      </div>
    </main>
  `;
}
