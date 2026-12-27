import type { HexKey } from "./HexKey";

export type StartScoutingIntent = {
  readonly type: "start_scouting";
  readonly unit: HexKey;
  readonly at: HexKey;
};
