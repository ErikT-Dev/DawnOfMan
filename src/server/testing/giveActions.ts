import { endOfUtcDay } from "../endOfUtcDay";
import { accountIdOf } from "./accountIdOf";
import { changeSavedState } from "./changeSavedState";

export async function giveActions(id: string, name: string, count: number): Promise<void> {
  const dayActions = {
    dayEndsAt: endOfUtcDay(Date.now()),
    actions: { [await accountIdOf(name)]: count },
  };
  await changeSavedState(
    id,
    "json_set(state, '$.dayActions', json(?))",
    JSON.stringify(dayActions),
  );
}
