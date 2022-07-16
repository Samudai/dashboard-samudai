import { popupStateType } from "./reducers";

export const getStatusPopup = (state: popupStateType) => {
  for (let popup of Object.values(state)) {
    if (popup) {
      return true;
    }
  }
  return false;
}