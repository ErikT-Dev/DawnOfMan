import type * as v from "valibot";
import type { GAME_STEP_SCHEMA } from "./GAME_STEP_SCHEMA.ts";

export type GameStep = v.InferOutput<typeof GAME_STEP_SCHEMA>;
