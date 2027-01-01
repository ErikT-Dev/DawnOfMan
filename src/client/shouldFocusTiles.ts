type TilesOffered = {
  readonly isByGame: boolean;
  readonly isKeyboardInUse: boolean;
};

const KEYBOARD_FOCUS = "button:focus-visible";
const OPEN_WINDOW = "[aria-modal=true]";

export function shouldFocusTiles({ isByGame, isKeyboardInUse }: TilesOffered): boolean {
  const focused = document.activeElement;
  const hasLostFocus = focused === document.body && isKeyboardInUse;
  if (isByGame) {
    return hasLostFocus && document.querySelector(OPEN_WINDOW) === null;
  }
  return hasLostFocus || focused?.matches(KEYBOARD_FOCUS) === true;
}
