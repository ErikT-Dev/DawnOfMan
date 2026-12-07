import type { DiscoveryCard } from "./DiscoveryCard.ts";
import { numberField } from "./numberField.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { readYamlList } from "./readYamlList.ts";
import { recordListField } from "./recordListField.ts";
import { textField } from "./textField.ts";
import { textListField } from "./textListField.ts";

export function readCards(): ReadonlyArray<DiscoveryCard> {
  return readYamlList(RULEBOOK_PATHS.cards, "cards").map((entry) => ({
    card: numberField(entry, "card"),
    age: numberField(entry, "age"),
    techs: recordListField(entry, "techs").map((tech) => ({
      name: textField(tech, "name"),
      effect: textField(tech, "effect"),
    })),
    related: textListField(entry, "related"),
    unlocks: textListField(entry, "unlocks"),
  }));
}
