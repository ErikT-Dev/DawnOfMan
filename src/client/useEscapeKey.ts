import { useEffect, useEffectEvent } from "react";

export function useEscapeKey(onEscape: (() => void) | null): void {
  const escape = useEffectEvent((event: KeyboardEvent): void => {
    if (onEscape !== null && event.key === "Escape" && !event.defaultPrevented) {
      event.preventDefault();
      onEscape();
    }
  });
  useEffect(() => {
    function escapeOnKey(event: KeyboardEvent): void {
      escape(event);
    }
    window.addEventListener("keydown", escapeOnKey);
    return () => {
      window.removeEventListener("keydown", escapeOnKey);
    };
  }, []);
}
