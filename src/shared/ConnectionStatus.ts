import type { RoomLoss } from "./RoomLoss";

export type ConnectionStatus =
  "connecting" | "connected" | "reconnecting" | "outdated" | "logged_out" | "closed" | RoomLoss;
