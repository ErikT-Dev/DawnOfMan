import type { SiteIntent } from "../shared/SiteIntent";
import type { ROOM_INTENT_TYPES } from "./ROOM_INTENT_TYPES";

export type RoomIntent = Extract<SiteIntent, { readonly type: (typeof ROOM_INTENT_TYPES)[number] }>;
