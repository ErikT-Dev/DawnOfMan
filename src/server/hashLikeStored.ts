import { derivePasswordHash } from "./derivePasswordHash";

const STORED_HASH =
  /^(?<method>pbkdf2-sha256:(?<rounds>\d+)x(?<iterationsPerRound>\d+):(?<salt>[0-9a-f]{32})):[0-9a-f]{64}$/u;

export async function hashLikeStored(password: string, storedHash: string): Promise<string> {
  const { method, rounds, iterationsPerRound, salt } = STORED_HASH.exec(storedHash)?.groups ?? {};
  if (method === undefined || salt === undefined) {
    throw new Error("a stored password hash has an unknown form");
  }
  const hash = await derivePasswordHash(password, salt, {
    rounds: Number(rounds),
    iterationsPerRound: Number(iterationsPerRound),
  });
  return `${method}:${hash}`;
}
