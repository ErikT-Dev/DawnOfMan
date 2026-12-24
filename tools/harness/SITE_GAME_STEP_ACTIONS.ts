import { GAME_STEP_ACTIONS } from "./GAME_STEP_ACTIONS.ts";

export const SITE_GAME_STEP_ACTIONS = GAME_STEP_ACTIONS.filter((action) => action !== "resync");
