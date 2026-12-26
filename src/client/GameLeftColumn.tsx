import type { ComponentProps, ReactElement, ReactNode, Ref } from "react";
import type { GameChoices } from "./GameChoices";
import styles from "./GameScreen.module.css";
import type { PlaceUnderTribes } from "./PlaceUnderTribes";
import { SelectedHexPanel } from "./SelectedHexPanel";
import { SharedPlace } from "./SharedPlace";
import type { TileSearch } from "./TileSearch";
import { TribesPanel } from "./TribesPanel";

type Props = ComponentProps<typeof TribesPanel> & {
  readonly choices: Pick<
    GameChoices,
    "selected" | "scouting" | "isChoosingForAction" | "send" | "chooseTileFor"
  >;
  readonly place: PlaceUnderTribes;
  readonly tileSearch: TileSearch;
  readonly chat: ReactNode;
  readonly hexPictureRef: Ref<HTMLCanvasElement>;
};

export function GameLeftColumn(props: Props): ReactElement {
  const { choices, place, tileSearch, chat, hexPictureRef, ...tribes } = props;
  const { selected, scouting, isChoosingForAction } = choices;
  return (
    <div className={styles["leftColumn"]}>
      <TribesPanel {...tribes} />
      <SharedPlace
        view={tribes.view}
        place={place}
        tileSearch={tileSearch}
        isTileSelected={selected !== null}
        chat={chat}
      >
        {selected === null || scouting !== null || isChoosingForAction ? null : (
          <SelectedHexPanel
            view={tribes.view}
            at={selected}
            players={tribes.players}
            pictureRef={hexPictureRef}
            onSend={choices.send}
            onChooseTile={choices.chooseTileFor}
          />
        )}
      </SharedPlace>
    </div>
  );
}
