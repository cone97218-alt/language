import { getHostDocument, getHostWindow } from './host.js';

/**
 * 精准手势防误触守卫（适配移动端触摸容差）
 * 过滤掉：上下滚动阅读、左右滑动翻页（Swipe）、双指缩放、长按选词
 * 仅放行干净利落的轻点（Tap）
 */
const MAX_TAP_DISTANCE = 18; // px：兼容手机手指按压时的自然微移（约 8~10dp）
const MAX_TAP_DURATION = 600; // ms：超过判定为长按
const SCROLL_COOLDOWN = 120; // ms：滚动结束后的短暂防误触期

let startX = 0;
let startY = 0;
let startTime = 0;
let isPointerDown = false;
let movedTooMuch = false;
let multiTouch = false;
let lastScrollTime = 0;
let initialized = false;

let onPointerDown = null;
let onPointerMove = null;
let onPointerUp = null;
let onTouchStart = null;
let onScroll = null;

export function initGestureGuard() {
  if (initialized) return;
  const doc = getHostDocument();
  const win = getHostWindow();

  onPointerDown = (e) => {
    if (e.button && e.button !== 0) return;
    isPointerDown = true;
    startX = e.clientX;
    startY = e.clientY;
    startTime = Date.now();
    movedTooMuch = false;
    multiTouch = false;
  };

  onPointerMove = (e) => {
    if (!isPointerDown || movedTooMuch) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > MAX_TAP_DISTANCE) {
      movedTooMuch = true;
    }
  };

  onPointerUp = () => {
    isPointerDown = false;
  };

  onTouchStart = (e) => {
    if (e.touches && e.touches.length > 1) {
      multiTouch = true;
    }
  };

  onScroll = () => {
    lastScrollTime = Date.now();
    // 仅在手指按住拖动引发滚动时才标记为滑动，避免惯性滚动或弹窗微调滚动误杀后续轻点
    if (isPointerDown) {
      movedTooMuch = true;
    }
  };

  doc.addEventListener('pointerdown', onPointerDown, { passive: true, capture: true });
  doc.addEventListener('pointermove', onPointerMove, { passive: true, capture: true });
  doc.addEventListener('pointerup', onPointerUp, { passive: true, capture: true });
  doc.addEventListener('pointercancel', onPointerUp, { passive: true, capture: true });
  doc.addEventListener('touchstart', onTouchStart, { passive: true, capture: true });
  win.addEventListener('scroll', onScroll, { passive: true, capture: true });
  doc.addEventListener('scroll', onScroll, { passive: true, capture: true });
  initialized = true;
}

export function destroyGestureGuard() {
  if (!initialized) return;
  const doc = getHostDocument();
  const win = getHostWindow();
  if (onPointerDown) doc.removeEventListener('pointerdown', onPointerDown, true);
  if (onPointerMove) doc.removeEventListener('pointermove', onPointerMove, true);
  if (onPointerUp) {
    doc.removeEventListener('pointerup', onPointerUp, true);
    doc.removeEventListener('pointercancel', onPointerUp, true);
  }
  if (onTouchStart) doc.removeEventListener('touchstart', onTouchStart, true);
  if (onScroll) {
    win.removeEventListener('scroll', onScroll, true);
    doc.removeEventListener('scroll', onScroll, true);
  }
  isPointerDown = false;
  initialized = false;
}

export function isCleanTap(clickEvent) {
  const now = Date.now();
  if (multiTouch || movedTooMuch) return false;
  if (now - lastScrollTime < SCROLL_COOLDOWN) return false;
  if (startTime > 0 && now - startTime > MAX_TAP_DURATION) return false;

  if (clickEvent && typeof clickEvent.clientX === 'number' && startTime > 0) {
    const dx = clickEvent.clientX - startX;
    const dy = clickEvent.clientY - startY;
    if (Math.hypot(dx, dy) > MAX_TAP_DISTANCE) return false;
  }

  const sel = getHostWindow().getSelection();
  if (sel && sel.toString().trim().length > 0) return false;

  return true;
}
