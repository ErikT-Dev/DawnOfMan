import type { ReactElement, ReactNode } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { FindButton } from "./FindButton";
import { FindPanel } from "./FindPanel";
import type { PlaceUnderTribes } from "./PlaceUnderTribes";
import styles from "./SharedPlace.module.css";
import type { TileSearch } from "./TileSearch";
import { useFocusWhenShown } from "./useFocusWhenShown";

type Props = {
  readonly view: PlayerView;
  readonly place: PlaceUnderTribes;
  readonly tileSearch: TileSearch;
  readonly isTileSelected: boolean;
  readonly chat: ReactNode;
  readonly children: ReactNode;
};

export function SharedPlace(props: Props): ReactElement {
  const { view, place, tileSearch, isTileSelected, chat, children } = props;
  const { focusRef, expectFocus } = useFocusWhenShown();
  const isFindWanted = isTileSelected ? place.isFindOverTile : place.isFindKeptOpen;
  const isFindShown = isFindWanted && !place.isChatOpen;
  return (
    <>
      <div className={place.isChatOpen ? styles["withChat"] : styles["buttons"]}>
        {isFindShown ? null : (
          <FindButton
            wantedCount={tileSearch.wanted.length}
            focusRef={focusRef}
            onOpen={() => {
              expectFocus();
              place.openFind();
            }}
          />
        )}
        {chat}
      </div>
      {isFindShown ? (
        <FindPanel
          view={view}
          tileSearch={tileSearch}
          closeRef={focusRef}
          onClose={() => {
            expectFocus();
            if (isTileSelected) {
              place.uncoverTile();
            } else {
              place.keepFindClosed();
            }
          }}
        />
      ) : null}
      {isFindShown || place.isChatOpen ? null : children}
    </>
  );
}
