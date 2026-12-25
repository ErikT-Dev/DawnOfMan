import type { Page } from "@playwright/test";
import { PROTOCOL_VERSION } from "../src/shared/PROTOCOL_VERSION";
import type { PublicRoomView } from "../src/shared/PublicRoomView";
import { ROOM_SIZES } from "../src/shared/ROOM_SIZES";
import { accountIdFor } from "../src/shared/testing/accountIdFor";

const ICONS = [
  { picture: "owl", color: "#ffffff", background: "#7a2f1d" },
  { picture: "bison", color: "#f0dcb0", background: "#2b5d8c" },
  { picture: "wolf-head", color: "#1c1712", background: "#8fbf5a" },
] as const;

export async function showPublicRooms(page: Page, count: number): Promise<void> {
  const rooms: ReadonlyArray<PublicRoomView> = Array.from({ length: count }, (unused, index) => {
    const size = ROOM_SIZES[index % ROOM_SIZES.length] ?? 2;
    const players = ICONS.slice(0, 1 + (index % (size - 1))).map((icon, place) => ({
      account: accountIdFor(`${String(index)}-${String(place)}`),
      username: `Swift River Hunter${String.fromCharCode(97 + place)}${String(index + 1)}`,
      icon,
    }));
    return { code: `ROOM${String(index + 10)}`, size, players };
  });
  await page.routeWebSocket(/players-online/u, (socket) => {
    socket.send(
      JSON.stringify({ type: "players_online", protocolVersion: PROTOCOL_VERSION, players: [] }),
    );
    socket.send(JSON.stringify({ type: "public_rooms", protocolVersion: PROTOCOL_VERSION, rooms }));
  });
}
