import type { Page } from "@playwright/test";
import * as v from "valibot";
import type { PlayerView } from "../src/shared/PlayerView";
import { changeRoomMessages } from "./changeRoomMessages";

const VIEW_MESSAGE_SCHEMA = v.looseObject({
  type: v.literal("view"),
  view: v.looseObject({ stateVersion: v.number() }),
});

function withMadeUpView(message: unknown, madeUp: PlayerView): unknown {
  const parsed = v.safeParse(VIEW_MESSAGE_SCHEMA, message);
  if (!parsed.success) {
    return message;
  }
  const { stateVersion } = parsed.output.view;
  return { ...parsed.output, view: { ...madeUp, stateVersion } };
}

export async function showMadeUpView(page: Page, madeUp: PlayerView): Promise<void> {
  await changeRoomMessages(page, (message) => withMadeUpView(message, madeUp));
}
