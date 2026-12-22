import { fireEvent, render, screen } from "@testing-library/react";
import { useState, type ReactElement } from "react";
import { describe, expect, it } from "vitest";
import { MapCameraControls } from "./MapCameraControls";
import { useMapCamera } from "./useMapCamera";

type ProbeProps = {
  readonly roomCentre?: { readonly x: number; readonly y: number };
};

function CameraProbe({ roomCentre = { x: 0, y: 0 } }: ProbeProps): ReactElement {
  const camera = useMapCamera(roomCentre);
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
  it("zooms in and out by its buttons and goes back to the whole island", () => {
    render(<CameraProbe />);
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(shown()).toBe("zoom 1.2500 pan 0.0 0.0 chosen 0");
    fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    expect(shown()).toBe("zoom 0.8000 pan 0.0 0.0 chosen 0");
    fireEvent.click(screen.getByRole("button", { name: "Show the whole island" }));
    expect(shown()).toBe("zoom 1.0000 pan 0.0 0.0 chosen 0");
  });

  it("zooms only between its least and most zoom", () => {
    render(<CameraProbe />);
    for (let step = 0; step < 12; step += 1) {
      fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    }
    expect(shown()).toBe("zoom 4.0000 pan 0.0 0.0 chosen 0");
    for (let step = 0; step < 20; step += 1) {
      fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    }
    expect(shown()).toBe("zoom 0.7000 pan 0.0 0.0 chosen 0");
  });

  it("zooms in on a wheel turned up and out on a wheel turned down", () => {
    render(<CameraProbe />);
    const map = screen.getByRole("img", { name: "Map" });
    fireEvent.wheel(map, { deltaY: -100 });
    expect(shown()).toMatch(/^zoom 1\.2500 /u);
    fireEvent.wheel(map, { deltaY: 100 });
    fireEvent.wheel(map, { deltaY: 100 });
    expect(shown()).toMatch(/^zoom 0\.8000 /u);
  });

  it("moves the map by dragging, and a drag does not choose a hex", () => {
    render(<CameraProbe />);
    drag(screen.getByRole("img", { name: "Map" }), 30);
    expect(shown()).toBe("zoom 1.0000 pan 30.0 30.0 chosen 0");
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

  it("moves the map by its pan buttons", () => {
    render(<CameraProbe />);
    fireEvent.click(screen.getByRole("button", { name: "Pan left" }));
    fireEvent.click(screen.getByRole("button", { name: "Pan up" }));
    expect(shown()).toBe("zoom 1.0000 pan 120.0 120.0 chosen 0");
    fireEvent.click(screen.getByRole("button", { name: "Pan right" }));
    fireEvent.click(screen.getByRole("button", { name: "Pan right" }));
    fireEvent.click(screen.getByRole("button", { name: "Pan down" }));
    expect(shown()).toBe("zoom 1.0000 pan -120.0 0.0 chosen 0");
    fireEvent.click(screen.getByRole("button", { name: "Show the whole island" }));
    expect(shown()).toBe("zoom 1.0000 pan 0.0 0.0 chosen 0");
  });
});
