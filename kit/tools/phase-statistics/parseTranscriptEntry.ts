import type { TokenUsage } from "./TokenUsage.ts";
import type { TranscriptEntry } from "./TranscriptEntry.ts";

type Fields = Readonly<Record<string, unknown>>;

function isFields(value: unknown): value is Fields {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function fieldsOf(value: unknown): Fields {
  return isFields(value) ? value : {};
}

function textOf(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function countOf(value: unknown): number {
  return typeof value === "number" ? value : 0;
}

function usageOf(value: unknown): TokenUsage | null {
  if (!isFields(value)) {
    return null;
  }
  return {
    input: countOf(value["input_tokens"]),
    cacheWrite: countOf(value["cache_creation_input_tokens"]),
    cacheRead: countOf(value["cache_read_input_tokens"]),
    output: countOf(value["output_tokens"]),
  };
}

function isToolResult(block: unknown): boolean {
  return isFields(block) && block["type"] === "tool_result";
}

function answersOwnerQuestion(block: unknown): boolean {
  return (
    isToolResult(block) &&
    textOf(fieldsOf(block)["content"]).includes("questions have been answered")
  );
}

function isAfterOwnerWait(content: unknown): boolean {
  if (typeof content === "string") {
    return true;
  }
  if (!Array.isArray(content)) {
    return false;
  }
  return content.some(answersOwnerQuestion) || !content.some(isToolResult);
}

export function parseTranscriptEntry(line: string, isHelper: boolean): TranscriptEntry | null {
  const parsed: unknown = JSON.parse(line);
  if (!isFields(parsed) || typeof parsed["timestamp"] !== "string") {
    return null;
  }
  const message = fieldsOf(parsed["message"]);
  const type = textOf(parsed["type"]);
  return {
    timestamp: Date.parse(parsed["timestamp"]),
    branch: textOf(parsed["gitBranch"]),
    model: textOf(message["model"]),
    messageId: textOf(message["id"]),
    usage: type === "assistant" ? usageOf(message["usage"]) : null,
    isAfterOwnerWait: !isHelper && type === "user" && isAfterOwnerWait(message["content"]),
  };
}
