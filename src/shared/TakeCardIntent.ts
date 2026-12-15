import type { Resource } from "./Resource";

export type TakeCardIntent = {
  readonly type: "take_card";
  readonly card: number;
  readonly makeRoom?: Resource;
};
