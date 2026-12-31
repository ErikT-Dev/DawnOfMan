import type { PlayerView } from "../../shared/PlayerView";
import { sampleActionChecks } from "../../shared/testing/sampleActionChecks";

export function withPossibleActions(view: PlayerView): PlayerView {
  return { ...view, own: { ...view.own, actionChecks: sampleActionChecks(view) } };
}
