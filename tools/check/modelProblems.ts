import { validateBytes } from "gltf-validator";
import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";

const ERROR_SEVERITY = 0;
const WARNING_SEVERITY = 1;

function describeMessage(model: string, message: unknown): ReadonlyArray<string> {
  if (!isRecord(message)) {
    return [];
  }
  const { severity, code, message: text, pointer } = message;
  if (severity !== ERROR_SEVERITY && severity !== WARNING_SEVERITY) {
    return [];
  }
  const level = severity === ERROR_SEVERITY ? "error" : "warning";
  return [`${model}: ${level} ${String(code)} at ${String(pointer)}: ${String(text)}`];
}

function problemsInReport(model: string, report: unknown): ReadonlyArray<string> {
  const issues = isRecord(report) ? report["issues"] : undefined;
  const messages = isRecord(issues) ? issues["messages"] : undefined;
  if (!Array.isArray(messages)) {
    return [`${model}: the validator gave no report.`];
  }
  return messages.flatMap((message: unknown) => describeMessage(model, message));
}

export async function modelProblems(
  model: string,
  bytes: Uint8Array,
): Promise<ReadonlyArray<string>> {
  try {
    return problemsInReport(model, await validateBytes(bytes));
  } catch (error: unknown) {
    return [`${model}: ${error instanceof Error ? error.message : String(error)}`];
  }
}
