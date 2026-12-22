import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { MODELS_FOLDER } from "./MODELS_FOLDER.ts";
import { modelProblems } from "./modelProblems.ts";

const models = existsSync(MODELS_FOLDER)
  ? readdirSync(MODELS_FOLDER).filter((file) => file.endsWith(".glb"))
  : [];
const problems = (
  await Promise.all(
    models.map(async (model) =>
      modelProblems(model, new Uint8Array(readFileSync(join(MODELS_FOLDER, model)))),
    ),
  )
).flat();
for (const problem of problems) {
  console.log(problem);
}
console.log(
  `glTF Validator: ${String(models.length)} models in ${MODELS_FOLDER}, ${String(problems.length)} problems.`,
);
process.exitCode = problems.length === 0 ? 0 : 1;
