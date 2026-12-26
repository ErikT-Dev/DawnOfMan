import type { HexKey } from "./HexKey";

export type FinishScoutingIntent = {
  readonly type: "finish_scouting";
  readonly moveTo?: HexKey;
};
