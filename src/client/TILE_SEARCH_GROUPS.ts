import type { TileSearchGroup } from "./TileSearchGroup";

export const TILE_SEARCH_GROUPS: ReadonlyArray<TileSearchGroup> = [
  {
    title: "On the tile",
    names: [
      "Berries",
      "Fruits",
      "Leafy Greens",
      "Legumes",
      "Mushrooms",
      "Nuts",
      "Tubers",
      "Grains",
      "Herds",
      "Waterbody",
      "Mountain",
    ],
  },
  {
    title: "What it gives",
    names: [
      "Food",
      "Health",
      "Birth",
      "Opportunity",
      "Skill",
      "Culture",
      "Morale",
      "Production",
      "Idea",
    ],
  },
  { title: "Upgrades", names: ["Action", "Influence", "Strength"] },
];
