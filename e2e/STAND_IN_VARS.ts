import { SITE_SECRET } from "../tools/harness/SITE_SECRET.ts";
import { EMAIL_TEST_SETTINGS } from "../tools/stand-ins/EMAIL_TEST_SETTINGS.ts";
import { TURNSTILE_TEST_KEYS } from "../tools/stand-ins/TURNSTILE_TEST_KEYS.ts";
import { STAND_IN_SERVER } from "./STAND_IN_SERVER";

const VARS = {
  SITE_SECRET,
  TURNSTILE_ADDRESS: STAND_IN_SERVER.url,
  TURNSTILE_SITE_KEY: TURNSTILE_TEST_KEYS.site,
  TURNSTILE_SECRET_KEY: TURNSTILE_TEST_KEYS.secret,
  EMAIL_SERVICE_ADDRESS: STAND_IN_SERVER.url,
  EMAIL_API_KEY: EMAIL_TEST_SETTINGS.key,
  EMAIL_SENDER_ADDRESS: EMAIL_TEST_SETTINGS.sender,
  SITE_MATCHES_PER_DAY: 10_000,
  ACTIONS_PER_DAY: 1_000_000,
  CONTACT_ADDRESS: "contact@example.com",
};

export const STAND_IN_VARS = Object.entries(VARS)
  .map(([name, value]) => `--var ${name}:${value}`)
  .join(" ");
