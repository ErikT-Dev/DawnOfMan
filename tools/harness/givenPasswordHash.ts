import { hashPassword } from "../../src/server/hashPassword.ts";

const HASHES = new Map<string, Promise<string>>();

export async function givenPasswordHash(password: string): Promise<string> {
  const hash = HASHES.get(password) ?? hashPassword(password);
  HASHES.set(password, hash);
  return hash;
}
