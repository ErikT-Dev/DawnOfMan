import type { EntryBox } from "./EntryBox";
import type { ListPoint } from "./ListPoint";

const SAME_LINE_WITHIN = 1;

export function placeUnderPointer(
  boxes: ReadonlyArray<EntryBox>,
  movedId: number,
  pointer: ListPoint,
): number {
  const middles = boxes.map(({ id, left, right, top, bottom }) => ({
    id,
    x: (left + right) / 2,
    y: (top + bottom) / 2,
  }));
  const lines = middles.map(({ y }) => y);
  const nearest = Math.min(...lines.map((line) => Math.abs(line - pointer.y)));
  const pointedLine = lines.find((line) => Math.abs(line - pointer.y) === nearest) ?? pointer.y;
  return middles.filter(({ id, x, y }) => {
    const isOnPointedLine = Math.abs(y - pointedLine) <= SAME_LINE_WITHIN;
    return id !== movedId && (isOnPointedLine ? x < pointer.x : y < pointedLine);
  }).length;
}
