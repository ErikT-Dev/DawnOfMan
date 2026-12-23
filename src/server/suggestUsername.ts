import * as v from "valibot";
import { randomNumberedUsername } from "./randomNumberedUsername";
import { randomUsername } from "./randomUsername";

const NAMES_TRIED = 5;
const FIND_TAKEN = `SELECT username FROM accounts
WHERE username IN (${Array.from({ length: NAMES_TRIED }, () => "?").join(", ")})`;

const TAKEN_SCHEMA = v.array(v.object({ username: v.string() }));

export async function suggestUsername(
  db: D1Database,
  newUsername: () => string = randomUsername,
): Promise<string> {
  const names = Array.from({ length: NAMES_TRIED }, newUsername);
  const { results } = await db
    .prepare(FIND_TAKEN)
    .bind(...names)
    .all();
  const taken = v.parse(TAKEN_SCHEMA, results).map(({ username }) => username.toLowerCase());
  return names.find((name) => !taken.includes(name.toLowerCase())) ?? randomNumberedUsername();
}
