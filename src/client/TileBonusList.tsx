import type { ReactElement } from "react";
import type { LandType } from "../shared/LandType";
import type { TileBonus } from "../shared/TileBonus";
import { countText } from "./countText";
import styles from "./GameScreen.module.css";
import { hexEffectText } from "./hexEffectText";
import { StatText } from "./icons/StatText";
import stats from "./StatsPanel.module.css";
import { techListText } from "./techListText";
import type { TileBonusChoice } from "./TileBonusChoice";
import { tileBonusName } from "./tileBonusName";
import { tileConditionText } from "./tileConditionText";
import { TileKindIcon } from "./TileKindIcon";

type Props = {
  readonly bonuses: ReadonlyArray<TileBonus>;
  readonly homeTerrain: LandType | null;
  readonly choice: TileBonusChoice;
};

export function TileBonusList({ bonuses, homeTerrain, choice }: Props): ReactElement | null {
  if (bonuses.length === 0) {
    return null;
  }
  return (
    <section aria-label="Your tile bonuses">
      <h4 className={styles["panelHeading"]}>Your tile bonuses</h4>
      <ul className={stats["bonuses"]}>
        {bonuses.map((bonus) => (
          <li key={tileBonusName(bonus)}>
            <button
              type="button"
              className={stats["bonus"]}
              title={techListText(bonus.from)}
              aria-pressed={bonus === choice.chosen}
              disabled={bonus.at.length === 0}
              onClick={() => {
                choice.toggle(bonus);
              }}
            >
              <TileKindIcon hexes={bonus.hexes} homeTerrain={homeTerrain} />
              <span className={stats["bonusTiles"]}>
                {bonus.hexes}
                {bonus.connectedTo === null ? null : (
                  <>
                    {" "}
                    <small>
                      <StatText text={tileConditionText(bonus.connectedTo)} tone="own-light" />
                    </small>
                  </>
                )}
              </span>{" "}
              <span className={stats["bonusGain"]}>
                <StatText text={hexEffectText(bonus.gain)} tone="own-light" />
              </span>{" "}
              <span className={stats["bonusCount"]}>
                {countText(bonus.at.length, "tile", "tiles")}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
