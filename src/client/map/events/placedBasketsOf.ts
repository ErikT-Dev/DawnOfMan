import type { EventTile } from "./EventTile";
import type { PlacedBasket } from "./PlacedBasket";

type BasketPlaces = { readonly big: PlacedBasket; readonly small: PlacedBasket };

const BEHIND_THE_BOARD: BasketPlaces = {
  big: { spot: { x: -0.12, z: -0.3 }, size: 0.95 },
  small: { spot: { x: 0.2, z: -0.25 }, size: 0.6 },
};
const BESIDE_THE_BOARD: BasketPlaces = {
  big: { spot: { x: -0.58, z: 0.42 }, size: 0.68 },
  small: { spot: { x: 0.57, z: 0.46 }, size: 0.44 },
};
const BIG_BEHIND_THE_COUNTER: PlacedBasket = { spot: { x: -0.62, z: 0.14 }, size: 0.6 };

export function placedBasketsOf({ isOccupied, isExhausted }: EventTile): BasketPlaces {
  if (!isOccupied) {
    return BEHIND_THE_BOARD;
  }
  return isExhausted ? { ...BESIDE_THE_BOARD, big: BIG_BEHIND_THE_COUNTER } : BESIDE_THE_BOARD;
}
