import { hexOf } from "./hexOf";

export function randomHex(byteCount: number): string {
  return hexOf(crypto.getRandomValues(new Uint8Array(byteCount)));
}
