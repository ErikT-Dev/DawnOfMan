import type { HexKey } from "./HexKey";
import type { Resource } from "./Resource";

export type UseAbilityIntent = {
  readonly type: "use_ability";
  readonly tech: string;
  readonly unit?: HexKey;
  readonly at?: HexKey;
  readonly choice?: string;
  readonly makeRoom?: Resource;
};
