import type { HexKey } from "../../shared/HexKey";
import type { TileChoosing } from "../TileChoosing";
import type { TORCH_LOOKS } from "./TORCH_LOOKS";

type LitTiles = {
  readonly selected: HexKey | null;
  readonly pointed: HexKey | null;
  readonly tileChoosing: Pick<TileChoosing, "choice" | "picked">;
};

type LitTile = {
  readonly at: HexKey;
  readonly look: keyof typeof TORCH_LOOKS;
};

export function tileGlowsOf({ selected, pointed, tileChoosing }: LitTiles): ReadonlyArray<LitTile> {
  const { choice, picked } = tileChoosing;
  const chosenFrom = (choice?.tiles ?? []).map(({ at, tone }): LitTile => ({
    at,
    look: at === picked?.at ? "picked" : tone,
  }));
  const others: ReadonlyArray<LitTile> = [
    ...(selected === null ? [] : [{ at: selected, look: "selected" } as const]),
    ...chosenFrom,
  ];
  const lit = pointed === null ? others : [...others, { at: pointed, look: "pointed" } as const];
  return lit.filter(({ at }, index) => !lit.slice(index + 1).some((later) => later.at === at));
}
