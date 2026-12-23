import { socketUrl } from "./socketUrl";

export function roomConnectionUrl(pageUrl: string, roomCode: string): string {
  return socketUrl(pageUrl, `/api/rooms/${encodeURIComponent(roomCode)}/connect`);
}
