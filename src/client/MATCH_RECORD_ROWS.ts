import type { RecordedPlayerView } from "../shared/RecordedPlayerView";
import { MATCH_RESULT_TEXTS } from "./MATCH_RESULT_TEXTS";
import { placeText } from "./placeText";

type MatchRecordRow = {
  readonly name: string;
  readonly valueOf: (player: RecordedPlayerView) => string | number;
};

type MatchRecordRowGroup = {
  readonly name: string;
  readonly rows: ReadonlyArray<MatchRecordRow>;
};

function resultText({ result, leftInRound }: RecordedPlayerView): string {
  return leftInRound === null
    ? MATCH_RESULT_TEXTS[result]
    : `${MATCH_RESULT_TEXTS[result]} in round ${String(leftInRound)}`;
}

export const MATCH_RECORD_ROWS: ReadonlyArray<MatchRecordRowGroup> = [
  {
    name: "Outcome",
    rows: [
      { name: "Result", valueOf: resultText },
      { name: "Place", valueOf: ({ place }) => placeText(place) },
      { name: "Victory points", valueOf: ({ totalPoints }) => totalPoints },
    ],
  },
  {
    name: "How the points were scored",
    rows: [
      { name: "Scored during the match", valueOf: ({ victoryPoints }) => victoryPoints },
      { name: "For the Leader", valueOf: ({ endPoints }) => endPoints.leader },
      { name: "For settlements of any level", valueOf: ({ endPoints }) => endPoints.settlements },
      { name: "More for villages", valueOf: ({ endPoints }) => endPoints.villages },
      { name: "More for cities", valueOf: ({ endPoints }) => endPoints.cities },
      { name: "For animals and grains", valueOf: ({ endPoints }) => endPoints.domestications },
      { name: "For 4 upgrades", valueOf: ({ endPoints }) => endPoints.upgrades },
      { name: "For Influence", valueOf: ({ endPoints }) => endPoints.influence },
      { name: "For Strength", valueOf: ({ endPoints }) => endPoints.strength },
    ],
  },
  {
    name: "Tribe",
    rows: [
      { name: "Age", valueOf: ({ age }) => age },
      { name: "Settlements", valueOf: ({ settlements }) => settlements.settlement },
      { name: "Villages", valueOf: ({ settlements }) => settlements.village },
      { name: "Cities", valueOf: ({ settlements }) => settlements.city },
      { name: "Complete discovery cards", valueOf: ({ completeCards }) => completeCards },
    ],
  },
];
