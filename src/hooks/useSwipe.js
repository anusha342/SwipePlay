import { useRef } from "react";

export function useSwipe(onSwipeLeft, onSwipeRight) {
  const startX = useRef(null);

  const onTouchStart = (e) => { startX.current = e.touches[0].clientX; };
  const onMouseDown  = (e) => { startX.current = e.clientX; };

  const handleEnd = (endX) => {
    if (startX.current === null) return;
    const diff = startX.current - endX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? onSwipeLeft() : onSwipeRight();
    }
    startX.current = null;
  };

  const onTouchEnd  = (e) => handleEnd(e.changedTouches[0].clientX);
  const onMouseUp   = (e) => handleEnd(e.clientX);

  return { onTouchStart, onTouchEnd, onMouseDown, onMouseUp };
}