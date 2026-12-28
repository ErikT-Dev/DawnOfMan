import { LAND_TYPES } from "../../../shared/LAND_TYPES";
import { SEATS } from "../../../shared/SEATS";
import { landSlugOf } from "../../landSlugOf";
import { boardPaintingNameOf } from "./boardPaintingNameOf";
import { LAND_PAINTING_VERSIONS } from "./LAND_PAINTING_VERSIONS";
import type { NamedPainting } from "./NamedPainting";
import { PAINTING_FRAMES } from "./PAINTING_FRAMES";
import { piecePaintingNameOf } from "./piecePaintingNameOf";

const LANDS = LAND_TYPES.flatMap((land) =>
  LAND_PAINTING_VERSIONS.map((version) => `${landSlugOf(land)}-${String(version)}`),
);

export const MAP_PAINTINGS: ReadonlyArray<NamedPainting> = [
  ...LANDS.flatMap((name) => [name, `${name}-clear`]).map((name) => ({
    name,
    frame: PAINTING_FRAMES.tile,
    layer: "land" as const,
  })),
  ...SEATS.map((seat) => ({
    name: piecePaintingNameOf("settlement", seat),
    frame: PAINTING_FRAMES.tile,
    layer: "piece" as const,
  })),
  ...SEATS.map((seat) => ({
    name: piecePaintingNameOf("human", seat),
    frame: PAINTING_FRAMES.human,
    layer: "piece" as const,
  })),
  ...[null, ...SEATS].map((occupant) => ({
    name: boardPaintingNameOf(occupant),
    frame: PAINTING_FRAMES.board,
    layer: "board" as const,
  })),
];
