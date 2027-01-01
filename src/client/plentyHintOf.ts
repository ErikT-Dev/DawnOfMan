import type { HexKey } from "../shared/HexKey";
import { PLENTY_CHOICES } from "../shared/PLENTY_CHOICES";
import type { PlayerView } from "../shared/PlayerView";
import type { EventHint } from "./EventHint";
import { needsPlentyChoice } from "./needsPlentyChoice";

function foragingExtraText(view: PlayerView, at: HexKey, extra: number): string {
  if (needsPlentyChoice(view, at)) {
    const choices = PLENTY_CHOICES.join(", ").replace(/, (?=\w+$)/u, " or ");
    return `Foraging here also gives ${String(extra)} ${choices}, as you choose.`;
  }
  const hex = view.hexes.find((candidate) => candidate.at === at);
  const gain = hex?.kind === "face_up" ? hex.forage : "";
  return `Foraging here gives ${String(extra)} ${gain} more.`;
}

export function plentyHintOf(
  view: PlayerView,
  at: HexKey,
  action: "forage" | "hunt",
): (EventHint & { readonly extra: number }) | null {
  const extra = view.own.eventHints.plentyExtras.find((plenty) => plenty.at === at)?.[action] ?? 0;
  if (extra === 0) {
    return null;
  }
  const text =
    action === "forage"
      ? foragingExtraText(view, at, extra)
      : `Hunting here gives ${String(extra)} Food more.`;
  return { event: "Plenty", text, extra };
}
