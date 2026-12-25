import type { AccountId } from "../shared/AccountId";
import type { DayActions } from "./DayActions";

export function actionsTodayIn(
  { dayEndsAt, actions }: DayActions,
  account: AccountId,
  now: number,
): number {
  return dayEndsAt > now ? (actions[account] ?? 0) : 0;
}
