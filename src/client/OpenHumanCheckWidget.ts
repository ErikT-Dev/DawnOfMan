import type { HumanCheckAnswer } from "./HumanCheckAnswer";

export type OpenHumanCheckWidget = (
  place: HTMLElement,
  onAnswer: (answer: HumanCheckAnswer) => void,
) => () => void;
