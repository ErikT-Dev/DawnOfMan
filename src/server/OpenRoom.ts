import type { RoomState } from "../shared/RoomState";
import type { StoredRoom } from "./StoredRoom";

export type OpenRoom = StoredRoom & { readonly state: RoomState };
