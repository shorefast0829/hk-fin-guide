# 港卡 & 港美券商精选 · 液态玻璃移动端实操与返利平台 (v2.0)

## 1. 访问网址
- **手机/微信公网正式访问网址**：https://shorefast0829.github.io/hk-fin-guide/
  - 香港银行板块（内嵌各行专属材料+持卡费率计算）：`https://shorefast0829.github.io/hk-fin-guide/#/banks`
  - 香港券商板块（内嵌各券商专属材料+单笔港美股费率计算）：`https://shorefast0829.github.io/hk-fin-guide/#/brokers`
  - 优惠活动与返利中心（当前精选开通：众安银行、盈立证券、平安数字银行）：`https://shorefast0829.github.io/hk-fin-guide/#/promos`
  - 港币回国 & 跨境支付通实时汇率亏损计算：`https://shorefast0829.github.io/hk-fin-guide/#/remit`
- **GitHub 托管仓库**：https://github.com/shorefast0829/hk-fin-guide
- **电脑本地双击预览**：双击运行 `D:\手机端\start_preview.bat`

## 2. 如何修改邀请码、专属邀请链接与返利标准？
1. 打开 `D:\手机端\src\data\promos.config.js`
2. 当前已按要求精确配置：
   - **众安银行 (ZA Bank)**：`inviteMode: "code_only"`（仅展示邀请码一键复制，无外链按钮）
   - **盈立证券 (uSMART HK)**：`inviteMode: "link_only"`（必须走专属邀请链接注册）
   - **平安数字银行 (PAObank)**：`inviteMode: "code_only"`（邀请码开户高息迎新）
3. 后续确定返利标准后，直接修改各自的 `inviteCode`、`inviteLink`、`ownerRebate` 及顶部的 `wechatId` 并保存；
4. 双击运行 `D:\手机端\publish_update.bat`，约 30 秒即可自动同步至公网手机网址！
