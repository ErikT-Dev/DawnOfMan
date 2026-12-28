import type { Page } from "@playwright/test";
import * as v from "valibot";
import type { GameIntent } from "../src/shared/GameIntent";
import { ROOM_CONNECTION } from "./ROOM_CONNECTION";

const INTENT_SCHEMA = v.looseObject({ type: v.string() });

type SentIntent = v.InferOutput<typeof INTENT_SCHEMA>;

export function sentIntents(page: Page, type: GameIntent["type"]): () => ReadonlyArray<SentIntent> {
  const sent: SentIntent[] = [];
  page.on("websocket", (socket) => {
    if (!ROOM_CONNECTION.test(new URL(socket.url()).pathname)) {
      return;
    }
    socket.on("framesent", ({ payload }) => {
      const intent = v.safeParse(INTENT_SCHEMA, JSON.parse(payload.toString()));
      if (intent.success && intent.output.type === type) {
        sent.push(intent.output);
      }
    });
  });
  return () => [...sent];
}
