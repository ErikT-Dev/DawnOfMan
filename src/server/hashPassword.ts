import { derivePasswordHash } from "./derivePasswordHash";
import { PASSWORD_COST } from "./PASSWORD_COST";
import { randomHex } from "./randomHex";

const SALT_BYTES = 16;

export async function hashPassword(password: string): Promise<string> {
  const { rounds, iterationsPerRound } = PASSWORD_COST;
  const salt = randomHex(SALT_BYTES);
  const hash = await derivePasswordHash(password, salt, PASSWORD_COST);
  return `pbkdf2-sha256:${String(rounds)}x${String(iterationsPerRound)}:${salt}:${hash}`;
}
