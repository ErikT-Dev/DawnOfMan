import { statSync } from "node:fs";

const BYTES_PER_KB = 1000;

export function kilobytesOf(files: ReadonlyArray<string>): number {
  const bytes = files.reduce((total, file) => total + statSync(file).size, 0);
  return Math.round(bytes / BYTES_PER_KB);
}
