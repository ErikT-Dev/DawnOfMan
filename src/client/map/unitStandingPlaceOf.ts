const ALONE: readonly [number, number] = [0, -0.05];
const BESIDE_A_SETTLEMENT: readonly [number, number] = [-0.42, -0.1];

export function unitStandingPlaceOf(isBesideASettlement: boolean): readonly [number, number] {
  return isBesideASettlement ? BESIDE_A_SETTLEMENT : ALONE;
}
