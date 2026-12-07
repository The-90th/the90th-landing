let activeAnimationFrame: number | null = null;
let cleanupInterruptListeners: (() => void) | null = null;

function cancelActiveScroll() {
  if (activeAnimationFrame !== null) {
    window.cancelAnimationFrame(activeAnimationFrame);
    activeAnimationFrame = null;
  }
  if (cleanupInterruptListeners) {
    cleanupInterruptListeners();
    cleanupInterruptListeners = null;
  }
}

/**
 * Smooth cubic-out / ease-in-out curve matching the site's Motion ease [0.22, 1, 0.36, 1]
 * feeling: responsive start, gentle deceleration into the exact target position.
 */
function easeOutQuint(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

export interface SmoothScrollOptions {
  /** Height (px) of a collapsing mobile menu inside the sticky header that will shift layout up. */
  collapseOffsetPx?: number;
}

/**
 * Smoothly scrolls to a section hash (e.g. "#about") or top ("#"), landing cleanly at the
 * exact start of the target section while accounting for sticky header auto-hide/show direction.
 */
export function scrollToSection(
  href: string,
  options: SmoothScrollOptions = {},
): boolean {
  if (typeof window === "undefined" || !href.startsWith("#")) {
    return false;
  }

  const { collapseOffsetPx = 0 } = options;
  const startY = window.scrollY;

  let targetY = 0;

  if (href !== "#") {
    const targetId = href.slice(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) {
      return false;
    }

    const rawTop = targetEl.getBoundingClientRect().top + startY - collapseOffsetPx;
    const isScrollingUp = rawTop < startY;

    if (isScrollingUp) {
      // Sticky navbar reappears when scrolling up — land cleanly right below its top bar.
      const headerBar = document.querySelector<HTMLElement>("[data-navbar-bar]");
      const barHeight = headerBar ? headerBar.getBoundingClientRect().height : 0;
      targetY = Math.max(0, Math.round(rawTop - barHeight));
    } else {
      // Sticky navbar auto-hides when scrolling down — land cleanly at the section's exact top.
      targetY = Math.max(0, Math.round(rawTop));
    }
  }

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  targetY = Math.min(targetY, maxScroll);

  cancelActiveScroll();

  if (href !== "#") {
    window.history.pushState(null, "", href);
  } else if (window.location.hash) {
    window.history.pushState(null, "", window.location.pathname + window.location.search);
  }

  const distance = targetY - startY;
  if (Math.abs(distance) < 2) {
    window.scrollTo({ top: targetY, behavior: "instant" });
    return true;
  }

  // Gentle duration scaled by scroll distance (550ms .. 950ms)
  const durationMs = Math.min(950, Math.max(550, Math.abs(distance) * 0.42));
  let startTime: number | null = null;

  const onUserInterrupt = () => {
    cancelActiveScroll();
  };

  window.addEventListener("wheel", onUserInterrupt, { passive: true, once: true });
  window.addEventListener("touchstart", onUserInterrupt, { passive: true, once: true });

  cleanupInterruptListeners = () => {
    window.removeEventListener("wheel", onUserInterrupt);
    window.removeEventListener("touchstart", onUserInterrupt);
  };

  const step = (timestamp: number) => {
    if (startTime === null) {
      startTime = timestamp;
    }

    const elapsed = timestamp - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    const eased = easeOutQuint(progress);
    const nextY = startY + distance * eased;

    window.scrollTo({ top: nextY, behavior: "instant" });

    if (progress < 1) {
      activeAnimationFrame = window.requestAnimationFrame(step);
    } else {
      window.scrollTo({ top: targetY, behavior: "instant" });
      cancelActiveScroll();
    }
  };

  activeAnimationFrame = window.requestAnimationFrame(step);
  return true;
}
