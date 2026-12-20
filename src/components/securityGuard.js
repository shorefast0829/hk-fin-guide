/**
 * shorefast 全站前端纵深安全防护模块 (v8.0)
 * 1. 严格 HTML 转义 (escapeHtml) —— 彻底阻断存储型 / 反射型 XSS 脚本注入
 * 2. 安全 URL 协议白名单 (sanitizeSafeUrl) —— 封杀 javascript: / data: 伪协议钓鱼与执行
 * 3. 防点击劫持 (enforceAntiFraming) —— 防止第三方恶意网站用 iframe 嵌套劫持本站流量
 * 4. 核心资产防篡改完整性校验 (verifyCorePromoIntegrity) —— 守护站长微信、闲鱼号与 5 大邀请码/链接不被偷梁换柱
 */

const HTML_ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "`": "&#96;"
};

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"'`]/g, (ch) => HTML_ESCAPE_MAP[ch] || ch);
}

export function sanitizeSafeUrl(rawUrl) {
  const s = String(rawUrl || "").trim();
  if (!s) return "";
  if ((s.startsWith("./public/pdfs/") || s.startsWith("./public/videos/")) && !s.includes("..")) return s;
  try {
    const u = new URL(s);
    if (u.protocol === "https:" || u.protocol === "http:") {
      return u.href;
    }
  } catch {}
  return "";
}

export function enforceAntiFraming() {
  try {
    if (window.top && window.top !== window.self) {
      window.top.location = window.self.location.href;
    }
  } catch {
    // 若被跨域钓鱼页面强行嵌入 iframe，直接遮蔽内容防止点击劫持
    document.documentElement.innerHTML =
      "<div style='padding:40px;font-family:sans-serif;text-align:center;'><h2>⚠️ 安全拦截</h2><p>本站禁止被第三方网页嵌套，请直接访问官方地址。</p></div>";
  }
}

/**
 * 同步轻量指纹（兼容 file:// 离线版、局域网与 HTTPS 公网），用于核心返利资产防篡改自检
 */
function fnv1aHex(str) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

// 锁定核心返利与联系方式的预期指纹（修改 promos.config.js 后由站长同步更新）
const EXPECTED_CORE_SIG = "d3aa97d7";

export function computePromoCoreSignature(owner, promoList) {
  const canonical = [
    owner?.wechatId || "",
    owner?.xianyuId || "",
    ...(promoList || []).map((p) => `${p.targetId}|${p.inviteCode || ""}|${p.inviteLink || ""}`)
  ].join("::");
  return fnv1aHex(canonical);
}

export function verifyCorePromoIntegrity(owner, promoList) {
  const actual = computePromoCoreSignature(owner, promoList);
  // 若与预期指纹不符，返回告警状态（注：若站长后续在代码里更新了自己的新邀请码，可同步更新 EXPECTED_CORE_SIG）
  return {
    ok: actual === EXPECTED_CORE_SIG,
    actual,
    expected: EXPECTED_CORE_SIG
  };
}
