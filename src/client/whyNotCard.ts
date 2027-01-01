import type { CardCheck } from "../shared/CardCheck";
import { MATCH_OVER } from "./MATCH_OVER";
import { whyNotText } from "./whyNotText";

export function whyNotCard(checks: ReadonlyArray<CardCheck>, card: number): string | null {
  return whyNotText(checks.find((candidate) => candidate.card === card)?.check ?? MATCH_OVER);
}
