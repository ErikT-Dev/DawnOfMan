import type { ButtonHTMLAttributes, KeyboardEvent } from "react";
import type { EntryReordering } from "./EntryReordering";

type ReorderingHandlers = Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onPointerDown" | "onKeyDown" | "onKeyUp"
>;

function stepOf(event: KeyboardEvent): -1 | 1 | null {
  if (!event.shiftKey) {
    return null;
  }
  switch (event.key) {
    case "ArrowLeft":
      return -1;
    case "ArrowRight":
      return 1;
    default:
      return null;
  }
}

export function reorderingHandlersOf(
  id: number,
  { press, step, finish }: EntryReordering,
  onStep: () => void,
): ReorderingHandlers {
  return {
    onPointerDown: (event) => {
      press(id, event);
    },
    onKeyDown: (event) => {
      const by = stepOf(event);
      if (by !== null) {
        event.preventDefault();
        onStep();
        step(id, by);
      }
    },
    onKeyUp: ({ key }) => {
      if (key === "Shift") {
        finish();
      }
    },
  };
}
