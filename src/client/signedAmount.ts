export function signedAmount(amount: number): string {
  return amount > 0 ? `+${String(amount)}` : String(amount);
}
