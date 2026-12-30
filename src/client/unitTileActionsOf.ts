import type { ActionCheck } from "../shared/ActionCheck";
import { CONQUEST_CHOICES } from "../shared/CONQUEST_CHOICES";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { SETTLEMENT_LEVELS } from "../shared/SETTLEMENT_LEVELS";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import type { ForageOptions } from "./ForageOptions";
import type { ReasonTexts } from "./ReasonTexts";
import { settlementOnHex } from "./settlementOnHex";
import type { TileAction } from "./TileAction";
import type { TileActionButton } from "./TileActionButton";
import { unitChecksAt } from "./unitChecksAt";
import { unitTilesAt } from "./unitTilesAt";
import { whyNotText } from "./whyNotText";
import { whyUnitCannot } from "./whyUnitCannot";

type UnitOnMap = {
  readonly view: PlayerView;
  readonly unit: HexKey;
  readonly options: ForageOptions;
};

const EXHAUST_REASONS: ReasonTexts = {
  limit_reached: "All your exhaustion counters are on the map.",
  no_target: "No tile on or next to your units can be exhausted.",
};
const RECOVER_REASONS: ReasonTexts = {
  no_target: "No tile on or next to your units can be recovered.",
};

function tileButton(name: string, whyNot: string | null, action: TileAction): TileActionButton {
  return whyNot === null ? { name, whyNot, action } : { name, whyNot, action: null };
}

function upgradeName(view: PlayerView, at: HexKey): string {
  const level = settlementOnHex(view, at)?.settlement.level;
  const next =
    level === undefined ? undefined : SETTLEMENT_LEVELS[SETTLEMENT_LEVELS.indexOf(level) + 1];
  return next === undefined ? "Upgrade" : `Upgrade to a ${next}`;
}

function rebuildButton(
  unit: HexKey,
  { level }: Extract<UnitActionCheck, { readonly action: "rebuild" }>,
  whyNot: string | null,
): ReadonlyArray<TileActionButton> {
  if (level !== null) {
    return [tileButton(`Rebuild a ${level}`, whyNot, { type: "rebuild", unit, level })];
  }
  return whyNot === null ? [] : [{ name: "Rebuild", whyNot, action: null }];
}

function domesticateButtons(
  { view, unit }: UnitOnMap,
  whyNot: string | null,
): ReadonlyArray<TileActionButton> {
  if (whyNot !== null) {
    return [{ name: "Domesticate", whyNot, action: null }];
  }
  return (unitTilesAt(view, unit)?.domesticate ?? []).map(({ kind }) => ({
    name: `Domesticate ${kind}`,
    whyNot,
    action: { type: "domesticate", unit, kind },
  }));
}

function buttonsFor(on: UnitOnMap, checked: UnitActionCheck): ReadonlyArray<TileActionButton> {
  const { view, unit, options } = on;
  const whyNot = whyUnitCannot(view, unit, checked);
  switch (checked.action) {
    case "attack":
      return [tileButton("Attack", whyNot, { type: "attack", unit, settlement: null, options })];
    case "attack_settlement":
      return CONQUEST_CHOICES.map((settlement) =>
        tileButton(`Attack and ${settlement} the settlement`, whyNot, {
          type: "attack",
          unit,
          settlement,
          options,
        }),
      );
    case "create":
      return [tileButton("Create a Human", whyNot, { type: "create", unit, partner: null })];
    case "build":
      return [tileButton("Build a settlement", whyNot, { type: "build", unit })];
    case "upgrade":
      return [tileButton(upgradeName(view, unit), whyNot, { type: "upgrade", unit })];
    case "rebuild":
      return rebuildButton(unit, checked, whyNot);
    case "domesticate":
      return domesticateButtons(on, whyNot);
    case "move":
    case "scout":
    case "forage":
    case "hunt":
    case "train":
      return [];
  }
}

function tribeButton(
  name: string,
  type: "exhaust" | "recover",
  check: ActionCheck,
  reasons: ReasonTexts,
): TileActionButton {
  return tileButton(name, whyNotText(check, reasons), { type });
}

export function unitTileActionsOf(
  view: PlayerView,
  unit: HexKey,
  options: ForageOptions,
): ReadonlyArray<TileActionButton> {
  const { exhaust, recover } = view.own.actionChecks;
  return [
    ...(unitChecksAt(view, unit) ?? []).flatMap((checked) =>
      buttonsFor({ view, unit, options }, checked),
    ),
    tribeButton("Exhaust a tile", "exhaust", exhaust, EXHAUST_REASONS),
    tribeButton("Recover a tile", "recover", recover, RECOVER_REASONS),
  ];
}
