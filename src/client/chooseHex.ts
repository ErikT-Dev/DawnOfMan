import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { HexChoice } from "./HexChoice";
import { isDiscoveredHex } from "./isDiscoveredHex";
import type { TileChoosing } from "./TileChoosing";

type Choosing = Pick<TileChoosing, "choice" | "picked"> & {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
};

export function chooseHex({ view, selected, choice, picked }: Choosing, at: HexKey): HexChoice {
  if (choice?.tiles.some((tile) => tile.at === at) === true) {
    return { kind: "pick", at };
  }
  if (selected === at) {
    return picked === null ? { kind: "select", at: null } : { kind: "let_go" };
  }
  return isDiscoveredHex(view, at) ? { kind: "select", at } : { kind: "let_go" };
}
