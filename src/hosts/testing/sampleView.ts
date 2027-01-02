import { NO_OWN_VIEW } from "../../shared/NO_OWN_VIEW";
import type { PlayerView } from "../../shared/PlayerView";
import { sampleActionChecks } from "../../shared/testing/sampleActionChecks";
import { sampleCardsView } from "../../shared/testing/sampleCardsView";
import { sampleTribe } from "../../shared/testing/sampleTribe";

export function sampleView(stateVersion: number): PlayerView {
  const tribes = [sampleTribe(1, ["0,0"]), sampleTribe(2, [])];
  const cards = sampleCardsView();
  const { cardRow } = cards;
  return {
    seat: 1,
    stateVersion,
    round: 1,
    season: "summer",
    turn: 1,
    takenBackCount: 0,
    hexes: [
      {
        kind: "face_up",
        at: "0,0",
        hex: 2,
        land: "Forest",
        forage: "Food",
        extra: "Mushrooms",
        effect: { Food: 3 },
        exhaustedBy: null,
        isRecovered: false,
        eventSpot: null,
        needsPlentyChoice: false,
      },
      {
        kind: "face_up",
        at: "1,0",
        hex: 12,
        land: "Meadows",
        forage: "Food",
        extra: "Grains",
        effect: { Food: 3 },
        exhaustedBy: null,
        isRecovered: false,
        eventSpot: null,
        needsPlentyChoice: false,
      },
    ],
    tribes,
    ...cards,
    waitingChoice: null,
    own: {
      ...NO_OWN_VIEW,
      actionChecks: sampleActionChecks({ seat: 1, tribes, cardRow, own: NO_OWN_VIEW }),
      hexes: [
        { at: "0,0", effect: { Food: 3 }, hasFoodTypeTech: false },
        { at: "1,0", effect: { Food: 3 }, hasFoodTypeTech: false },
      ],
    },
  };
}
