import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { SHOWN_IN_ENTRIES } from "./SHOWN_IN_ENTRIES";
import type { ShownInEntries } from "./ShownInEntries";

const MOST_LINES = 2;

function linesIn(list: HTMLElement): number {
  const tops = [...list.children].map((entry) => entry.getBoundingClientRect().top);
  return new Set(tops.map((top) => Math.round(top))).size;
}

function showMostThatFits(list: HTMLElement): ShownInEntries {
  for (const shown of SHOWN_IN_ENTRIES) {
    list.setAttribute("data-shown", shown);
    if (linesIn(list) <= MOST_LINES) {
      return shown;
    }
  }
  return "icon";
}

type MeasuredEntries = {
  readonly listRef: RefObject<HTMLUListElement | null>;
  readonly shown: ShownInEntries;
};

export function useShownInEntries(texts: string): MeasuredEntries {
  const listRef = useRef<HTMLUListElement>(null);
  const [shown, setShown] = useState<ShownInEntries>("everything");
  useLayoutEffect(() => {
    const list = listRef.current;
    const room = list?.parentElement ?? null;
    if (list === null || room === null) {
      return undefined;
    }
    function update(): void {
      if (list !== null) {
        setShown(showMostThatFits(list));
      }
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(room);
    document.fonts.addEventListener("loadingdone", update);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", update);
    };
  }, [texts]);
  return { listRef, shown };
}
