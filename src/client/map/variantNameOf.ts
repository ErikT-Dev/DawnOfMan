export function variantNameOf(slug: string, variants: number, hash: number): string {
  return `${slug}-${String(1 + (hash % variants))}`;
}
