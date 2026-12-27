import { useEffect, useRef, type RefObject } from "react";

export function useIsKeyboardInUse(): RefObject<boolean> {
  const isKeyboardInUse = useRef(false);
  useEffect(() => {
    function noteKey(): void {
      isKeyboardInUse.current = true;
    }
    function notePointer(): void {
      isKeyboardInUse.current = false;
    }
    window.addEventListener("keydown", noteKey, true);
    window.addEventListener("pointerdown", notePointer, true);
    return () => {
      window.removeEventListener("keydown", noteKey, true);
      window.removeEventListener("pointerdown", notePointer, true);
    };
  }, []);
  return isKeyboardInUse;
}
