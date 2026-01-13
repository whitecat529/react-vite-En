import { useRef } from "react";

export default function useSwipe({
  onTap,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  threshold = 30,     //需要滑多少像素才算滑动
  tapThreshold = 10   //小于 10px 的移动算点击
}) {

  const startX = useRef(0);
  const startY = useRef(0);

  const onTouchStart = (e) => {
    const touch = e.touches[0];
    startX.current = touch.clientX;
    startY.current = touch.clientY;
  };

  const onTouchEnd = (e) => {
    const touch = e.changedTouches[0];
    const dx = touch.clientX - startX.current;
    const dy = touch.clientY - startY.current;

    // 点击
    if (Math.abs(dx) < tapThreshold && Math.abs(dy) < tapThreshold) {
      onTap && onTap();
      return;
    }

    // 水平滑动
    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx > threshold) onSwipeRight && onSwipeRight();
      else if (dx < -threshold) onSwipeLeft && onSwipeLeft();
    }
    // 垂直滑动
    else {
      if (dy > threshold) {
        onSwipeDown && onSwipeDown();
      }
      else if (dy < -threshold) {
        onSwipeUp && onSwipeUp();
      }
    }
  };

  return {
    onTouchStart,
    onTouchEnd
  };
}
