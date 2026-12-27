import { IcosahedronGeometry, type BufferGeometry } from "three";
import { jitterOf } from "./jitterOf";
import { mergedShape } from "./mergedShape";
import type { ShapePart } from "./ShapePart";

const PUFFS = 15;
const PUFF_SHAPE = new IcosahedronGeometry(1, 1);
const PUFF_HEIGHT = 0.26;
const CLOUD_COLOUR = "#4b4658";

function puff(index: number, seed: number, rim: number): ShapePart {
  const angle = (index / PUFFS) * Math.PI * 2 + seed + 0.25 * jitterOf(index + seed * 2);
  const reach = rim - 0.24 + 0.05 * jitterOf(index * 7 + seed);
  const farSide = Math.max(0, -Math.sin(angle));
  const size = 0.145 + 0.1 * jitterOf(index + seed) + 0.09 * farSide;
  return {
    shape: PUFF_SHAPE,
    colour: CLOUD_COLOUR,
    place: [Math.cos(angle) * reach, PUFF_HEIGHT, Math.sin(angle) * reach * 0.96 + 0.1],
    turn: [jitterOf(index * 3 + seed) * 6, index, 0],
    size: [size, size * 0.7, size],
  };
}

export function stormCloudsShape(seed: number, rim: number): BufferGeometry {
  return mergedShape([...Array(PUFFS).keys()].map((index) => puff(index, seed, rim)));
}
