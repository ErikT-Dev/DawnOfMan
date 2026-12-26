import { fireEvent, render, screen } from "@testing-library/react";
import { useState, type ReactElement } from "react";
import { describe, expect, it } from "vitest";
import type { MapCamera } from "./MapCamera";
import { MapCameraControls } from "./MapCameraControls";
import { useMapCamera } from "./useMapCamera";
import { usePanByArrowKeys } from "./usePanByArrowKeys";
import { WHOLE_FOG_CAMERA } from "./WHOLE_FOG_CAMERA";

type ProbeProps = {
  readonly roomCentre?: { readonly x: number; readonly y: number };
  readonly timesShown?: number;
  readonly openingCamera?: MapCamera;
};

const TILE_PLACE = { x: 300, y: -150 };
const ROOM_REACH = { x: 200, y: 200 };

function CameraProbe({
  roomCentre = { x: 0, y: 0 },
  openingCamera = WHOLE_FOG_CAMERA,
  timesShown = 1,
}: ProbeProps): ReactElement {
  const camera = useMapCamera(roomCentre, openingCamera);
  usePanByArrowKeys(camera);
  const [chosen, setChosen] = useState(0);
  const { zoom, panX, panY } = camera.camera;
  return (
    <>
      <div role="img" aria-label="Map" {...camera.pointerHandlers} />
      <button
        type="button"
        onClick={camera.unlessDragged(() => {
          setChosen((count) => count + 1);
        })}
      >
        Hex
      </button>
      <button
        type="button"
        onClick={() => {
          for (let time = 0; time < timesShown; time += 1) {
            camera.bringIntoView(TILE_PLACE, ROOM_REACH);
          }
        }}
      >
        Show tile
      </button>
      <MapCameraControls control={camera} />
      <p>{`zoom ${zoom.toFixed(4)} pan ${panX.toFixed(1)} ${panY.toFixed(1)} chosen ${chosen}`}</p>
    </>
  );
}

function shown(): string {
  return screen.getByText(/^zoom /u).textContent;
}

function drag(map: HTMLElement, distance: number): void {
  fireEvent.pointerDown(map, { button: 0, clientX: 100, clientY: 100 });
  fireEvent.pointerMove(map, { clientX: 100 + distance, clientY: 100 + distance });
  fireEvent.pointerUp(map, { clientX: 100 + distance, clientY: 100 + distance });
  fireEvent.click(screen.getByRole("button", { name: "Hex" }));
}

describe("the map camera", () => {
  it("zooms in and out by its buttons", () => {
    render(<CameraProbe />);
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(shown()).toBe("zoom 1.2500 pan 0.0 0.0 chosen 0");
    fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    expect(shown()).toBe("zoom 1.0000 pan 0.0 0.0 chosen 0");
  });

  it("zooms no further than its most zoom and the whole fog", () => {
    render(<CameraProbe />);
    for (let step = 0; step < 12; step += 1) {
      fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    }
    expect(shown()).toBe("zoom 4.0000 pan 0.0 0.0 chosen 0");
    for (let step = 0; step < 20; step += 1) {
      fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    }
    expect(shown()).toBe("zoom 1.0000 pan 0.0 0.0 chosen 0");
  });

  it("zooms in on a wheel turned up and out on a wheel turned down", () => {
    render(<CameraProbe />);
    const map = screen.getByRole("img", { name: "Map" });
    fireEvent.wheel(map, { deltaY: -100 });
    expect(shown()).toMatch(/^zoom 1\.2500 /u);
    fireEvent.wheel(map, { deltaY: -100 });
    fireEvent.wheel(map, { deltaY: 100 });
    expect(shown()).toMatch(/^zoom 1\.2500 /u);
  });

  it("moves the map by dragging, and a drag does not choose a hex", () => {
    render(<CameraProbe />);
    drag(screen.getByRole("img", { name: "Map" }), 30);
    expect(shown()).toBe("zoom 1.0000 pan 30.0 30.0 chosen 0");
  });

  it("chooses a hex by keyboard after a drag", () => {
    render(<CameraProbe />);
    const map = screen.getByRole("img", { name: "Map" });
    drag(map, 30);
    fireEvent.keyDown(map, { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Hex" }));
    expect(shown()).toBe("zoom 1.0000 pan 30.0 30.0 chosen 1");
  });

  it("moves only as far as needed to bring a tile into view", () => {
    render(<CameraProbe />);
    fireEvent.click(screen.getByRole("button", { name: "Show tile" }));
    expect(shown()).toBe("zoom 1.0000 pan -100.0 0.0 chosen 0");
  });

  it("moves once when the keyboard and a list bring tiles into view together", () => {
    render(<CameraProbe timesShown={2} />);
    fireEvent.click(screen.getByRole("button", { name: "Show tile" }));
    expect(shown()).toBe("zoom 1.0000 pan -100.0 0.0 chosen 0");
  });

  it("chooses a hex on a click that hardly moves", () => {
    render(<CameraProbe />);
    drag(screen.getByRole("img", { name: "Map" }), 1);
    expect(shown()).toBe("zoom 1.0000 pan 0.0 0.0 chosen 1");
  });

  it("keeps the point under the pointer in place while zooming by wheel", () => {
    render(<CameraProbe />);
    const map = screen.getByRole("img", { name: "Map" });
    fireEvent.wheel(map, { deltaY: -100, clientX: 40, clientY: -20 });
    expect(shown()).toBe("zoom 1.2500 pan -10.0 5.0 chosen 0");
  });

  it("keeps the point under the pointer in place when the room's centre is off the middle", () => {
    render(<CameraProbe roomCentre={{ x: 20, y: -10 }} />);
    const map = screen.getByRole("img", { name: "Map" });
    fireEvent.wheel(map, { deltaY: -100, clientX: 60, clientY: -30 });
    expect(shown()).toBe("zoom 1.2500 pan -10.0 5.0 chosen 0");
  });

  it("moves the map by the arrow keys", () => {
    render(<CameraProbe />);
    fireEvent.keyDown(document.body, { key: "ArrowLeft" });
    fireEvent.keyDown(document.body, { key: "ArrowUp" });
    expect(shown()).toBe("zoom 1.0000 pan 120.0 120.0 chosen 0");
    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    fireEvent.keyDown(document.body, { key: "ArrowDown" });
    expect(shown()).toBe("zoom 1.0000 pan -120.0 0.0 chosen 0");
  });

  it("leaves the arrow keys to typing, lists and the browser's own shortcuts", () => {
    render(
      <>
        <CameraProbe />
        <input aria-label="Message" />
        <select aria-label="Resource" />
      </>,
    );
    fireEvent.keyDown(screen.getByLabelText("Message"), { key: "ArrowLeft" });
    fireEvent.keyDown(screen.getByLabelText("Resource"), { key: "ArrowDown" });
    fireEvent.keyDown(document.body, { key: "ArrowLeft", altKey: true });
    fireEvent.keyDown(document.body, { key: "a" });
    expect(shown()).toBe("zoom 1.0000 pan 0.0 0.0 chosen 0");
  });

  it("stays where it is while a window is open, wherever the focus is", () => {
    render(
      <>
        <CameraProbe />
        <div role="dialog" aria-label="Discoveries" />
      </>,
    );
    fireEvent.keyDown(document.body, { key: "ArrowLeft" });
    expect(shown()).toBe("zoom 1.0000 pan 0.0 0.0 chosen 0");
  });

  it("opens on its opening view and moves on from there", () => {
    render(<CameraProbe openingCamera={{ zoom: 1.6, panX: 50, panY: -20 }} />);
    expect(shown()).toBe("zoom 1.6000 pan 50.0 -20.0 chosen 0");
    fireEvent.keyDown(document.body, { key: "ArrowLeft" });
    expect(shown()).toBe("zoom 1.6000 pan 170.0 -20.0 chosen 0");
  });

  it("shows the whole fog again when zoomed all the way out", () => {
    render(<CameraProbe openingCamera={{ zoom: 1.6, panX: 50, panY: -20 }} />);
    for (let step = 0; step < 3; step += 1) {
      fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    }
    expect(shown()).toBe("zoom 1.0000 pan 0.0 0.0 chosen 0");
  });

  it("has no other buttons than + and -", () => {
    render(<MapCameraControls control={{ zoomIn: () => undefined, zoomOut: () => undefined }} />);
    expect(screen.getAllByRole("button").map((button) => button.textContent)).toEqual(["+", "−"]);
  });
});
