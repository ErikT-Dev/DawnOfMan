export function roomConnectionUrl(pageUrl: string, roomCode: string): string {
  const page = new URL(pageUrl);
  const scheme = page.protocol === "https:" ? "wss:" : "ws:";
  return `${scheme}//${page.host}/api/rooms/${encodeURIComponent(roomCode)}/connect`;
}
