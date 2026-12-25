import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import type { GameState } from "./GameState";
import { holdingPlacesOf } from "./holdingPlacesOf";
import { receiveDiscoveryCard } from "./receiveDiscoveryCard";
import { STEAL_CARD_COST } from "../shared/STEAL_CARD_COST";
import type { StealCardAction } from "./StealCardAction";
import type { Tribe } from "./Tribe";

function findOwner(state: GameState, action: StealCardAction): Tribe | undefined {
  return state.tribes.find(
    (tribe) =>
      tribe.seat !== action.by &&
      tribe.cards.some(({ card, discovered }) => card === action.card && discovered.length === 0),
  );
}

function stealingTribe(
  thief: Tribe,
  owner: Tribe,
  action: StealCardAction,
): Result<Tribe, ReasonCode> {
  if (thief.cards.length >= holdingPlacesOf(thief)) {
    return { ok: false, error: "holding_places_full" };
  }
  const cost = STEAL_CARD_COST.influence + owner.unspentInfluence;
  if (thief.influence < cost) {
    return { ok: false, error: "cannot_pay" };
  }
  return receiveDiscoveryCard({ ...thief, influence: thief.influence - cost }, action.card, action.makeRoom);
}

export function stealCard(state: GameState, action: StealCardAction): Result<GameState, ReasonCode> {
  const owner = findOwner(state, action);
  if (owner === undefined) {
    return { ok: false, error: "card_not_available" };
  }
  const stolen = changeTribe(state, action.by, (thief) => stealingTribe(thief, owner, action));
  return stolen.ok
    ? changeTribe(stolen.value, owner.seat, (tribe) => ({
        ok: true,
        value: { ...tribe, cards: tribe.cards.filter(({ card }) => card !== action.card) },
      }))
    : stolen;
}
