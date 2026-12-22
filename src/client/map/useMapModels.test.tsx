import { renderHook, waitFor } from "@testing-library/react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { afterEach, expect, it, vi } from "vitest";
import { MODEL_FILES } from "./MODEL_FILES";
import { useMapModels } from "./useMapModels";

afterEach(() => {
  vi.restoreAllMocks();
});

it("names every map model file that fails to load and shows no models", async () => {
  vi.spyOn(GLTFLoader.prototype, "loadAsync").mockRejectedValue(new Error("not found"));
  const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
  const { result } = renderHook(() => useMapModels());
  await waitFor(() => {
    expect(logged).toHaveBeenCalledTimes(MODEL_FILES.length);
  });
  for (const file of MODEL_FILES) {
    expect(logged).toHaveBeenCalledWith(`The map model ${file} did not load.`);
  }
  expect(result.current).toBeNull();
});
