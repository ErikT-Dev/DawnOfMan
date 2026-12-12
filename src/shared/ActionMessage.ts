import type { ActionEnvelope } from "./ActionEnvelope";
import type { GameIntent } from "./GameIntent";

export type ActionMessage = GameIntent & ActionEnvelope;
