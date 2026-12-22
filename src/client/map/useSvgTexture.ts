import { useEffect, useState } from "react";
import { CanvasTexture } from "three";
import { svgDataUrl } from "./svgDataUrl";

export function useSvgTexture(svg: string): CanvasTexture<HTMLImageElement> | null {
  const [texture, setTexture] = useState<CanvasTexture<HTMLImageElement> | null>(null);
  useEffect(() => {
    const image = new Image();
    image.setAttribute("src", svgDataUrl(svg));
    const drawn = image.decode().then(
      () => new CanvasTexture(image),
      () => null,
    );
    let isCurrent = true;
    void drawn.then((next) => {
      if (isCurrent && next !== null) {
        setTexture(next);
      }
    });
    return () => {
      isCurrent = false;
      void drawn.then((next) => {
        next?.dispose();
      });
    };
  }, [svg]);
  return texture;
}
