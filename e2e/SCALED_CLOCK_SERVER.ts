import { STAND_IN_VARS } from "./STAND_IN_VARS";

const PORT = 8789;
const INSPECTOR_PORT = 9239;
const STATE_FOLDER = ".wrangler/scaled-clock";
const CLOCK_SCALE = 0.05;

export const SCALED_CLOCK_SERVER = {
  url: `http://localhost:${String(PORT)}`,
  command: [
    `npx wrangler d1 migrations apply dawn-of-man --local --persist-to ${STATE_FOLDER}`,
    `npx wrangler dev --port ${String(PORT)} --inspector-port ${String(INSPECTOR_PORT)}` +
      ` --persist-to ${STATE_FOLDER} --var CLOCK_SCALE:${String(CLOCK_SCALE)} ${STAND_IN_VARS}`,
  ].join(" && "),
} as const;
