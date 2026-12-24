import type { SiteIntent } from "../shared/SiteIntent";
import { ROOM_INTENT_TYPES } from "./ROOM_INTENT_TYPES";
import type { RoomIntent } from "./RoomIntent";

export function isRoomIntent(intent: SiteIntent): intent is RoomIntent {
  return ROOM_INTENT_TYPES.some((type) => type === intent.type);
}
