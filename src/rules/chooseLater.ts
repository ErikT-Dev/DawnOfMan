import type { HeldCard } from "../shared/HeldCard";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import type { ChooseLaterAction } from "./ChooseLaterAction";
import type { GameState } from "./GameState";
import { gatheringOptionsOf } from "./gatheringOptionsOf";
import { GATHERING_EFFECT } from "../shared/GATHERING_EFFECT";
import { techNamed } from "./techNamed";
import type { Tribe } from "./Tribe";

function choiceMadeOn(card: HeldCard, action: ChooseLaterAction): HeldCard {
  return { ...card, chosen: { ...card.chosen, [action.tech]: action.choice } };
}

function choosingTribe(
  tribe: Tribe,
  action: ChooseLaterAction,
  tribes: ReadonlyArray<Tribe>,
): Result<Tribe, ReasonCode> {
  const held = [...tribe.cards, ...tribe.complete].find((card) => card.discovered.includes(action.tech));
  if (held === undefined || techNamed(action.tech)?.effect !== GATHERING_EFFECT) {
    return { ok: false, error: "invalid_choice" };
  }
  if (held.chosen[action.tech] !== undefined) {
    return { ok: false, error: "limit_reached" };
  }
  if (!gatheringOptionsOf(tribe, tribes).includes(action.choice)) {
    return { ok: false, error: "invalid_choice" };
  }
  return {
    ok: true,
    value: {
      ...tribe,
      cards: tribe.cards.map((card) => (card === held ? choiceMadeOn(card, action) : card)),
      complete: tribe.complete.map((card) => (card === held ? choiceMadeOn(card, action) : card)),
    },
  };
}

export function chooseLater(state: GameState, action: ChooseLaterAction): Result<GameState, ReasonCode> {
  return changeTribe(state, action.by, (tribe) => choosingTribe(tribe, action, state.tribes));
}
