import { useCallback, useRef, type RefCallback } from "react";

type FocusWhenShown = {
  readonly focusRef: RefCallback<HTMLElement>;
  readonly expectFocus: () => void;
};

export function useFocusWhenShown(): FocusWhenShown {
  const isExpected = useRef(false);
  const focusRef = useCallback((element: HTMLElement | null) => {
    if (element !== null && isExpected.current) {
      isExpected.current = false;
      element.focus();
    }
  }, []);
  const expectFocus = useCallback(() => {
    isExpected.current = true;
  }, []);
  return { focusRef, expectFocus };
}
