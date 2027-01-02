import type { ActionCheck } from "../ActionCheck";
import type { ActionChecks } from "../ActionChecks";
import { EXPERIENCE_BOXES } from "../EXPERIENCE_BOXES";
import { SPIRIT_GUIDANCES } from "../SPIRIT_GUIDANCES";
import { TRADITION_TIMES } from "../TRADITION_TIMES";
import { TRADITIONS } from "../TRADITIONS";
import type { ActionCheckedView } from "./ActionCheckedView";
import type { UnitActionCheck } from "../UnitActionCheck";
import type { UnitTileChoices } from "../UnitTileChoices";

const POSSIBLE: ActionCheck = { kind: "possible" };

function checkOfTiles(tiles: ReadonlyArray<unknown> = []): ActionCheck {
  return tiles.length > 0 ? POSSIBLE : { kind: "refused", reason: "no_target" };
}

function checkOfLimit(isReached: boolean): ActionCheck {
  return isReached ? { kind: "refused", reason: "limit_reached" } : POSSIBLE;
}

function attackChecksOf(
  { seat, tribes }: ActionCheckedView,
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
  view: ActionCheckedView,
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

export function sampleActionChecks(view: ActionCheckedView): ActionChecks {
  const { stealPrices, tileChoices } = view.own;
  const tribe = view.tribes.find(({ seat }) => seat === view.seat);
  const { units = [], abilities = [], masterTargets = [], tradeResources = [] } = tribe ?? {};
  const partners = view.tribes.filter(({ seat }) => seat !== view.seat);
  return {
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
    undo: POSSIBLE,
    takeCards: view.cardRow.map((card) => ({ card, check: POSSIBLE })),
    stealCards: stealPrices.map(({ card }) => ({ card, check: POSSIBLE })),
    discover: POSSIBLE,
    master: checkOfTiles(masterTargets),
    traditions: TRADITIONS.map((tradition) => ({
      tradition,
      check:
        tradition === "Choose home terrain"
          ? checkOfTiles(tileChoices.homeTerrain)
          : checkOfLimit(tribe?.traditions[tradition] === TRADITION_TIMES[tradition]),
    })),
    spiritGuidances: SPIRIT_GUIDANCES.map((number) => ({
      number,
      check: checkOfLimit(tribe?.spiritGuidance.includes(number) ?? false),
    })),
    influenceToCraft: POSSIBLE,
    experienceBoxes: EXPERIENCE_BOXES.map((box) => ({ box, check: POSSIBLE })),
    clearMarks: POSSIBLE,
    trades: partners.map(({ seat }) => ({
      with: seat,
      checksByResourcesTaken: [POSSIBLE, ...tradeResources.map(() => POSSIBLE)],
    })),
    abilities: abilities.map(({ kind, tech }) => ({ kind, tech, check: POSSIBLE })),
  };
}
