import type { CardTech } from "./CardTech";

export type AgeCard = {
  readonly card: number;
  readonly techs: ReadonlyArray<CardTech>;
};
