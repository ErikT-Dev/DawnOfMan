import type { ConquestChoice } from "./ConquestChoice";
import type { HexKey } from "./HexKey";
import type { Resource } from "./Resource";

export type AttackIntent = {
  readonly type: "attack";
  readonly from: HexKey;
  readonly to: HexKey;
  readonly makeRoom?: Resource;
  readonly settlement?: ConquestChoice;
  readonly choice?: string;
};
