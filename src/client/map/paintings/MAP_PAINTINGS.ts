import { DOMESTICATIONS } from "../../../shared/DOMESTICATIONS";
import { LAND_TYPES } from "../../../shared/LAND_TYPES";
import type { LandType } from "../../../shared/LandType";
import type { Seat } from "../../../shared/Seat";
import { SEATS } from "../../../shared/SEATS";
import { SETTLEMENT_LEVELS } from "../../../shared/SETTLEMENT_LEVELS";
import { UNIT_KINDS } from "../../../shared/UNIT_KINDS";
import type { UnitKind } from "../../../shared/UnitKind";
import { landSlugOf } from "../../landSlugOf";
import { COAST_LAYERS } from "../COAST_LAYERS";
import { DOMESTICATION_MODEL_NAMES } from "../DOMESTICATION_MODEL_NAMES";
import { EVENT_PAINTINGS } from "../events/EVENT_PAINTINGS";
import { TILE_SIDES } from "../TILE_SIDES";
import { badgePaintingNameOf } from "./badgePaintingNameOf";
import { BOARD_EDGE_PAINTINGS } from "./BOARD_EDGE_PAINTINGS";
import { BOARD_EVENT_PAINTINGS } from "./BOARD_EVENT_PAINTINGS";
import { boardPaintingNameOf } from "./boardPaintingNameOf";
import { COAST_PAINTING_VERSIONS } from "./COAST_PAINTING_VERSIONS";
import { coastPaintingNameOf } from "./coastPaintingNameOf";
import { coastOutlineOf } from "./coastOutlineOf";
import { frontPaintingNameOf } from "./frontPaintingNameOf";
import { LAND_PAINTING_VERSIONS } from "./LAND_PAINTING_VERSIONS";
import type { NamedPainting } from "./NamedPainting";
import { OUTLINE_OF_SEA } from "./OUTLINE_OF_SEA";
import { outlineOfFrame } from "./outlineOfFrame";
import type { PaintingFrame } from "./PaintingFrame";
import type { PaintingLayer } from "./PaintingLayer";
import { PAINTING_FRAMES } from "./PAINTING_FRAMES";
import { piecePaintingNameOf } from "./piecePaintingNameOf";
import { TILE_SHADE_PAINTING } from "./TILE_SHADE_PAINTING";
import { unitPaintingNameOf } from "./unitPaintingNameOf";

function paintingsOfLand(land: LandType): ReadonlyArray<string> {
  return LAND_PAINTING_VERSIONS.flatMap((version) => {
    const name = `${landSlugOf(land)}-${String(version)}`;
    return [name, `${name}-clear`];
  });
}

function wholePainting(name: string, frame: PaintingFrame, layer: PaintingLayer): NamedPainting {
  return { name, frame, outline: outlineOfFrame(frame), layer };
}

function unitPaintings(kind: UnitKind, seat: Seat): ReadonlyArray<NamedPainting> {
  const frame = kind === "Human" ? PAINTING_FRAMES.human : PAINTING_FRAMES.group;
  return [false, true].map((isTapped) =>
    wholePainting(unitPaintingNameOf({ kind, isTapped }, seat), frame, "piece"),
  );
}

const LANDS = LAND_TYPES.filter((land) => land !== "Sea").flatMap(paintingsOfLand);

const COASTS = COAST_LAYERS.flatMap((layer) =>
  TILE_SIDES.flatMap((side) =>
    COAST_PAINTING_VERSIONS.map((version) => ({
      name: coastPaintingNameOf(layer, side, version),
      frame: PAINTING_FRAMES.tile,
      outline: coastOutlineOf(layer, side),
      layer: "coast" as const,
    })),
  ),
);

export const MAP_PAINTINGS: ReadonlyArray<NamedPainting> = [
  ...paintingsOfLand("Sea").map((name) => ({
    ...wholePainting(name, PAINTING_FRAMES.tile, "land"),
    outline: OUTLINE_OF_SEA,
  })),
  ...LANDS.flatMap((name) => [
    wholePainting(name, PAINTING_FRAMES.tile, "land"),
    wholePainting(frontPaintingNameOf(name), PAINTING_FRAMES.tile, "coast"),
  ]),
  ...COASTS,
  ...EVENT_PAINTINGS.onTheTile.map((name) => wholePainting(name, PAINTING_FRAMES.tile, "event")),
  ...EVENT_PAINTINGS.standing.map((name) => wholePainting(name, PAINTING_FRAMES.event, "event")),
  wholePainting(TILE_SHADE_PAINTING, PAINTING_FRAMES.tile, "piece"),
  ...DOMESTICATIONS.map((kind) =>
    wholePainting(DOMESTICATION_MODEL_NAMES[kind], PAINTING_FRAMES.tile, "piece"),
  ),
  ...SEATS.flatMap((seat) => [
    ...SETTLEMENT_LEVELS.map((level) =>
      wholePainting(piecePaintingNameOf(level, seat), PAINTING_FRAMES.tile, "piece"),
    ),
    wholePainting(piecePaintingNameOf("flag", seat), PAINTING_FRAMES.flag, "piece"),
    ...UNIT_KINDS.flatMap((kind) => unitPaintings(kind, seat)),
  ]),
  ...[
    ...[null, ...SEATS].map(boardPaintingNameOf),
    ...Object.values(BOARD_EVENT_PAINTINGS),
    ...Object.values(BOARD_EDGE_PAINTINGS),
  ].map((name) => wholePainting(name, PAINTING_FRAMES.board, "board")),
  ...SEATS.flatMap((seat) =>
    [false, true].map((isTapped) =>
      wholePainting(badgePaintingNameOf(isTapped, seat), PAINTING_FRAMES.badge, "board"),
    ),
  ),
];
