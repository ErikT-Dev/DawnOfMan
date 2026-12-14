import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

const LONGEST_ESCAPE_PATH = 6;

export const ESCAPE_PATH_SCHEMA = v.pipe(
  v.array(HEX_KEY_SCHEMA),
  v.minLength(1),
  v.maxLength(LONGEST_ESCAPE_PATH),
);
