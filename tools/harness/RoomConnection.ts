import type { SiteSocket } from "./SiteSocket.ts";

export type RoomConnection = SiteSocket & { readonly code: string; readonly tab: number };
