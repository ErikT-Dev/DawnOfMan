const CARD_PICTURES: Readonly<Record<string, string>> = import.meta.glob<string>(
  "../../docs/rulebook/art/c*.jpg",
  { query: "?url", import: "default", eager: true },
);

export function cardPictureUrl(card: number): string | null {
  return CARD_PICTURES[`../../docs/rulebook/art/c${String(card)}.jpg`] ?? null;
}
