import { EVENT_PAINTINGS } from "./events/paint_event.mjs";
import { campGround } from "./finish/camp_ground.mjs";
import { finishPainting } from "./finish/finish_painting.mjs";
import { coverOf, landGround } from "./finish/land_ground.mjs";
import { LANDS } from "./lands/LANDS.mjs";
import { tileShade } from "./finish/tile_shade.mjs";
import { createBrush } from "./paint/brush.mjs";
import {
  BADGE_FRAME,
  BOARD_FRAME,
  FLAG_FRAME,
  GROUP_FRAME,
  HUMAN_FRAME,
  LABEL_FRAME,
  TILE_FRAME,
} from "./paint/frames.mjs";
import { createRandom } from "./paint/random.mjs";
import { withFreeClearing } from "./paint/scatter.mjs";
import { drawThings } from "./paint/things.mjs";
import { distanceOutsideTile, SIDES } from "./paint/tile_edge.mjs";
import { paintPerson } from "./people/person.mjs";
import { SITTING, STANDING } from "./people/POSES.mjs";
import { UNIT_GROUPS } from "./people/UNIT_GROUPS.mjs";
import { paintBoard } from "./pieces/board.mjs";
import { BOARD_EDGES, paintBoardEdge } from "./pieces/board_edge.mjs";
import { city } from "./pieces/city.mjs";
import { EVENT_STRIPS, paintEventStrip } from "./pieces/event_strip.mjs";
import { field } from "./pieces/field.mjs";
import { flag } from "./pieces/flag.mjs";
import { human } from "./pieces/human.mjs";
import { LABELS, paintLabel } from "./pieces/label.mjs";
import { paintPebble } from "./pieces/pebble.mjs";
import { pen } from "./pieces/pen.mjs";
import { settlement } from "./pieces/settlement.mjs";
import { TRIBES } from "./pieces/TRIBES.mjs";
import { village } from "./pieces/village.mjs";
import { beachGround, beachThings, besideTheBeach } from "./shore/beach.mjs";
import { cliffGround, hasCliff } from "./shore/cliff.mjs";
import { shallowsGround } from "./shore/shallows.mjs";
import { shoreThings } from "./shore/shore_things.mjs";

const VERSIONS = [1, 2, 3, 4, 5, 6];
const SHORE_VERSIONS = [1, 2, 3];
const HUMAN_SIZE = 1.2;
const NO_WARMTH = [1, 1, 1];
const FLAG_HEIGHT = 96;
const LEVELS = { settlement, village, city };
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

const offsetOf = (seed) => ({ x: seed * 97.3, y: seed * 61.1 });

const drawLand = (name, version, isCleared) => {
  const land = LANDS[name];
  const seed = 100 * (LAND_NAMES.indexOf(name) + 1) + version;
  const look = { isCleared, isMirrored: version % 2 === 0 };
  const brush = createBrush(TILE_FRAME);
  const pools = land.poolsOf?.(createRandom(seed), look) ?? [];
  pools.forEach((pool) => paintPool(brush, pool));
  const things = land.thingsOf(createRandom(seed), look);
  drawThings(brush, isCleared ? withFreeClearing(things) : things);
  return { land, brush, offset: offsetOf(seed) };
};

const paintLand = (name, version, isCleared) => {
  const { land, brush, offset } = drawLand(name, version, isCleared);
  return finishPainting(brush, {
    offset,
    groundAt: land.groundAt ?? landGround(land.ground),
    shadowReach: onlyOnTheTile,
    warmth: land.warmth,
  });
};

const paintFrontOfLand = (name, version, isCleared) => {
  const { land, brush, offset } = drawLand(name, version, isCleared);
  return finishPainting(brush, {
    offset,
    shadowReach: () => 0,
    thingReach: besideTheBeach,
    warmth: land.warmth,
  });
};

const seedOfShore = (side, version) => 2000 + 10 * side + version;

const paintShallows = (side, version) =>
  finishPainting(createBrush(TILE_FRAME), {
    offset: offsetOf(seedOfShore(side, version)),
    groundAt: shallowsGround(side),
    shadowReach: () => 0,
    warmth: NO_WARMTH,
  });

const paintShore = (side, version) => {
  const seed = seedOfShore(side, version);
  const brush = createBrush(TILE_FRAME);
  drawThings(brush, shoreThings(createRandom(seed), side, version !== 1));
  return finishPainting(brush, {
    offset: offsetOf(seed),
    groundAt: hasCliff(side) ? cliffGround(side) : undefined,
    shadowReach: () => 0,
    warmth: NO_WARMTH,
  });
};

const paintBeach = (side, version) => {
  const seed = seedOfShore(side, version);
  const brush = createBrush(TILE_FRAME);
  beachThings(brush, createRandom(seed), side);
  return finishPainting(brush, {
    offset: offsetOf(seed),
    groundAt: beachGround(side),
    shadowReach: () => 0,
  });
};

const paintHuman = (tribe) => {
  const brush = createBrush(HUMAN_FRAME);
  human(brush, createRandom(41), tribe, HUMAN_SIZE);
  return finishPainting(brush, { offset: { x: 900, y: 300 }, shadowReach: () => 1 });
};

const paintUnit = (unit, pose, tribe) => {
  const brush = createBrush(unit === "human" ? HUMAN_FRAME : GROUP_FRAME);
  const random = createRandom(41);
  UNIT_GROUPS[unit].forEach((person) => paintPerson(brush, random, { ...person, pose, tribe }));
  return finishPainting(brush, { offset: { x: 900, y: 300 }, shadowReach: () => 1 });
};

const paintSettlement = (level, tribe) => {
  const brush = createBrush(TILE_FRAME);
  drawThings(brush, LEVELS[level](createRandom(51), tribe));
  return finishPainting(brush, {
    offset: { x: 1500, y: 700 },
    groundAt: campGround(tribe.edge),
    shadowReach: onlyOnTheTile,
  });
};

const paintDomestication = (thingsOf) => {
  const brush = createBrush(TILE_FRAME);
  drawThings(brush, thingsOf(createRandom(71)));
  return finishPainting(brush, { offset: { x: 1500, y: 700 }, shadowReach: onlyOnTheTile });
};

const paintFlag = (tribe) => {
  const brush = createBrush(FLAG_FRAME);
  flag(brush, createRandom(81), { x: 0, y: 0, height: FLAG_HEIGHT }, tribe);
  return finishPainting(brush, { offset: { x: 900, y: 300 }, shadowReach: () => 1 });
};

const paintedLands = LAND_NAMES.flatMap((name) =>
  VERSIONS.flatMap((version) => [
    [`${name}-${version}`, () => paintLand(name, version, false)],
    [`${name}-${version}-clear`, () => paintLand(name, version, true)],
  ]),
);

const paintedFronts = LAND_NAMES.filter((name) => name !== "sea").flatMap((name) =>
  VERSIONS.flatMap((version) => [
    [`${name}-${version}-front`, () => paintFrontOfLand(name, version, false)],
    [`${name}-${version}-clear-front`, () => paintFrontOfLand(name, version, true)],
  ]),
);

const paintedShores = SIDES.flatMap((sideName, side) =>
  SHORE_VERSIONS.flatMap((version) => [
    [`shallows-${sideName}-${version}`, () => paintShallows(side, version)],
    [`shore-${sideName}-${version}`, () => paintShore(side, version)],
    [`beach-${sideName}-${version}`, () => paintBeach(side, version)],
  ]),
);

const paintedPieces = Object.entries(TRIBES).flatMap(([colourName, tribe]) => [
  [`human-${colourName}`, () => paintHuman(tribe)],
  [`human-tapped-${colourName}`, () => paintUnit("human", SITTING, tribe)],
  ...["warrior", "leader"].flatMap((unit) => [
    [`${unit}-${colourName}`, () => paintUnit(unit, STANDING, tribe)],
    [`${unit}-tapped-${colourName}`, () => paintUnit(unit, SITTING, tribe)],
  ]),
  ...Object.keys(LEVELS).map((level) => [
    `${level}-${colourName}`,
    () => paintSettlement(level, tribe),
  ]),
  [`flag-${colourName}`, () => paintFlag(tribe)],
  [`board-${colourName}`, () => paintBoard(BOARD_FRAME, createRandom(61), tribe.board)],
  [`badge-${colourName}`, () => paintPebble(BADGE_FRAME, createRandom(91), tribe.board, false)],
  [
    `badge-tapped-${colourName}`,
    () => paintPebble(BADGE_FRAME, createRandom(91), tribe.board, true),
  ],
]);

const paintedBoardParts = [
  ...Object.entries(EVENT_STRIPS).map(([name, stripColour]) => [
    `board-event-${name}`,
    () => paintEventStrip(BOARD_FRAME, createRandom(61), stripColour),
  ]),
  ...Object.entries(BOARD_EDGES).map(([name, bands]) => [
    `board-edge-${name}`,
    () => paintBoardEdge(BOARD_FRAME, createRandom(61), bands),
  ]),
];

const paintTileShade = () =>
  finishPainting(createBrush(TILE_FRAME), {
    offset: offsetOf(0),
    groundAt: tileShade,
    shadowReach: () => 0,
    warmth: NO_WARMTH,
  });

const paintedLabels = Object.entries(LABELS).map(([name, look]) => [
  `label-${name}`,
  () => paintLabel(LABEL_FRAME, createRandom(61), look),
]);

const paintedMarks = ["gold", "pale", "easy-going"].map((name) => [
  `mark-${name}`,
  () => paintPebble(BADGE_FRAME, createRandom(91), LABELS[name].paint, false),
]);

export const PAINTINGS = Object.fromEntries([
  ...paintedLands,
  ...paintedFronts,
  ...paintedShores,
  ...paintedPieces,
  ...paintedBoardParts,
  ...EVENT_PAINTINGS,
  ...paintedLabels,
  ...paintedMarks,
  ["tile-shade", paintTileShade],
  ["pen", () => paintDomestication(pen)],
  ["field", () => paintDomestication(field)],
  ["board", () => paintBoard(BOARD_FRAME, createRandom(61), null)],
]);
