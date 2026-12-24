import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import { secondsForThen } from "./secondsForThen.ts";

const MS_PER_SECOND = 1000;

function timeBankForThen(tribe: unknown, expected: unknown, realMs: number): unknown {
  if (!isRecord(tribe) || !isRecord(expected) || typeof tribe["time_bank"] !== "number") {
    return tribe;
  }
  const shownMs = tribe["time_bank"] * MS_PER_SECOND;
  return {
    ...tribe,
    time_bank: secondsForThen(shownMs, expected["time_bank"], { from: -realMs, to: 0 }),
  };
}

export function timeBanksForThen(tribes: unknown, expected: unknown, realMs: number): unknown {
  if (!isRecord(tribes) || !isRecord(expected)) {
    return tribes;
  }
  return Object.fromEntries(
    Object.entries(tribes).map(([seat, tribe]) => [
      seat,
      timeBankForThen(tribe, expected[seat], realMs),
    ]),
  );
}
