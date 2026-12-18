import type { HexKey } from "../shared/HexKey";
import type { HexView } from "../shared/HexView";
import type { PlayerView } from "../shared/PlayerView";

const INDEXES = new WeakMap<PlayerView, ReadonlyMap<HexKey, HexView>>();

export function hexIndexOf(view: PlayerView): ReadonlyMap<HexKey, HexView> {
  const known = INDEXES.get(view);
  if (known !== undefined) {
    return known;
  }
  const index = new Map(view.hexes.map((hex) => [hex.at, hex]));
  INDEXES.set(view, index);
  return index;
}
