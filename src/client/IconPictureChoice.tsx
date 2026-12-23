import type { ReactElement } from "react";
import { PLAYER_ICON_PICTURES } from "../shared/PLAYER_ICON_PICTURES";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { PlayerIconPicture } from "../shared/PlayerIconPicture";
import styles from "./AccountSettings.module.css";
import { iconPictureName } from "./iconPictureName";
import { PlayerIconImage } from "./PlayerIconImage";
import site from "./site.module.css";

type Props = {
  readonly icon: PlayerIcon;
  readonly onChoose: (picture: PlayerIconPicture) => void;
};

export function IconPictureChoice({ icon, onChoose }: Props): ReactElement {
  return (
    <fieldset className={styles["pictures"]}>
      <legend className={site["label"]}>Picture</legend>
      {PLAYER_ICON_PICTURES.map((picture) => (
        <label key={picture} className={styles["picture"]} title={iconPictureName(picture)}>
          <input
            type="radio"
            name="picture"
            aria-label={iconPictureName(picture)}
            checked={picture === icon.picture}
            onChange={() => {
              onChoose(picture);
            }}
          />
          <PlayerIconImage icon={{ ...icon, picture }} size="medium" />
        </label>
      ))}
    </fieldset>
  );
}
