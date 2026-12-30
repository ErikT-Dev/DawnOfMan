import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import { forageOptionFields } from "./forageOptionFields";
import type { ForageOptions } from "./ForageOptions";
import type { IntentButton } from "./IntentButton";
import { unitChecksAt } from "./unitChecksAt";
import { whyUnitCannot } from "./whyUnitCannot";
import { withMissingFoodPrice } from "./withMissingFoodPrice";

export function unitIntentsOf(
  view: PlayerView,
  at: HexKey,
  options: ForageOptions,
): ReadonlyArray<IntentButton> {
  function buttonsFor(checked: UnitActionCheck): ReadonlyArray<IntentButton> {
    const whyNot = whyUnitCannot(view, at, checked);
    switch (checked.action) {
      case "forage":
        return [
          {
            name: withMissingFoodPrice(view, "Forage the land", { type: "forage", at }),
            whyNot,
            intent: { type: "forage", at, ...forageOptionFields(view, at, options) },
          },
        ];
      case "hunt":
        return [{ name: "Hunt on this hex", whyNot, intent: { type: "hunt", at } }];
      case "train":
        return [{ name: "Train the unit", whyNot, intent: { type: "train", at } }];
      case "move":
      case "scout":
      case "attack":
      case "attack_settlement":
      case "create":
      case "build":
      case "upgrade":
      case "rebuild":
      case "domesticate":
        return [];
    }
  }
  return (unitChecksAt(view, at) ?? []).flatMap(buttonsFor);
}
