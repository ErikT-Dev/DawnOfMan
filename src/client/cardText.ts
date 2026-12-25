const SEVERAL_UNITS = /\b((?:all|\d+)(?: of your)?) \[(\w+)\]/gu;
const BRACKETED = /\[(\w+)\]/gu;

export function cardText(printed: string): string {
  return printed.replace(SEVERAL_UNITS, "$1 $2s").replace(BRACKETED, "$1");
}
