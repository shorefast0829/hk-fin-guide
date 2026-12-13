import { Icons } from "../components/icons.js";
import { BROKERS_DATA } from "../data/brokers.data.js";
import { getPromoByTarget } from "../data/promos.config.js";

export const CHECKLIST_ITEMS = [
  {
    id: "chk-idcard",
    title: "有效期内的中国内地二代身份证",
    desc: "剩余有效期需大于 6 个月，线下网点及 App 拍照均须原件"
  },
  {
    id: "chk-permit",
    title: "港澳通行证 + 有效旅游签注",
    desc: "确保通行证与签注在有效期内（部分传统银行要求证件有效期 ≥3~6 个月）"
  },
  {
    id: "chk-slip",
    title: "香港海关「入境小白条」妥善保存",
    desc: "过香港人工/自助闸机打印的那张机打小纸条千万别扔！汇丰、中银、永隆等柜台必查"
  },
  {
    id: "chk-pdf",
    title: "移民局 12367 小程序「出入境记录 PDF」",
    desc: "过关到香港后，打开微信搜“移民局12367”下载带红章的最新出入境记录 PDF（众安、大象、蚂蚁、信银线上开户必传）"
  },
  {
    id: "chk-address",
    title: "近 3 个月纸质住址证明（带姓名与住址）",
    desc: "推荐打一张带家庭住址的信用卡纸质账单，或水电燃气缴费单（汇丰/渣打/花旗/平安开户必备）"
  },
  {
    id: "chk-roaming",
    title: "内地实名手机号已开通「国际漫游」",
    desc: "用于在香港现场接收银行与券商验证码短信（支付宝/运营商App提前花1分钟免费开通漫游功能）"
  },
  {
    id: "chk-cash",
    title: "准备 HK$1,000 ~ HK$10,000 港币现钞",
    desc: "汇丰、中银、招商永隆等线下分行下户当场要求在 ATM 存入 1,000~10,000 港币激活账户"
  },
  {
    id: "chk-proof",
    title: "投资证明 / 存量证明截图备份",
    desc: "手机存好 A 股/基金持仓截图（供银行柜台核实理财用途）及既有境外券商结单（供线上秒开新券商）"
  }
];

function computeBrokerFee(br, market, hkAmount, usShares) {
  const m = br.calcModel;
  if (market === "hk") {
    const comm = m.hkCommRate > 0 ? Math.max(hkAmount * m.hkCommRate, m.hkCommMin) : 0;
    const plat = m.hkPlatformFixed;
    return {
      comm,
      plat,
      total: comm + plat,
      currency: "HK$"
    };
  } else {
    const comm = m.usCommPerShare > 0 ? Math.max(usShares * m.usCommPerShare, m.usCommMin) : 0;
    const plat = m.usPlatformPerShare > 0 ? Math.max(usShares * m.usPlatformPerShare, m.usPlatformMin) : 0;
    return {
      comm,
      plat,
      total: comm + plat,
      currency: "US$"
    };
  }
}

export function renderToolsView(state) {
  const {
    calcMarket = "hk",
    calcHkAmount = 30000,
    calcUsShares = 100,
    checkedIds = []
  } = state;

  const ranked = BROKERS_DATA.map((br) => {
    const fee = computeBrokerFee(br, calcMarket, Number(calcHkAmount) || 0, Number(calcUsShares) || 0);
    return { br, fee };
  }).sort((a, b) => a.fee.total - b.fee.total);

  const doneCount = checkedIds.length;
  const pct = Math.round((doneCount / CHECKLIST_ITEMS.length) * 100);

  return `
    <main class="page-container">
      <!-- 顶部工具箱介绍 -->
      <section class="lg-surface hero-banner">
        <div class="hero-eyebrow">${Icons.tools} 跨境理财实用利器</div>
        <h2>券商费率秒算器 & 赴港资料清单</h2>
        <p>实时测算 12 家香港券商买卖一笔港股/美股到底收多少「佣金 + 平台费」，并在出发去香港办卡前逐项勾选必备资料，绝不白跑一趟。</p>
      </section>

      <!-- 工具一：12大券商单笔佣金+平台费实时PK计算器 -->
      <section class="lg-surface section-card">
        <h3 class="section-title">${Icons.coins} 12 家券商单笔「佣金 + 平台费」PK 计算器</h3>
        <div class="calc-controls">
          <div class="calc-row">
            <button
              class="lg-btn ${calcMarket === "hk" ? "lg-btn-primary" : ""}"
              style="flex:1;"
              data-calc-market="hk"
            >
              🇭🇰 测算买港股
            </button>
            <button
              class="lg-btn ${calcMarket === "us" ? "lg-btn-primary" : ""}"
              style="flex:1;"
              data-calc-market="us"
            >
              🇺🇸 测算买美股
            </button>
          </div>

          ${
            calcMarket === "hk"
              ? `
            <div class="calc-input-group">
              <label for="calc-hk-input">单笔港股交易金额（港元 HK$）</label>
              <input
                type="number"
                id="calc-hk-input"
                min="1000"
                step="5000"
                value="${calcHkAmount}"
              />
            </div>
          `
              : `
            <div class="calc-input-group">
              <label for="calc-us-input">单笔美股买卖股数（股，如 100 股特斯拉/苹果）</label>
              <input
                type="number"
                id="calc-us-input"
                min="1"
                step="10"
                value="${calcUsShares}"
              />
            </div>
          `
          }
        </div>

        <p style="margin:10px 0;font-size:11px;color:var(--text-muted);">
          * 按总券商收费（佣金 + 平台费，不含交易所印花税规费）由低到高自动排序，点击任意券商可直达详情与返利码：
        </p>

        <div style="display:flex;flex-direction:column;gap:8px;">
          ${ranked
            .map(({ br, fee }, idx) => {
              const promo = getPromoByTarget("broker", br.id);
              return `
              <div
                class="advantage-item lg-interactive"
                style="align-items:center;justify-content:space-between;"
                data-nav="#/broker/${br.id}"
              >
                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                  <div
                    class="entity-logo"
                    style="width:36px;height:36px;border-radius:11px;font-size:12px;background:${br.logoGradient};"
                  >
                    ${br.logoText}
                  </div>
                  <div style="min-width:0;">
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                      <strong style="font-size:13px;">${idx + 1}. ${br.shortName}</strong>
                      ${promo ? `<span class="tag-badge badge-amber" style="font-size:9.5px;padding:1px 6px;">有返利</span>` : ""}
                    </div>
                    <span style="font-size:11px;color:var(--text-muted);display:block;">
                      佣金 ${fee.currency}${fee.comm.toFixed(2)} + 平台费 ${fee.currency}${fee.plat.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div style="text-align:right;flex-shrink:0;">
                  <strong style="font-size:14.5px;color:${idx < 3 ? "var(--accent-emerald)" : "var(--text-primary)"};">
                    ${fee.currency}${fee.total.toFixed(2)}
                  </strong>
                  <span style="display:block;font-size:10px;color:var(--text-muted);">/ 每笔</span>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      </section>

      <!-- 工具二：赴港开港卡行前资料自查 Checklist -->
      <section class="lg-surface section-card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <h3 class="section-title" style="margin:0;">${Icons.shield} 赴港开户行前资料自查清单</h3>
          <span class="tag-badge ${doneCount === CHECKLIST_ITEMS.length ? "badge-emerald" : "badge-cyan"}">
            已备齐 ${doneCount}/${CHECKLIST_ITEMS.length} (${pct}%)
          </span>
        </div>

        <!-- 液态发光进度条 -->
        <div style="height:7px;border-radius:999px;background:var(--divider-color);overflow:hidden;margin-bottom:12px;">
          <div style="width:${pct}%;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--accent-cyan),var(--accent-emerald));transition:width 0.3s ease;"></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:9px;">
          ${CHECKLIST_ITEMS.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return `
              <div class="checklist-item ${isChecked ? "checked" : ""}" data-toggle-check="${item.id}">
                <div class="check-circle">${Icons.check}</div>
                <div class="adv-text">
                  <strong style="${isChecked ? "text-decoration:line-through;opacity:0.78;" : ""}">${item.title}</strong>
                  <p>${item.desc}</p>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    </main>
  `;
}
