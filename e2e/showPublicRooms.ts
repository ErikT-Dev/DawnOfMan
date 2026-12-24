import type { Page } from "@playwright/test";
import { PROTOCOL_VERSION } from "../src/shared/PROTOCOL_VERSION";

const ICONS = [
  { picture: "owl", color: "#ffffff", background: "#7a2f1d" },
  { picture: "bison", color: "#f0dcb0", background: "#2b5d8c" },
  { picture: "wolf-head", color: "#1c1712", background: "#8fbf5a" },
];

export async function showPublicRooms(page: Page, count: number): Promise<void> {
  const rooms = Array.from({ length: count }, (unused, index) => {
    const size = 2 + (index % 3);
    const players = ICONS.slice(0, 1 + (index % (size - 1))).map((icon, place) => ({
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
