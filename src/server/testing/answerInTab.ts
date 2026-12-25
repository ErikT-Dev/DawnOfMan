import { expect } from "vitest";
import type { RoomTab } from "./RoomTab";

export async function answerInTab(
  tab: RoomTab,
  message: Readonly<Record<string, unknown>>,
): Promise<unknown> {
  const before = tab.received.length;
  tab.send({ actionId: crypto.randomUUID(), ...message });
  function answers(): ReadonlyArray<unknown> {
    return tab.received.slice(before).filter((received) => {
      return JSON.stringify(received).includes('"actionId"');
    });
  }
  await expect.poll(() => answers().length).toBe(1);
  return answers()[0];
}
