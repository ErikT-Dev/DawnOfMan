import type { ReactElement } from "react";
import type { CardTech } from "../shared/CardTech";
import type { HeldCard } from "../shared/HeldCard";
import boxes from "./Boxes.module.css";
import styles from "./DiscoveriesWindow.module.css";
import { discoverOptionsOf } from "./discoverOptionsOf";
import { DiscoveryCardTech } from "./DiscoveryCardTech";
import { heldTechNotes } from "./heldTechNotes";
import { StatText } from "./icons/StatText";
import { TechChoice } from "./TechChoice";
import type { TechPicks } from "./TechPicks";

type Props = {
  readonly held: HeldCard;
  readonly tech: CardTech;
  readonly gatheringOptions: ReadonlyArray<string>;
  readonly canPick: boolean;
  readonly picks: TechPicks;
};

export function OwnCardTech(props: Props): ReactElement {
  const { held, tech, gatheringOptions, canPick, picks } = props;
  const isDiscovered = held.discovered.includes(tech.name);
  const notes = heldTechNotes(held, tech.name);
  const chosen = picks.choices[tech.name];
  const heading =
    canPick && !isDiscovered ? (
      <label className={styles["techPick"]}>
        <input
          className={boxes["tick"]}
          type="checkbox"
          checked={picks.picked.includes(tech.name)}
          onChange={() => {
            picks.toggle(tech.name);
          }}
        />
        <b>{tech.name}</b>
      </label>
    ) : (
      <b>
        <span role="img" aria-label={isDiscovered ? "Discovered" : "Not discovered"}>
          {isDiscovered ? "✓" : "○"}
        </span>{" "}
        {tech.name}
      </b>
    );
  return (
    <DiscoveryCardTech tech={tech} tone="own-light" isDiscovered={isDiscovered} heading={heading}>
      {notes.length === 0 ? null : (
        <em>
          <StatText text={notes.join(", ")} tone="own-light" />
        </em>
      )}
      {canPick && chosen !== undefined ? (
        <TechChoice
          tech={tech.name}
          options={discoverOptionsOf(tech, gatheringOptions)}
          chosen={chosen}
          onChoose={(option) => {
            picks.choose(tech.name, option);
          }}
        />
      ) : null}
    </DiscoveryCardTech>
  );
}
