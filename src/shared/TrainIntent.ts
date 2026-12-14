import type { HexKey } from "./HexKey";

export type TrainIntent = {
  readonly type: "train";
  readonly at: HexKey;
};
