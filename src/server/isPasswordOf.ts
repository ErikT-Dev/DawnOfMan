import { derivePasswordHash } from "./derivePasswordHash";
import { PASSWORD_COST } from "./PASSWORD_COST";

const SALT_WITHOUT_ACCOUNT = "0".repeat(32);

const STORED_HASH =
  /^pbkdf2-sha256:(?<rounds>\d+)x(?<iterationsPerRound>\d+):(?<salt>[0-9a-f]{32}):(?<hash>[0-9a-f]{64})$/u;

export async function isPasswordOf(password: string, storedHash: string | null): Promise<boolean> {
  if (storedHash === null) {
    await derivePasswordHash(password, SALT_WITHOUT_ACCOUNT, PASSWORD_COST);
    return false;
  }
  const { rounds, iterationsPerRound, salt, hash } = STORED_HASH.exec(storedHash)?.groups ?? {};
  if (salt === undefined || hash === undefined) {
    throw new Error("a stored password hash has an unknown form");
  }
  const derived = await derivePasswordHash(password, salt, {
    rounds: Number(rounds),
    iterationsPerRound: Number(iterationsPerRound),
  });
  const encoder = new TextEncoder();
  return crypto.subtle.timingSafeEqual(encoder.encode(derived), encoder.encode(hash));
}
