import type { EventTile } from "./EventTile";
import type { PlacedBasket } from "./PlacedBasket";

type BasketPlaces = { readonly big: PlacedBasket; readonly small: PlacedBasket };

const BEHIND_THE_BOARD: BasketPlaces = {
  big: { spot: { x: -0.12, z: -0.3 }, size: 0.95 },
  small: { spot: { x: 0.2, z: -0.25 }, size: 0.6 },
};
const BETWEEN_ANIMALS: BasketPlaces = {
  big: { spot: { x: -0.1, z: -0.3 }, size: 0.75 },
  small: { spot: { x: 0.16, z: -0.25 }, size: 0.48 },
};
const BESIDE_THE_BOARD: BasketPlaces = {
  big: { spot: { x: -0.58, z: 0.42 }, size: 0.68 },
  small: { spot: { x: 0.57, z: 0.46 }, size: 0.44 },
};
const IN_FRONT_OF_ANIMALS: BasketPlaces = {
  big: { spot: { x: -0.56, z: 0.5 }, size: 0.5 },
  small: { spot: { x: 0.56, z: 0.5 }, size: 0.4 },
};
const BIG_BEHIND_THE_COUNTER: PlacedBasket = { spot: { x: -0.62, z: 0.14 }, size: 0.6 };
const BIG_BETWEEN_DEER_AND_COUNTER: PlacedBasket = { spot: { x: -0.66, z: 0.2 }, size: 0.42 };

export function placedBasketsOf(
  { isOccupied, isExhausted }: EventTile,
  hasAnimals: boolean,
): BasketPlaces {
  if (!isOccupied) {
    return hasAnimals ? BETWEEN_ANIMALS : BEHIND_THE_BOARD;
  }
  if (hasAnimals) {
    return isExhausted
      ? { ...IN_FRONT_OF_ANIMALS, big: BIG_BETWEEN_DEER_AND_COUNTER }
      : IN_FRONT_OF_ANIMALS;
  }
  return isExhausted ? { ...BESIDE_THE_BOARD, big: BIG_BEHIND_THE_COUNTER } : BESIDE_THE_BOARD;
}
