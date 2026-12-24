import type { RoomLoss } from "./RoomLoss";
import type { RoomPause } from "./RoomPause";

export type ConnectionStatus =
  | "connecting"
  | "connected"
  | "reconnecting"
  | "outdated"
  | "logged_out"
  | "closed"
  | RoomLoss
  | RoomPause;
