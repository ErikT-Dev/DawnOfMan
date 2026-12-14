import type { ReportSection } from "../../kit/tools/harness-runner/ReportSection.ts";
import type { PlayedMatch } from "./PlayedMatch.ts";

function totalOf(played: ReadonlyArray<PlayedMatch>, pick: (entry: PlayedMatch) => number): string {
  return String(played.reduce((sum, entry) => sum + pick(entry), 0));
}

function rowOf(label: string, played: ReadonlyArray<PlayedMatch>): string {
  return `<tr><td>${label}</td><td>${String(played.length)}</td><td>${totalOf(played, ({ match }) => match.steps)}</td><td>${totalOf(played, ({ match }) => match.roundsCompleted)}</td><td>${totalOf(played, ({ match }) => match.accepted)}</td><td>${totalOf(played, ({ match }) => match.rejected)}</td></tr>`;
}

export function simulationReport(
  matches: ReadonlyArray<PlayedMatch>,
  session: PlayedMatch,
): ReportSection {
  const byPlayers = [2, 3, 4].map((players) =>
    rowOf(
      `${String(players)} players, random bots and hostile steps`,
      matches.filter(({ options }) => options.players === players),
    ),
  );
  return {
    title: "Simulator",
    html: `<p>Seeded matches played through the room's message handling and its save, every measured invariant checked after every step.</p><table><thead><tr><th>Matches</th><th>Played</th><th>Steps</th><th>Rounds completed</th><th>Accepted</th><th>Rejected</th></tr></thead><tbody>${[...byPlayers, rowOf("A 4-player session for the budgets", [session])].join("")}</tbody></table>`,
  };
}
