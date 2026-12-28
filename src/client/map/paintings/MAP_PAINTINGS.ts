import { SEATS } from "../../../shared/SEATS";
import { landSlugOf } from "../../landSlugOf";
import { boardPaintingNameOf } from "./boardPaintingNameOf";
import { LAND_PAINTING_VERSIONS } from "./LAND_PAINTING_VERSIONS";
import type { NamedPainting } from "./NamedPainting";
import { PAINTED_LANDS } from "./PAINTED_LANDS";
import { PAINTING_FRAMES } from "./PAINTING_FRAMES";
import { piecePaintingNameOf } from "./piecePaintingNameOf";

const LANDS = PAINTED_LANDS.flatMap((land) =>
  Array.from(Array(LAND_PAINTING_VERSIONS).keys(), (index) => `${landSlugOf(land)}-${index + 1}`),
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
