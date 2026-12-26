import type { MapAnimal } from "./MapAnimal";
import type { Plumage } from "./Plumage";

type AnimalInGroup = {
  readonly animal: MapAnimal;
  readonly x: number;
  readonly facing: "left" | "right";
};

export type AnimalGroup = {
  readonly deer: AnimalInGroup;
  readonly small: AnimalInGroup;
  readonly bird: AnimalInGroup;
  readonly plumage: Plumage;
};
