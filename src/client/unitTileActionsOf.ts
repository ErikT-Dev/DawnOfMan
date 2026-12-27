import { CONQUEST_CHOICES } from "../shared/CONQUEST_CHOICES";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { SETTLEMENT_LEVELS } from "../shared/SETTLEMENT_LEVELS";
import { attackPlaces } from "./attackPlaces";
import type { ForageOptions } from "./ForageOptions";
import { settlementOnHex } from "./settlementOnHex";
import type { TileActionButton } from "./TileActionButton";
import { unitTilesAt } from "./unitTilesAt";

function attackButtons(
  view: PlayerView,
  unit: HexKey,
  options: ForageOptions,
): ReadonlyArray<TileActionButton> {
  return [null, ...CONQUEST_CHOICES]
    .filter((settlement) => attackPlaces(view, unit, settlement).length > 0)
    .map((settlement) => ({
      name: settlement === null ? "Attack" : `Attack and ${settlement} the settlement`,
      action: { type: "attack", unit, settlement, options },
    }));
}

function upgradeName(view: PlayerView, at: HexKey): string {
  const level = settlementOnHex(view, at)?.settlement.level;
  const next =
    level === undefined ? undefined : SETTLEMENT_LEVELS[SETTLEMENT_LEVELS.indexOf(level) + 1];
  return next === undefined ? "Upgrade" : `Upgrade to a ${next}`;
}

export function unitTileActionsOf(
  view: PlayerView,
  unit: HexKey,
  options: ForageOptions,
): ReadonlyArray<TileActionButton> {
  const choices = unitTilesAt(view, unit);
  const { exhaust, recover } = view.own.tileChoices;
  if (choices === undefined) {
    return [];
  }
  const buttons: ReadonlyArray<TileActionButton & { readonly isOpen: boolean }> = [
    {
      name: "Build a settlement",
      action: { type: "build", unit },
      isOpen: choices.buildHelpers.length > 0,
    },
    {
      name: upgradeName(view, unit),
      action: { type: "upgrade", unit },
      isOpen: choices.upgradeHelpers.length > 0,
    },
    ...choices.rebuild.map(({ level }) => ({
      name: `Rebuild a ${level}`,
      action: { type: "rebuild", unit, level } as const,
      isOpen: true,
    })),
    ...choices.domesticate.map(({ kind }) => ({
      name: `Domesticate ${kind}`,
      action: { type: "domesticate", unit, kind } as const,
      isOpen: true,
    })),
    {
      name: "Create a Human",
      action: { type: "create", unit, partner: null },
      isOpen: choices.create.length > 0,
    },
    { name: "Exhaust a tile", action: { type: "exhaust" }, isOpen: exhaust.length > 0 },
    { name: "Recover a tile", action: { type: "recover" }, isOpen: recover.length > 0 },
  ];
  return [...attackButtons(view, unit, options), ...buttons.filter(({ isOpen }) => isOpen)];
}
