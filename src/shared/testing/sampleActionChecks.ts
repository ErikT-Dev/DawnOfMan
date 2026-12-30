import type { ActionCheck } from "../ActionCheck";
import type { ActionChecks } from "../ActionChecks";
import { NO_ACTION_CHECKS } from "../NO_ACTION_CHECKS";
import { NO_TILE_CHOICES } from "../NO_TILE_CHOICES";
import type { PlayerView } from "../PlayerView";
import type { TileChoices } from "../TileChoices";
import type { UnitActionCheck } from "../UnitActionCheck";
import type { UnitTileChoices } from "../UnitTileChoices";

type SeatedTribes = Pick<PlayerView, "seat" | "tribes">;

const POSSIBLE: ActionCheck = { kind: "possible" };

function checkOfTiles(tiles: ReadonlyArray<unknown> = []): ActionCheck {
  return tiles.length > 0 ? POSSIBLE : { kind: "refused", reason: "no_target" };
}

function attackChecksOf(
  { seat, tribes }: SeatedTribes,
  attack: UnitTileChoices["attack"],
): ReadonlyArray<UnitActionCheck> {
  const settled = tribes
    .filter((tribe) => tribe.seat !== seat)
    .flatMap(({ settlements }) => settlements.map(({ at }) => at));
  const units = attack.filter((at) => !settled.includes(at));
  return [
    ...(units.length > 0 ? [{ action: "attack", check: POSSIBLE } as const] : []),
    ...(units.length < attack.length
      ? [{ action: "attack_settlement", check: POSSIBLE } as const]
      : []),
  ];
}

function unitActionsOf(
  view: SeatedTribes,
  tiles: UnitTileChoices | undefined,
): ReadonlyArray<UnitActionCheck> {
  const rebuild = tiles?.rebuild ?? [];
  return [
    { action: "move", check: checkOfTiles(tiles?.move) },
    { action: "scout", check: checkOfTiles(tiles?.scout) },
    { action: "forage", check: POSSIBLE },
    { action: "hunt", check: POSSIBLE },
    ...attackChecksOf(view, tiles?.attack ?? []),
    { action: "train", check: POSSIBLE },
    { action: "create", check: checkOfTiles(tiles?.create) },
    { action: "build", check: checkOfTiles(tiles?.buildHelpers) },
    { action: "upgrade", check: checkOfTiles(tiles?.upgradeHelpers) },
    ...(rebuild.length === 0
      ? [{ action: "rebuild", level: null, check: checkOfTiles() } as const]
      : rebuild.map(({ level }) => ({ action: "rebuild", level, check: POSSIBLE }) as const)),
    { action: "domesticate", check: checkOfTiles(tiles?.domesticate) },
  ];
}

export function sampleActionChecks(
  view: SeatedTribes,
  tileChoices: TileChoices = NO_TILE_CHOICES,
): ActionChecks {
  const units = view.tribes.find(({ seat }) => seat === view.seat)?.units ?? [];
  const partners = view.tribes.filter(({ seat }) => seat !== view.seat);
  return {
    ...NO_ACTION_CHECKS,
    units: units.map(({ at }) => ({
      unit: at,
      canAct: true,
      actions: unitActionsOf(
        view,
        tileChoices.units.find(({ unit }) => unit === at),
      ),
    })),
    exhaust: checkOfTiles(tileChoices.exhaust),
    recover: checkOfTiles(tileChoices.recover),
    endTurn: POSSIBLE,
    trades: partners.map(({ seat }) => ({ with: seat, check: POSSIBLE })),
  };
}
