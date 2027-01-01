import { cardTechsOf } from "../shared/cardTechsOf";
import type { CardTech } from "../shared/CardTech";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { DISCOVERY_CARDS } from "../shared/DISCOVERY_CARDS";
import { GATHERING_EFFECT } from "../shared/GATHERING_EFFECT";
import type { HeldCard } from "../shared/HeldCard";
import { cardEffectsNaming } from "./cardEffectsNaming";
import type { CardReading } from "./CardReading";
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

type WholeCardByMastered = Readonly<Record<string, CardReading>>;

type CardReadAhead = {
  readonly techs: ReadonlyArray<TechReadAhead>;
  readonly choosingTech: string | undefined;
  readonly wholeByChoice: Readonly<Record<string, WholeCardByMastered>>;
};

const NO_CHOICE = "";
const NO_MASTERING = "";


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

function cardReadingOf(readings: ReadonlyArray<TechReading>): CardReading {
  return {
    readings,
    bracketTexts: readings.flatMap(({ beforeBrackets }) => beforeBrackets ?? []),
    firstEffects: cardEffectsNaming(readings.flatMap(({ firstEffects }) => firstEffects)),
    laterEffects: cardEffectsNaming(readings.flatMap(({ laterEffects }) => laterEffects)),
  };
}

const NOTHING_DISCOVERED = cardReadingOf([]);

function readingsOfTech(
  { tech, withoutChoice, byChoice }: TechReadAhead,
  held: HeldCard,
): ReadonlyArray<TechReading> {
  const { name } = tech;
  const masterings = held.mastered.filter((mastered) => mastered === name).length;
  const readings = withoutChoice ?? byChoice[held.chosen[name] ?? NO_CHOICE];
  return readings?.[masterings] ?? readHeldTech(tech, held);
}

function wholeCardWith(
  techs: ReadonlyArray<TechReadAhead>,
  chosen: HeldCard["chosen"],
): WholeCardByMastered {
  const names = techs.map(({ tech }) => tech.name);
  return Object.fromEntries(
    [NO_MASTERING, ...names].map((name) => {
      const mastered = name === NO_MASTERING ? [] : [name];
      const held = { card: 0, discovered: names, mastered, chosen };
      return [name, cardReadingOf(techs.flatMap((ahead) => readingsOfTech(ahead, held)))];
    }),
  );
}

function readCardAhead(cardTechs: ReadonlyArray<CardTech>): CardReadAhead {
  const techs = cardTechs.map(readTechAhead);
  const [choosing, secondChoosing] = techs.filter(
    ({ withoutChoice }) => withoutChoice === undefined,
  );
  if (choosing === undefined) {
    const wholeByChoice = { [NO_CHOICE]: wholeCardWith(techs, {}) };
    return { techs, choosingTech: undefined, wholeByChoice };
  }
  const { name } = choosing.tech;
  const options = secondChoosing === undefined ? Object.keys(choosing.byChoice) : [];
  return {
    techs,
    choosingTech: name,
    wholeByChoice: Object.fromEntries(
      options.map((option) => [option, wholeCardWith(techs, { [name]: option })]),
    ),
  };
}

const CARDS_READ_AHEAD: ReadonlyMap<number, CardReadAhead> = new Map(
  DISCOVERY_CARDS.map(({ card, techs }) => [card, readCardAhead(techs)]),
);

function wholeCardReadAhead(
  { choosingTech, wholeByChoice }: CardReadAhead,
  { mastered, chosen }: HeldCard,
): CardReading | undefined {
  const choice = choosingTech === undefined ? NO_CHOICE : chosen[choosingTech];
  return mastered.length > 1 || choice === undefined
    ? undefined
    : wholeByChoice[choice]?.[mastered[0] ?? NO_MASTERING];
}

function readingOfCard(held: HeldCard): CardReading {
  if (held.discovered.length === 0) {
    return NOTHING_DISCOVERED;
  }
  const ahead = CARDS_READ_AHEAD.get(held.card) ?? readCardAhead(cardTechsOf(held.card));
  const isWhole = held.discovered.length === ahead.techs.length;
  const readAhead = isWhole ? wholeCardReadAhead(ahead, held) : undefined;
  return (
    readAhead ??
    cardReadingOf(
      ahead.techs.flatMap((tech) =>
        isWhole || held.discovered.includes(tech.tech.name) ? readingsOfTech(tech, held) : [],
      ),
    )
  );
}

export function cardReadingsOf(
  tribe: Pick<Tribe, "cards" | "complete">,
): ReadonlyArray<CardReading> {
  return [...tribe.cards, ...tribe.complete].map(readingOfCard);
}
