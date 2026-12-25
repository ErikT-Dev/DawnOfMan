import { afterEach, describe, expect, it, vi } from "vitest";
import { newRoomCode } from "./newRoomCode";
import { ROOM_CODE_ALPHABET } from "./ROOM_CODE_ALPHABET";
import { makeGuestToken } from "./testing/makeGuestToken";
import { roomOfReply } from "./testing/roomOfReply";
import { sendAs } from "./testing/sendAs";

const CODES_MADE = 10_000;
const ALLOWED_CODE = /^[A-HJKMNP-Z2-9]{6}$/u;
const RANDOM_BYTES_OF_A_CODE = 12;

function drawTheSameCodeTwice(code: string): () => number {
  const draw = crypto.getRandomValues.bind(crypto);
  let timesDrawn = 0;
  vi.spyOn(crypto, "getRandomValues").mockImplementation((array) => {
    const drawn = draw(array);
    if (drawn instanceof Uint8Array && drawn.length === RANDOM_BYTES_OF_A_CODE && timesDrawn < 2) {
      timesDrawn += 1;
      drawn.set(Array.from(code, (letter) => ROOM_CODE_ALPHABET.indexOf(letter)));
    }
    return drawn;
  });
  return () => timesDrawn;
}

async function codeOfRoomMadeBy(username: string): Promise<string> {
  const token = await makeGuestToken(username);
  const { reply } = await sendAs(token, "create_room", { isPublic: false, size: 2 });
  return roomOfReply(reply).code;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("room codes", () => {
  it("have 6 characters and never O, 0, I, 1 or L, over 10,000 codes", () => {
    const codes = Array.from({ length: CODES_MADE }, newRoomCode);

    expect(codes.filter((code) => !ALLOWED_CODE.test(code))).toEqual([]);
    expect(new Set(codes.join("")).size).toBe(ROOM_CODE_ALPHABET.length);
  });

  it("are drawn again when another room has the code", async () => {
    const taken = await codeOfRoomMadeBy("Taken1");
    const timesDrawn = drawTheSameCodeTwice(taken);

    const code = await codeOfRoomMadeBy("Taken2");

    expect(timesDrawn()).toBe(2);
    expect(code).toMatch(ALLOWED_CODE);
    expect(code).not.toBe(taken);
  });
});
