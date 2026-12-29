import { EVENT_EDGE_PAINTINGS } from "./EVENT_EDGE_PAINTINGS";
import { ANIMAL_VERSIONS } from "./ANIMAL_VERSIONS";
import { BASKET_VERSIONS } from "./BASKET_VERSIONS";
import { placedAnimalsOf } from "./placedAnimalsOf";
import { placedBasketsOf } from "./placedBasketsOf";
import { STORM_PAINTINGS } from "./STORM_PAINTINGS";
import { stormSkyOf } from "./stormSkyOf";

const PLACED = [
  ...ANIMAL_VERSIONS.flatMap((group) => placedAnimalsOf(group, "whole tile")),
  ...BASKET_VERSIONS.flatMap((pair) => placedBasketsOf(pair, "whole tile")),
];

export const EVENT_PAINTINGS: Readonly<Record<"onTheTile" | "standing", ReadonlyArray<string>>> = {
  onTheTile: [
    ...STORM_PAINTINGS.flatMap((storm) => [storm, stormSkyOf(storm)]),
    ...Object.values(EVENT_EDGE_PAINTINGS),
  ],
  standing: [...new Set(PLACED.map(({ painting }) => painting))],
};
