import { availableParallelism } from "node:os";
import { Worker } from "node:worker_threads";
import type { PlayedMatch } from "./PlayedMatch.ts";
import type { SimulatedMatch } from "./SimulatedMatch.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";

function simulateOnWorker(
  chunk: ReadonlyArray<SimulationOptions>,
): Promise<ReadonlyArray<SimulatedMatch>> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("./simulationWorker.ts", import.meta.url), {
      workerData: chunk,
    });
    worker.once("message", (matches: ReadonlyArray<SimulatedMatch>) => {
      resolve(matches);
    });
    worker.once("error", reject);
    worker.once("exit", (code) => {
      reject(new Error(`a simulation worker exited with code ${String(code)}`));
    });
  });
}

function matchAt(
  results: ReadonlyArray<ReadonlyArray<SimulatedMatch>>,
  index: number,
  workerCount: number,
): SimulatedMatch {
  const match = results[index % workerCount]?.[Math.floor(index / workerCount)];
  if (match === undefined) {
    throw new Error(`a simulation worker returned no match for entry ${String(index)}`);
  }
  return match;
}

export async function simulateInParallel(
  optionsList: ReadonlyArray<SimulationOptions>,
): Promise<ReadonlyArray<PlayedMatch>> {
  const workerCount = Math.max(1, Math.min(availableParallelism(), optionsList.length));
  const chunks = [...Array(workerCount).keys()].map((worker) =>
    optionsList.filter((options, index) => index % workerCount === worker),
  );
  const results = await Promise.all(chunks.map(simulateOnWorker));
  return optionsList.map((options, index) => ({
    options,
    match: matchAt(results, index, workerCount),
  }));
}
