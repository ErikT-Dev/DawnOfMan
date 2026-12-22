import type { LearningSource } from "../shared/LearningSource";

function timesSuffix(times: number): string {
  return times === 1 ? "" : `, ${String(times)} times`;
}

export function learningSourceText(source: LearningSource): string {
  switch (source.kind) {
    case "tech":
      return `From ${source.tech}`;
    case "tradition":
      return `Tradition ${source.tradition}${timesSuffix(source.times)}`;
    case "spirit_guidance":
      return `Spirit guidance ${String(source.guidance)}`;
    case "age":
      return `Age ${String(source.age)}`;
    case "met_tribe":
      return "Meeting another tribe";
    case "domestication":
      return `Domesticated ${source.domestication}`;
    case "experience_box_ten":
      return `Experience box 10${timesSuffix(source.times)}`;
  }
}
