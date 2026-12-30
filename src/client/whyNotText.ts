import type { ActionCheck } from "../shared/ActionCheck";
import { neededText } from "./neededText";
import type { ReasonTexts } from "./ReasonTexts";
import { SHORT_REASON_TEXTS } from "./SHORT_REASON_TEXTS";

export function whyNotText(check: ActionCheck, ownTexts: ReasonTexts = {}): string | null {
  switch (check.kind) {
    case "possible":
      return null;
    case "refused":
      return ownTexts[check.reason] ?? SHORT_REASON_TEXTS[check.reason];
    case "unpaid":
      return neededText(check.needs);
  }
}
