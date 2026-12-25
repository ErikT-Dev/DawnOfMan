import type { Page } from "@playwright/test";
import type { RoomView } from "../src/shared/RoomView";
import type { Seat } from "../src/shared/Seat";
import { changeMatchOn, type ShowRoom } from "./changeMatchOn";

export async function endMatchOn(
  page: Page,
  winners: ReadonlyArray<Seat>,
  ended: Partial<RoomView> = {},
): Promise<ShowRoom> {
  return changeMatchOn(page, (view) => ({ ...view, winners, clock: null }), {
    ...ended,
    state: "ended",
  });
}
