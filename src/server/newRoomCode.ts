import { ROOM_CODE_ALPHABET } from "./ROOM_CODE_ALPHABET";

const ROOM_CODE_LENGTH = 6;
const BYTE_VALUES = 256;
const FAIR_BYTE_LIMIT = BYTE_VALUES - (BYTE_VALUES % ROOM_CODE_ALPHABET.length);

function fairLetters(): ReadonlyArray<string> {
  return Array.from(crypto.getRandomValues(new Uint8Array(ROOM_CODE_LENGTH * 2)))
    .filter((byte) => byte < FAIR_BYTE_LIMIT)
    .map((byte) => ROOM_CODE_ALPHABET.charAt(byte % ROOM_CODE_ALPHABET.length));
}

export function newRoomCode(): string {
  const letters = fairLetters();
  return letters.length >= ROOM_CODE_LENGTH
    ? letters.slice(0, ROOM_CODE_LENGTH).join("")
    : newRoomCode();
}
