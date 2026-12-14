import { CHOICE_STEP_KINDS } from "./CHOICE_STEP_KINDS.ts";

export const SIMULATED_STEP_KINDS = [
  "out_of_turn",
  "stale_state",
  "repeated_action_id",
  "forged_token",
  "malformed",
  "wrong_protocol_version",
  "resync",
  ...CHOICE_STEP_KINDS,
] as const;
