import type { BasketFilling } from "./BasketFilling";

export type BasketPair = {
  readonly seed: number;
  readonly big: BasketFilling;
  readonly small: BasketFilling;
};
