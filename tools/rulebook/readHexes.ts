import type { Hex } from "./Hex.ts";
import { numberField } from "./numberField.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { readYamlList } from "./readYamlList.ts";
import { textField } from "./textField.ts";

export function readHexes(): ReadonlyArray<Hex> {
  return readYamlList(RULEBOOK_PATHS.hexes, "hexes").map((entry) => ({
    hex: numberField(entry, "hex"),
    land: textField(entry, "land"),
    work: textField(entry, "work"),
    effect: textField(entry, "effect"),
    extra: textField(entry, "extra"),
  }));
}
