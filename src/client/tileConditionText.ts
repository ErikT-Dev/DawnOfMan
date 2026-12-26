const IN_A_SENTENCE: Readonly<Partial<Record<string, string>>> = {
  Settlement: "a settlement",
  "Your home terrain": "your home terrain",
};

export function tileConditionText(connectedTo: string): string {
  return `on or next to ${IN_A_SENTENCE[connectedTo] ?? connectedTo}`;
}
