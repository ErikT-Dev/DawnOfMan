import type { ReactElement } from "react";
import type { EventSpot } from "../../../shared/EventSpot";
import { Baskets } from "./Baskets";
import { EventGlow } from "./EventGlow";
import type { EventTile } from "./EventTile";
import { Storm } from "./Storm";
import { TileAnimals } from "./TileAnimals";
import { stableHashOf } from "../stableHashOf";

type Props = {
  readonly spot: EventSpot;
  readonly tile: EventTile;
};

const GLOW_SEEDS = 10;

export function EventScenery({ spot, tile }: Props): ReactElement {
  if (spot === "Inhospitable") {
    return <Storm tile={tile} />;
  }
  return (
    <>
      <EventGlow spot={spot} rim={tile.clearRim} seed={stableHashOf(tile.at) % GLOW_SEEDS} />
      {spot === "Plenty" ? <Baskets tile={tile} /> : <TileAnimals tile={tile} />}
    </>
  );
}
