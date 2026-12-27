import type { PlayerView } from "../shared/PlayerView";
import { attackPlaces } from "./attackPlaces";
import { forageOptionFields } from "./forageOptionFields";
import { goldTile } from "./goldTile";
import type { TileAction } from "./TileAction";
import type { TileChoice } from "./TileChoice";

type Attack = Extract<TileAction, { readonly type: "attack" }>;

const ATTACK_WORDS = {
  attack: { action: "Attack", sentence: "Click a glowing tile to attack it." },
  take: { action: "Take", sentence: "Click a glowing tile to attack it and take its settlement." },
  destroy: {
    action: "Destroy",
    sentence: "Click a glowing tile to attack it and destroy its settlement.",
  },
} as const;

export function attackChoiceOf(
  view: PlayerView,
  { unit, settlement, options }: Attack,
): TileChoice {
  const { action, sentence } = ATTACK_WORDS[settlement ?? "attack"];
  return {
    id: `${action} from ${unit}`,
    sentence,
    tiles: attackPlaces(view, unit, settlement).map((to) =>
      goldTile(
        to,
        { label: "Attack here", action },
        {
          type: "attack",
          from: unit,
          to,
          ...forageOptionFields(view, to, options),
          ...(settlement === null ? {} : { settlement }),
        },
      ),
    ),
    closedTiles: [],
  };
}
