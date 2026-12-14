import * as v from "valibot";
import { TRIBE_VIEW_ENTRIES } from "./TRIBE_VIEW_ENTRIES";
import type { TribeView } from "./TribeView";

export const TRIBE_VIEW_SCHEMA: v.GenericSchema<unknown, TribeView> = v.object(TRIBE_VIEW_ENTRIES);
