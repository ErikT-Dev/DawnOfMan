import { useLayoutEffect, useRef, type RefObject } from "react";

type EntryPlace = {
  readonly entry: HTMLElement;
  readonly left: number;
  readonly top: number;
};

const MOVE_ASIDE_MS = 140;
const NO_MOVEMENT_QUERY = "(prefers-reduced-motion: reduce)";

function placesIn(list: HTMLElement): ReadonlyArray<EntryPlace> {
  return [...list.children]
    .filter((entry) => entry instanceof HTMLElement)
    .map((entry) => ({ entry, left: entry.offsetLeft, top: entry.offsetTop }));
}

function slideFrom({ entry, left, top }: EntryPlace): void {
  const across = left - entry.offsetLeft;
  const down = top - entry.offsetTop;
  if (across === 0 && down === 0) {
    return;
  }
  for (const part of entry.children) {
    part.animate([{ translate: `${across}px ${down}px` }, { translate: "0 0" }], {
      duration: MOVE_ASIDE_MS,
      easing: "ease-out",
    });
  }
}

export function useMovedAside(
  listRef: RefObject<HTMLElement | null>,
  movedPlace: number,
): () => void {
  const placesBefore = useRef<ReadonlyArray<EntryPlace>>([]);
  useLayoutEffect(() => {
    const before = placesBefore.current;
    placesBefore.current = [];
    if (before.length === 0) {
      return;
    }
    listRef.current?.children[movedPlace]?.scrollIntoView({ block: "nearest" });
    if (!window.matchMedia(NO_MOVEMENT_QUERY).matches) {
      before.forEach(slideFrom);
    }
  });
  return () => {
    placesBefore.current = listRef.current === null ? [] : placesIn(listRef.current);
  };
}
