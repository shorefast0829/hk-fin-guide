# 港澳银行 & 港美券商移动端平台 — 全量进度与无缝接力档案 (`PROGRESS_HANDOFF.md`)

最后更新时间：2026-12-15
项目根目录：`D:\手机端`
线上公网网址：https://shorefast0829.github.io/hk-fin-guide/
GitHub 仓库：https://github.com/shorefast0829/hk-fin-guide （分支：`main`，最新提交版本：`v8.0`）
本地智能服务地址：http://localhost:8799 （启动脚本：`D:\手机端\start_preview.bat` -> `python server.py 8799`）

---

## 一、 当前已完成里程碑总览（v1.0 → v5.0）

1. **视觉与交互底座（v3.0 ~ v5.0）**：
   - 完整落地众安银行（ZA Bank）iOS 26 **云白薄荷液态玻璃默认主题**（`#F4F5F7` 底色 + `#FFFFFF` 纯白圆润卡片 + `#00C47D` 薄荷翡翠绿 + 底部悬浮白玉液态玻璃胶囊导航栏），支持一键切换暗夜薄荷主题。
   - 接入用户定制的**双主题 SF 品牌标志**（白用黑 `public/logo-for-light.png`，黑用白 `public/logo-for-dark.png`）及 **`Hi, shorefast` 流线型逐字母描边启动动画**。
   - 全站 17 家港澳银行 + 12 家香港券商 + 内地六大行 + Wise 共 **36 个真实官方高清品牌 Logo** 已全部下载并接入 `D:\手机端\public\logos\`。
   - 全站按钮与双栏面板均采用**像素级真·物理横向平推滑动**（`src/components/liquidMorph.js`）。
2. **存储与独立运行**：
   - 100% 落盘于 `D:\手机端`（缓存统一锁定 `D:\手机端\.cache\`，零占 C 盘）。
   - 单文件零依赖离线直开版 `D:\手机端\港卡港美股_独立离线运行版.html`（由 `build_standalone.py` 自动内联全部 CSS/JS 与 36 个真实 Logo Base64 打包生成）。
3. **五大核心业务与工具现状（v6.0 最新结构）**：
   - **板块 1：港澳银行（17 家 100% 官网明确内地居民可开，`#/banks` & `#/bank/:id`）**：
     - 严格剔除了重复的 `天星银行`（合并至改名后的 `大象银行 EleBank`）及官网不支持内地普通居民直开的 `Mox Bank`、`livi bank`；新增 **蚂蚁银行(澳门) (`antbank_mo`)**、**大新银行 (`dahsing` · 附25页官方PDF)**、**星展银行香港 (`dbs` · 附官网8步PDF)**。
     - 排序前四位固定为 **`中银香港 → 汇丰香港 → 众安银行 → 平安数字银行`**，其余按内地居民办卡普遍度排序；分类仅分 `实体银行 (11)` 与 `数字银行 (6)`。
   - **板块 2：香港券商（11 家官网明确内地居民可开，`#/brokers` & `#/broker/:id`）**：
     - 已剔除暂停内地新客开户的 `哈富证券`；**老虎证券 (`tiger`)** 醒目标注 **「硬性规定：中国内地居民必须赴港线下办理开户」**。
   - **板块 3：优惠（5 家正式开通 + 闲鱼担保结算，`#/promos` -> `src/data/promos.config.js`）**：
     - 站长微信：`Lzl17285712750`（仅用来交流，不涉及金钱交易）；闲鱼用户名：`shorefast`（交易全程在闲鱼平台上进行）。
     - 全局及每张卡片醒目标注：**所有返利活动请先联系站长再进行操作**；**个人返利平台结算，不包含系统自动发放的奖励，详情请联系站长**。
     - 开通明细：① **众安银行**（码 `V8YS69`，个人返利 560 港币）；② **平安数字银行**（码 `P4RISR`，个人返利 277 港币）；③ **澳门蚂蚁银行**（码 `LP4EUJ6H`，个人返利 400 港币）；④ **盈立证券**（先走链接 `https://hk.usmarttrade.com/u/1-0200C0c12n` + 再填码 `vfize`，个人返利 350 港币）；⑤ **复星国际证券**（先走链接 `https://h5.fotechwealth.com/pages/login.html#/inviteActivityList` + 再填码 `QWGRDJ`，个人返利 350 港币）。
   - **板块 4：出入金（针对内地居民，`#/remit`）**：
     - **三级精准汇率引擎（v8.0）**：① 本地后端 `/api/live-fx` 实时直连中国银行、招商银行、农业银行、建设银行官方现汇卖出价（工行/交行按四大行官方均价锚定）；② GitHub Pages 公网版通过 `.github/workflows/update-fx.yml`（每 15 分钟自动更新 `public/live_fx.json`）+ 腾讯 1 秒级盘中 `HKDCNY` 动态微调；③ 内置「🎯 银行 App 参考汇率一键对表」输入框（支持 `1.16782` / `0.8563` / `85.63` 三种口径自动识别，实现 `¥0.00` 零误差）。
   - **模块 5：小红书 / 抖音链接智能识别 + 豆包 AI 联动（固定位于出入金最底部）**。
   - **模块 6：全栈安全防攻击与防篡改体系（v8.0）**：
     - `src/components/securityGuard.js`：前端 FNV-1a 完整性签名自检（锁定站长微信 `Lzl17285712750`、闲鱼 `shorefast` 与全部 5 家返利邀请码/链接，一旦遭篡改顶部弹出红色警报）、防点击劫持 `enforceAntiFraming()`、全量 `escapeHtml()` XSS 转义与 `sanitizeSafeUrl()` 协议白名单。
     - `index.html`：严格 `Content-Security-Policy`（CSP）与 `Referrer-Policy`。
     - `server.py`：POST 写接口严格限本机 `127.0.0.1` + 同源校验、`/api/parse-link` 域名白名单 + 内网 IP 阻断防 SSRF、64KB 体积上限、单 IP 90次/分防刷限流、全站安全响应头（`X-Frame-Options: DENY` / `nosniff`）。

---

## 二、 17 家港澳银行攻略与 14 份逐屏 PDF 全量录入台账 ✅
*(全部 16 份原始 TXT 已归档至 `D:\手机端\docs\source_guides\`，全部 14 份 PDF 已部署至 `D:\手机端\public\pdfs\`)*

| 银行代号 (`id`) | 银行名称 | 分类 | 开户与激活方式 | PDF 流程图路径 |
| :--- | :--- | :--- | :--- | :--- |
| `hsbc` | 汇丰香港 (HSBC) | 实体银行 | 在港直开 / 内地交90天App激活 / 自助机 | `public/pdfs/hsbc-flow.pdf` (官方26页V2) |
| `bochk` | 中银香港 (BOCHK) | 实体银行 | 线上直开 / 线下分行双通道 | `public/pdfs/bochk-flow.pdf` |
| `hangseng` | 恒生银行 (Hang Seng) | 实体银行 | 线上18步秒批 / 线下分行双通道 | `public/pdfs/hangseng-flow.pdf` |
| `icbca` | 工银亚洲 (ICBC Asia) | 实体银行 | **①线上15屏预审 → ②线下分行/VTM激活** | `public/pdfs/icbca-flow.pdf` |
| `ccba` | 建行亚洲 (CCB Asia) | 实体银行 | 线上27屏e账户 / 线下网点(推荐·附问卷) | `public/pdfs/ccba-flow.pdf` (28页含问卷) |
| `cmbwl` | 招商永隆 (CMB Wing Lung) | 实体银行 | **①线上13步申请 → ②90天内分行激活** | `public/pdfs/cmbwl-flow.pdf` |
| `sc` | 渣打香港 (SC) | 实体银行 | **①线上18步预审 → ②60天内分行激活** | `public/pdfs/sc-flow.pdf` |
| `cncbi` | 信银国际 (CNCBI) | 实体银行 | **2025.8线上已关 · 现行官网预约线下** | `public/pdfs/cncbi-flow.pdf` (31屏归档) |
| `citi` | 花旗香港 (Citibank HK) | 实体银行 | **纯线下国际个人银行预约 (150万)** | 纯线下无App开户截图 (文字全量录入) |
| `zabank` | 众安银行 (ZA Bank) | 数字银行 | 纯线上在港App直开 | `public/pdfs/zabank-flow.pdf` (17屏) |
| `welab` | 汇立银行 (WeLab Bank) | 数字银行 | 纯线上在港App直开 (免通行证验证) | `public/pdfs/welab-flow.pdf` (25屏) |
| `paobank` | 平安数字银行 (PAObank) | 数字银行 | 纯线上在港App直开 | `public/pdfs/paobank-flow.pdf` (21步) |
| `antbank` | 蚂蚁银行香港 (Ant Bank) | 数字银行 | **纯线上填表 + 90天内赴港境内激活** | `public/pdfs/antbank-flow.pdf` (20屏) |
| `airstar` | 天星银行 (Airstar Bank) | 数字银行 | 纯线上在港App直开 (PDF可7天补交) | `public/pdfs/airstar-flow.pdf` (17屏) |
| `elebank` | 大象银行 (EleBank) | 数字银行 | 纯线上在港App直开 (需10万境外资产) | `public/pdfs/elebank-flow.pdf` |
| `mox` | Mox Bank | 数字银行 | 纯线上App秒批 (仅限香港身份证) | — |
| `livi` | 理慧银行 (livi bank) | 数字银行 | 纯线上App开户 (港人/受邀码) | — |

---

## 三、 后续扩展与维护速查（例如新增澳门银行或券商 PDF）

1. **新增澳门银行（如澳门中银、蚂蚁银行澳门、工银澳门等）**：
   - 将官方 Logo 放入 `D:\手机端\public\logos\<id>.png`，PDF 放入 `D:\手机端\public\pdfs\<id>-flow.pdf`；
   - 在 `src/data/banks.data.js` 中按属性标为 `categories: ["physical"]` 或 `categories: ["digital"]`，并更新 `BANK_CATEGORIES` 计数；
   - 在 `src/data/bank_guides.data.js` 中补充优缺点、开户模式 (`openMode`) 与材料步骤，在 `BanksView.js` 的 `PDF_READY_BANKS` 登记。
2. **修改邀请码、邀请链接、返利标准与微信号**：
   - 编辑 `D:\手机端\src\data\promos.config.js`。
3. **标准三步发布流程**：
   - ① 递增 `index.html` 与 `src/**/*.js` 的 `?v=5.x` 版本号；
   - ② 运行 `python D:\手机端\build_standalone.py` 更新离线直开版 HTML；
   - ③ `git add . ; git commit -m "..." ; git push origin main` 同步到 `https://shorefast0829.github.io/hk-fin-guide/`。
