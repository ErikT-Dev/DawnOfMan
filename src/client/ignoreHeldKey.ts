import type { KeyboardEvent } from "react";

const PRESSING_KEYS: ReadonlyArray<string> = ["Enter", " "];

export function ignoreHeldKey(event: KeyboardEvent): void {
  if (event.repeat && PRESSING_KEYS.includes(event.key)) {
    event.preventDefault();
  }
}
