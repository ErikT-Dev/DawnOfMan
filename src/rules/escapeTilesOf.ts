import type { EscapeChoice } from "../shared/EscapeChoice";
import type { EscapeTile } from "../shared/EscapeTile";

export function escapeTilesOf(choice: EscapeChoice): ReadonlyArray<EscapeTile> {
  return choice.paths.reduce<ReadonlyArray<EscapeTile>>((tiles, path) => {
    const at = path.at(-1);
    return at === undefined || tiles.some((tile) => tile.at === at) ? tiles : [...tiles, { at, path }];
  }, []);
}
