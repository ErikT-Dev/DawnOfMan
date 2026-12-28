import type { AnimalGroup } from "./AnimalGroup";
import type { EventTile } from "./EventTile";
import type { MapAnimal } from "./MapAnimal";
import type { PlacedAnimal } from "./PlacedAnimal";

const UNIT_SIZES: Readonly<Record<MapAnimal, number>> = {
  "deer-alert": 0.00185,
  "deer-graze": 0.0022,
  "badger-walk": 0.00135,
  "badger-sniff": 0.00135,
  "fox-walk": 0.00155,
  "fox-sniff": 0.00155,
  "rabbit-sit": 0.0015,
  "rabbit-nibble": 0.0015,
  "bird-stand": 0.00115,
  "bird-sing": 0.00115,
  "bird-fly": 0.00115,
};
const SIDE = 0.62;
const FRONT_OF_THE_TILE = 0.42;
const STEP_BACK = 0.22;
const BESIDE_THE_BOARD_SCALE = 0.8;

function besideTheBoard(
  { deer, small, bird }: AnimalGroup,
  isExhausted: boolean,
): ReadonlyArray<PlacedAnimal> {
  const deerZ = FRONT_OF_THE_TILE - (isExhausted ? STEP_BACK : 0);
  const places = [
    { animal: bird.animal, spot: { x: SIDE, z: FRONT_OF_THE_TILE - 0.3 }, facing: "left" },
    { animal: deer.animal, spot: { x: -SIDE, z: deerZ }, facing: "right" },
    { animal: small.animal, spot: { x: SIDE, z: FRONT_OF_THE_TILE }, facing: "left" },
  ] as const;
  return places.map((placed) => ({
    ...placed,
    scale: BESIDE_THE_BOARD_SCALE * UNIT_SIZES[placed.animal],
  }));
}

export function placedAnimalsOf(
  group: AnimalGroup,
  { isOccupied, isExhausted }: EventTile,
): ReadonlyArray<PlacedAnimal> {
  if (isOccupied) {
    return besideTheBoard(group, isExhausted);
  }
  const { deer, small, bird } = group;
  return [
    { ...bird, spot: { x: bird.x, z: -0.56 } },
    { ...deer, spot: { x: deer.x, z: -0.34 } },
    { ...small, spot: { x: small.x, z: -0.35 } },
  ].map(({ animal, spot, facing }) => ({ animal, spot, facing, scale: UNIT_SIZES[animal] }));
}
