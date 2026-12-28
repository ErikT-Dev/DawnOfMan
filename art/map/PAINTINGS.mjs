import { campGround } from "./finish/camp_ground.mjs";
import { finishPainting } from "./finish/finish_painting.mjs";
import { coverOf, landGround } from "./finish/land_ground.mjs";
import { LANDS } from "./lands/LANDS.mjs";
import { createBrush } from "./paint/brush.mjs";
import { BOARD_FRAME, HUMAN_FRAME, TILE_FRAME } from "./paint/frames.mjs";
import { createRandom } from "./paint/random.mjs";
import { isInClearing } from "./paint/scatter.mjs";
import { distanceOutsideTile } from "./paint/tile_edge.mjs";
import { paintBoard } from "./pieces/board.mjs";
import { human } from "./pieces/human.mjs";
import { settlement } from "./pieces/settlement.mjs";
import { TRIBES } from "./pieces/TRIBES.mjs";

const VERSIONS = [1, 2, 3, 4, 5, 6];
const HUMAN_SIZE = 1.2;
const LAND_NAMES = Object.keys(LANDS);

const paintPool = (brush, { x, y, width, height }) => {
  const outline = Array.from({ length: 26 }, (_, index) => {
    const angle = (index / 26) * 2 * Math.PI;
    const reach = 1 + 0.16 * Math.sin(angle * 3 + x) + 0.09 * Math.sin(angle * 5 + y);
    return [x + Math.cos(angle) * width * reach, y + Math.sin(angle) * height * reach];
  });
  brush.fill(outline, "#fff", brush.layers.pools);
};

const onlyOnTheTile = ({ x, y }) => coverOf(distanceOutsideTile(x, y));

const paintLand = (name, version, isCleared) => {
  const land = LANDS[name];
  const seed = 100 * (LAND_NAMES.indexOf(name) + 1) + version;
  const look = { isCleared, isMirrored: version % 2 === 0 };
  const brush = createBrush(TILE_FRAME);
  const pools = land.poolsOf?.(createRandom(seed), look) ?? [];
  pools.forEach((pool) => paintPool(brush, pool));
  land
    .thingsOf(createRandom(seed), look)
    .filter(({ spot, leavesTheClearing }) => {
      return !(isCleared && leavesTheClearing === true && isInClearing(spot));
    })
    .sort((first, second) => first.y - second.y)
    .forEach(({ draw }) => draw(brush));
  return finishPainting(brush, {
    offset: { x: seed * 97.3, y: seed * 61.1 },
    groundAt: land.groundAt ?? landGround(land.ground),
    shadowReach: onlyOnTheTile,
    warmth: land.warmth,
  });
};

const paintHuman = (tribe) => {
  const brush = createBrush(HUMAN_FRAME);
  human(brush, createRandom(41), tribe, HUMAN_SIZE);
  return finishPainting(brush, { offset: { x: 900, y: 300 }, shadowReach: () => 1 });
};

const paintSettlement = (tribe) => {
  const brush = createBrush(TILE_FRAME);
  settlement(brush, createRandom(51), tribe);
  return finishPainting(brush, {
    offset: { x: 1500, y: 700 },
    groundAt: campGround(tribe.edge),
    shadowReach: onlyOnTheTile,
  });
};

const paintedLands = LAND_NAMES.flatMap((name) =>
  VERSIONS.flatMap((version) => [
    [`${name}-${version}`, () => paintLand(name, version, false)],
    [`${name}-${version}-clear`, () => paintLand(name, version, true)],
  ]),
);

const paintedPieces = Object.entries(TRIBES).flatMap(([colourName, tribe]) => [
  [`human-${colourName}`, () => paintHuman(tribe)],
  [`settlement-${colourName}`, () => paintSettlement(tribe)],
  [`board-${colourName}`, () => paintBoard(BOARD_FRAME, createRandom(61), tribe.board)],
]);

export const PAINTINGS = Object.fromEntries([
  ...paintedLands,
  ...paintedPieces,
  ["board", () => paintBoard(BOARD_FRAME, createRandom(61), null)],
]);
