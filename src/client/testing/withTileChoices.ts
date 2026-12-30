import type { HexKey } from "../../shared/HexKey";
import { NO_TILE_CHOICES } from "../../shared/NO_TILE_CHOICES";
import type { PlayerView } from "../../shared/PlayerView";
import type { TileChoices } from "../../shared/TileChoices";
import { sampleActionChecks } from "../../shared/testing/sampleActionChecks";
import type { UnitTileChoices } from "../../shared/UnitTileChoices";

type SomeTileChoices = Partial<Omit<TileChoices, "units">> & {
  readonly units?: Readonly<Partial<Record<HexKey, Partial<UnitTileChoices>>>>;
};

const NO_UNIT_CHOICES: Omit<UnitTileChoices, "unit"> = {
  move: [],
  scout: [],
  attack: [],
  create: [],
  buildHelpers: [],
  upgradeHelpers: [],
  rebuild: [],
  domesticate: [],
};

export function withTileChoices(
  view: PlayerView,
  { units = {}, ...tribe }: SomeTileChoices,
): PlayerView {
  const tribeUnits = view.tribes.find(({ seat }) => seat === view.seat)?.units ?? [];
  const unitChoices = tribeUnits.map(({ at }) => ({ ...NO_UNIT_CHOICES, unit: at, ...units[at] }));
  const tileChoices = { ...NO_TILE_CHOICES, ...tribe, units: unitChoices };
  const actionChecks = sampleActionChecks(view, tileChoices);
  return { ...view, own: { ...view.own, tileChoices, actionChecks } };
}
