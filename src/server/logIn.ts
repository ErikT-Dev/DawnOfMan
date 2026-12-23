import type { LogInIntent } from "../shared/LogInIntent";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteReply } from "../shared/SiteReply";
import { emailKeyOf } from "./emailKeyOf";
import { endOfUtcDay } from "./endOfUtcDay";
import { findLoginTarget } from "./findLoginTarget";
import type { LoginTarget } from "./LoginTarget";
import { newSessionToken } from "./newSessionToken";
import { noteLoginAttempt } from "./noteLoginAttempt";
import { passesHumanCheck } from "./passesHumanCheck";
import { rejectedMessage } from "./rejectedMessage";
import { sha256Hex } from "./sha256Hex";
import { siteViewOf } from "./siteViewOf";

const START_LOGIN = `INSERT INTO logins (token_hash, account_id, last_used_at)
SELECT ?1, id, ?2 FROM accounts WHERE id = ?3 AND password_hash = ?4`;

const CLEAR_FAILURES = `DELETE FROM failed_logins WHERE subject = ?1
AND EXISTS (SELECT 1 FROM logins WHERE token_hash = ?2)`;

async function typedNameHash(usernameOrEmail: string): Promise<string> {
  return sha256Hex(
    usernameOrEmail.includes("@") ? emailKeyOf(usernameOrEmail) : usernameOrEmail.toLowerCase(),
  );
}

async function mayTry(env: Env, subject: string, humanCheck?: string): Promise<boolean> {
  return (
    (await noteLoginAttempt(env.DB, { subject, hasPassedCheck: false })) ||
    ((await passesHumanCheck(env, humanCheck)) &&
      (await noteLoginAttempt(env.DB, { subject, hasPassedCheck: true })))
  );
}

async function startLogin(env: Env, target: LoginTarget, subject: string): Promise<SiteReply> {
  const { account, passwordHash } = target;
  const token = newSessionToken();
  const tokenHash = await sha256Hex(token);
  const [started] = await env.DB.batch([
    env.DB.prepare(START_LOGIN).bind(tokenHash, endOfUtcDay(Date.now()), account.id, passwordHash),
    env.DB.prepare(CLEAR_FAILURES).bind(subject, tokenHash),
  ]);
  return started?.meta.changes === 0
    ? rejectedMessage(null, "login_failed")
    : {
        type: "logged_in",
        protocolVersion: PROTOCOL_VERSION,
        token,
        view: await siteViewOf(env.DB, account),
      };
}

export async function logIn(env: Env, intent: LogInIntent): Promise<SiteReply> {
  const { usernameOrEmail, password, humanCheck } = intent;
  const target = await findLoginTarget(env.DB, usernameOrEmail);
  const nameHash = await typedNameHash(usernameOrEmail);
  const subject = target === null ? `typed:${nameHash}` : `account:${target.account.id}`;
  if (!(await mayTry(env, subject, humanCheck))) {
    return rejectedMessage(null, "human_check_failed");
  }
  const hasPassword = await env.PASSWORD_HASHERS.getByName(nameHash).matches(
    password,
    target?.passwordHash ?? null,
  );
  return target !== null && hasPassword
    ? startLogin(env, target, subject)
    : rejectedMessage(null, "login_failed");
}
