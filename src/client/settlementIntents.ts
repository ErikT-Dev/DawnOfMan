import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { SETTLEMENT_LEVELS } from "../shared/SETTLEMENT_LEVELS";
import type { IntentButton } from "./IntentButton";
import { settlementOnHex } from "./settlementOnHex";

function upgradeButtons(view: PlayerView, at: HexKey, helper: HexKey): IntentButton[] {
  const found = settlementOnHex(view, at);
  if (found === null || found.seat !== view.seat) {
    return [];
  }
  const next = SETTLEMENT_LEVELS[SETTLEMENT_LEVELS.indexOf(found.settlement.level) + 1];
  return next === undefined
    ? []
    : [{ name: `Upgrade to a ${next}`, intent: { type: "upgrade", at, helper } }];
}

export function settlementIntents(view: PlayerView, at: HexKey, helper: HexKey): IntentButton[] {
  if (settlementOnHex(view, at) !== null) {
    return upgradeButtons(view, at, helper);
  }
  const lost = view.tribes.find((tribe) => tribe.seat === view.seat)?.lostSettlements ?? [];
  return [
    { name: "Build a settlement", intent: { type: "build", at, helper } },
    ...lost.map((level): IntentButton => ({
      name: `Rebuild a ${level}`,
      intent: { type: "rebuild", at, helper, level },
    })),
  ];
}
