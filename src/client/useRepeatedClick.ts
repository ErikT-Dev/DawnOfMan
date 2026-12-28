import { useEffect, useRef, type RefObject } from "react";

export function useRepeatedClick(): RefObject<boolean> {
  const isRepeatedClick = useRef(false);
  useEffect(() => {
    function noteClick(event: MouseEvent): void {
      isRepeatedClick.current = event.detail > 1;
    }
    window.addEventListener("click", noteClick, { capture: true });
    return () => {
      window.removeEventListener("click", noteClick, { capture: true });
    };
  }, []);
  return isRepeatedClick;
}
