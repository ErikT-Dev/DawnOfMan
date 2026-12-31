import type { EntryBox } from "./EntryBox";

export function entryBoxesIn(
  list: HTMLElement | null,
  order: ReadonlyArray<number>,
): ReadonlyArray<EntryBox> {
  return [...(list?.children ?? [])].flatMap((entry, index) => {
    const id = order[index];
    const { left, right, top, bottom } = entry.getBoundingClientRect();
    return id === undefined ? [] : [{ id, left, right, top, bottom }];
  });
}
