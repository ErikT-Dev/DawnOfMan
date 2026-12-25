import { useEffect, useEffectEvent, type RefObject } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function focusablesIn(dialog: HTMLElement): ReadonlyArray<HTMLElement> {
  return [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)];
}

function wrapFocus(dialog: HTMLElement, event: KeyboardEvent): void {
  const focusables = focusablesIn(dialog);
  const first = focusables[0];
  const last = focusables.at(-1);
  if (first === undefined || last === undefined) {
    return;
  }
  const active = document.activeElement;
  const isInside = active !== null && dialog.contains(active);
  if (!isInside || (!event.shiftKey && active === last)) {
    event.preventDefault();
    first.focus();
  } else if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  }
}

export function useDialogFocus(dialog: RefObject<HTMLElement | null>, onClose: () => void): void {
  const close = useEffectEvent(onClose);
  useEffect(() => {
    const opener = document.activeElement;
    const element = dialog.current;
    if (element !== null) {
      focusablesIn(element)[0]?.focus();
    }
    function keepFocusInside(event: KeyboardEvent): void {
      if (element === null || element.closest("[inert]") !== null) {
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "Tab") {
        wrapFocus(element, event);
      }
    }
    document.addEventListener("keydown", keepFocusInside);
    return () => {
      document.removeEventListener("keydown", keepFocusInside);
      if (opener instanceof HTMLElement) {
        opener.focus();
      }
    };
  }, [dialog]);
}
