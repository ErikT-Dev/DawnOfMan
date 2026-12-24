import type { RoomMatch } from "../src/server/RoomMatch";
import type { RoomPlayer } from "../src/server/RoomPlayer";
import type { GameIntent } from "../src/shared/GameIntent";

export type BotStep = {
  readonly before: RoomMatch;
  readonly player: RoomPlayer;
  readonly intent: GameIntent;
  readonly room: RoomMatch;
};
