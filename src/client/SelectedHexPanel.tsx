import { useId, type ReactElement, type Ref } from "react";
import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { GameIntent } from "../shared/GameIntent";
import type { HexEffect } from "../shared/HexEffect";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import { EVENT_SPOT_TEXTS } from "./EVENT_SPOT_TEXTS";
import styles from "./GameScreen.module.css";
import { hexEffectText } from "./hexEffectText";
import { HexUnitList } from "./HexUnitList";
import { StatText } from "./icons/StatText";
import { myUnits } from "./myUnits";
import { playerName } from "./playerName";
import { SelectedHexPicture } from "./SelectedHexPicture";
import { settlementOnHex } from "./settlementOnHex";
import type { TileAction } from "./TileAction";
import { tileName } from "./tileName";
import { UnitActions } from "./UnitActions";

type Props = {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly players: ReadonlyArray<string>;
  readonly pictureRef: Ref<HTMLCanvasElement>;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction) => void;
};

type BoardRow = readonly [name: string, value: ReactElement | string | null];

function statValue(text: string): ReactElement {
  return <StatText text={text} tone="own-light" />;
}

function gainsValue(effect: HexEffect): ReactElement | null {
  const hasGains = HEX_EFFECT_NAMES.some((name) => (effect[name] ?? 0) !== 0);
  return hasGains ? statValue(hexEffectText(effect)) : null;
}

function exhaustionText(hex: FaceUpHexView, players: ReadonlyArray<string>): string | null {
  if (hex.exhaustedBy !== null) {
    return `${playerName(players, hex.exhaustedBy)}'s counter`;
  }
  return hex.isRecovered ? "Recovered this turn" : null;
}

function settlementRows(
  view: PlayerView,
  at: HexKey,
  players: ReadonlyArray<string>,
): ReadonlyArray<BoardRow> {
  const found = settlementOnHex(view, at);
  if (found === null) {
    return [];
  }
  const owner = found.seat === view.seat ? "Your" : `${playerName(players, found.seat)}'s`;
  return [["Settlement", `${owner} ${found.settlement.level}`]];
}

function canUseUnitOn(view: PlayerView, at: HexKey): boolean {
  const isAskedToChoose = view.waitingChoice?.by === view.seat;
  return view.winners === null && !isAskedToChoose && myUnits(view).some((unit) => unit.at === at);
}

export function SelectedHexPanel(props: Props): ReactElement | null {
  const { view, at, players, pictureRef, onSend, onChooseTile } = props;
  const headingId = useId();
  const hex = view.hexes.find((candidate) => candidate.at === at);
  if (hex?.kind !== "face_up") {
    return null;
  }
  const ownEffect = view.own.hexes.find((candidate) => candidate.at === at)?.effect ?? hex.effect;
  const rows: ReadonlyArray<BoardRow> = [
    ["Food or extra type", statValue(hex.extra)],
    ["Forage type", hex.forage === "None" ? null : statValue(hex.forage)],
    ["Foraging gives", gainsValue(ownEffect)],
    ["Exhaustion", exhaustionText(hex, players)],
    ...settlementRows(view, at, players),
    ...hex.eventSpots.map((spot): BoardRow => ["Event", statValue(EVENT_SPOT_TEXTS[spot])]),
  ];
  return (
    <aside role="region" className={styles["hexPanel"]} aria-labelledby={headingId} tabIndex={0}>
      <p className={styles["selectedLabel"]}>Selected hex</p>
      <h2 id={headingId} className={styles["panelTitle"]}>
        <StatText text={tileName(view, at)} tone="own-light" />
      </h2>
      <SelectedHexPicture view={view} hex={hex} drawingRef={pictureRef} />
      <dl className={styles["boardStats"]} aria-label="Hex board">
        {rows.map(([name, value], index) =>
          value === null ? null : (
            <div key={`${String(index)}-${name}`} className={styles["stat"]}>
              <dt>
                <StatText text={name} tone="own-light" />
              </dt>
              <dd>{value}</dd>
            </div>
          ),
        )}
      </dl>
      <HexUnitList view={view} at={at} players={players} />
      {canUseUnitOn(view, at) ? (
        <UnitActions
          view={view}
          at={at}
          players={players}
          onSend={onSend}
          onChooseTile={onChooseTile}
        />
      ) : null}
    </aside>
  );
}
