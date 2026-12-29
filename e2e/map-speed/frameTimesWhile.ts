import type { Page } from "@playwright/test";

type MapMovement = "dragging" | "zooming in and out" | "zooming out and in";

const FRAMES = 240;

export async function frameTimesWhile(
  page: Page,
  movement: MapMovement,
): Promise<ReadonlyArray<number>> {
  const map = page.getByRole("img", { name: "Map of the island" }).locator("canvas");
  return map.evaluate(
    async (canvas, { movement: kind, frames }) => {
      if (!(canvas instanceof HTMLCanvasElement)) {
        throw new Error("the map is not drawn on a canvas");
      }
      const drawing = canvas.getContext("webgl2");
      if (drawing === null) {
        throw new Error("the map is not drawn with WebGL 2");
      }
      const box = canvas.getBoundingClientRect();
      const middle = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
      const shared = { bubbles: true, button: 0, pointerId: 1, isPrimary: true };
      function pointer(type: string, x: number, y: number): void {
        const at = { clientX: middle.x + x, clientY: middle.y + y };
        canvas.dispatchEvent(new PointerEvent(type, { ...shared, ...at }));
      }
      function moveOneStep(frame: number): void {
        if (kind === "dragging") {
          const angle = (frame / 60) * 2 * Math.PI;
          pointer("pointermove", 120 * Math.sin(angle), 90 * Math.sin(2 * angle));
          return;
        }
        const isBackAgain = Math.floor((frame - 1) / 4) % 2 === 1;
        const deltaY = isBackAgain === (kind === "zooming in and out") ? 100 : -100;
        const at = { clientX: middle.x, clientY: middle.y };
        canvas.dispatchEvent(new WheelEvent("wheel", { bubbles: true, deltaY, ...at }));
      }
      async function nextTask(): Promise<void> {
        return new Promise((resolve) => {
          const channel = new MessageChannel();
          channel.port1.addEventListener("message", () => {
            resolve();
          });
          channel.port1.start();
          channel.port2.postMessage(null);
        });
      }
      const waitForTheScreen = window.requestAnimationFrame.bind(window);
      const clear = drawing.clear.bind(drawing);
      let drawn = 0;
      drawing.clear = (mask) => {
        drawn += 1;
        clear(mask);
      };
      window.requestAnimationFrame = (step) => {
        void nextTask().then(() => {
          step(performance.now());
        });
        return 0;
      };
      const times: number[] = [];
      const onePixel = new Uint8Array(4);
      canvas.style.setProperty("visibility", "hidden");
      pointer("pointerdown", 0, 0);
      for (let frame = 1; frame <= frames; frame += 1) {
        const before = drawn;
        const start = performance.now();
        moveOneStep(frame);
        while (drawn === before) {
          await nextTask();
        }
        drawing.readPixels(0, 0, 1, 1, drawing.RGBA, drawing.UNSIGNED_BYTE, onePixel);
        times.push(performance.now() - start);
      }
      pointer("pointerup", 0, 0);
      canvas.style.removeProperty("visibility");
      drawing.clear = clear;
      window.requestAnimationFrame = waitForTheScreen;
      return times;
    },
    { movement, frames: FRAMES },
  );
}
