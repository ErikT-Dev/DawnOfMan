import type { Tech } from "./Tech.ts";

export type DiscoveryCard = {
  readonly card: number;
  readonly age: number;
  readonly techs: ReadonlyArray<Tech>;
  readonly related: ReadonlyArray<string>;
  readonly unlocks: ReadonlyArray<string>;
};
