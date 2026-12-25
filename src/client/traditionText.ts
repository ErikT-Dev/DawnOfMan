import type { Tradition } from "../shared/Tradition";
import { TRADITION_EXTRA_COSTS } from "../shared/TRADITION_EXTRA_COSTS";
import { hexEffectText } from "./hexEffectText";
import { TRADITION_TEXTS } from "./TRADITION_TEXTS";

export function traditionText(tradition: Tradition): string {
  const extra = TRADITION_EXTRA_COSTS[tradition];
  const text = TRADITION_TEXTS[tradition];
  return extra === undefined ? text : `${text}; ${hexEffectText(extra)} more to adopt`;
}
