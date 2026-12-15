import type { Resource } from "./Resource";

export type StealCardIntent = {
  readonly type: "steal_card";
  readonly card: number;
  readonly makeRoom?: Resource;
};
