import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseTranscriptEntry } from "./parseTranscriptEntry.ts";
import type { Transcript } from "./Transcript.ts";
import type { TranscriptEntry } from "./TranscriptEntry.ts";

function transcriptFiles(folder: string): readonly string[] {
  return readdirSync(folder, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".jsonl"))
    .map((file) => join(folder, file));
}

function readTranscript(file: string): Transcript {
  const isHelper = /[\\/]subagents[\\/]/.test(file);
  const entries = readFileSync(file, "utf8")
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => parseTranscriptEntry(line, isHelper))
    .filter((entry): entry is TranscriptEntry => entry !== null);
  return { isHelper, entries };
}

export function readTranscripts(folder: string): readonly Transcript[] {
  return transcriptFiles(folder).map(readTranscript);
}
