import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { AbilityEffect } from "./AbilityEffect";
import { changeTribe } from "./changeTribe";
import { gainCraft } from "./gainCraft";
import type { GameState } from "./GameState";
import { holdingPlacesOf } from "./holdingPlacesOf";
import { receiveDiscoveryCard } from "./receiveDiscoveryCard";
import type { Tribe } from "./Tribe";
import type { UseAbilityAction } from "./UseAbilityAction";
import { withAbilityUsed } from "./withAbilityUsed";

function drawingTribe(
  tribe: Tribe,
  card: number | undefined,
  craft: number,
  action: UseAbilityAction,
): Result<Tribe, ReasonCode> {
  if (tribe.abilitiesUsed.includes(action.tech) || tribe.tradedWith.length > 0) {
    return { ok: false, error: "limit_reached" };
  }
  if (tribe.cards.length >= holdingPlacesOf(tribe)) {
    return { ok: false, error: "holding_places_full" };
  }
  if (card === undefined) {
    return { ok: false, error: "card_not_available" };
  }
  const received = receiveDiscoveryCard(tribe, card, action.makeRoom);
  return received.ok
    ? { ok: true, value: withAbilityUsed(gainCraft(received.value, craft), action.tech) }
    : received;
}

export function drawDiscoveryCard(
  state: GameState,
  ability: Extract<AbilityEffect, { readonly kind: "draw_card" }>,
  action: UseAbilityAction,
): Result<GameState, ReasonCode> {
  const [card, ...deckLeft] = state.decks[state.deckInPlay] ?? [];
  const drawn = changeTribe(state, action.by, (tribe) =>
    drawingTribe(tribe, card, ability.craft, action),
  );
  return drawn.ok
    ? {
        ok: true,
        value: {
          ...drawn.value,
          decks: state.decks.map((cards, age) => (age === state.deckInPlay ? deckLeft : cards)),
        },
      }
    : drawn;
}
