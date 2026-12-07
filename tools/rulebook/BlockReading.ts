import type { MarkdownBlock } from "./MarkdownBlock.ts";

export type BlockReading = {
  readonly block: MarkdownBlock;
  readonly next: number;
};
