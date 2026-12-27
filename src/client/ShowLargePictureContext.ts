import { createContext } from "react";
import type { LargePicture } from "./LargePicture";

type ShowLargePicture = (picture: LargePicture | null) => void;

export const ShowLargePictureContext = createContext<ShowLargePicture>(() => undefined);
