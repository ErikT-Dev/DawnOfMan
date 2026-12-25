import type { ConnectionStatus } from "../shared/ConnectionStatus";

export function connectionNoticeText(connection: ConnectionStatus): string | null {
  switch (connection) {
    case "connecting":
      return "Connecting to the match.";
    case "reconnecting":
      return "The connection was lost. Reconnecting.";
    case "closed":
      return "The connection to the match is closed.";
    case "connected":
    case "outdated":
    case "logged_out":
    case "left_room":
    case "start_not_accepted":
    case "daily_limit_reached":
    case "match_start_limit":
    case "match_closed":
    case "opened_elsewhere":
    case "too_many_rejections":
      return null;
    default: {
      const unhandled: never = connection;
      throw new Error(`Unhandled connection status ${JSON.stringify(unhandled)}`);
    }
  }
}
