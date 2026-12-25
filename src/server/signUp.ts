import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { ReasonCode } from "../shared/ReasonCode";
import type { SignUpIntent } from "../shared/SignUpIntent";
import type { SiteReply } from "../shared/SiteReply";
import type { AccountId } from "../shared/AccountId";
import { emailKeyOf } from "./emailKeyOf";
import { endOfUtcDay } from "./endOfUtcDay";
import { findAccount } from "./findAccount";
import { findLogin } from "./findLogin";
import { isValidEmail } from "./isValidEmail";
import { isValidPassword } from "./isValidPassword";
import { isValidUsername } from "./isValidUsername";
import { newAccountId } from "./newAccountId";
import { newSessionToken } from "./newSessionToken";
import { passesHumanCheck } from "./passesHumanCheck";
import { randomPlayerIcon } from "./randomPlayerIcon";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import { rejectedMessage } from "./rejectedMessage";
import { sha256Hex } from "./sha256Hex";
import { releaseEmail } from "./releaseEmail";
import { reserveEmail } from "./reserveEmail";
import { sendConfirmation } from "./sendConfirmation";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

const REGISTER_GUEST = `UPDATE OR IGNORE accounts SET registered = 1, username = ?2, email = ?3,
email_key = ?4, email_entered_at = ?5, password_hash = ?6
WHERE id = ?1 AND registered = 0`;

const INSERT_REGISTERED = `INSERT INTO accounts
(id, username, email, email_key, email_entered_at, password_hash, token_hash, icon, registered,
created_at, login_recorded) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, 1, ?5, 1) ON CONFLICT DO NOTHING`;

const START_FIRST_LOGIN = `INSERT INTO logins (token_hash, account_id, last_used_at)
SELECT token_hash, id, ?2 FROM accounts WHERE id = ?1`;

type Registration = {
  readonly username: string;
  readonly email: string;
  readonly password: string;
};

type RegistrationValues = readonly [AccountId, string, string, string, number, string];

function brokenRuleOf({ username, email, password }: Registration): ReasonCode | null {
  if (!isValidUsername(username)) {
    return "username_invalid";
  }
  if (!isValidEmail(email)) {
    return "email_invalid";
  }
  return isValidPassword(password) ? null : "password_invalid";
}

async function valuesFor(
  env: Env,
  id: AccountId,
  { username, email, password }: Registration,
): Promise<RegistrationValues> {
  const passwordHash = await env.PASSWORD_HASHERS.getByName(id).hash(password);
  return [id, username, email, emailKeyOf(email), Date.now(), passwordHash];
}

async function registerGuest(
  env: Env,
  guest: StoredAccount,
  registration: Registration,
): Promise<SiteReply> {
  const values = await valuesFor(env, guest.id, registration);
  const { meta } = await env.DB.prepare(REGISTER_GUEST)
    .bind(...values)
    .run();
  const account = await findAccount(env.DB, guest.id);
  if (account === null) {
    return rejectedMessage(null, "invalid_token");
  }
  if (meta.changes === 0) {
    return rejectedMessage(null, account.isRegistered ? "already_registered" : "username_taken");
  }
  await refreshPlayersOnline(env, [account.id]);
  return siteViewMessage(await siteViewOf(env.DB, account));
}

async function registerDirectly(
  env: Env,
  id: AccountId,
  registration: Registration,
): Promise<SiteReply> {
  const values = await valuesFor(env, id, registration);
  const icon = randomPlayerIcon();
  const token = newSessionToken();
  const [inserted] = await env.DB.batch([
    env.DB.prepare(INSERT_REGISTERED).bind(...values, await sha256Hex(token), JSON.stringify(icon)),
    env.DB.prepare(START_FIRST_LOGIN).bind(values[0], endOfUtcDay(Date.now())),
  ]);
  return inserted?.meta.changes === 0
    ? rejectedMessage(null, "username_taken")
    : {
        type: "logged_in",
        protocolVersion: PROTOCOL_VERSION,
        token,
        view: {
          account: id,
          username: registration.username,
          icon,
          isRegistered: true,
          email: { address: registration.email, isConfirmed: false, pending: null },
          room: null,
          savedGames: [],
        },
      };
}

async function register(
  env: Env,
  guest: StoredAccount | null,
  registration: Registration,
  siteAddress: string,
): Promise<SiteReply> {
  const accountId = guest?.id ?? newAccountId();
  const reservation = await reserveEmail(env.DB, accountId, registration.email);
  if (!reservation.ok) {
    return rejectedMessage(null, reservation.error);
  }
  const reply = await (guest === null
    ? registerDirectly(env, accountId, registration)
    : registerGuest(env, guest, registration));
  await (reply.type === "rejected"
    ? releaseEmail(env.DB, reservation.value)
    : sendConfirmation(env, reservation.value, siteAddress));
  return reply;
}

export async function signUp(
  env: Env,
  intent: SignUpIntent,
  siteAddress: string,
): Promise<SiteReply> {
  const { token, email, password, humanCheck } = intent;
  const login = token === undefined ? null : await findLogin(env.DB, token, Date.now());
  if (login?.ok === false) {
    return rejectedMessage(null, login.error);
  }
  const guest = login?.value.account ?? null;
  if (guest?.isRegistered === true) {
    return rejectedMessage(null, "already_registered");
  }
  const registration = { username: intent.username ?? guest?.username ?? "", email, password };
  const brokenRule = brokenRuleOf(registration);
  if (brokenRule !== null) {
    return rejectedMessage(null, brokenRule);
  }
  if (!(await passesHumanCheck(env, humanCheck))) {
    return rejectedMessage(null, "human_check_failed");
  }
  return register(env, guest, registration, siteAddress);
}
