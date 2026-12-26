import { sampleView } from "../../hosts/testing/sampleView";
import type { FaceUpHexView } from "../../shared/FaceUpHexView";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import { sampleTribe } from "../../shared/testing/sampleTribe";

const TAIGA_WITH_PLENTY: FaceUpHexView = {
  kind: "face_up",
  at: "2,0",
  hex: 30,
  land: "Taiga",
  forage: "Food",
  extra: "Herds",
  effect: { Food: 2 },
  exhaustedBy: null,
  isRecovered: false,
  eventSpots: ["Plenty"],
  needsPlentyChoice: false,
};

export function viewWithMoves(move: ReadonlyArray<HexKey>): PlayerView {
  const view = sampleView(1);
  const unit = {
    unit: "0,0",
    move,
    attack: [],
    create: [],
    buildHelpers: [],
    upgradeHelpers: [],
    rebuild: [],
    domesticate: [],
  } as const;
  return {
    ...view,
    hexes: [...view.hexes, TAIGA_WITH_PLENTY, { kind: "face_down", at: "0,1" }],
    tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, ["2,0"])],
    own: { ...view.own, tileChoices: { ...view.own.tileChoices, units: [unit] } },
  };
}
