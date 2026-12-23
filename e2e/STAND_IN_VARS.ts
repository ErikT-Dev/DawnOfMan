import { TURNSTILE_TEST_KEYS } from "../tools/stand-ins/TURNSTILE_TEST_KEYS.ts";
import { STAND_IN_SERVER } from "./STAND_IN_SERVER";

const VARS = {
  TURNSTILE_ADDRESS: STAND_IN_SERVER.url,
  TURNSTILE_SITE_KEY: TURNSTILE_TEST_KEYS.site,
  TURNSTILE_SECRET_KEY: TURNSTILE_TEST_KEYS.secret,
};

export const STAND_IN_VARS = Object.entries(VARS)
  .map(([name, value]) => `--var ${name}:${value}`)
  .join(" ");
