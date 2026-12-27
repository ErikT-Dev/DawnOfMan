export function techFileName(techName: string): string {
  return techName.toLowerCase().replaceAll(/[^a-z]+/gu, "-");
}
