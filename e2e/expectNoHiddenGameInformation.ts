import { isDeepStrictEqual } from "node:util";
import { expect } from "@playwright/test";
import type { GameState } from "../src/rules/GameState";
import { parseServerMessage } from "../src/shared/parseServerMessage";
import type { ServerMessage } from "../src/shared/ServerMessage";
import { findLeaks } from "../tools/simulator/findLeaks";

type HiddenGameInformation = {
  readonly state: GameState;
  readonly seed: number;
  readonly otherTokens: ReadonlyArray<string>;
};

function messagesFrom(frames: ReadonlyArray<string>): ReadonlyArray<ServerMessage> {
  const unreadable = frames.filter((frame) => !parseServerMessage(frame).ok);
  const beyondSchema = frames.filter((frame) => {
    const message = parseServerMessage(frame);
    return message.ok && !isDeepStrictEqual(JSON.parse(frame), message.value);
  });
  expect({ unreadable, beyondSchema }).toEqual({ unreadable: [], beyondSchema: [] });
  return frames.flatMap((frame) => {
    const message = parseServerMessage(frame);
    return message.ok ? [message.value] : [];
  });
}

export function expectNoHiddenGameInformation(
  frames: ReadonlyArray<string>,
  hidden: HiddenGameInformation,
): void {
  const messages = messagesFrom(frames);
  const seat = messages.find((message) => message.type === "view")?.view.seat;
  expect(seat).toBeDefined();
  const leaks =
    seat === undefined
      ? []
      : messages.flatMap((message) => findLeaks(message, { ...hidden, seat }));
  expect(leaks).toEqual([]);
}
