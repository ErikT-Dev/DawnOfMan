import { hexOf } from "./hexOf";
import type { PasswordCost } from "./PasswordCost";

const HASH_BITS = 256;

export async function derivePasswordHash(
  password: string,
  salt: string,
  { rounds, iterationsPerRound }: PasswordCost,
): Promise<string> {
  const encoder = new TextEncoder();
  const algorithm = {
    name: "PBKDF2",
    hash: "SHA-256",
    salt: encoder.encode(salt),
    iterations: iterationsPerRound,
  };
  let derived = encoder.encode(password.normalize("NFKC"));
  for (let round = 0; round < rounds; round += 1) {
    const key = await crypto.subtle.importKey("raw", derived, "PBKDF2", false, ["deriveBits"]);
    derived = new Uint8Array(await crypto.subtle.deriveBits(algorithm, key, HASH_BITS));
  }
  return hexOf(derived);
}
