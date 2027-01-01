import { DISCOVERY_DECKS } from "../../src/shared/DISCOVERY_DECKS.ts";
import type { GameIntent } from "../../src/shared/GameIntent.ts";
import type { HexKey } from "../../src/shared/HexKey.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import { RESOURCES } from "../../src/shared/RESOURCES.ts";
import type { TribeView } from "../../src/shared/TribeView.ts";
import type { ActionMessageParts } from "./ActionMessageParts.ts";
import type { ChoiceStepKind } from "./ChoiceStepKind.ts";
import { heldViewOf } from "./heldViewOf.ts";
import { intentStep } from "./intentStep.ts";
import type { SimulatedStep } from "./SimulatedStep.ts";
import type { StepContext } from "./StepContext.ts";

function tribeOf(view: PlayerView, parts: ActionMessageParts): TribeView | undefined {
  return view.tribes.find((tribe) => tribe.seat === parts.seat);
}

function offeredPath(view: PlayerView, tribe: TribeView | undefined): ReadonlyArray<HexKey> {
  const choice = view.waitingChoice;
  const offered = choice?.kind === "escape" ? choice.paths[0] : undefined;
  return offered ?? tribe?.units.slice(0, 1).map(({ at }) => at) ?? [];
}

function pathNotOffered(view: PlayerView, tribe: TribeView | undefined): ReadonlyArray<HexKey> {
  const choice = view.waitingChoice;
  return choice?.kind === "escape"
    ? [choice.at]
    : (tribe?.units.slice(0, 1).map(({ at }) => at) ?? []);
}

function escapeIntent(path: ReadonlyArray<HexKey>): GameIntent | undefined {
  return path.length === 0 ? undefined : { type: "escape", path };
}

function loseUnitWithoutUnit(
  view: PlayerView,
  tribe: TribeView | undefined,
): GameIntent | undefined {
  const ownPlaces = tribe?.units.map(({ at }) => at) ?? [];
  const hex = view.hexes.find(({ at }) => !ownPlaces.includes(at));
  return hex === undefined ? undefined : { type: "lose_unit", at: hex.at };
}

function cardNotInRow(view: PlayerView): GameIntent | undefined {
  const card = DISCOVERY_DECKS.flat().find(({ card }) => !view.cardRow.includes(card));
  return card === undefined ? undefined : { type: "take_card", card: card.card };
}

function discoveryNotHeld(tribe: TribeView | undefined): GameIntent | undefined {
  const heldCards = tribe?.cards.map(({ card }) => card) ?? [];
  const tech = DISCOVERY_DECKS.flat().find(({ card }) => !heldCards.includes(card))?.techs[0];
  return tech === undefined ? undefined : { type: "discover", techs: [tech.name] };
}

function hostileIntent(
  kind: ChoiceStepKind,
  turnView: PlayerView,
  turnTribe: TribeView | undefined,
): GameIntent | undefined {
  switch (kind) {
    case "box_already_marked": {
      const box = turnTribe?.markedBoxes[0];
      return box === undefined ? undefined : { type: "spend_experience", box };
    }
    case "make_room_not_held": {
      const makeRoom = RESOURCES.find((resource) => turnTribe?.resources[resource] === 0);
      return makeRoom === undefined ? undefined : { type: "make_room", makeRoom };
    }
    case "lose_unit_by_other_seat": {
      const unit = turnTribe?.units[0];
      return unit === undefined ? undefined : { type: "lose_unit", at: unit.at };
    }
    case "lose_unit_without_unit":
      return loseUnitWithoutUnit(turnView, turnTribe);
    case "escape_by_other_seat":
      return escapeIntent(offeredPath(turnView, turnTribe));
    case "escape_off_path":
      return escapeIntent(pathNotOffered(turnView, turnTribe));
    case "card_not_in_row":
      return cardNotInRow(turnView);
    case "discovery_not_held":
      return discoveryNotHeld(turnTribe);
  }
}

export function choiceHostileStep(
  context: StepContext,
  kind: ChoiceStepKind,
  turn: ActionMessageParts,
  other: ActionMessageParts,
): SimulatedStep | undefined {
  const turnView = heldViewOf(context, turn);
  const intent = hostileIntent(kind, turnView, tribeOf(turnView, turn));
  if (intent === undefined) {
    return undefined;
  }
  return kind === "lose_unit_by_other_seat" || kind === "escape_by_other_seat"
    ? intentStep(context, other, intent, " (for another seat)")
    : intentStep(context, turn, intent, ` (${kind.replaceAll("_", " ")})`);
}
