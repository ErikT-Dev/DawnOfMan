import type { RoomNamespace } from "./RoomNamespace.ts";
import type { SiteDatabase } from "./SiteDatabase.ts";

export type SiteBindings = {
  readonly DB: SiteDatabase;
  readonly ROOMS: RoomNamespace;
};
