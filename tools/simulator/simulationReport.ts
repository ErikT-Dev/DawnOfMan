import type { ReportSection } from "../../kit/tools/harness-runner/ReportSection.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";
import { HIBERNATION_IDLE_MS } from "./HIBERNATION_IDLE_MS.ts";
import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import { totalCardTally } from "./totalCardTally.ts";
import { totalTally } from "./totalTally.ts";

const MS_PER_SECOND = 1000;

function totalOf(played: ReadonlyArray<PlayedMatch>, pick: (entry: PlayedMatch) => number): string {
  return String(played.reduce((sum, entry) => sum + pick(entry), 0));
}

function rowOf(label: string, played: ReadonlyArray<PlayedMatch>): string {
  return `<tr><td>${label}</td><td>${String(played.length)}</td><td>${totalOf(played, ({ match }) => match.steps)}</td><td>${totalOf(played, ({ match }) => match.roundsCompleted)}</td><td>${totalOf(played, ({ match }) => match.accepted)}</td><td>${totalOf(played, ({ match }) => match.rejected)}</td></tr>`;
}

function unlockedTallyOf(matches: ReadonlyArray<PlayedMatch>): string {
  const unlocked = matches.filter(({ options }) => options.start === "everything_unlocked");
  const { attacks, escapes, trades } = totalTally(unlocked);
  return `<p>A third of the random matches start with every part unlocked, each tribe with a [Warrior], Strength 1, resources for an attack and for mastering, and an age 1 card with two of its techs discovered. In those ${String(unlocked.length)} matches the bots made ${String(attacks)} attacks, ${String(escapes)} escapes and ${String(trades)} trades.</p>`;
}

function laterAgeTallyOf(matches: ReadonlyArray<PlayedMatch>): string {
  const laterAge = matches.filter(({ options }) => options.start === "later_age");
  return `<p>A third of the random matches (${String(laterAge.length)}) start later: a seeded deck from age 0 to 5 is in play with 2 cards left after the row, the earlier decks are discarded, and each tribe has a complete card of the age before (with that age's parts unlocked and its ages mastered) and a card of the deck's age or the next with two of its techs discovered.</p>`;
}

function settledTextOf(matches: ReadonlyArray<PlayedMatch>): string {
  const settled = matches.filter(({ options }) => options.start === "settled");
  return `<p>${String(settled.length)} more matches start with a settlement on the map, a lost one and a choice of Gathering left for later.</p>`;
}

function cardTallyOf(matches: ReadonlyArray<PlayedMatch>): string {
  const {
    cardsTaken,
    techsDiscovered,
    cardsCompleted,
    agesMastered,
    partsUnlockedByAges,
    decksIntoPlay,
    agesSkipped,
    highestAge,
  } = totalCardTally(matches);
  return `<p>Over all ${String(matches.length)} matches the bots took ${String(cardsTaken)} discovery cards, discovered ${String(techsDiscovered)} techs, completed ${String(cardsCompleted)} cards and mastered ${String(agesMastered)} ages, which unlocked ${String(partsUnlockedByAges)} parts; the next deck came into play ${String(decksIntoPlay)} times, tribes skipped an age ${String(agesSkipped)} times, and the highest age a tribe moved into was ${String(highestAge)}.</p>`;
}

function endTallyOf(toEnd: ReadonlyArray<PlayedMatch>, all: ReadonlyArray<PlayedMatch>): string {
  const ended = toEnd.filter(({ match }) => match.hasEnded);
  const mostRounds = Math.max(0, ...toEnd.map(({ match }) => match.roundsPlayed));
  const {
    settlementsBuilt,
    traditionsAdopted,
    healthPaidForFood,
    playersLeft,
    closeVotesCalled,
    closeVotesRunOut,
    matchesClosed,
    matchesContinued,
    playersLeftWhileClosed,
  } = totalTally(all);
  return `<p>${String(ended.length)} of the ${String(toEnd.length)} matches played from the dealt start to their end ended, the longest after ${String(mostRounds)} rounds. Over all matches the bots built ${String(settlementsBuilt)} settlements and adopted ${String(traditionsAdopted)} traditions, ${String(healthPaidForFood)} times an action took Health for missing Food, and ${String(playersLeft)} players left their match, ${String(playersLeftWhileClosed)} of them while it was closed. They called ${String(closeVotesCalled)} close votes, of which ${String(closeVotesRunOut)} ran out of time; ${String(matchesClosed)} times a match was closed and ${String(matchesContinued)} times it was continued. ${totalOf(all, ({ match }) => match.typesTakenBack.length)} actions were taken back with Undo, each kind that is seldom played also by trying it and taking it back.</p>`;
}

function timeTallyOf(played: ReadonlyArray<PlayedMatch>, session: PlayedMatch): string {
  const turns = totalOf(played, ({ match }) => match.timeTally.turns);
  const turnTimeOuts = totalOf(played, ({ match }) => match.timeTally.turnTimeOuts);
  const choiceTimeOuts = totalOf(played, ({ match }) => match.timeTally.choiceTimeOuts);
  const alarmWrites = totalOf(played, ({ match }) => match.timeTally.alarmWrites);
  return `<p>Bots take 1 to ${String(SIMULATION_COUNTS.longestThinkMs / MS_PER_SECOND)} seconds per step (1 to ${String(SIMULATION_COUNTS.sessionLongestThinkMs / MS_PER_SECOND)} in the session, its 300 actions about 2 hours apart in all) and now and then leave a turn or a choice until its time runs out. Over all matches ${turns} turns ran, ${turnTimeOuts} turns and ${choiceTimeOuts} choices ran out of time, and the room's alarm changed ${alarmWrites} times. The session's room was awake ${String(Math.round(session.match.timeTally.awakeMs / MS_PER_SECOND))} seconds, counting ${String(HIBERNATION_IDLE_MS / MS_PER_SECOND)} seconds after every message and alarm run before it hibernates.</p>`;
}

export function simulationReport(
  matches: ReadonlyArray<PlayedMatch>,
  toEnd: ReadonlyArray<PlayedMatch>,
  session: PlayedMatch,
): ReportSection {
  const byPlayers = [2, 3, 4].map((players) =>
    rowOf(
      `${String(players)} players, random bots and hostile steps`,
      matches.filter(({ options }) => options.players === players),
    ),
  );
  const toEndRows = [2, 3, 4].map((players) =>
    rowOf(
      `${String(players)} players, played to the end`,
      toEnd.filter(({ options }) => options.players === players),
    ),
  );
  return {
    title: "Simulator",
    html: `<p>Seeded matches played through the room's message handling and its save, every measured invariant checked after every step.</p><table><thead><tr><th>Matches</th><th>Played</th><th>Steps</th><th>Rounds completed</th><th>Accepted</th><th>Rejected</th></tr></thead><tbody>${[...byPlayers, ...toEndRows, rowOf("A 4-player session for the budgets", [session])].join("")}</tbody></table>${endTallyOf(toEnd, [...matches, ...toEnd])}${unlockedTallyOf(matches)}${laterAgeTallyOf(matches)}${settledTextOf(matches)}${cardTallyOf(matches)}${timeTallyOf([...matches, ...toEnd, session], session)}`,
  };
}
