import type { ReactElement } from "react";
import { Basket } from "./Basket";
import { BASKET_VERSIONS } from "./BASKET_VERSIONS";
import { EVENT_RENDER_ORDERS } from "./EVENT_RENDER_ORDERS";
import type { EventTile } from "./EventTile";
import { eventVersionAt } from "./eventVersionAt";
import { placedBasketsOf } from "./placedBasketsOf";

type Props = {
  readonly tile: EventTile;
  readonly hasAnimals: boolean;
};

const SMALL_BASKET_SEED = 2;

export function Baskets({ tile, hasAnimals }: Props): ReactElement {
  const { seed, big, small } = eventVersionAt(tile.at, BASKET_VERSIONS);
  const places = placedBasketsOf(tile, hasAnimals);
  const renderOrder = tile.isOccupied
    ? EVENT_RENDER_ORDERS.inFrontOfPieces
    : EVENT_RENDER_ORDERS.behindPieces;
  return (
    <>
      <Basket filling={big} seed={seed} {...places.big} renderOrder={renderOrder} />
      <Basket
        filling={small}
        seed={seed + SMALL_BASKET_SEED}
        {...places.small}
        renderOrder={renderOrder}
      />
    </>
  );
}
