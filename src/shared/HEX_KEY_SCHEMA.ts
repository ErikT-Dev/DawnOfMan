import * as v from "valibot";
import type { HexKey } from "./HexKey";

const HEX_KEY_PATTERN = /^-?\d+,-?\d+$/u;

export const HEX_KEY_SCHEMA = v.custom<HexKey>(
  (input) => typeof input === "string" && HEX_KEY_PATTERN.test(input),
);
