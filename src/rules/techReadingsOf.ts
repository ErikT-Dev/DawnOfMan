import { cardTechsOf } from "../shared/cardTechsOf";
import type { CardTech } from "../shared/CardTech";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { DISCOVERY_CARDS } from "../shared/DISCOVERY_CARDS";
import { GATHERING_EFFECT } from "../shared/GATHERING_EFFECT";
import type { HeldCard } from "../shared/HeldCard";
import { effectTextsOfTech } from "./effectTextsOfTech";
import { readTechText } from "./readTechText";
import type { TechReading } from "./TechReading";
import type { Tribe } from "./Tribe";

const MASTERINGS_READ = [0, 1, 2, 3];

type ReadingsByMasterings = ReadonlyArray<ReadonlyArray<TechReading>>;

function readHeldTech(tech: CardTech, held: HeldCard): ReadonlyArray<TechReading> {
  return effectTextsOfTech(tech, held).map((text) => readTechText(tech.name, text));
}

function readingsWith(tech: CardTech, chosen: HeldCard["chosen"]): ReadingsByMasterings {
  return MASTERINGS_READ.map((masterings) =>
    readHeldTech(tech, {
      card: 0,
      discovered: [tech.name],
      mastered: Array.from({ length: masterings }, () => tech.name),
      chosen,
    }),
  );
}

type TechReadAhead = {
  readonly tech: CardTech;
  readonly withoutChoice: ReadingsByMasterings | undefined;
  readonly byChoice: Readonly<Record<string, ReadingsByMasterings>>;
};

type CardReadAhead = {
  readonly techs: ReadonlyArray<TechReadAhead>;
  readonly unmastered: ReadonlyArray<TechReading> | undefined;
};

function readTechAhead(tech: CardTech): TechReadAhead {
  const options = choiceOptionsOf(tech.effect);
  const isAlwaysTheSame = options.length === 0 && tech.effect !== GATHERING_EFFECT;
  return {
    tech,
    withoutChoice: isAlwaysTheSame ? readingsWith(tech, {}) : undefined,
    byChoice: Object.fromEntries(
      options.map((option) => [option, readingsWith(tech, { [tech.name]: option })]),
    ),
  };
}

function readCardAhead(cardTechs: ReadonlyArray<CardTech>): CardReadAhead {
  const techs = cardTechs.map(readTechAhead);
  const isAlwaysTheSame = techs.every(({ withoutChoice }) => withoutChoice !== undefined);
  return {
    techs,
    unmastered: isAlwaysTheSame
      ? techs.flatMap(({ withoutChoice }) => withoutChoice?.[0] ?? [])
      : undefined,
  };
}

const CARDS_READ_AHEAD: ReadonlyMap<number, CardReadAhead> = new Map(
  DISCOVERY_CARDS.map(({ card, techs }) => [card, readCardAhead(techs)]),
);

function readingsOfTech(
  { tech, withoutChoice, byChoice }: TechReadAhead,
  held: HeldCard,
): ReadonlyArray<TechReading> {
  const { name } = tech;
  const masterings = held.mastered.filter((mastered) => mastered === name).length;
  const readings = withoutChoice ?? byChoice[held.chosen[name] ?? ""];
  return readings?.[masterings] ?? readHeldTech(tech, held);
}

function readingsOfCard(held: HeldCard): ReadonlyArray<TechReading> {
  const { techs, unmastered } =
    CARDS_READ_AHEAD.get(held.card) ?? readCardAhead(cardTechsOf(held.card));
  const isWhole = held.discovered.length === techs.length;
  if (isWhole && held.mastered.length === 0 && unmastered !== undefined) {
    return unmastered;
  }
  return techs.flatMap((ahead) =>
    isWhole || held.discovered.includes(ahead.tech.name) ? readingsOfTech(ahead, held) : [],
  );
}

export function techReadingsOf(
  tribe: Pick<Tribe, "cards" | "complete">,
): ReadonlyArray<TechReading> {
  return [...tribe.cards, ...tribe.complete].flatMap(readingsOfCard);
}
