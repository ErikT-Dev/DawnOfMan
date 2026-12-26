import type { PlayerView } from "../shared/PlayerView";
import { goldTile } from "./goldTile";
import type { TileAction } from "./TileAction";
import type { TileChoice } from "./TileChoice";
import type { TileToChoose } from "./TileToChoose";

type TribeAction = Extract<TileAction, { readonly type: "exhaust" | "recover" | "home_terrain" }>;

const SENTENCES = {
  exhaust: "Click a glowing tile to put an exhaustion counter on it.",
  recover: "Click a glowing tile to take its exhaustion counter off.",
  home_terrain: "Click a glowing tile to make its land your home terrain.",
} as const;

function tilesOf(view: PlayerView, type: TribeAction["type"]): ReadonlyArray<TileToChoose> {
  const { exhaust, recover, homeTerrain } = view.own.tileChoices;
  switch (type) {
    case "exhaust":
      return exhaust.map((at) =>
        goldTile(at, { label: "Exhaust this", action: "Exhaust" }, { type, at }),
      );
    case "recover":
      return recover.map((at) =>
        goldTile(at, { label: "Recover this", action: "Recover" }, { type, at }),
      );
    case "home_terrain":
      return homeTerrain.map((at) =>
        goldTile(
          at,
          { label: "Home here", action: "Adopt" },
          { type: "adopt_tradition", tradition: "Choose home terrain", at },
        ),
      );
  }
}

export function tribeTileChoiceOf(view: PlayerView, { type }: TribeAction): TileChoice {
  return { id: type, sentence: SENTENCES[type], tiles: tilesOf(view, type), closedTiles: [] };
}
