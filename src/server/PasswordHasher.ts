import { DurableObject } from "cloudflare:workers";
import { hashPassword } from "./hashPassword";
import { isPasswordOf } from "./isPasswordOf";

export class PasswordHasher extends DurableObject<Env> {
  async hash(password: string): Promise<string> {
    return hashPassword(password);
  }

  async matches(password: string, storedHash: string | null): Promise<boolean> {
    return isPasswordOf(password, storedHash);
  }
}
