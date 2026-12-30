import type { UpkeepPartName } from "./UpkeepPartName";

export type UpkeepPart = {
  readonly part: UpkeepPartName;
  readonly has: number;
  readonly adds: number;
};
