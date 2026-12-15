import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { TribeView } from "../shared/TribeView";
import controls from "./controls.module.css";
import { discoverIntent } from "./discoverIntent";
import { discoverOptionsOf } from "./discoverOptionsOf";
import styles from "./GameScreen.module.css";
import { TechChoice } from "./TechChoice";
import { techsToDiscover } from "./techsToDiscover";

type Props = {
  readonly tribe: TribeView;
  readonly gatheringOptions: ReadonlyArray<string>;
  readonly onSend: (intent: GameIntent) => void;
};

function toggled(names: ReadonlyArray<string>, name: string): ReadonlyArray<string> {
  return names.includes(name) ? names.filter((other) => other !== name) : [...names, name];
}

export function DiscoverControl({ tribe, gatheringOptions, onSend }: Props): ReactElement | null {
  const [picked, setPicked] = useState<ReadonlyArray<string>>([]);
  const [picks, setPicks] = useState<Readonly<Record<string, string>>>({});
  const techs = techsToDiscover(tribe);
  if (techs.length === 0) {
    return null;
  }
  const selected = picked.filter((name) => techs.some((tech) => tech.name === name));
  const choices = Object.fromEntries(
    techs.flatMap((tech) => {
      const [first] = discoverOptionsOf(tech, gatheringOptions);
      return selected.includes(tech.name) && first !== undefined
        ? [[tech.name, picks[tech.name] ?? first]]
        : [];
    }),
  );
  return (
    <fieldset className={styles["techPicks"]}>
      <legend className={styles["panelHeading"]}>Discover techs</legend>
      {techs.map((tech) => {
        const chosen = choices[tech.name];
        return (
          <div key={tech.name} className={styles["controls"]}>
            <label className={styles["techPick"]}>
              <input
                type="checkbox"
                checked={selected.includes(tech.name)}
                onChange={() => {
                  setPicked(toggled(selected, tech.name));
                }}
              />
              {tech.name}
            </label>
            {chosen === undefined ? null : (
              <TechChoice
                tech={tech.name}
                options={discoverOptionsOf(tech, gatheringOptions)}
                chosen={chosen}
                onChoose={(option) => {
                  setPicks({ ...picks, [tech.name]: option });
                }}
              />
            )}
          </div>
        );
      })}
      <button
        type="button"
        className={controls["button"]}
        disabled={selected.length === 0}
        onClick={() => {
          onSend(discoverIntent(selected, choices));
          setPicked([]);
        }}
      >
        Discover
      </button>
    </fieldset>
  );
}
