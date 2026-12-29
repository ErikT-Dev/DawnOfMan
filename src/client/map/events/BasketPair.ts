import type { BasketFilling } from "./BasketFilling";

export type BasketPair = {
  readonly big: BasketFilling;
  readonly small: BasketFilling;
  readonly smallIsOn: "left" | "right";
};
