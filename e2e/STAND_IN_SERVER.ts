import { STAND_IN_PORT } from "../tools/stand-ins/STAND_IN_PORT.ts";

export const STAND_IN_SERVER = {
  command: "npm run stand-ins",
  url: `http://127.0.0.1:${String(STAND_IN_PORT)}`,
} as const;
