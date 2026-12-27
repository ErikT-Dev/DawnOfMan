import { useId, type ReactElement, type Ref } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { countText } from "./countText";
import styles from "./FindPanel.module.css";
import screen from "./GameScreen.module.css";
import { StatText } from "./icons/StatText";
import { TILE_SEARCH_GROUPS } from "./TILE_SEARCH_GROUPS";
import type { TileSearch } from "./TileSearch";
import { TileSearchIcon } from "./TileSearchIcon";
import { tilesWithAnyOf } from "./tilesWithAnyOf";

type Props = {
  readonly view: PlayerView;
  readonly tileSearch: TileSearch;
  readonly closeRef: Ref<HTMLButtonElement>;
  readonly onClose: () => void;
};

export function FindPanel({ view, tileSearch, closeRef, onClose }: Props): ReactElement {
  const headingId = useId();
  const { wanted, tiles, toggle, clear } = tileSearch;
  return (
    <section className={styles["panel"]} aria-labelledby={headingId}>
      <div className={styles["header"]}>
        <h2 id={headingId} className={screen["panelTitle"]}>
          Find on the map
        </h2>
        <button
          ref={closeRef}
          type="button"
          className={styles["button"]}
          aria-label="Close Find on the map"
          onClick={onClose}
        >
          Close
        </button>
      </div>
      <div className={styles["groups"]}>
        {TILE_SEARCH_GROUPS.map(({ title, names }) => (
          <section key={title} aria-label={title}>
            <h3 className={styles["groupTitle"]}>{title}</h3>
            <div className={styles["icons"]}>
              {names.map((name) => (
                <TileSearchIcon
                  key={name}
                  name={name}
                  tileCount={tilesWithAnyOf(view, [name]).length}
                  isWanted={wanted.includes(name)}
                  onToggle={toggle}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className={styles["result"]}>
        <p aria-live="polite">
          {wanted.length === 0 ? null : (
            <StatText
              text={`${wanted.join(" or ")}: ${countText(tiles.length, "tile", "tiles")}`}
              tone="own-light"
            />
          )}
        </p>
        {wanted.length === 0 ? null : (
          <button type="button" className={styles["button"]} onClick={clear}>
            Clear
          </button>
        )}
      </div>
    </section>
  );
}
