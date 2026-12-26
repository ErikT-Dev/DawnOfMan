import {
  CircleGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  SphereGeometry,
  TorusGeometry,
  type BufferGeometry,
} from "three";
import type { BasketFilling } from "./BasketFilling";
import { jitterOf } from "./jitterOf";
import { mergedShape } from "./mergedShape";
import type { ShapePart } from "./ShapePart";

const COIL = new TorusGeometry(1, 0.13, 5, 11);
const STAKE = new CylinderGeometry(0.008, 0.011, 1, 4);
const DISC = new CircleGeometry(1, 14);
const LEAF = new SphereGeometry(1, 6, 4);
const BERRY = new IcosahedronGeometry(1, 1);
const FLAT = -Math.PI / 2;
const REED_COLOURS = ["#8a6d42", "#6f5330", "#9c8052"] as const;
const STAKE_COLOUR = "#5a4126";
const INSIDE_COLOUR = "#1c110a";
const HERB_COLOURS = ["#7f9a4a", "#5f7d3c", "#9aa85e"] as const;
const BERRY_COLOURS = ["#8c2436", "#8c2436", "#8c2436", "#4a3560"] as const;
const COILS = [
  { radius: 0.135, y: 0.02 },
  { radius: 0.163, y: 0.055 },
  { radius: 0.182, y: 0.09 },
  { radius: 0.193, y: 0.125 },
  { radius: 0.198, y: 0.16 },
  { radius: 0.194, y: 0.192 },
] as const;
const STAKES = 11;
const HERBS = 9;

function colourAt(colours: readonly [string, ...string[]], index: number): string {
  return colours[index % colours.length] ?? colours[0];
}

function coilPart(seed: number, index: number, radius: number, y: number): ShapePart {
  return {
    shape: COIL,
    colour: colourAt(REED_COLOURS, index + Math.floor(seed * 3)),
    place: [0.006 * (jitterOf(seed + index) - 0.5), y, 0],
    turn: [FLAT + 0.05 * (jitterOf(seed + index * 2) - 0.5), 0, index * 0.7],
    size: [radius, radius, 0.16],
  };
}

function stakePart(seed: number, index: number): ShapePart {
  const angle = (index / STAKES) * Math.PI * 2;
  const length = 0.2 + 0.05 * jitterOf(seed + index * 5);
  return {
    shape: STAKE,
    colour: STAKE_COLOUR,
    place: [Math.cos(angle) * 0.196, length / 2 + 0.03, Math.sin(angle) * 0.196],
    turn: [0.16 * Math.sin(angle), 0, -0.16 * Math.cos(angle)],
    size: [1, length, 1],
  };
}

function herbPart(seed: number, index: number): ShapePart {
  const angle = -1.9 + index * 0.2 + jitterOf(seed + index) * 0.2;
  return {
    shape: LEAF,
    colour: colourAt(HERB_COLOURS, index),
    place: [
      -0.05 + Math.cos(angle) * 0.07 + 0.012 * index,
      0.2 + 0.05 * jitterOf(seed + index * 3),
      -0.06 + Math.sin(angle) * 0.03 + 0.02 * (index % 3),
    ],
    turn: [0.2, 0, 0.75 - index * 0.17],
    size: [0.022, 0.095, 0.012],
  };
}

function berryPart(seed: number, index: number, left: number): ShapePart {
  const angle = index * 2.2 + seed;
  return {
    shape: BERRY,
    colour: colourAt(BERRY_COLOURS, index),
    place: [
      left + 0.075 * Math.cos(angle) * (0.4 + jitterOf(seed + index)),
      0.145,
      0.03 + 0.06 * Math.sin(angle),
    ],
    turn: [0, 0, 0],
    size: [0.03, 0.03, 0.03],
  };
}

function berryParts(filling: BasketFilling, seed: number): ReadonlyArray<ShapePart> {
  if (filling === "both") {
    return [0, 1, 2, 3].map((index) => berryPart(seed, index, 0.07));
  }
  return filling === "berries" ? [0, 1, 2, 3, 4, 5].map((index) => berryPart(seed, index, 0)) : [];
}

export function basketShape(filling: BasketFilling, seed: number): BufferGeometry {
  const hasHerbs = filling === "herbs" || filling === "both";
  const inside: ShapePart = {
    shape: DISC,
    colour: INSIDE_COLOUR,
    place: [0, 0.115, 0],
    turn: [FLAT, 0, 0],
    size: [0.18, 0.18, 0.18],
  };
  return mergedShape([
    ...COILS.map(({ radius, y }, index) => coilPart(seed, index, radius, y)),
    inside,
    ...[...Array(STAKES).keys()].map((index) => stakePart(seed, index)),
    ...(hasHerbs ? [...Array(HERBS).keys()].map((index) => herbPart(seed, index)) : []),
    ...berryParts(filling, seed),
  ]);
}
