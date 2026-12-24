import { OPENED_ELSEWHERE_CODE } from "../shared/OPENED_ELSEWHERE_CODE";
import { isOpen } from "./isOpen";

export function closeOlderConnections(
  connections: ReadonlyArray<WebSocket>,
  newest: WebSocket,
): void {
  for (const connection of connections) {
    if (connection !== newest && isOpen(connection)) {
      connection.close(OPENED_ELSEWHERE_CODE, "opened_elsewhere");
    }
  }
}
