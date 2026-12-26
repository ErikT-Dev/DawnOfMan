import type { ReactElement } from "react";
import { ANIMAL_VERSIONS } from "./ANIMAL_VERSIONS";
import { AnimalPicture } from "./AnimalPicture";
import { EVENT_RENDER_ORDERS } from "./EVENT_RENDER_ORDERS";
import type { EventTile } from "./EventTile";
import { eventVersionAt } from "./eventVersionAt";
import { placedAnimalsOf } from "./placedAnimalsOf";

type Props = {
  readonly tile: EventTile;
  readonly hasBaskets: boolean;
};

export function TileAnimals({ tile, hasBaskets }: Props): ReactElement {
  const group = eventVersionAt(tile.at, ANIMAL_VERSIONS);
  return (
    <>
      {placedAnimalsOf(group, tile, hasBaskets).map((placed) => (
        <AnimalPicture
          key={placed.animal}
          placed={placed}
          plumage={group.plumage}
          renderOrder={
            tile.isOccupied ? EVENT_RENDER_ORDERS.inFrontOfPieces : EVENT_RENDER_ORDERS.behindPieces
          }
        />
      ))}
    </>
  );
}
