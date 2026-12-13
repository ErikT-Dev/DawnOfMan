import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { ActionMessageParts } from "./ActionMessageParts.ts";
import type { StepContext } from "./StepContext.ts";

export function heldViewOf(context: StepContext, parts: ActionMessageParts): PlayerView {
  const view = context.heldViews.get(parts.seat);
  if (view === undefined) {
    throw new Error(`seat ${String(parts.seat)} holds no view`);
  }
  return view;
}
