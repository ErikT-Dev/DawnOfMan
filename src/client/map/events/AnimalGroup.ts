import type { MapAnimal } from "./MapAnimal";

type AnimalInGroup = {
  readonly animal: MapAnimal;
  readonly right: number;
  readonly facing: "left" | "right";
};

export type AnimalGroup = {
  readonly deer: AnimalInGroup;
  readonly small: AnimalInGroup;
  readonly bird: AnimalInGroup;
};
