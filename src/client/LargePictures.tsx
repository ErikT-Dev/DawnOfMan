import { useState, type ReactElement, type ReactNode } from "react";
import styles from "./LargePictures.module.css";
import type { LargePicture } from "./LargePicture";
import { largePicturePlace } from "./largePicturePlace";
import { ShowLargePictureContext } from "./ShowLargePictureContext";
import { techPictureUrl } from "./techPictureUrl";

type Props = {
  readonly children: ReactNode;
};

export function LargePictures({ children }: Props): ReactElement {
  const [shown, setShown] = useState<LargePicture | null>(null);
  const url = shown === null ? null : techPictureUrl(shown.tech, "large");
  return (
    <ShowLargePictureContext value={setShown}>
      {children}
      {shown === null || url === null ? null : (
        <img
          key={shown.tech}
          className={styles["large"]}
          src={url}
          alt={`${shown.tech}, shown large`}
          style={{
            ...largePicturePlace(shown.beside, {
              width: window.innerWidth,
              height: window.innerHeight,
            }),
            backgroundImage: `url("${techPictureUrl(shown.tech, "small") ?? ""}")`,
          }}
        />
      )}
    </ShowLargePictureContext>
  );
}
