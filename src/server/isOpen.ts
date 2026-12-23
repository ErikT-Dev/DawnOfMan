const OPEN = 1;

export function isOpen(connection: WebSocket): boolean {
  return connection.readyState === OPEN;
}
