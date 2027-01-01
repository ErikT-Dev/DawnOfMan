import type { DiscoveryCard } from "./DiscoveryCard.ts";
import { numberField } from "./numberField.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { readYamlList } from "./readYamlList.ts";
import { recordListField } from "./recordListField.ts";
import type { Tech } from "./Tech.ts";
import { textField } from "./textField.ts";
import { textListField } from "./textListField.ts";

function readTech(tech: Readonly<Record<string, unknown>>): Tech {
  return {
    name: textField(tech, "name"),
    effect: textField(tech, "effect"),
    unlocks: tech["unlocks"] === undefined ? [] : textListField(tech, "unlocks"),
  };
}

function unlocksOfCard(techs: ReadonlyArray<Tech>): ReadonlyArray<string> {
  return [...new Set(techs.flatMap((tech) => tech.unlocks))];
}

export function readCards(): ReadonlyArray<DiscoveryCard> {
  return readYamlList(RULEBOOK_PATHS.cards, "cards").map((entry) => {
    const techs = recordListField(entry, "discoveries").map(readTech);
    return {
      card: numberField(entry, "card"),
      age: numberField(entry, "age"),
      techs,
      related: textListField(entry, "related"),
      unlocks: unlocksOfCard(techs),
    };
  });
}
