import { derivePasswordHash } from "./derivePasswordHash";
import { hashLikeStored } from "./hashLikeStored";
import { PASSWORD_COST } from "./PASSWORD_COST";

const SALT_WITHOUT_ACCOUNT = "0".repeat(32);

export async function isPasswordOf(password: string, storedHash: string | null): Promise<boolean> {
  if (storedHash === null) {
    await derivePasswordHash(password, SALT_WITHOUT_ACCOUNT, PASSWORD_COST);
    return false;
  }
  const encoder = new TextEncoder();
  const rehashed = await hashLikeStored(password, storedHash);
  return crypto.subtle.timingSafeEqual(encoder.encode(rehashed), encoder.encode(storedHash));
}
