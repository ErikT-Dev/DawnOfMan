import { pickAtRandom } from "../../src/rules/pickAtRandom.ts";
import type { AccountId } from "../../src/shared/AccountId.ts";
import type { CloseVote } from "../../src/server/CloseVote.ts";
import { connectedOthersOf } from "../../src/server/connectedOthersOf.ts";
import { playersStillIn } from "../../src/server/playersStillIn.ts";
import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import type { SimulationRun } from "./SimulationRun.ts";

function seatTextOf(run: SimulationRun, account: AccountId): string {
  const player = run.memory.room.players.find((candidate) => candidate.account === account);
  return `seat ${String(player?.seat)}`;
}

function callAtRandom(run: SimulationRun): string {
  const { room } = run.memory;
  const caller = pickAtRandom(playersStillIn(room), run.closingRng)?.account;
  if (caller === undefined) {
    throw new Error("a running match has no player to call a close vote");
  }
  const refusal = run.closeVotes.call(
    { caller, round: room.state.round, asked: connectedOthersOf(room, caller) },
    run.now,
  );
  if (refusal !== null) {
    return `${seatTextOf(run, caller)} calls a close vote (${refusal})`;
  }
  run.tally = { ...run.tally, closeVotesCalled: run.tally.closeVotesCalled + 1 };
  return `${seatTextOf(run, caller)} calls a close vote`;
}

function answerAtRandom(run: SimulationRun, { asked, accepted }: CloseVote): string {
  const waiting = asked.filter((account) => !accepted.includes(account));
  const answerer = pickAtRandom(waiting, run.closingRng);
  if (answerer === undefined) {
    throw new Error("an open close vote waits for nobody");
  }
  const answer = run.closingRng() < SIMULATION_COUNTS.closeVoteYesShare ? "yes" : "no";
  run.closeVotes.answer(answerer, answer, run.now);
  return `${seatTextOf(run, answerer)} answers ${answer} to the close vote`;
}

export function callOrAnswerCloseVote(run: SimulationRun): string {
  const vote = run.closeVotes.current(run.now);
  return vote === null ? callAtRandom(run) : answerAtRandom(run, vote);
}
