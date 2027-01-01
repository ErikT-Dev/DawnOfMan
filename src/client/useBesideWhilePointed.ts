import { useEffect, useRef, useState, type RefObject } from "react";
import type { BesideBox } from "./BesideBox";

type BesideWhilePointed = {
  readonly button: RefObject<HTMLButtonElement | null>;
  readonly beside: BesideBox | null;
  readonly show: () => void;
  readonly hide: () => void;
};

export function useBesideWhilePointed(): BesideWhilePointed {
  const button = useRef<HTMLButtonElement>(null);
  const [beside, setBeside] = useState<BesideBox | null>(null);
  const isShown = beside !== null;
  function show(): void {
    setBeside(button.current?.getBoundingClientRect() ?? null);
  }
  useEffect(() => {
    if (!isShown) {
      return undefined;
    }
    function follow(): void {
      setBeside((current) =>
        current === null ? null : (button.current?.getBoundingClientRect() ?? null),
      );
    }
    window.addEventListener("scroll", follow, true);
    window.addEventListener("resize", follow);
    return () => {
      window.removeEventListener("scroll", follow, true);
      window.removeEventListener("resize", follow);
    };
  }, [isShown]);
  return {
    button,
    beside,
    show,
    hide: () => {
      setBeside(null);
    },
  };
}
