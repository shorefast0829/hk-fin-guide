/**
 * 真·物理像素级滑动控制器 (True Pixel-Measured Sliding Glider Engine)
 * 驱动：
 * 1. 横向滚动分类栏 (.filter-pills -> .filter-liquid-indicator)
 * 2. 分段切换胶囊 (.lg-segmented -> .lg-seg-glider)
 * 3. 底部悬浮导航栏 (.lg-dock -> .dock-liquid-glider)
 * 4. 列表与主页面左右方向感知滑屏过渡 (applyDirectionalSlide)
 */

function driveGliderToTarget(glider, targetBtn, animate = true) {
  if (!glider || !targetBtn) return;
  const x = targetBtn.offsetLeft;
  const w = targetBtn.offsetWidth;

  if (!animate) {
    glider.style.transition = "none";
  } else {
    glider.style.transition = "";
  }

  glider.style.width = `${w}px`;
  glider.style.transform = `translate3d(${x}px, 0, 0)`;
  glider.style.opacity = "1";

  if (!animate) {
    void glider.offsetWidth;
    glider.style.transition = "";
  }
}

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
    return;
  }

  driveGliderToTarget(indicator, activeChip, animate);

  const scrollTarget = activeChip.offsetLeft - container.clientWidth / 2 + activeChip.offsetWidth / 2;
  container.scrollTo({
    left: Math.max(0, scrollTarget),
    behavior: animate ? "smooth" : "instant"
  });
}

export function syncSegmentedGlider(segContainer, animate = true) {
  if (!segContainer) return;
  const glider = segContainer.querySelector(".lg-seg-glider");
  const activeBtn = segContainer.querySelector(".lg-seg-btn.active");
  if (!glider || !activeBtn) return;
  driveGliderToTarget(glider, activeBtn, animate);
}

export function syncDockGlider(animate = true) {
  const dock = document.querySelector("#persistent-dock .lg-dock");
  if (!dock) return;
  const glider = dock.querySelector(".dock-liquid-glider");
  const activeBtn = dock.querySelector(".dock-tab.active");
  if (!glider || !activeBtn) return;
  driveGliderToTarget(glider, activeBtn, animate);
}

/**
 * 为内容容器施加左右方向感知的平滑滑入动效 (direction >= 0 从右向左滑入，direction < 0 从左向右滑入)
 */
export function applyDirectionalSlide(el, direction = 1) {
  if (!el) return;
  el.classList.remove("slide-in-from-right", "slide-in-from-left");
  void el.offsetWidth;
  el.classList.add(direction >= 0 ? "slide-in-from-right" : "slide-in-from-left");
}
