import type { CardTech } from "./CardTech";

const MASTER_PREFIX = /^master:/iu;
const MASTERED_TWICE = /\(can be mastered twice\)|Master again:/u;
const TWICE = 2;

export function masteringsOf(tech: CardTech, chosen: string | undefined): number {
  const isMasterTech =
    MASTER_PREFIX.test(tech.effect) || (chosen !== undefined && MASTER_PREFIX.test(chosen));
  if (!isMasterTech) {
    return 0;
  }
  return MASTERED_TWICE.test(tech.effect) ? TWICE : 1;
}
