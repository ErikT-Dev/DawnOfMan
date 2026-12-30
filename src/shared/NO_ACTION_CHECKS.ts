import type { ActionChecks } from "./ActionChecks";

export const NO_ACTION_CHECKS: ActionChecks = {
  units: [],
  exhaust: { kind: "refused", reason: "game_over" },
  recover: { kind: "refused", reason: "game_over" },
};
