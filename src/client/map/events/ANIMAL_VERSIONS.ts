import type { AnimalGroup } from "./AnimalGroup";
import type { EventVersions } from "./EventVersions";

export const ANIMAL_VERSIONS: EventVersions<AnimalGroup> = [
  {
    deer: { animal: "deer", right: -56, facing: "right" },
    small: { animal: "badger", right: 62, facing: "left" },
    bird: { animal: "bird", right: 24, facing: "left" },
  },
  {
    deer: { animal: "deer-grazing", right: 54, facing: "left" },
    small: { animal: "fox", right: -58, facing: "right" },
    bird: { animal: "bird-flying", right: -20, facing: "right" },
  },
  {
    deer: { animal: "deer-grazing", right: -58, facing: "right" },
    small: { animal: "rabbit", right: 64, facing: "right" },
    bird: { animal: "bird", right: 18, facing: "right" },
  },
  {
    deer: { animal: "deer", right: 56, facing: "left" },
    small: { animal: "badger", right: -66, facing: "left" },
    bird: { animal: "bird-flying", right: -22, facing: "right" },
  },
  {
    deer: { animal: "deer", right: -38, facing: "left" },
    small: { animal: "fox", right: 60, facing: "left" },
    bird: { animal: "bird-flying", right: 26, facing: "left" },
  },
  {
    deer: { animal: "deer", right: 38, facing: "right" },
    small: { animal: "rabbit", right: -62, facing: "right" },
    bird: { animal: "bird", right: -24, facing: "left" },
  },
];
