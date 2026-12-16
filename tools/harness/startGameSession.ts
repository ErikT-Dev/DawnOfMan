import * as v from "valibot";
import type { DriverSession } from "../../kit/tools/harness-runner/DriverSession.ts";
import type { ScenarioStep } from "../../kit/tools/harness-runner/ScenarioStep.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import { tribeViewOf } from "../../src/rules/tribeViewOf.ts";
import { createRoomMatch } from "../../src/server/createRoomMatch.ts";
import { handleRoomMessage } from "../../src/server/handleRoomMessage.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { MapHex } from "../../src/rules/MapHex.ts";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import type { WaitingChoice } from "../../src/shared/WaitingChoice.ts";
import type { ServerMessage } from "../../src/shared/ServerMessage.ts";
import { decksForThen } from "./decksForThen.ts";
import { clientMessageForStep } from "./clientMessageForStep.ts";
import type { GameStep } from "./GameStep.ts";
import { GIVEN_MATCH_SCHEMA } from "./GIVEN_MATCH_SCHEMA.ts";
import { hexesForThen } from "./hexesForThen.ts";
import { readGameStep } from "./readGameStep.ts";
import { tribesForThen } from "./tribesForThen.ts";
import { viewsForThen } from "./viewsForThen.ts";

const ACCOUNT_ID_SCHEMA = v.pipe(v.string(), v.brand("AccountId"));
const FORGED_TOKEN = "forged-token";

function tokenOf(seat: Seat): string {
  return `token-${String(seat)}`;
}

function isMatchUnchanged(before: RoomMatch, after: RoomMatch): boolean {
  return (
    JSON.stringify([before.state, before.players]) === JSON.stringify([after.state, after.players])
  );
}

function describeReply(reply: ServerMessage | undefined): unknown {
  return reply?.type === "rejected" ? reply.reason : reply?.type;
}

function mapHexForThen(hex: MapHex): Readonly<Record<string, unknown>> {
  return {
    at: hex.at,
    face_down: !hex.isFaceUp,
    hex: hex.hex,
    land: hex.land,
    forage: hex.forage,
    exhausted_by: hex.exhaustedBy ?? "none",
    recovered: hex.isRecovered,
  };
}

function pendingForThen(choice: WaitingChoice | null): unknown {
  return choice === null ? "none" : { kind: choice.kind, by: choice.by };
}

function stateValuesForThen(state: GameState): Readonly<Record<string, unknown>> {
  return {
    round: state.round,
    turn: state.turn,
    pending: pendingForThen(state.waitingChoice),
    deck_in_play: state.deckInPlay,
    cards_taken: state.cardsTaken,
    card_row: state.cardRow,
    discards: state.discards,
    events: state.events,
    event_deck: state.eventDeck,
    game_over: state.winners !== null,
    winners: state.winners ?? [],
  };
}

function readMatchThen(
  room: RoomMatch,
  views: ReadonlyMap<number, PlayerView>,
  field: string,
  expected: unknown,
): unknown {
  switch (field) {
    case "tribes":
      return tribesForThen(room.state.tribes.map(tribeViewOf), expected);
    case "hexes":
      return hexesForThen(room.state.hexes, expected, mapHexForThen);
    case "view":
      return viewsForThen(views, expected);
    case "decks":
      return decksForThen(room.state.decks, expected);
    default: {
      const values = stateValuesForThen(room.state);
      if (!(field in values)) {
        throw new Error(`the game driver does not handle then ${field} yet`);
      }
      return values[field];
    }
  }
}

export function startGameSession(given: Readonly<Record<string, unknown>>): DriverSession {
  const state = createStateFromGiven(v.parse(GIVEN_MATCH_SCHEMA, given));
  const seats = state.tribes.map((tribe) => tribe.seat);
  const members = seats.map((seat) => ({
    seat,
    account: v.parse(ACCOUNT_ID_SCHEMA, `account-${String(seat)}`),
  }));
  let room = createRoomMatch(state, members);
  const views = new Map<number, PlayerView>();
  const problems: Array<string> = [];
  let lastReply: ServerMessage | undefined;
  let messagesSent = 0;

  function accountOf(token: string): (typeof members)[number]["account"] | null {
    return members.find((member) => tokenOf(member.seat) === token)?.account ?? null;
  }

  function tokenFor(step: GameStep, seat: Seat): string {
    switch (step.token) {
      case "own":
        return tokenOf(seat);
      case "forged":
        return FORGED_TOKEN;
      case "other":
        return tokenOf(seats.find((other) => other !== seat) ?? seat);
    }
  }

  function send(step: GameStep): void {
    const seat = step.by ?? room.state.turn;
    messagesSent += 1;
    const raw = clientMessageForStep(step, {
      token: tokenFor(step, seat),
      actionId: step.action_id ?? `message-${String(messagesSent)}`,
      stateVersion: views.get(seat)?.stateVersion ?? 0,
    });
    const before = room;
    const outcome = handleRoomMessage(room, raw, accountOf);
    room = outcome.room;
    lastReply = outcome.reply;
    outcome.views.forEach(({ seat: receiver, message }) => views.set(receiver, message.view));
    if (outcome.reply.type === "view") {
      views.set(outcome.reply.view.seat, outcome.reply.view);
    }
    if (outcome.reply.type === "rejected" && !isMatchUnchanged(before, room)) {
      problems.push(`the rejected message ${raw} changed the match`);
    }
  }

  seats.forEach((seat) => {
    send({ ...readGameStep("resync"), by: seat });
  });
  lastReply = undefined;

  return {
    runStep: (step: ScenarioStep) => {
      send(readGameStep(step));
    },
    readThen: (field, expected) =>
      field === "rejected" ? describeReply(lastReply) : readMatchThen(room, views, field, expected),
    problems: () => problems,
  };
}
