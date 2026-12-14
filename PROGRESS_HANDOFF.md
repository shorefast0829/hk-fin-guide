# 港卡 & 港美券商移动端平台 — 全量进度与无缝接力档案 (`PROGRESS_HANDOFF.md`)

最后更新时间：2026-12-14
项目根目录：`D:\手机端`
线上公网网址：https://shorefast0829.github.io/hk-fin-guide/
GitHub 仓库：https://github.com/shorefast0829/hk-fin-guide （分支：`main`，最新提交版本：`v4.0`）
本地预览地址：http://localhost:8799 （启动脚本：`D:\手机端\start_preview.bat`）

---

## 一、 当前已完成里程碑总览（v1.0 → v4.0）

1. **视觉与交互底座（v3.0 ~ v4.0）**：
   - 完整落地众安银行（ZA Bank）iOS 26 **云白薄荷液态玻璃默认主题**（`#F4F5F7` 底色 + `#FFFFFF` 纯白圆润卡片 + `#00C47D` 薄荷翡翠绿 + 底部悬浮白玉液态玻璃胶囊导航栏），支持一键切换暗夜薄荷主题。
   - 接入用户定制的**双主题 SF 品牌标志**（白色主题用黑标 `public/logo-for-light.png`，黑色主题用白标 `public/logo-for-dark.png`）及 **`Hi, shorefast` 流线型逐字母描边启动动画**（含网站首屏 & Antigravity 桌面启动器 `D:\手机端\antigravity-launcher\` + `D:\gemini\.gemini\config\hooks.json`）。
   - 全站 15 家香港银行 + 12 家香港券商 + 内地六大行 + Wise 共 **34 个真实官方高清品牌 Logo** 已全部下载并接入 `D:\手机端\public\logos\`。
   - 全站按钮与双栏面板已升级为**像素级真·物理横向平推滑动**（`src/components/liquidMorph.js`）。
2. **存储与独立运行**：
   - 100% 落盘于 `D:\手机端`（缓存统一锁定 `D:\手机端\.cache\`，零占 C 盘）。
   - 单文件零依赖离线直开版 `D:\手机端\港卡港美股_独立离线运行版.html`（由 `build_standalone.py` 自动内联全部 CSS/JS 与 34 个真实 Logo Base64 打包生成）。
3. **四大核心业务板块现状**：
   - **板块 1：香港银行（15 家，`#/banks` & `#/bank/:id`）**：全部统一为「优缺点 → 线上/线下滑动申请（数字行仅线上） → 必备材料 → PDF实拍入口 → 分步操作 → 内嵌资费计算器」。
   - **板块 2：香港券商（12 家，`#/brokers` & `#/broker/:id`）**：内置每家专属开户材料自查与港美股单笔全包费率试算器（含港股/美股横向滑动切换）。
   - **板块 3：优惠（3 家精选，`#/promos`）**：柔和彩色渐变海报大卡，严格仅开通 **众安银行（仅邀请码）**、**盈立证券（必须走专属邀请链接）**、**平安数字银行（仅邀请码）**。
   - **板块 4：出入金（针对内地居民，`#/remit`）**：左轨「出金（跨境支付通 + 中/招/工/农/建/交六大行实时参考汇率、要求、限额、港卡编号避坑）」↔ 右轨「入金 / 双向主力通道（中银快汇、建银亚洲、工银速汇、Wise、SWIFT、大象30港币直汇微信/支付宝）」。

---

## 二、 银行与券商攻略录入进度台账（方便后续逐家补充）

### 2.1 已完成「实拍 TXT + 逐屏 PDF」深度录入的 6 家香港银行 ✅
*(原始 TXT 已备份至 `D:\手机端\docs\source_guides\`，PDF 已部署至 `D:\手机端\public\pdfs\`)*

| 银行代号 (`id`) | 银行名称 | 类型 | 线上实拍 PDF 路径 | 核心实拍要点状态 |
| :--- | :--- | :--- | :--- | :--- |
| `bochk` | 中银香港 (BOCHK) | 传统行 (线上+线下) | `public/pdfs/bochk-flow.pdf` | ✅ 含线上29步、线下半点抢号、KYC四问、快汇0费、邮政挂号信问单号 |
| `zabank` | 众安银行 (ZA Bank) | 数字行 (仅线上) | `public/pdfs/zabank-flow.pdf` | ✅ 含17屏流程、必点“继续开户”开投资户、387编号、选卡面与回赠技巧 |
| `hangseng` | 恒生银行 (Hang Seng) | 传统行 (线上+线下) | `public/pdfs/hangseng-flow.pdf` | ✅ 含浅绿个人App 18步30秒批、优进理财0服务费、不支持ApplePay硬伤、EMS打码盯件 |
| `elebank` | 大象银行 (EleBank) | 数字行 (仅线上) | `public/pdfs/elebank-flow.pdf` | ✅ 含2026.10新增≥10万港币境外(非内地)资产硬门槛、395编号、30港币汇微信(首免)/支付宝 |
| `paobank` | 平安数字银行 (PAObank) | 数字行 (仅线上) | `public/pdfs/paobank-flow.pdf` | ✅ 含21步流程、存2万拿200+20%定存合计1500+礼、调20万日限额、无实体卡说明 |
| `sc` | 渣打香港 (SC) | 传统行 (线上预审+线下面签) | `public/pdfs/sc-flow.pdf` | ✅ 含18步仅预审须60天带1万港币赴港落地、内地50万“一地优先全球优先”减半 |

### 2.2 待用户后续补充实拍 TXT / PDF 的其余 9 家香港银行 ⏳
*(目前已具备完整基础优缺点与线上/线下材料步骤框架，后续用户给到 TXT/PDF 时直接在 `src/data/bank_guides.data.js` 对应 ID 补充 `pdfGuide` 与细化步骤即可)*
- 传统银行：`hsbc`（汇丰香港）、`citi`（花旗香港）、`ccba`（建行亚洲）、`icbca`（工银亚洲）、`cmbwl`（招商永隆）、`cncbi`（信银国际 inMotion）
- 数字银行：`mox`（Mox Bank）、`antbank`（蚂蚁银行香港）、`livi`（理慧银行）

### 2.3 香港券商板块 12 家台账（后续也可按需补充实拍 PDF 流程） ⏳
- 已收录：`usmart`（盈立证券 · 已开返利链接位）、`fosun`（复星国际证券）、`longbridge`（长桥证券）、`futu`（富途牛牛）、`tiger`（老虎证券）、`valuable`（华盛通）、`ibkr`（盈透证券）、`huatai`（涨乐全球通）、`elephantsec`（大象证券/光证）、`pingansec`（中国平安证券香港）、`victory`（胜利证券）、`hafoo`（哈富证券）。

---

## 三、 后续最常见的 3 类修改操作速查（给未来对话的精确地图）

1. **修改/正式填入你的邀请码、邀请链接、返利金额与微信号**：
   - 直接编辑：`D:\手机端\src\data\promos.config.js`（修改 `SITE_OWNER.wechatId` 及 `PROMO_LIST` 中众安 `inviteCode`、盈立 `inviteLink`、平安 `inviteCode` 和三家的 `ownerRebate`）。
2. **新增某家银行的实拍攻略 TXT + PDF**：
   - 将新 PDF 复制为 `D:\手机端\public\pdfs\<bankId>-flow.pdf`；
   - 在 `D:\手机端\src\data\bank_guides.data.js` 对应 `<bankId>` 的 `onlineApply` 中添加 `pdfGuide: { title, url, desc }` 并更新 `pros`、`cons`、`materials`、`steps`；
   - 在 `D:\手机端\src\views\BanksView.js` 的 `PDF_READY_BANKS` 集合中加入该 `<bankId>`。
3. **每次修改后的标准三步发布流程**：
   - ① 更新 `index.html` 与 `src/**/*.js` 的 `?v=4.x` 防缓存版本号；
   - ② 运行 `python D:\手机端\build_standalone.py` 更新离线直开版 HTML；
   - ③ `git add . ; git commit -m "..." ; git push origin main`（或双击 `D:\手机端\publish_update.bat`）同步到 `https://shorefast0829.github.io/hk-fin-guide/`。
