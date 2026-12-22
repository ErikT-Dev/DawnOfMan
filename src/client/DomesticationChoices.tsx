import type { ReactElement } from "react";
import { DOMESTICATION_EXTRAS } from "../shared/DOMESTICATION_EXTRAS";
import { DOMESTICATIONS } from "../shared/DOMESTICATIONS";
import type { DomesticateIntent } from "../shared/DomesticateIntent";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";
import { hexNameAt } from "./hexNameAt";
import { hexNeighbours } from "./hexNeighbours";
import { IntentButtonList } from "./IntentButtonList";
import { myUnits } from "./myUnits";

type Props = {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly onSend: (intent: GameIntent) => void;
};

function placesWithin(at: HexKey, range: number): ReadonlyArray<HexKey> {
  return Array.from({ length: range }).reduce<ReadonlyArray<HexKey>>(
    (places) => [...new Set([...places, ...places.flatMap(hexNeighbours)])],
    [at],
  );
}

function domesticateIntents(view: PlayerView, unit: HexKey): ReadonlyArray<DomesticateIntent> {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  const isHuman = myUnits(view).some((own) => own.at === unit && own.kind === "Human");
  if (tribe === undefined || !isHuman || !tribe.unlocked.includes("domestication")) {
    return [];
  }
  const places = placesWithin(unit, view.own.domesticationRange);
  return DOMESTICATIONS.filter(
    (kind) => !tribe.domesticated.some((done) => done.kind === kind),
  ).flatMap((kind) =>
    places
      .filter((place) =>
        view.hexes.some(
          (hex) =>
            hex.at === place && hex.kind === "face_up" && hex.extra === DOMESTICATION_EXTRAS[kind],
        ),
      )
      .map((place): DomesticateIntent => ({ type: "domesticate", kind, unit, at: place })),
  );
}

export function DomesticationChoices({ view, at, onSend }: Props): ReactElement | null {
  const intents = domesticateIntents(view, at);
  if (intents.length === 0) {
    return null;
  }
  return (
    <>
      <h3 className={styles["panelHeading"]}>Domesticate</h3>
      <IntentButtonList
        label="Domesticate"
        buttons={intents.map((intent) => ({
          name: `Domesticate ${intent.kind} on ${hexNameAt(view, intent.at)}`,
          intent,
        }))}
        onSend={onSend}
      />
    </>
  );
}
