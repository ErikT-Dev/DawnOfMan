import type { TribeView } from "../shared/TribeView";
import { UPKEEP_PER_PART } from "../shared/UPKEEP_PER_PART";
import type { UpkeepRow } from "./UpkeepRow";
import { UPKEEP_ROW_TEXTS } from "./UPKEEP_ROW_TEXTS";

export function upkeepRowsOf({ upkeep, domesticated }: TribeView): ReadonlyArray<UpkeepRow> {
  return UPKEEP_ROW_TEXTS.map(({ part, domestication, text }) => {
    const each = UPKEEP_PER_PART[part];
    if (domestication !== undefined) {
      const isDomesticated = domesticated.some(({ kind }) => kind === domestication);
      return { text, each, adds: isDomesticated ? each : 0 };
    }
    return { text, each, adds: upkeep.parts.find((line) => line.part === part)?.adds ?? 0 };
  });
}
