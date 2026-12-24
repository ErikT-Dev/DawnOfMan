import { useLayoutEffect, useRef, useState, type RefObject } from "react";

const CLOSE_TO_THE_END_PX = 24;

type NewestInView = {
  readonly listRef: RefObject<HTMLElement | null>;
  readonly isAtNewest: boolean;
  readonly noteScroll: () => void;
  readonly showNewest: () => void;
};

function isScrolledToEnd({ scrollHeight, scrollTop, clientHeight }: HTMLElement): boolean {
  return scrollHeight - scrollTop - clientHeight <= CLOSE_TO_THE_END_PX;
}

function scrollToEnd(list: HTMLElement | null): void {
  if (list !== null) {
    list.scrollTo(0, list.scrollHeight);
  }
}

export function useNewestInView(latestOwnMessage: number): NewestInView {
  const listRef = useRef<HTMLElement>(null);
  const [isAtNewest, setIsAtNewest] = useState(true);
  useLayoutEffect(() => {
    scrollToEnd(listRef.current);
  }, [latestOwnMessage]);
  useLayoutEffect(() => {
    if (isAtNewest) {
      scrollToEnd(listRef.current);
    }
  });
  return {
    listRef,
    isAtNewest,
    noteScroll: () => {
      if (listRef.current !== null) {
        setIsAtNewest(isScrolledToEnd(listRef.current));
      }
    },
    showNewest: () => {
      scrollToEnd(listRef.current);
      listRef.current?.focus();
    },
  };
}
