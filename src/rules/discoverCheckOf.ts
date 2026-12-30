import type { ActionCheck } from "../shared/ActionCheck";
import { DISCOVER_COST } from "../shared/DISCOVER_COST";
import { checkOfAttempt } from "./checkOfAttempt";
import { discoverTechs } from "./discoverTechs";
import { findTurnRejection } from "./findTurnRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import type { GameState } from "./GameState";
import { gatheringOptionsOf } from "./gatheringOptionsOf";
import { techChoiceOptionsOf } from "./techChoiceOptionsOf";
import { techsLeftOn } from "./techsLeftOn";
import type { Tribe } from "./Tribe";

export function discoverCheckOf(state: GameState, tribe: Tribe): ActionCheck {
  const by = tribe.seat;
  const turnRefusal = firstRefusalOf([findTurnRejection(state, by)]);
  const [tech] = tribe.cards.flatMap(techsLeftOn);
  if (turnRefusal !== undefined || tech === undefined) {
    return turnRefusal ?? { kind: "refused", reason: "no_target" };
  }
  const [option] = techChoiceOptionsOf(tech, gatheringOptionsOf(tribe, state.tribes));
  const choices = option === undefined ? {} : { [tech.name]: option };
  return checkOfAttempt(tribe, {
    result: discoverTechs(state, { type: "discover", by, techs: [tech.name], choices }),
    price: { Idea: -DISCOVER_COST.idea, Action: -DISCOVER_COST.action },
  });
}
