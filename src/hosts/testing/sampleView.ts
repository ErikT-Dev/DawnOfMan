import { NO_LEARNINGS } from "../../shared/NO_LEARNINGS";
import type { PlayerView } from "../../shared/PlayerView";
import { sampleCardsView } from "../../shared/testing/sampleCardsView";
import { sampleTribe } from "../../shared/testing/sampleTribe";

export function sampleView(stateVersion: number): PlayerView {
  return {
    seat: 1,
    stateVersion,
    round: 1,
    season: "summer",
    turn: 1,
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
        eventSpots: [],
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
        eventSpots: [],
        needsPlentyChoice: false,
      },
    ],
    tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, [])],
    ...sampleCardsView(),
    waitingChoice: null,
    own: {
      domesticationRange: 0,
      hexes: [
        { at: "0,0", effect: { Food: 3 }, hasFoodTypeTech: false },
        { at: "1,0", effect: { Food: 3 }, hasFoodTypeTech: false },
      ],
      learnings: NO_LEARNINGS,
    },
  };
}
