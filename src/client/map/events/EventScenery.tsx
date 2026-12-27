import type { ReactElement } from "react";
import type { EventSpot } from "../../../shared/EventSpot";
import { Baskets } from "./Baskets";
import { EventGlow } from "./EventGlow";
import { eventSceneOf } from "./eventSceneOf";
import type { EventTile } from "./EventTile";
import { Storm } from "./Storm";
import { TileAnimals } from "./TileAnimals";
import { stableHashOf } from "../stableHashOf";

type Props = {
  readonly spots: ReadonlyArray<EventSpot>;
  readonly tile: EventTile;
};

const GLOW_STEP = 0.07;
const GLOW_SEEDS = 10;

export function EventScenery({ spots, tile }: Props): ReactElement {
  const { hasStorm, glows, hasAnimals, hasBaskets } = eventSceneOf(spots);
  return (
    <>
      {hasStorm ? <Storm tile={tile} /> : null}
      {glows.map((spot, index) => (
        <EventGlow
          key={spot}
          spot={spot}
          rim={tile.clearRim - index * GLOW_STEP}
          seed={stableHashOf(tile.at) % GLOW_SEEDS}
        />
      ))}
      {hasBaskets ? <Baskets tile={tile} hasAnimals={hasAnimals} /> : null}
      {hasAnimals ? <TileAnimals tile={tile} hasBaskets={hasBaskets} /> : null}
    </>
  );
}
