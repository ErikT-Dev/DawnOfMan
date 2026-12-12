import { apply } from "../../src/rules/apply.ts";
import { createMatch } from "../../src/rules/createMatch.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { PLAYER_COUNTS } from "../../src/rules/PLAYER_COUNTS.ts";
import type { LoggedAction } from "../../src/server/LoggedAction.ts";
import type { MatchSetup } from "../../src/server/MatchSetup.ts";
import type { Result } from "../../src/shared/Result.ts";

export function replayMatch(
  seed: number,
  setup: MatchSetup,
  actionLog: ReadonlyArray<LoggedAction>,
): Result<GameState, string> {
  const players = PLAYER_COUNTS.find((count) => count === setup.seats.length);
  if (players === undefined) {
    return { ok: false, error: `the setup has ${String(setup.seats.length)} seats` };
  }
  let { state } = createMatch(players, seed);
  for (const [position, { action }] of actionLog.entries()) {
    const result = apply(state, action);
    if (!result.ok) {
      return { ok: false, error: `action ${String(position + 1)} was rejected: ${result.error}` };
    }
    state = result.value;
  }
  return { ok: true, value: state };
}
