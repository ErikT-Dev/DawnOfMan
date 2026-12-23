import { spawn } from "node:child_process";

type FinishedStep = {
  readonly step: string;
  readonly isPassed: boolean;
  readonly output: string;
};

function runStep(step: string): Promise<FinishedStep> {
  return new Promise((resolve) => {
    const child = spawn(step, { stdio: ["ignore", "pipe", "pipe"], shell: true });
    const chunks: Array<Buffer> = [];
    function keepChunk(chunk: Buffer): void {
      chunks.push(chunk);
    }
    child.stdout.on("data", keepChunk);
    child.stderr.on("data", keepChunk);
    child.once("error", (error) => {
      resolve({ step, isPassed: false, output: `${error.message}\n` });
    });
    child.once("close", (code) => {
      resolve({ step, isPassed: code === 0, output: Buffer.concat(chunks).toString("utf8") });
    });
  });
}

export async function runStepsTogether(
  steps: ReadonlyArray<string>,
): Promise<ReadonlyArray<FinishedStep>> {
  return Promise.all(steps.map(runStep));
}
