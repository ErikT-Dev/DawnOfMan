import { useState, type ReactElement, type ReactNode } from "react";
import styles from "./LargePictures.module.css";
import type { LargePicture } from "./LargePicture";
import { largePicturePlace } from "./largePicturePlace";
import { ShowLargePictureContext } from "./ShowLargePictureContext";
import { techPictureUrl } from "./techPictureUrl";
import { useScreenScale } from "./useScreenScale";

type Props = {
  readonly children: ReactNode;
};

export function LargePictures({ children }: Props): ReactElement {
  const [shown, setShown] = useState<LargePicture | null>(null);
  const scale = useScreenScale();
  return (
    <ShowLargePictureContext value={setShown}>
      {children}
      {shown === null ? null : (
        <div
          key={shown.tech}
          className={styles["large"]}
          style={largePicturePlace(shown.beside, {
            width: window.innerWidth,
            height: window.innerHeight,
            scale,
          })}
        >
          <img
            src={techPictureUrl(shown.tech, "large")}
            alt={`${shown.tech}, shown large`}
            style={{ backgroundImage: `url("${techPictureUrl(shown.tech, "small")}")` }}
          />
        </div>
      )}
    </ShowLargePictureContext>
  );
}
