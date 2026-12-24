import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { PublicRoomsMessage } from "../shared/PublicRoomsMessage";
import { findPublicRooms } from "./findPublicRooms";

export async function publicRoomsMessage(db: D1Database): Promise<PublicRoomsMessage> {
  return {
    type: "public_rooms",
    protocolVersion: PROTOCOL_VERSION,
    rooms: await findPublicRooms(db),
  };
}
