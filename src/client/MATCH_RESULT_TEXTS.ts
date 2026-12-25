import type { TribeResult } from "../shared/TribeResult";

export const MATCH_RESULT_TEXTS: Readonly<Record<TribeResult["result"], string>> = {
  won: "Won",
  lost: "Lost",
  left: "Left",
};
