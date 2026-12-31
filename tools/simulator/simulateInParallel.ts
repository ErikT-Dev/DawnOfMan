import { availableParallelism } from "node:os";
import { Worker } from "node:worker_threads";
import type { PlayedMatch } from "./PlayedMatch.ts";
import type { SimulatedMatch } from "./SimulatedMatch.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";

const THREADS_PER_WORKER = 2;

function simulateOn(worker: Worker, options: SimulationOptions): Promise<SimulatedMatch> {
  return new Promise((resolve, reject) => {
    function stopListening(): void {
      worker.off("message", finish);
      worker.off("error", fail);
      worker.off("exit", failOnExit);
    }
    function finish(match: SimulatedMatch): void {
      stopListening();
      resolve(match);
    }
    function fail(error: unknown): void {
      stopListening();
      reject(error instanceof Error ? error : new Error(String(error)));
    }
    function failOnExit(code: number): void {
      fail(new Error(`a simulation worker exited with code ${String(code)}`));
    }
    worker.on("message", finish);
    worker.on("error", fail);
    worker.on("exit", failOnExit);
    worker.postMessage(options);
  });
}

function byMostWorkFirst(first: SimulationOptions, second: SimulationOptions): number {
  return first.maxSteps === second.maxSteps
    ? second.players - first.players
    : second.maxSteps - first.maxSteps;
}

export async function simulateInParallel(
  optionsList: ReadonlyArray<SimulationOptions>,
): Promise<ReadonlyArray<PlayedMatch>> {
  const waiting = [...optionsList.entries()]
    .sort(([, first], [, second]) => byMostWorkFirst(first, second))
    .values();
  const played: Array<PlayedMatch> = [];

  async function playWaiting(): Promise<void> {
    const worker = new Worker(new URL("./simulationWorker.ts", import.meta.url));
    try {
      for (const [index, options] of waiting) {
        played[index] = { options, match: await simulateOn(worker, options) };
      }
    } finally {
      await worker.terminate();
    }
  }

  const workerCount = Math.max(1, Math.floor(availableParallelism() / THREADS_PER_WORKER));
  await Promise.all(Array.from({ length: workerCount }, playWaiting));
  return played;
}
