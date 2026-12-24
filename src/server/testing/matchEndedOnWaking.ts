import { endMatchOnWaking } from "./endMatchOnWaking";
import { matchInItsLastTurn } from "./matchInItsLastTurn";

export async function matchEndedOnWaking(
  first: string,
  second: string,
): ReturnType<typeof matchInItsLastTurn> {
  const match = await matchInItsLastTurn(first, second);
  await endMatchOnWaking(match.id);
  return match;
}
