import type { AnimalGroup } from "./AnimalGroup";
import type { EventVersions } from "./EventVersions";

export const ANIMAL_VERSIONS: EventVersions<AnimalGroup> = [
  {
    deer: { animal: "deer-alert", x: -0.25, facing: "right" },
    small: { animal: "badger-walk", x: 0.3, facing: "left" },
    bird: { animal: "bird-fly", x: 0.2, facing: "left" },
    plumage: "tit",
  },
  {
    deer: { animal: "deer-graze", x: 0.25, facing: "left" },
    small: { animal: "fox-sniff", x: -0.32, facing: "right" },
    bird: { animal: "bird-fly", x: -0.15, facing: "right" },
    plumage: "robin",
  },
  {
    deer: { animal: "deer-graze", x: -0.26, facing: "right" },
    small: { animal: "rabbit-nibble", x: 0.34, facing: "right" },
    bird: { animal: "bird-sing", x: 0.2, facing: "left" },
    plumage: "oriole",
  },
  {
    deer: { animal: "deer-alert", x: 0.28, facing: "left" },
    small: { animal: "badger-sniff", x: -0.28, facing: "left" },
    bird: { animal: "bird-fly", x: -0.2, facing: "right" },
    plumage: "oriole",
  },
  {
    deer: { animal: "deer-alert", x: -0.3, facing: "left" },
    small: { animal: "fox-walk", x: 0.26, facing: "right" },
    bird: { animal: "bird-sing", x: 0.2, facing: "left" },
    plumage: "robin",
  },
  {
    deer: { animal: "deer-graze", x: 0.27, facing: "right" },
    small: { animal: "rabbit-sit", x: -0.3, facing: "right" },
    bird: { animal: "bird-stand", x: -0.12, facing: "right" },
    plumage: "tit",
  },
];
