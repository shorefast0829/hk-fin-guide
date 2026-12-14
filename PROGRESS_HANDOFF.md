# 港澳银行 & 港美券商移动端平台 — 全量进度与无缝接力档案 (`PROGRESS_HANDOFF.md`)

最后更新时间：2026-12-14
项目根目录：`D:\手机端`
线上公网网址：https://shorefast0829.github.io/hk-fin-guide/
GitHub 仓库：https://github.com/shorefast0829/hk-fin-guide （分支：`main`，最新提交版本：`v5.0`）
本地预览地址：http://localhost:8799 （启动脚本：`D:\手机端\start_preview.bat`）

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
3. **四大核心业务板块现状（v5.0 最新结构）**：
   - **板块 1：港澳银行（17 家，`#/banks` & `#/bank/:id`）**：
     - 全站名称已由“香港银行”统一升级为 **“港澳银行”**，顶部分类筛选栏严格精简为 **`全部银行 (17)`**、**`实体银行 (9)`**、**`数字银行 (8)`**。
     - 显式区分每家银行的开户与激活模式标签：
       - **线上 / 线下双独立路径 (`dual`)**：`hsbc`（含在港19步直开 / 内地先交90天赴港App免网点激活 / 铜锣湾等自助机当场出卡 + 卓越理财Premier 50万窗口期升级）、`bochk`、`hangseng`、`ccba`（含线上27屏e账户 + 线下3步当天下户与10万定存锁信用卡）。
       - **① 线上申请预审 + ② 线下网点激活 (`online_to_offline`)**：`icbca`（工银亚洲 15屏预审+分行激活/VTM，一般综合账户0管理费，内地工行ATM取现免费，e账通两地免汇费）、`cmbwl`（招商永隆 13步全新客户网点开户+90天内分行激活，提款卡App直设密码免密码函）、`sc`（渣打 18步预审+60天内带1万港币分行面签）。
       - **线上已关 / 纯线下预约 (`offline_now` / `offline_only`)**：`cncbi`（信银国际 2025.8后线上已关，现行官网预约赴港面谈20分钟，附31屏历史线上PDF备查 + GBA信用卡10%回赠）、`citi`（花旗香港纯线下国际个人银行中心预约，Citigold 150万门槛，国际客未达标HK$500/月）。
       - **数字银行纯线上直开 (`pure_online`)**：`zabank`、`welab`（新增汇立银行 25屏PDF，免通行证验证，20%消费回赠）、`paobank`、`airstar`（新增天星银行独立词条 17屏PDF，富途5分钟免费银证直连）、`elebank`、`mox`、`livi`。
       - **数字银行纯线上填表 + 90天内赴港境内激活 (`online_hk_activate`)**：`antbank`（蚂蚁银行香港 20屏PDF，无线下网点，线上交表后90天内赴港转发/上传出入境证明激活）。
   - **板块 2：香港券商（12 家，`#/brokers` & `#/broker/:id`）**：内置每家专属开户材料自查与港美股单笔全包费率试算器。
   - **板块 3：优惠（3 家精选，`#/promos`）**：严格仅开通 **众安银行（仅邀请码）**、**盈立证券（必须走专属邀请链接）**、**平安数字银行（仅邀请码）**。
   - **板块 4：出入金（针对内地居民，`#/remit`）**：左轨「出金（跨境支付通 + 六大行实时汇率/要求/限额）」↔ 右轨「入金 / 双向主力通道」。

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
