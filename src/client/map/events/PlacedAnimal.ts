import type { MapAnimal } from "./MapAnimal";
import type { TileSpot } from "./TileSpot";

export type PlacedAnimal = {
  readonly animal: MapAnimal;
  readonly spot: TileSpot;
  readonly facing: "left" | "right";
  readonly scale: number;
};
