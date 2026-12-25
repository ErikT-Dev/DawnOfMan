import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { cardRowAfterTaking } from "./cardRowAfterTaking";
import { changeTribe } from "./changeTribe";
import type { GameState } from "./GameState";
import { holdingPlacesOf } from "./holdingPlacesOf";
import { receiveDiscoveryCard } from "./receiveDiscoveryCard";
import { TAKE_CARD_COST } from "../shared/TAKE_CARD_COST";
import type { TakeCardAction } from "./TakeCardAction";
import type { Tribe } from "./Tribe";

function takingTribe(tribe: Tribe, action: TakeCardAction): Result<Tribe, ReasonCode> {
  if (tribe.cards.length >= holdingPlacesOf(tribe)) {
    return { ok: false, error: "holding_places_full" };
  }
  if (tribe.influence < TAKE_CARD_COST.influence) {
    return { ok: false, error: "cannot_pay" };
  }
  const paid = { ...tribe, influence: tribe.influence - TAKE_CARD_COST.influence };
  return receiveDiscoveryCard(paid, action.card, action.makeRoom);
}

export function takeCard(state: GameState, action: TakeCardAction): Result<GameState, ReasonCode> {
  if (!state.cardRow.includes(action.card)) {
    return { ok: false, error: "card_not_available" };
  }
  const taken = changeTribe(state, action.by, (tribe) => takingTribe(tribe, action));
  return taken.ok
    ? { ok: true, value: { ...taken.value, ...cardRowAfterTaking(taken.value, action.card) } }
    : taken;
}
