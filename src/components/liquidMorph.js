/**
 * 液态玻璃水滴滑块物理跟随控制器 (Liquid Glass Sliding Indicator Engine)
 * 为横向滚动胶囊组（Filter Pills）和分段切换开关（Segmented Control）提供水滴果冻滑动过渡
 */

export function syncFilterLiquidGlider(container, animate = true) {
  if (!container) return;
  let indicator = container.querySelector(".filter-liquid-indicator");
  if (!indicator) {
    indicator = document.createElement("div");
    indicator.className = "filter-liquid-indicator";
    container.prepend(indicator);
  }

  const activeChip = container.querySelector(".filter-chip.active");
  if (!activeChip) {
    indicator.style.opacity = "0";
    container.classList.remove("has-glider");
    return;
  }

  container.classList.add("has-glider");
  const x = activeChip.offsetLeft;
  const w = activeChip.offsetWidth;

  if (!animate) {
    indicator.style.transition = "none";
  } else {
    indicator.style.transition = "";
  }

  indicator.style.width = `${w}px`;
  indicator.style.transform = `translate3d(${x}px, 0, 0)`;
  indicator.style.opacity = "1";

  if (!animate) {
    // 强制读取布局后恢复过渡
    void indicator.offsetWidth;
    indicator.style.transition = "";
  }

  // 自动将选中的胶囊平滑滚动至可视区域中央
  const scrollTarget = x - container.clientWidth / 2 + w / 2;
  container.scrollTo({
    left: Math.max(0, scrollTarget),
    behavior: animate ? "smooth" : "instant"
  });
}

export function triggerGliderSquish(gliderEl) {
  if (!gliderEl) return;
  gliderEl.classList.remove("squishing");
  void gliderEl.offsetWidth;
  gliderEl.classList.add("squishing");
}
